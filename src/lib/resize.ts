import { getPreferenceValues, showHUD } from "@raycast/api";
import { runAppleScript } from "@raycast/utils";

export type Direction = "extend-left" | "extend-right" | "retract-left" | "retract-right";

interface Prefs {
  stepSize?: string;
  minWidth?: string;
}

const SCRIPT = `on run argv
  set stepSize to (item 1 of argv) as integer
  set minWidth to (item 2 of argv) as integer
  set direction to (item 3 of argv) as text
  tell application "System Events"
    set procs to (every application process whose frontmost is true)
    if (count of procs) is 0 then return "no-frontmost"
    set frontApp to item 1 of procs
    set wins to (every window of frontApp)
    if (count of wins) is 0 then return "no-window"
    set frontWin to item 1 of wins
    set {x, y} to position of frontWin
    set {w, h} to size of frontWin
    if direction is "extend-left" then
      set position of frontWin to {x - stepSize, y}
      set size of frontWin to {w + stepSize, h}
    else if direction is "extend-right" then
      set size of frontWin to {w + stepSize, h}
    else if direction is "retract-left" then
      set newW to w - stepSize
      if newW < minWidth then set newW to minWidth
      set delta to w - newW
      if delta is 0 then return "at-min"
      set position of frontWin to {x + delta, y}
      set size of frontWin to {newW, h}
    else if direction is "retract-right" then
      set newW to w - stepSize
      if newW < minWidth then set newW to minWidth
      if (w - newW) is 0 then return "at-min"
      set size of frontWin to {newW, h}
    end if
    return "ok"
  end tell
end run`;

export async function resizeFocusedWindow(direction: Direction): Promise<void> {
  const prefs = getPreferenceValues<Prefs>();
  const step = parseInt(prefs.stepSize ?? "100", 10) || 100;
  const minWidth = parseInt(prefs.minWidth ?? "200", 10) || 200;

  try {
    const result = await runAppleScript(SCRIPT, [String(step), String(minWidth), direction]);
    if (result === "no-frontmost") await showHUD("No frontmost app");
    else if (result === "no-window") await showHUD("No window to resize");
    else if (result === "at-min") await showHUD("Window at minimum width");
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    if (message.includes("not allowed assistive access") || message.includes("-1719") || message.includes("-25211")) {
      await showHUD("Grant Raycast Accessibility access in System Settings");
    } else {
      await showHUD(`Resize failed: ${message}`);
    }
  }
}
