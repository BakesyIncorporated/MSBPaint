import { registerAllTools } from "./tools/registry";
import { initCanvas } from "./core/canvas";
import { initToolbar } from "./ui/toolbar";
import { initColourPalette } from "./ui/colour-palette";
import { initStatusBar } from "./ui/status-bar";
import { initMenuBar } from "./ui/menu-bar";
import { initResizeHandle } from "./ui/canvas-resize-handle";
import { initWheelZoom } from "./ui/wheel-zoom";

function boot(): void {
  registerAllTools();
  initCanvas();
  initResizeHandle();
  initWheelZoom();
  initToolbar();
  initColourPalette();
  initStatusBar();
  initMenuBar();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}
