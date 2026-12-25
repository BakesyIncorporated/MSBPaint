import { state } from "../core/state";
import { getCanvas, zoomIn, zoomOut } from "../core/canvas";

// Ctrl+scroll wheel zooms, keeping the canvas pixel under the pointer in place
export function initWheelZoom(): void {
  const canvas = getCanvas();
  const area = canvas.closest<HTMLElement>(".canvas-area")!;

  area.addEventListener(
    "wheel",
    (e) => {
      if (!e.ctrlKey || e.deltaY === 0) return;
      e.preventDefault();

      const before = canvas.getBoundingClientRect();
      const oldZoom = state.zoom;
      if (e.deltaY < 0) zoomIn();
      else zoomOut();
      if (state.zoom === oldZoom) return;

      const after = canvas.getBoundingClientRect();
      const ratio = state.zoom / oldZoom;
      area.scrollLeft += after.left - before.left + (e.clientX - before.left) * (ratio - 1);
      area.scrollTop += after.top - before.top + (e.clientY - before.top) * (ratio - 1);
    },
    { passive: false },
  );
}
