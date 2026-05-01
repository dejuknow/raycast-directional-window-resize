# Directional Window Resize

Grow or shrink the focused window from a single edge — left or right — without moving the opposite edge. Built for ultrawide monitors where Raycast's built-in "Make Larger" / "Make Smaller" feels too coarse because they resize symmetrically in all directions.

If you tile your ultrawide into columns (with BentoBox, Rectangle, Magnet, or similar) and just want to nudge one edge of the focused window, this extension gives you four hotkey-friendly commands to do exactly that.

## Commands

- **Extend Left Edge**: Grow the focused window leftward. Right edge stays put.
- **Extend Right Edge**: Grow the focused window rightward. Left edge stays put.
- **Retract Left Edge**: Shrink the focused window from the left. Right edge stays put.
- **Retract Right Edge**: Shrink the focused window from the right. Left edge stays put.

Each command is `no-view`, so binding a hotkey to it gives you a single-keystroke resize.

## Setup

1. Install the extension (or run `npm run dev` to load it locally).
2. Grant Raycast Accessibility access when prompted: **System Settings → Privacy & Security → Accessibility → Raycast**.
3. In **Raycast Settings → Extensions → Directional Window Resize**, assign a hotkey to each of the four commands.

A natural keymap that pairs with Raycast's defaults:

| Command | Suggested hotkey |
| --- | --- |
| Extend Left Edge | `⌃⌥←` |
| Extend Right Edge | `⌃⌥→` |
| Retract Left Edge | `⌃⌥⇧←` |
| Retract Right Edge | `⌃⌥⇧→` |

## Preferences

| Preference | Default | Description |
| --- | --- | --- |
| **Step Size** | `100` | Pixels to grow or shrink per invocation. Bump this up (300–500) for ultrawide monitors. |
| **Minimum Width** | `200` | Stops retract commands from shrinking the window below this width. |

## How It Works

The commands use AppleScript via System Events to read and write the focused window's `position` and `size`. No background processes, no native binaries — just a quick scripted resize on each hotkey press.

## Limitations

- **No screen-edge clamping.** Extending past the monitor boundary will push the window partially off-screen until you retract. Multi-monitor-aware clamping is a future enhancement.
- **Vertical resize is not supported.** Only horizontal edges. The 57" ultrawide use case is column-based, so vertical resizes were intentionally left out of v1.
- **Some apps reject scripted resizes.** Apps that fight programmatic window manipulation (a few Electron apps, full-screen apps) may ignore the resize.

## Troubleshooting

- **"Grant Raycast Accessibility access"**: Open System Settings → Privacy & Security → Accessibility, find Raycast, and toggle it on. Restart Raycast if it still doesn't work.
- **Nothing happens**: Make sure a window is actually focused. Menu bar apps, the Finder desktop, and Raycast itself don't count as "frontmost windows" for this purpose.
- **Window jumps to a weird size**: Some apps snap to discrete sizes (terminals with character grids, for example). Increase the step size in preferences if every other press appears to do nothing.

## License

MIT
