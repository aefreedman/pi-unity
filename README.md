# Pi Unity

Use Unity's own CLI and Pipeline from Pi. Agents get a read-only project finder; users get `/unity-open` to open the right workspace copy without typing its full path.

## Install

```sh
pi install npm:@aefree/pi-unity
```

Install [Unity CLI](https://docs.unity.com/en-us/unity-cli/use-unity-cli) separately. `/unity-open` requires `unity` on PATH. Otherwise, invoke the CLI by its absolute executable path in the shell. The native guidance targets Unity CLI 1.4.0. `unity command --wait` needs `com.unity.pipeline` 1.2.0-pre.1 or newer to track work; otherwise poll the operation's status. Use installed help and the exact Editor's advertised commands rather than assuming every project runs the same Pipeline version.

## Open the Editor from Pi

Type `/unity-open` inside a Unity project or from its workspace directory to open the project picker. It highlights the first match, and shows nearby copies by relative path (for example, `ws1/Game` and `ws2/Game`) so projects with the same name are easy to tell apart. Use ↑/↓ to choose a copy, **Tab** to switch between Normal and Automated, **Enter** to open it, or **Esc** to cancel.

To narrow the search or reach another workspace, supply a directory: `/unity-open ../ws2/Game` or `/unity-open "C:\Unity Workspaces\ws2\Game"`. The picker starts in Normal mode each time. Automated passes Unity Editor’s `-automated` flag; it still opens a GUI, not batch mode. Pi passes the chosen absolute project path to native `unity open`. It doesn't remember your selection, change Pi's working directory, wait for Editor readiness, or close other Editors. Use Unity CLI directly for other launch options or scripting.

## Find a project copy

`unity_find_projects` searches from the current directory or a supplied existing directory. It returns the nearest containing Unity project if found; otherwise it searches nearby descendants, excluding common generated directories and directory links and stopping at project roots. A candidate has a `ProjectVersion.txt` file plus an `Assets` directory or package manifest. Results contain canonical absolute roots, not a persistent selection or running Editor status. Descendant discovery is bounded to depth 4, 400 directories, 4,096 entries, and 20 candidates. A truncated or incomplete search cannot establish uniqueness. If a closer ancestor cannot be checked, the finder does not infer that an outer copy is the intended project. Skip discovery if the exact root is already known.

When your request requires a running Editor, the agent should open the intended copy if closed and wait through startup or reload. A status check alone doesn't authorize a launch or restart.

Unless you specify otherwise, the designated operator can try one guarded restart for a persistent stall if no active work or live state would be lost. Only a confirmed freeze permits automatic forced closure. Pipeline loss alone isn't enough. After verifying the process, ruling out prompts and active work, and trying `--if-saved`, the operator may force that frozen Editor to close even if Unity can't check for unsaved changes. **Unsaved work and live Play Mode state may be lost.** The agent should report this risk and reopen the same copy in the same mode, not treat it as the same session.

Use native `unity open <root>`, `unity status --project-path <root>`, and `unity close <root>` for Editor lifecycle. By default, CLI 1.4.0 refuses to close with unsaved scenes or Prefab Stage edits, or if it cannot check. On CLI 1.0.1 plain close discards changes; use `--if-saved` for a guarded close. Outside frozen Editor recovery, leave save or discard decisions to the user. When multiple agents share a copy, designate one operator through actual operation completion and evidence capture.

On CLI 1.4.0, `unity pipeline install` and `unity pipeline upgrade` also write the `unity-pipeline` skill into project-local agent folders by default. Pass `--no-skill` for package-only changes. Use `unity skill show` for lookup without installation.

## Upgrade from the wrapper-based package

Update project agent instructions or scripts that refer to removed Pi tools or slash commands. The new `/unity-open` is a user-facing shortcut, not a replacement for the former execution tools or launch settings. Use native CLI and Pipeline commands for execution, `unity_find_projects` for copy discovery, and native test results or reports instead of `pi-unity-tests-*.json`. The old launch and close settings no longer apply. See [0.17.0 changes](CHANGELOG.md#0170---2026-11-22) for the removal list and the [workflow skill](skills/unity-pipeline-workflows/SKILL.md) for replacements.

## Included skills

- [Unity CLI and Pipeline Workflows](skills/unity-pipeline-workflows/SKILL.md): targeting, lifecycle, compilation, testing, and shared-copy coordination.
- [Unity Debugging](skills/unity-debugging/SKILL.md): diagnose activation, prerequisites and observable behavior before diving into internals.
- [Interactive Play Mode Authoring](skills/unity-interactive-playmode-authoring/SKILL.md): distinguish temporary live tuning from durable source or asset changes.
- [Consulting Unity Documentation](skills/consulting-unity-documentation/SKILL.md): use `unity docs toc` to find pages, `--content` for API Markdown, and `unity docs cache` to check offline coverage. `pi-unity-docs` is optional for plugins and other gaps in Unity's coverage.

## Optional Pi integrations

With `pi-project-artifacts`, Unity fields such as Editor version, package list and render pipeline are available for indexing and validation of solution and memory artifacts. This optional integration registers per session and is not required for project discovery.

## Development

From this package root, run `npm ci`, `npm test`, and `npm pack --dry-run`. The manifest and lockfile pin Pi validation dependencies. Package tests do not start Unity.
