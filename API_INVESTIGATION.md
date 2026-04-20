# VS Code API Investigation for Layout Capture

## Original Requirement

The Layout Manager extension shall save editor layouts (editor groups, panels, sidebar, sizes) **per window size** and restore them when the window size changes.

Example: When the user resizes the window from 1920x1080 to 1280x720, the extension should restore the layout that was previously saved for that specific window size.

## Available VS Code APIs

### Editor Groups
- `vscode.window.tabGroups` - Represents the grid widget within the main editor area
  - Provides access to `TabGroup[]` with properties:
    - `viewColumn` - The column position (ViewColumn enum)
    - `isActive` - Whether the group is active
    - `tabs` - Array of tabs in the group
    - `activeTab` - The currently active tab
- `vscode.window.visibleTextEditors` - Array of currently visible text editors
- Event: `vscode.window.onDidChangeTabGroups` - Fires when tab groups change

### Window State
- `vscode.window.state` - Represents window state
  - Properties: `focused` (boolean), `active` (boolean)
- Event: `vscode.window.onDidChangeWindowState` - Fires when window focus/activity changes

## Critical Gap: No Window Dimensions API

**Problem:** VS Code does **not** provide an API to obtain the current window dimensions (width/height in pixels).

- GitHub Issue: [microsoft/vscode#195406](https://github.com/microsoft/vscode/issues/195406) - Request for window size API
- The `vscode.window.state` only provides `focused` and `active` booleans, not dimensions
- No event fires when the window is resized (only when focus/activity changes)

This means the original requirement (save layouts per window size) **cannot be implemented directly** with the current VS Code API.

## Additional Gaps

### Panel Position
- **No direct API** to get current panel position (bottom/left/right)
- Workaround: Read from `workbench.panel.defaultLocation` setting
- Cannot reliably determine if panel is currently visible via API

### Sidebar Visibility/Position
- **No direct API** to get sidebar visibility or position
- Workaround: Read from `workbench.sideBar.visible` setting
- Cannot reliably determine if sidebar is currently visible via API

### Editor Group Proportions
- **No direct API** to get exact pixel proportions/sizes of editor groups
- `viewColumn` only provides column index, not relative sizes
- Cannot restore exact group proportions, only column arrangement

## Possible Solutions

### Option 1: Polling with Electron Integration
- Access Electron's BrowserWindow API to get actual dimensions
- Requires deep integration with VS Code's internal APIs
- High complexity, may break on VS Code updates
- Not recommended for stable extension

### Option 2: User-Defined Size Profiles
- User manually defines "profiles" (e.g., "small", "medium", "large")
- User manually switches between profiles via commands
- Does not automatically detect window size changes
- Requires user to remember to switch profiles

### Option 3: Simplified Bucketing (Not Recommended)
- Use editor group count and split direction as proxy for "window size"
- Does NOT capture actual window size changes
- Only triggers when editor configuration changes
- **Does not fulfill the original requirement**

### Option 4: Defer Until VS Code Provides API
- Wait for Microsoft to add window dimension API
- Monitor GitHub issue #195406
- Cannot implement the feature until API is available

### Option 5: Alternative Approach - Layout Presets
- Instead of window-size-based, provide manual layout presets
- User saves named layouts and manually restores them
- Does not require window size detection
- Different from original requirement but feasible

## Recommendation

The original requirement (window-size-based automatic layout restoration) **cannot be implemented** with the current VS Code API. The extension must either:

1. **Wait** for VS Code to add window dimension API
2. **Change the requirement** to a different approach (e.g., manual presets, user-defined profiles)

No implementation should proceed until a feasible approach is agreed upon.
