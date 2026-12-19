---
name: unity-interactive-playmode-authoring
description: Inspect and temporarily tune live Unity runtime objects through a reachable exact-copy Pipeline Editor while Play Mode remains active, then deliberately translate accepted runtime values into durable source or asset changes. Use only for explicit interactive Play Mode authoring or live visual experiments; not for ordinary compile, tests, planning, or batchmode.
---

# Unity Interactive Play Mode Authoring

Use this skill only when the user explicitly requests inspection or temporary mutation of live runtime state in an already-running exact Unity project copy. Typical examples include moving a runtime UI element while the user watches, tuning a value interactively, or exploring which connected Pipeline interaction mode can reach a live object.

Do not activate this skill for ordinary source edits, serialized-asset authoring, planning inspection, compilation, tests, screenshots alone, or opening Unity. Use the owning Unity workflow for those operations.

Read [native targeting and fleet guidance](../unity-pipeline-workflows/references/native-cli-fleet.md). Use native commands. A shared-copy fleet designates one Editor-changing operator through actual completion and result capture, with explicit absolute target, role and authorization in every child brief. Other agents must not change lifecycle or trigger reloads during the experiment.

## Preconditions

1. Resolve the exact absolute Unity project path; pass its explicit selector on each native call, never route by display name or inherited context alone.
2. Inspect native status and the exact copy's advertised catalog; require a matching Editor process, reachable Pipeline and the commands needed for the intended operation.
3. Inspect the advertised `editor status` (or its existing flat name) and require Play Mode to be active for a live-runtime experiment. If Play Mode is not active, do not enter it unless the user explicitly requested that lifecycle change.
4. Revalidate exact project path and Editor/Pipeline process identity before each mutation. Pause mutations on unknown, stale, unreachable, or changed identity. Follow [routine Editor recovery](../unity-pipeline-workflows/SKILL.md#routine-editor-lifecycle) on disconnect. Pipeline loss alone never warrants a restart. Resume only after confirming the same live session, target and prior effects. A confirmed freeze permits the operator's one recovery attempt, but a restart ends the experiment. Report lost continuity; don't re-enter Play Mode or replay changes.
5. Establish the target object, requested temporary effect, and expected observation before mutation. Do not explore by changing unrelated live objects.

## Choose the Smallest Interaction Surface

Choose the smallest route that answers the question clearly:

1. **Advertised typed command.** Use a purpose-built command when its validation and result shape fit the task.
2. **One-shot connected command or `eval`.** Use advertised `eval` as the normal REPL escape hatch for project-specific properties, APIs, and operations that registered commands did not anticipate. Prefer one bounded invocation with an explicit return value over a long-lived interactive shell.

Typed commands are conveniences, not exclusive gateways. Do not force repository inference or add a new wrapper merely to avoid a direct connected property inspection.

GameObject transform and component commands do not operate on every runtime object. For example, UI Toolkit `VisualElement`s are not scene GameObjects, so `set_transform` is not an appropriate route for their layout styles.

`unity shell` is a human interactive convenience over the same connected Pipeline surface. It is not a stronger Editor capability and is not the preferred agent automation route.

## Command Discovery

- Use bounded native discovery such as `unity command --project-path "<absolute-project-root>" --tag <relevant-tag> --detail full --limit 20 --format json`; inspect the needed full identities/signatures rather than guessing a leaf name's group or trialing mutations.
- Reuse a catalog verified for the same instance if still current.
- Inspect one exact command schema before dispatch rather than repeatedly trialing argument forms against the live Editor.
- Match the output format to the command. `--result-only` can be useful for a successful single-value result, but it can hide failure details. Use the CLI outcome and command diagnostics; eval returns user data, not a success envelope. For test status use formatted JSON as described in [the native workflow](../unity-pipeline-workflows/SKILL.md#choose-and-verify-tests).

## Bounded Eval Rules

Pipeline `eval` compiles C# with Roslyn and runs it on the connected Editor's main thread. It can inspect or call any reachable engine, Editor, or project API; it is not intrinsically read-only, and a static syntax/property allowlist is not a reliable side-effect boundary.

- Use one bounded, target-specific snippet with an explicit return value.
- Regular property and state inspection is allowed when it serves the active task.
- Resolve the exact target and check for a missing target before mutation.
- Mutations must match the user's request. Lifecycle, destructive, persistent-setting, asset, package, selection, scene-save, import, build, test, and source-file changes require the same authorization they would through a typed command.
- Research unfamiliar Unity/C# APIs when needed, but do not add a purpose-built wrapper solely to avoid `eval`.
- Avoid obsolete APIs; evaluator diagnostics may treat obsolete usage as a compilation failure.
- Fully qualify APIs when extension-method or namespace ambiguity is likely.
- Check error diagnostics, null targets, malformed results and changed identity; do not treat warnings or arbitrary returned data as a transport failure. Do not retry mutations speculatively.

Use the advertised native eval or purpose-built inspection command with explicit project targeting.

## Live Tuning Loop

For each requested adjustment:

1. Revalidate the exact-copy Pipeline identity and Play Mode state.
2. Read the current live value when needed to make the requested relative or absolute adjustment.
3. Apply one bounded temporary mutation.
4. Return the observed before/after values and ask for the next adjustment only when user observation is required.
5. State that the override is non-persistent and may be replaced by rendering, rebinding, a domain reload, or Play Mode exit.

Do not infer that a serialized asset or source edit updates an existing runtime instance. Confirm the relevant refresh, rebind, or reconstruction path before claiming a live result.

## Persisting an Accepted Runtime Result

A request to persist authorizes the durable source/asset edit, but lifecycle changes remain explicit unless already authorized.

1. Capture the final runtime values and the owning coordinate space, dimensions, scale, or other context needed to convert them into authored values.
2. Identify the authoritative source or serialized field and trace how it becomes the runtime value. Do not write a visual coordinate into a guessed representation.
3. Determine whether persistence triggers asset import, script compilation, domain reload, or runtime reconstruction, and whether the current instance can consume the change.
4. Inspect advertised `editor status`. If Play Mode must stop, dispatch the advertised `editor.playmode stop` (or that copy's existing flat names) and verify Play Mode exited.
5. Apply the durable edit with the owning file/asset tool.
6. Use the `unity-pipeline-workflows` skill for any required connected compilation and terminal status validation.
7. Re-enter Play Mode only when requested. Report temporary live confirmation and durable verification as separate evidence.

## Stop Conditions

Stop and report uncertainty instead of changing routes when:

- the exact-copy identity changes or cannot be revalidated;
- Pipeline remains unreachable after bounded checks or live session continuity is uncertain;
- the target is ambiguous or disappears;
- the required operation has no typed command and cannot be expressed as one bounded target-specific eval;
- eval fails, returns malformed output, or leaves effects uncertain;
- persistence ownership or runtime conversion cannot be established;
- a required Play Mode stop, restart, compile, save, or other lifecycle mutation is not authorized.

Never launch batchmode or another Editor to continue an interactive live-authoring session.
