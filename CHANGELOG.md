# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project follows semantic versioning for public package releases.

## Unreleased

## 0.18.2 - 2026-12-19

### Changed

- Open the intended project and reconnect after transient stalls without an extra permission request when the task requires a live Editor.

- Allow one automatic restart during requested live Editor work, including forced closure of a confirmed frozen Editor when save state is unverifiable. Report possible loss of unsaved work and live state.

## 0.18.1 - 2026-12-18

### Changed

- Updated native workflows for Unity CLI 1.4.0: guarded close, dialog and timeout handling, exact-copy targeting, and Pipeline operation waits with polling for older Editors.
- Documented project-local Pipeline skill writes and opt-out, installation-free `create-ui` lookup, and Markdown documentation links.

## 0.18.0 - 2026-12-13

### Changed

- Removed the optional `pi-file-discovery` filter. Existing installations of that package no longer receive automatic Unity generated-directory exclusions. For source searches, scope to `Assets` or `Packages`.

## 0.17.2 - 2026-12-11

### Fixed

- Use the Unity CLI manual index and the page's Markdown link instead of requesting manual Markdown by topic name.

### Changed

- Find API pages and check offline coverage with Unity CLI. Reserve supplemental docsets for plugins and other gaps in Unity's documentation.
- Validate against Pi 1.10.0.

## 0.17.1 - 2026-11-23

### Fixed

- Restore `/unity-open` as a project picker for the current workspace and nearby copies, with a Tab switch between Normal and Automated Editor launch. Unity CLI handles the launch.

## 0.17.0 - 2026-11-22

### Added

- `unity_find_projects` lists bounded, canonical project-copy candidates without launching or selecting an Editor.
- Document how to find and read Unity-maintained Agent Skills on demand without installing or bundling the catalog.

### Changed

- Validate against Pi 1.6.0.
- Use native Unity CLI and the live Pipeline catalog for lifecycle, compilation, testing, inspection, and other operations. Keep guidance for multi-copy coordination, testing, graphics, debugging, and live authoring.
- Prefer official Unity versioned docs and agent indexes, with supplemental docsets and offline caches as optional routes.

### Removed

- Retire `/unity-open`, `/unity-playmode-exit`, and the former execution, status, information, asset, Cloud, test artifact, and guidance-audit tools. Use `unity open`, `status`, `close`, `recompile`, `test`, and advertised commands directly. The package no longer probes Unity CLI on startup, falls back to direct Editor execution, closes Editors for batchmode, takes launch mutexes, or writes normalized `pi-unity-tests-*.json` reports. Retain native reports when evidence is needed.

## 0.16.7 - 2026-11-09

### Changed

- Make native Unity CLI/Pipeline use the normal documented route; retain existing tools as optional adapters with their own scoped guarantees.
- Add explicit project/role guidance for same-copy fleets: one Editor-changing operator through real completion and result capture, with async test, detached-job, reload and timeout caveats.
- Align guidance-audit migration profiles/templates with native-first workflows without changing execution, registrations or locking behavior.

## 0.16.6 - 2026-11-09

### Fixed

- Restore connected workflows with Unity CLI beta.17 discovery, complete listings, grouped command names and explicit machine-readable results. Retain existing flat Pipeline commands when the exact project advertises them, without upgrading the project package.
- Preserve current dialog, Safe Mode and busy failures as blocking uncertainty; reject incomplete or malformed command evidence without retrying or launching another Editor.
- Forward current test/script arguments and verified eval timeout units correctly, keeping handler overrides separate from the host deadline. Protect grouped eval code from being interpreted as command flags.
- Accept current official documentation URLs and report requested/resolved versions, fallback warnings and unversioned searches accurately.
- Use current Cloud listing arguments and canonical result identities while retaining partial, paging and output-truncation evidence.
- Use the current asset project-path option and validate operation-specific result identities.

## 0.16.5 - 2026-11-02

### Changed

- Updated for Pi 1.5.0.
- Expand hints and project selection follow your configured keybindings. The project picker now shows that Pi is waiting for input.

### Fixed

- Keep noisy batchmode and isolated test runs running instead of terminating them when console output exceeds the capture limit. Omitted console output is reported; native logs and final reports remain available.
- Reject incomplete command output rather than parsing it as a successful JSON response.
- Fix asset-tool parameter typings for SDK consumers.

