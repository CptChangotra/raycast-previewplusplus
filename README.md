# Preview++ for Raycast & Tinycast

Obsidian-inspired extension for [Raycast](https://www.raycast.com) and [Tinycast](https://tinycast.app) to quickly browse and open your **Preview++** workspaces, workspace groups (`Workspace >> Group`), and independent groups.

## Commands

| Command | Description |
| --- | --- |
| **Open Workspace or Group** | Unified searchable launcher for all Workspaces and Groups, with dropdown filtering and drill-down into each workspace's groups and open tabs. |
| **Open Workspace** | Browse and open saved Preview++ workspaces (`⏎` switches active window, `⌘⏎` opens a new window, `⌘⇧F` shows folder in Finder). |
| **Open Group** | Browse Workspace Groups and Independent Groups (`⏎` opens group, `⌘⏎` opens in a new window, `⌘O` opens parent workspace). |

## Requirements

- [Preview++](https://github.com/CptChangotra/PreviewPlusPlus) (`>= 0.2.1` or built from latest `main`, with `previewplusplus://` URL scheme and `ppp --workspace-id` / `--group-id` CLI support).
- Reads your local Preview++ state directly from:
  `~/Library/Application Support/PreviewPlusPlus/preview_plusplus.sqlite`

## Install in Tinycast (Zero-Dependency)

Pre-built Tinycast CommonJS bundles live in `tinycast-dist/`. To generate `dist/`, root command bundles (for Tinycast's **Install from Folder**), and install directly into Tinycast:

```zsh
./scripts/install-tinycast.sh
```

Or regenerate the build outputs (`tinycast-dist/`, `dist/`, and root `<command>.js` bundles) without installing:

```zsh
python3 scripts/build-tinycast.py
```

`install-tinycast.sh` copies `package.json`, `assets/`, and `tinycast-dist/*.js` into:

```text
~/Library/Application Support/com.abueammar.tinycast/extensions/previewplusplus
```

Restart or reload Tinycast to pick up the **Preview++** extension, or use **Install from Folder** on this repository folder (or `dist/`).

## Install / Develop in Raycast

Standard TypeScript + React sources live in `src/`.

```zsh
npm install
npm run dev
```

Or build for distribution:

```zsh
npm run build
```

## Preferences

- **Default Open Behavior**: Choose whether pressing `⏎` switches the active Preview++ window or always opens a new window (`⌘⏎` always opens in a new window).
