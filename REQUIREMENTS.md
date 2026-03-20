# Layout Manager - Functional Specification

The document captures the high-level capabilities of the Layout Manager VS Code extension.

## Layout Capture
- The extension shall monitor editor layout changes relevant to window size (editor groups, sidebar, panel configuration).
- It shall record each layout snapshot together with the corresponding window-size bucket.
- A configurable maximum number of snapshots shall be retained per bucket, discarding the oldest when the limit is exceeded.

## Layout Restore
- The extension shall detect when the VS Code window size changes significantly.
- It shall restore the layout corresponding to the closest matching size bucket.
- Users shall be able to trigger layout capture or restore manually through commands (future milestone).

## Configuration & Logging
- Users shall be able to enable or disable the extension globally via `layout-manager.enable`.
- Users shall be able to adjust the maximum number of stored snapshots (`layout-manager.maxSnapshots`).
- Users shall be able to control the log verbosity using `layout-manager.logLevel`.
- The extension shall provide a dedicated output channel for diagnostics.

## Non-Functional Requirements
- The extension shall target VS Code version `^1.110.0`.
- The extension shall store state using VS Code's provided persistence mechanisms (globalState/workspaceState).
- Logging shall avoid excessive noise by honoring the configured log level.