## 0.16.4 - 2026-10-20

### Changed

- Validate against exact Pi 1.3.0 development dependencies; retain manifest-derived installed-version checks.

### Fixed

- Preserve validated reported terminal Pipeline test counts in non-passing artifacts and compact summaries, without inferring counts from bounded records or treating cancellation and runner errors as success. Withhold aggregates that contradict retained skipped/inconclusive records, including an absent non-passing bucket.
- Distinguish render-dependent Game View prerequisites from Play Unfocused policy and require authorization before changing Editor state. Clarify that eval host deadlines do not extend dispatcher waits or justify retrying uncertain mutations.

## 0.16.3 - 2026-10-13

- Align optional integration owner diagnostics with the final package release version.

- Refresh exact Pi development dependencies to stable 1.2.0; derive validation expectations from package.json and retain strict installed-version checks.

## 0.16.2 - 2026-10-08

### Changed

- Align development dependencies, deterministic validation, and the guidance eval baseline with stable Pi 1.1.0.

### Fixed

- Observe bounded Unity CLI GUI launch completion/failure instead of immediate launch success, including redacted refusal diagnostics and timeout/cancellation uncertainty without killing an Editor, retrying, falling back, or upgrading. Keep CLI and Editor PIDs distinct.

- Canonicalize asset-package and optional-integration test fixture roots so validation works with macOS temporary-directory aliases and Windows short paths.
- Surface beta.13 blocked-dialog status with bounded, redacted exact-copy dialog details and manual-resolution guidance; preserve positive process evidence and fail closed on malformed or unidentified status without dismissal, retry, or launch.

- Share credential redaction across tool text/details/progress, diagnostics, local log excerpts, and durable normalized test evidence before truncation, including quoted and camelCase token flags and Android signing passwords. Original logs and test outcome classification remain unchanged.

## 0.16.1 - 2026-09-29

### Fixed

- Report the current package version in optional artifact-profile and file-discovery integration ownership diagnostics, with regression coverage.
- Align package validation's local tsx assertion with the updated development dependency.

### Changed

- Publish stable GitHub releases automatically through trusted npm publishing, with immutable tag-source checks and main-dispatch recovery.
- Refresh tsx and Node 22 development types; clarify native error support without changing outcome classification.
- Align development and deterministic validation with Pi 0.99.1. Use the host-provided TypeBox peer instead of a production copy.

## 0.16.0 - 2026-09-28

### Fixed

- Fail closed on nonzero or killed Unity CLI processes across the new information, Cloud inventory, and asset tools, and reject non-Unity documentation hosts.
- Keep asset package mock tests independent of installed Unity CLI and external tar.

### Added

- Add bounded CLI information/documentation URL, authenticated read-only Cloud inventory, and guarded Unity package inspection/import/export tools.
- Report effective inherited test timeout/coverage provenance where available; normalize isolated NUnit and JSON-only retry outcomes, and support native batchmode log path/tail controls.

### Changed

- Align Pi development validation dependencies and guidance eval baseline with stable 0.87.1. Keep connected Pipeline recompile as the default; native replacement awaits identity, Play Mode, and JSON evidence.

## 0.15.2 - 2026-09-21

### Fixed

- Migrate the native registration test harness from removed `shouldStopAfterTurn` to Pi 0.87.0's `finishTurn` hook.

### Changed

- Update Pi development dependencies, lockfile, and the guidance skill eval baseline to 0.87.0.

## 0.15.1 - 2026-09-20

### Changed

- Update direct Pi development dependencies to 0.86.1 and require that exact local coding-agent version for the active guidance eval. Peer compatibility remains host-managed.

## 0.15.0 - 2026-09-15

### Fixed

- Correct Node directory-entry and child-process types, restore contextual typing for frozen optional integration contracts, and include the required details field in Pi progress updates.
- Add a pinned strict production-source type check that runs before the test suite.
- Preserve exact JSON values and raw evidence in expanded results, and prioritize failed/error test diagnostics before skipped records.

### Changed

- Use compact Unity action headers and consistent result summaries inside Pi's existing tool boxes. Expanded results include project identity, highlighted eval code, formatted JSON, evidence, and artifact paths.
- Show unified test counts, duration, route, failures, and uncertainty while collapsed; distinguish artifact inspection success from test outcomes and correct run-script and test labels.
- Add an offline tool presentation preview and renderer checks for narrow terminals, redaction, and failure visibility.

