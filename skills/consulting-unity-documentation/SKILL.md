---
name: consulting-unity-documentation
description: Find version-matched Unity Editor, Scripting API, CLI, Pipeline, and package documentation with Unity CLI and official Markdown indexes. Use supplemental docsets for plugins and coverage gaps.
---

# Consulting Unity Documentation

For project questions, read the exact copy's `ProjectSettings/ProjectVersion.txt`. For packages, check `Packages/packages-lock.json` or the embedded package's `package.json`. Run from that project root or specify `--editor-version <editor-version>` for Editor docs. Check warnings, resolved version and Markdown frontmatter. Cite the actual page and version; label any fallback. Outside a project CLI 1.4.0 defaults to the newest released docs. A version line is not exact patch evidence.

## Look up a page without opening a browser

- **Known API:** `unity --non-interactive docs GameObject --content` prints Markdown. Use `--json` with `--url` instead of `--content` for a locator; check that it resolved to a page rather than search results.
- **Unknown API or manual topic:** filter the CLI's `path` and `url` rows locally. Do not load the entire table into context. For example, from the project root:

  ```sh
  unity --non-interactive --format tsv docs toc | rg -i -m 8 '^unityengine/gameobject\b'
  unity --non-interactive --format tsv docs toc --manual | rg -i -m 8 'coroutine'
  ```

  Pass a matching API path to `unity --non-interactive docs unityengine/gameobject --content`. For API or manual pages, `docs toc` with `--format ndjson` or `--json` provides `markdownUrl` to read and `url` (HTML) to cite. CLI 1.4.0 `docs --url` also provides `markdownUrl` for supported pages, not search results or package manuals. If absent, check the HTML alternate link. `docs --manual` does not resolve topic names to Markdown.
- **CLI or official package:** use `unity --non-interactive docs --cli use-unity-cli --content` or `unity --non-interactive docs --package com.unity.inputsystem --content`. For command syntax, installed help and the exact project's [live Pipeline catalog](../unity-pipeline-workflows/references/native-cli-fleet.md) outrank rolling web docs.

## Missing pages and offline use

- If an index fails or doesn't cover the topic, use [Unity's official agent index](https://docs.unity.com/llms.txt) and the relevant product index ([Editor](https://docs.unity.com/en-us/engine/llms.txt), [CLI](https://docs.unity.com/en-us/unity-cli/llms.txt)). Prefer matching official HTML to mismatched Markdown. Don't guess URL transformations.
- `unity --non-interactive --json docs cache` lists cached versions, sections and page counts, not proof of complete coverage. Avoid `--online` for cached lookups. Only on request, use `unity docs cache add` for the entire manual (can take minutes) or add `--api` to include the much larger Scripting API. Never clear a cache without authorization.
- For plugins, assets or other gaps in Unity's coverage, consult the publisher's docs or an existing, explicitly scoped `pi-unity-docs` docset. Don't configure or build a supplemental index unless requested.
