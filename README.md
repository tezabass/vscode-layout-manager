# Layout Manager

Layout Manager captures the current VS Code window layout (editor groups, sidebar/panel visibility, relevant sizes) and automatically restores the preferred arrangement when the window size changes.

## Features

1. **Automatic layout capture** – observes layout-affecting events and stores snapshots per window-size bucket.
2. **Automatic restore** – reapplies the closest matching snapshot when the window is resized.
3. **Manual commands** – capture, restore, or clear layouts via the Command Palette:
   - `Layout Manager: Restore Layout` – restore the last saved layout for the current window configuration
   - `Layout Manager: Capture Layout` – manually capture the current layout
   - `Layout Manager: Clear All Layouts` – delete all saved layout snapshots
4. **Structured logging** – emits messages through a dedicated output channel to help diagnose layout issues.

## Requirements

- Visual Studio Code `^1.110.0`
- Node.js 18+ for development/build tasks (matches VS Code recommended LTS)

## Extension Settings

The extension contributes the following settings under `layout-manager`:

| Setting | Type | Default | Description |
| --- | --- | --- | --- |
| `layout-manager.enable` | boolean | `true` | Globally toggles all capture and restore behavior. |
| `layout-manager.maxSnapshots` | integer (1–50) | `5` | Caps how many layout snapshots are remembered per window-size bucket. |
| `layout-manager.logLevel` | enum (`info`, `warn`, `error`) | `info` | Controls the verbosity of the Layout Manager output channel. |

## Known Issues

- Layout restore precision is limited by the VS Code command surface; exact pixel-perfect panel sizing is not guaranteed.
- Initial versions only log layout activity; user-facing commands will follow in later milestones of the roadmap.

## Release Notes

### 0.0.1

- Initial scaffolding with logging foundation and configuration schema.

## Development

```bash
npm install
npm run watch
# Press F5 in VS Code to launch the Extension Development Host
```

Run `npm run lint` and `npm test` before publishing via `vsce package` once features stabilize.
