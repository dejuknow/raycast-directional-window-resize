import { resizeFocusedWindow } from "./lib/resize";

export default async function ExtendLeft() {
  await resizeFocusedWindow("extend-left");
}