## 0.14.0 - 2026-09-14

### Fixed

- Preserve durable normalized connected-test evidence for terminal failed, cancelled, runner-error, and incomplete Pipeline results without replaying dispatch, overriding active Pipeline state from partial records, or misreporting inconsistent counts/records as passing.
- Select one primary latest normalized result and only its validated project-contained backend links when inspecting historical artifacts, including canonical contained aliases.
- Forward optional `unity_pipeline_eval.handlerTimeoutMilliseconds` only when the exact reachable Pipeline descriptor confirms raw argv support and the documented `code`/`timeout` signature. Preserve `timeoutSeconds` as the separate host/CLI wait; a dispatcher expiry cannot cancel eval code already started on Unity's main thread, so effects remain uncertain and are never retried or rerouted.
- Treat Pipeline 0.7's explicit `compilationFailed: true` response as a failed recompile even when its status is `up_to_date` or `completed` and no compiler-error array is present.

## 0.13.0 - 2026-09-10

### Added

- Added advertised `get_runtime_pipeline_settings` inspection and the bounded `unity_pipeline_run_script` tool for Pipeline 0.6 ephemeral in-memory compilation/execution of one existing project C# file. Hotpatch is intentionally out of scope.

### Fixed

- Preserve bounded Unity CLI discovery warnings/info and treat warning-bearing discovery as uncertainty rather than a confirmed absent Pipeline or launch-safe signal. Force human CLI version formatting so inherited `UNITY_FORMAT` cannot corrupt version discovery.
- Accept Pipeline 0.6 compact response envelopes and warnings without treating warnings as compiler errors. Surface ambiguous busy responses rather than blindly redispatching commands that may be blocked by a modal dialog.

## 0.12.1 - 2026-09-10

### Security

- Update the development/test Pi baseline to 0.85.1 and refresh the lockfile to resolve patched `brace-expansion` 5.0.9 and `undici` 8.9.0. Consumer-managed Pi hosts must be updated separately; peer compatibility ranges are unchanged.

### Fixed

- Compare existing Windows project aliases by canonical filesystem path, preventing connected project discovery from treating short paths or junction aliases as a different closed project.
- Preserve bounded, redacted CLI stdout/stderr on failed Pipeline inspections and evals, including actionable package-version errors; retain native failure, timeout uncertainty and single-dispatch behavior.
- Clarify connected single-selector arguments and pre-dispatch rejection recipes; document serial independent-fixture calls with stop-on-uncertainty boundaries, backed by offline registered-tool contract tests (not model-planning or live-Editor evidence).
- Validate normalized JSON test artifacts as standalone inspection evidence, separate inspection success from test outcome, and reject missing explicit paths or conflicting artifacts without substituting unrelated latest logs.
- Mark rejected Pipeline eval and inspection as native Pi tool failures while retaining structured diagnostics and uncertain post-dispatch effects, without retry or fallback.
- Reject contradictory combined XML counters and test-record evidence during artifact inspection, including self-closing failures and records beyond the display limit; keep skipped and inconclusive counters distinct and preserve valid partial records.

## 0.12.0 - 2026-08-27

### Changed
- Made Unity CLI authoritative for ordinary project launches: `open`, `run`, and `test` now rely on the selected project without passing an Editor-version override; direct executable launch remains an exact-version fallback.

### Fixed

- Kept isolated Unity CLI test results discoverable for JSON-only reports by always writing the native NUnit evidence to the project's `Logs` directory.
- Made direct Unity Editor fallback selection project-version-driven by probing only exact-version standard installations without Editor-path overrides.

### Removed

- Removed the `UNITY_EDITOR_PATH`, `UNITY_PATH`, and `unityEditorPath` Editor-selection overrides.

## [0.11.0] - 2026-08-26

### Added

- Added unified `unity_run_tests`, which routes compatible exact-copy connected runs through Pipeline and closed-project runs through `unity test`, with durable normalized JSON evidence.
- Added normalized outcomes for passes, flaky passes, test failures, empty selections, run errors, timeouts, cancellation, and uncertain evidence.
- Added isolated Unity CLI support for retries, rerunning failures, deterministic sharding, NUnit/JUnit reports, and coverage controls.

