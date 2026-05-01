import { resizeFocusedWindow } from "./lib/resize";

export default async function RetractLeft() {
  await resizeFocusedWindow("retract-left");
}
