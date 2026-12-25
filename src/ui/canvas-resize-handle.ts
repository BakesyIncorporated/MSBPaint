import { state, setCanvasSize } from "../core/state";
import { CanvasSize, Point } from "../core/types";
import {
  clampCanvasSize,
  currentSize,
  getCanvas,
  getCanvasWrapper,
  isCurrentSize,
  resizeCanvas,
} from "../core/canvas";
import { setStatusDimensions } from "./status-text";

// Adds the drag handle at the canvas's bottom-right corner that resizes it
export function initResizeHandle(): void {
  const canvas = getCanvas();
  const wrapper = getCanvasWrapper();

  const outline = document.createElement("div");
  outline.className = "canvas-resize-outline";
  wrapper.appendChild(outline);

  const handle = document.createElement("div");
  handle.className = "canvas-resize-handle";
  handle.title = "Drag to resize the canvas";
  wrapper.appendChild(handle);

  let start: Point | null = null;
  let size: CanvasSize = { width: 0, height: 0 };

  // Pointer movement is in screen pixels; divide by the zoom to get canvas pixels
  const sizeFor = (e: PointerEvent): CanvasSize => ({
    width: clampCanvasSize(canvas.width + (e.clientX - start!.x) / state.zoom),
    height: clampCanvasSize(canvas.height + (e.clientY - start!.y) / state.zoom),
  });

  const showOutline = (s: CanvasSize) => {
    outline.style.width = `${s.width}px`;
    outline.style.height = `${s.height}px`;
  };

  handle.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    handle.setPointerCapture(e.pointerId);
    start = { x: e.clientX, y: e.clientY };
    size = currentSize();
    showOutline(size);
    outline.style.display = "block";
  });

  handle.addEventListener("pointermove", (e) => {
    if (!start) return;
    size = sizeFor(e);
    showOutline(size);
    setStatusDimensions(size.width, size.height);
  });

  const finish = (commit: boolean) => {
    if (!start) return;
    start = null;
    outline.style.display = "none";
    if (commit && !isCurrentSize(size)) {
      resizeCanvas(size.width, size.height);
    } else {
      // Cancelled or unchanged: restore the previewed status bar size
      const { width, height } = currentSize();
      setCanvasSize(width, height);
    }
  };

  handle.addEventListener("pointerup", () => finish(true));
  handle.addEventListener("pointercancel", () => finish(false));
}