### Changed

- Connected Pipeline tests now preserve complete bounded result evidence in durable normalized JSON while keeping routine tool output compact.
- Isolated tests now prefer the Unity CLI `unity test` workflow and reconcile retry sidecars and derived rerun/shard reports.

### Removed

- Removed the public `unity_pipeline_run_tests` and `unity_run_test_batch` registrations; `unity_launch_batchmode` remains a non-test escape hatch.

## [0.10.0] - 2026-08-14

### Changed

- Added a configurable 1–86,400-second timeout to `unity_pipeline_eval`, forwarding it to both Unity CLI and the host process.
- Handle Pipeline 0.5's explicitly rejected initial-settling `Server Busy` envelopes with bounded retries for connected recompiles and tests, while preserving no-retry handling for ambiguous responses.

## [0.9.3] - 2026-08-10

### Added

- Added an optional `automated` parameter to `unity_open_editor`, forwarding Unity Editor's `-automated` flag through both Unity CLI and direct Editor launch paths.

## [0.9.2] - 2026-08-08

### Changed

- Allow connected Pipeline tools to exit Play Mode by default when required, while retaining session-scoped opt-out control and verified lifecycle transitions.

## [0.9.1] - 2026-08-05

### Added

- Added a manual-dispatch GitHub Actions workflow for npm OIDC trusted publishing with exact version/commit reconciliation and provenance.

### Fixed

- Canonicalized Pipeline registration test fixture paths so Windows validation uses the same exact project identity as the runtime.
- Made npm release preflight distinguish an unpublished version's nonzero registry response from published version metadata before reconciling `gitHead`.

## [0.9.0] - 2026-08-04

### Added

- Added `unity_pipeline_recompile` and `unity_pipeline_run_tests` for exact-copy connected compilation and focused tests with lifecycle guards, bounded polling, identity checks, and compact terminal evidence.
- Added `unity_pipeline_eval` for bounded project-specific C# evaluation and `unity_pipeline_inspect` for package-owned structured Pipeline inspections.
- Added the `unity-interactive-playmode-authoring` skill for temporary live runtime tuning followed by deliberate persistence of accepted values.
- Added the `unity-debugging` skill for evidence-first diagnosis of Unity Editor, runtime, package, asset, lifecycle, callback, and feature-activation problems.
- Added an optional schema-open Unity artifact profile for solution and memory Markdown with optional `engine`, `unity_version`, `unity_packages`, `render_pipeline`, and `platforms` metadata.
- Added an optional Unity file-discovery filter that recommends excluding generated directories for broad roots while preserving explicit searches inside generated roots.

### Changed

- Replaced `unity-connected-workflows` with `unity-pipeline-workflows`, routing connected operations through typed tools and documenting safe PlayMode lifecycle, cancellation, timeout, test-evidence, and Game View focus behavior.
- Tightened Unity test evidence so zero-test, unknown-total, malformed, missing-result, and failing runs are never reported as passing.
- Made project-artifacts and file-discovery composition optional through their public capability contracts and global registry rendezvous, allowing independently installed Pi packages to compose without sibling paths or shared module roots.
- Updated optional integration metadata to use `@aefree/pi-project-artifacts` and `@aefree/pi-file-discovery` as optional peers, while classifying the statically imported `typebox` as a runtime dependency.
- Updated package validation to Node.js 22.19 or later with a registry-clean lockfile, local `tsx`, reproducible `npm ci` workflows, and a consumer-focused npm archive.

### Removed

- Removed the `capturing-screenshots-unity` skill and its bundled capture assets; graphics-required launches remain available through the explicit `useGraphics` controls.
- Retired the workflow-guidance contributor and intermediate migration/capture surfaces; reusable procedures now remain in their owning skills, and optional integrations contribute metadata without selecting schemas or rewriting project documents.

### Fixed

- Made multi-integration registration transactional so failures roll back every earlier registration for that session scope.
- Fixed clean-install tests to exercise optional integrations through installed package contracts rather than sibling repository source paths.
- Fixed macOS guidance-audit path handling, cross-platform line-ending assertions, and cancellation propagation through connected capability and process operations.

## [0.8.2] - 2026-07-24

### Changed

- Marked Pi-bundled core dependencies as optional peers so Pi git installs do not create redundant per-package `node_modules` directories.

