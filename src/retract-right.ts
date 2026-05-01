import { resizeFocusedWindow } from "./lib/resize";

export default async function RetractRight() {
  await resizeFocusedWindow("retract-right");
}
