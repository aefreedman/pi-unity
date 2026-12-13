import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { Type } from "typebox";
import { pickUnityOpenTarget } from "./src/unity-open-picker";
import { resolveUnityProjectCandidates } from "./src/unity-projects";
import {
  createOptionalIntegrationRegistryV1,
  isOptionalIntegrationActive,
  type OptionalIntegrationRegistryV1,
  type OptionalRegistrationToken,
} from "./src/optional-integration-rendezvous";

const ARTIFACT_PROFILE_REGISTRY_KEY_V1 = "@aefree/pi-project-artifacts/profiles/v1";

type RegistrationToken = OptionalRegistrationToken;
type ScopedRegistryV1 = OptionalIntegrationRegistryV1;
type ArtifactProfileIntegrationV1 = Readonly<{ registry: ScopedRegistryV1; createProfile: () => Promise<Readonly<Record<string, unknown>>> }>;

async function loadArtifactProfileIntegrationV1(pi: Pick<ExtensionAPI, "getActiveTools">): Promise<ArtifactProfileIntegrationV1 | undefined> {
  if (!isOptionalIntegrationActive(pi, "project_artifact_search")) return undefined;
  const profileModule = await import("./src/unity-artifact-profile");
  return {
    registry: createOptionalIntegrationRegistryV1(ARTIFACT_PROFILE_REGISTRY_KEY_V1, "@aefree/pi-project-artifacts"),
    createProfile: async () => profileModule.createUnityArtifactProfileV1() as Readonly<Record<string, unknown>>,
  };
}

export default function registerUnity(pi: ExtensionAPI): void {
  pi.registerTool({
    name: "unity_find_projects",
    label: "Find Unity Projects",
    description: "Find canonical absolute Unity project roots from an existing directory or the current workspace. Reads project markers only; does not launch, select, or inspect a running Editor.",
    promptSnippet: "Resolve nearby Unity project copies when the exact absolute root is unknown.",
    promptGuidelines: [
      "If the intended root is already known, pass it directly to native Unity CLI commands.",
      "Use absolute roots, not display names. A single result from an incomplete or truncated search does not prove uniqueness.",
    ],
    parameters: Type.Object({
      path: Type.Optional(Type.String({ minLength: 1, description: "Existing starting directory, absolute or relative to the session working directory." })),
    }),
    async execute(_id, { path }, signal, _onUpdate, ctx) {
      const result = await resolveUnityProjectCandidates(ctx.cwd, path, signal);
      const lines = [
        result.strategy === "ancestor"
          ? result.incomplete
            ? "Could not verify the nearest containing Unity project; no project root was selected or inferred."
            : "Nearest Unity project containing the starting directory (other copies not searched):"
          : `Unity projects found near ${result.startDirectory}:`,
        ...result.candidates.map(({ projectRoot }) => `- ${projectRoot}`),
      ];
      if (result.strategy === "descendants") {
        if (!result.candidates.length) lines.push("No Unity project found in the searched scope.");
        if (result.truncated) lines.push("Search reached a limit; additional copies may exist.");
        if (result.incomplete) lines.push("Some filesystem entries could not be checked; additional copies may exist.");
      }
      return { content: [{ type: "text", text: lines.join("\n") }], details: result };
    },
  });

  pi.registerCommand("unity-open", {
    description: "Choose a Unity project and launch mode. Usage: /unity-open [directory]",
    async handler(args, ctx) {
      if (!ctx.hasUI) throw new Error("/unity-open needs a Pi UI. For scripts, use unity open <absolute project path>.");

      // Pi passes the whole argument string. Treat it as one path, not as shell words or CLI flags.
      const input = args.trim();
      const quoted = input.length >= 2 && (
        (input.startsWith('"') && input.endsWith('"')) || (input.startsWith("'") && input.endsWith("'"))
      );
      const requestedPath = quoted ? input.slice(1, -1) : input || undefined;
      const result = await resolveUnityProjectCandidates(ctx.cwd, requestedPath, ctx.signal);
      const limited = result.incomplete || result.truncated;
      if (result.candidates.length === 0) {
        const reason = limited ? "Unity project discovery was incomplete" : "No Unity project found";
        ctx.ui.notify(`${reason} from ${result.startDirectory}. Try /unity-open <project directory>.`, "warning");
        return;
      }

      const target = await pickUnityOpenTarget(ctx, result);
      if (!target) return;
      const { projectRoot, automated } = target;
      const cliArgs = ["--no-banner", "--no-color", "--non-interactive", "open", projectRoot];
      if (automated) cliArgs.push("--args=-automated");

      ctx.signal?.throwIfAborted();
      const launch = await pi.exec("unity", cliArgs, {
        cwd: ctx.cwd,
        signal: ctx.signal,
      });
      const output = [launch.stdout.trim(), launch.stderr.trim()].filter(Boolean).join("\n");
      const summary = launch.code === 0
        ? `Unity open succeeded for ${projectRoot}`
        : `Unity open failed for ${projectRoot} (exit ${launch.code})`;
      ctx.ui.notify(output ? `${summary}\n${output}` : summary, launch.code === 0 ? "info" : "error");
    },
  });

  type Registration = Readonly<{ registry: ScopedRegistryV1; token: RegistrationToken }>;
  const registrations = new WeakMap<object, Registration | { pending: true }>();
  const unregisterScope = (scope: object): boolean => {
    const current = registrations.get(scope);
    registrations.delete(scope);
    if (!current || "pending" in current) return false;
    const { registry, token } = current;
    return registry.unregister(token);
  };

  pi.on("session_start", async (_event, ctx) => {
    const scope = ctx.sessionManager;
    unregisterScope(scope);
    const pending = { pending: true } as const;
    registrations.set(scope, pending);
    let active: Registration | undefined;
    try {
      const integration = await loadArtifactProfileIntegrationV1(pi);
      if (!integration || registrations.get(scope) !== pending) return;
      const profile = await integration.createProfile();
      if (registrations.get(scope) !== pending) return;
      const { registry } = integration;
      active = { registry, token: registry.register(scope, profile) };
      registrations.set(scope, active);
      pi.events.emit("pi-unity:capabilities-changed", { scope, contractVersion: 1, action: "registered" });
    } catch (error) {
      if (active && registrations.get(scope) === active) unregisterScope(scope);
      throw error;
    } finally {
      if (registrations.get(scope) === pending) registrations.delete(scope);
    }
  });
  pi.on("session_shutdown", (_event, ctx) => {
    const scope = ctx.sessionManager;
    const changed = unregisterScope(scope);
    if (changed) pi.events.emit("pi-unity:capabilities-changed", { scope, contractVersion: 1, action: "unregistered" });
  });
}