## [0.8.1] - 2026-07-23

### Changed

- Clarified test routing across tool prompts, README guidance, and the batchmode skill: an already-open exact project copy with reachable `run_tests`/`test_status` Pipeline commands should run connected tests without closing the Editor; batchmode is reserved for deliberately isolated/report-producing cases.
- Documented that an asynchronous connected `run_tests` initiation may report zero tests while still running and that zero-test validation belongs to terminal `test_status` results.
- Strengthened Unity guidance migration scope handling so nested-workspace audits include inherited instructions by default or explicitly disclose excluded ancestor candidates, while keeping ancestor edits authorization-gated.
- Added a behavioral regression case for auditing inherited coordination-root guidance without editing it.

### Fixed

- Instruct migration agents to preserve clear known-safe prohibitions and report likely heuristic defects instead of weakening wording merely to obtain a zero-finding audit.
- Recognize prohibitions placed between `-runTests` and `-quit`, such as “`-runTests` commands must not include `-quit`,” instead of reporting them as unsafe commands.

## [0.8.0] - 2026-07-23

### Added

- Added Unity CLI and Pipeline capability reporting to `unity_project_status`, including exact-project-copy instance matching, locally declared package versions, and live advertised command discovery.
- Added the read-only `unity_guidance_audit` tool plus an `auditing-unity-agent-guidance` skill, migration policy, detection catalog, and mixed-harness template for modernizing AGENTS.md, CLAUDE.md, Copilot, and Cursor Unity workflows.
- Added `unity-connected-workflows` guidance for exact-copy Pipeline recompilation and focused asynchronous tests, including nested JSON, domain reload, zero-test, and artifact limitations.
- Added an isolated behavioral eval for `auditing-unity-agent-guidance` with 12 real-problem-derived positive/negative prompts, deterministic outcome checks, skill-versus-baseline runs, repeat trials, and efficiency evidence. Eval fixtures and reports stay in OS-temporary directories by default, with defense-in-depth ignores for explicitly persisted reports.
- Documented the observed Pipeline startup side effect that persists `Application.runInBackground = true` into `ProjectSettings/ProjectSettings.asset`.

### Changed

- Reframed `unity-batchmode-tests` as the isolated/report-producing route instead of the default for an already-open reachable Pipeline Editor, and prefer the standalone `unity test` command over forwarding `-runTests` through `unity run`.
- Expanded guidance auditing to detect unconditional lockfile deletion, arbitrary PID termination, manifest-only Pipeline reachability assumptions, and unbounded command/test discovery.

### Fixed

- Parse the current Unity CLI's nested `pipelineServer.isReachable` and `pipelineServer.apiUrl` fields so unreachable instances do not trigger command discovery.
- Updated guarded graceful Editor exit to use the current `unity command eval` surface and attempt it only when the exact running project advertises `eval` and the discovered Editor/Pipeline process identity remains unchanged immediately before dispatch. Shutdown now waits for the configured graceful timeout and accepts a nonzero CLI response only when process verification confirms the Editor exited, since the Pipeline server can disconnect before returning a valid response.
- Propagated cancellation through capability probes and multi-process termination so cancellation prevents later lifecycle actions.

## [0.7.1] - 2026-07-10

### Changed

- Migrated Pi extension imports and peer dependencies to the `@earendil-works` package scope.

### Fixed

- Recognize Windows-style absolute Unity project paths with Windows path semantics when status output is validated on another operating system.

## [0.7.0] - 2026-07-09

### Added

- Added `unity_run_test_batch` for one-platform Unity Test Framework batches with normalized filter/category arrays, collision-safe absolute XML/log paths under project `Logs`, and the existing guarded Unity launcher on Windows and macOS.
- Added Windows CI alongside the existing macOS package validation workflow.

### Changed

- Added Unity validation scope and stop guidance so explicit PlayMode skips are honored, compile/EditMode and optional PlayMode evidence are distinguished, and unchanged infrastructure failures are inspected once using exact current-run artifact paths rather than retried in launch loops.
- Refactored generic batchmode and test-batch execution through one project-mutex, process-authorization, lockfile, launcher, and artifact-reporting path; cancellation now stops before forced-close fallback, while any completed closure is journaled into subsequent errors.

### Fixed

