# Screenshot

A Raycast extension that makes macOS screenshot capture available as direct, discoverable commands rather than a workflow users must memorize.

## Language

**Screenshot Command**:
The extension's single root Raycast command, from which a user chooses what to capture.
_Avoid_: capture command, mode command

**Capture Target**:
The screen content a user intends to capture: an area, a window, or the whole screen. The Screenshot Command lists those targets in that order, with Area initially selected.
_Avoid_: mode, option

**Result Shortcut**:
A visible keyboard shortcut on a selected Capture Target that determines where its screenshot result goes. Enter invokes the Default Result; ⌘ Enter invokes the other available result.
_Avoid_: action, destination option

**Default Result**:
The user-selected, changeable result for Enter on every Capture Target. The available results are Clipboard and Save.
_Avoid_: primary action, default destination

**Save Folder**:
The persistent, changeable user-configured folder where the Save result writes timestamp-named screenshot files. Raycast requires it during initial setup before the Screenshot Command opens.
_Avoid_: desktop, output path

**Screenshot Format**:
The user-selected Raycast preference for the file format used by the Save result. PNG is the default; JPEG is the alternative.
_Avoid_: image type

**Capture Completion**:
The end of a successful capture, when the entire Raycast window is hidden and the selected result is available. It shows a subtle success confirmation; a failed capture instead shows a brief error.
_Avoid_: return to root, confirmation screen
