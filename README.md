# Preview++ for Tinycast

Extension for [Tinycast](https://tinycast.app) to search and open your **Preview++** workspaces, workspace groups (`Workspace >> Group`), and independent groups.

## Requirements

- **macOS**
- **[Preview++](https://github.com/CptChangotra/PreviewPlusPlus)** (`>= 0.2.1`) installed locally, with `previewplusplus://` URL scheme and `ppp --workspace-id` / `--group-id` CLI support.
- Reads local Preview++ state from:
  `~/Library/Application Support/PreviewPlusPlus/preview_plusplus.sqlite`

## Commands

| Command                     | Description                                                                                                                                                                                              |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Open Workspace or Group** | Unified searchable launcher across all Workspaces, Workspace Groups, and Independent Groups, with a type filter dropdown and drill-down into each workspace's groups and saved open tabs.                |
| **Open Workspace**          | Browse and open saved Preview++ workspaces (`⏎` opens workspace, `⌘⏎` opens in a new window, `⌘⇧C` copies folder path, `⌘R` refreshes).                                                                  |
| **Open Group**              | Browse Workspace Groups (`Workspace >> Group`) and Independent Groups, with a scope filter dropdown (`All Groups`, `Workspace Groups`, `Independent Groups`) and quick **Open Parent Workspace** (`⌘O`). |

## Install on Tinycast (Zero-Dependency)

Tinycast runs this extension with **no Node.js or npm installation required** using the prebuilt CommonJS bundles in `tinycast-dist/`.

### Option 1: Install Script (Recommended)

```zsh
./scripts/install-tinycast.sh
```

This builds the command bundles and installs `package.json`, `assets/`, and `tinycast-dist/*.js` into:

```text
~/Library/Application Support/com.abueammar.tinycast/extensions/previewplusplus
```

Restart or reload Tinycast to pick up **Preview++**.

### Option 2: Tinycast UI ("Install from Folder")

If you prefer installing via Tinycast's **Settings → Extensions → + → Install from Folder**:

1. Generate the local build bundles (writes `open-workspace-or-group.js`, `open-workspace.js`, and `open-group.js` into `tinycast-dist/`, `dist/`, and the repository root):

   ```zsh
   python3 scripts/build-tinycast.py
   ```

2. In Tinycast, choose **Install from Folder** and select either the repository root folder or `dist/`.

## Preferences

- **Default Open Behavior**: Choose whether pressing `⏎` switches the active Preview++ window (**Switch Active Window**, default) or opens a new window (**Always Open New Window**). Pressing `⌘⏎` always opens in a new window.

## How It Works

1. **Database reads**: Queries `preview_plusplus.sqlite` read-only via `/usr/bin/sqlite3 -readonly -json` with a short lock timeout, automatically falling back to a temporary snapshot copy if Preview++ holds an exclusive lock (`SQLITE_BUSY`).
2. **Launching targets**: Invokes the `ppp` CLI (`--workspace-id` / `--group-id`) when available, falling back to `previewplusplus://open-workspace?...` / `previewplusplus://open-group?...` deep links.