- Prevent Unity Test Framework runs with zero executed tests or requested but missing/unparseable result XML from being labeled passed, and make artifact inspection fail clearly when no requested evidence is available.
- Keep raw Unity XML/log/stdout/stderr evidence on disk instead of duplicating unbounded content into session details; retain paths, byte counts, parsed results, and bounded excerpts.
- Signal failed Unity batches and failed artifact inspections through thrown tool errors instead of unsupported `isError` return fields.

## [0.6.0] - 2026-07-09

### Changed

- Hardened same-project Unity process matching to parse only exact `-projectPath` arguments, use platform-correct path identity, and avoid treating unrelated Unity CLI status fields as project paths.
- Revalidate the Unity executable, project argument, PID, and command line immediately before guarded OS-level termination so recycled PIDs are skipped.
- Added macOS CI coverage for tests and package validation.
- Updated `unity_launch_batchmode` to add `-nographics` by default, with an explicit `useGraphics` opt-in for screenshots, visual capture, render checks, or graphics-dependent PlayMode tests.
- Updated Unity batchmode skill and README guidance to steer agents toward no-graphics validation unless the requested work requires graphics.

## [0.5.0] - 2026-06-28

### Added

- Added `piUnity.allowCloseRunningUnityProcess` settings support so `unity_launch_batchmode` can close same-project blocking Unity processes only when explicitly enabled and requested with `closeBlockingUnityProcess`.
- Added `piUnity.closeRunningUnityProcessOnlyForTests` and `piUnity.closeRunningUnityProcessTimeoutMs` safeguards for constrained Unity process closure.

### Changed

- Updated guarded process closing to request graceful Editor exit through `unity eval 'UnityEditor.EditorApplication.Exit(0);'` before falling back to OS-level process termination.
- Updated guarded process closing to clean up the exact resolved project's stale `Temp/UnityLockfile` only when pi-unity closed the matching Unity process in the same batchmode call and verifies no matching process remains.
- Updated Windows process termination to retry `taskkill` with `/F` only when Windows reports that force is required.
- Updated `unity_project_status`, README, and batchmode skill guidance to surface the new guarded process-closing settings.
- Updated the interactive Unity project picker so up/down navigation wraps between the first and last workspace options.

## [0.4.0] - 2026-06-27

### Added

- Added `unity_inspect_artifacts` to summarize existing Unity Test Framework XML results and Unity logs without launching Unity.

### Changed

- Updated Unity batchmode skill guidance to prefer `unity_inspect_artifacts` over ad hoc shell parsing after Unity failures.

## [0.3.0] - 2026-06-27

### Added

- Added `unity_project_status` to inspect Unity native lockfile state, Unity CLI status, and running project processes without launching Unity.

### Changed

- In Unity CLI launcher mode, `unity_launch_batchmode` now delegates stale native `Temp/UnityLockfile` handling to `unity run` after verifying no running project process is active, while keeping direct Editor executable launches blocked by native lockfiles.
- Tightened screenshot skill guidance so agents load it only when screenshot evidence is requested or required by project/review workflow.

## [0.2.0] - 2026-06-16

### Added

- Added Unity CLI integration so `unity_open_editor` prefers `unity open` and `unity_launch_batchmode` prefers `unity run` when the installed `unity` command is available.
- Added Unity CLI status parsing for safer same-project busy checks before launching GUI or batchmode Unity.
- Added `UNITY_CLI_PATH` support for overriding the Unity CLI executable.
- Added `launcher` selection (`auto`, `unity-cli`, `editor-executable`) so workflows can bypass Unity CLI when forwarded arguments differ from direct Editor executable behavior.
- Added Unity CLI argument normalization that strips direct-Editor flags managed by `unity run` (`-batchmode`, `-projectPath`, `-quit`) before forwarding user args.
- Added unit coverage for Unity CLI command construction, forwarded-argument normalization, and status parsing.

### Changed

- Kept direct Unity Editor executable launch as a fallback when Unity CLI is unavailable or cannot resolve the environment.
- Updated Unity batchmode skill and README guidance to document the Unity CLI preferred path and fallback behavior.

## [0.1.0] - 2026-04-27

### Added

- Initial Pi Unity package with Unity Editor GUI launch, batchmode execution, Unity Test Framework summary parsing, project discovery, single-project process safeguards, and screenshot workflow guidance.
