import { DrawTool, Point, AppState } from "../core/types";

export type DrawShape = (
  ctx: CanvasRenderingContext2D,
  from: Point,
  to: Point,
  state: AppState
) => void;

// Builds a click-and-drag shape tool: snapshots the canvas on press, restores
// it and redraws the shape on every move, and commits the shape on release.
export function createDragShapeTool(
  meta: Pick<DrawTool, "name" | "label" | "icon">,
  draw: DrawShape
): DrawTool {
  let startPoint: Point | null = null;
  let savedImageData: ImageData | null = null;

  // Restores the pre-drag snapshot and draws the shape from the start point to `point`.
  function redraw(ctx: CanvasRenderingContext2D, point: Point, state: AppState): void {
    if (!startPoint || !savedImageData) return;
    ctx.putImageData(savedImageData, 0, 0);
    draw(ctx, startPoint, point, state);
  }

  return {
    ...meta,

    onPointerDown(ctx: CanvasRenderingContext2D, point: Point): void {
      startPoint = point;
      savedImageData = ctx.getImageData(0, 0, ctx.canvas.width, ctx.canvas.height);
    },

    onPointerMove(ctx: CanvasRenderingContext2D, point: Point, state: AppState): void {
      redraw(ctx, point, state);
    },

    onPointerUp(ctx: CanvasRenderingContext2D, point: Point, state: AppState): void {
      redraw(ctx, point, state);
      startPoint = null;
      savedImageData = null;
    },
  };
}

// Sets the outline colour and width a shape tool strokes with.
export function applyOutlineStyle(
  ctx: CanvasRenderingContext2D,
  state: AppState
): void {
  ctx.strokeStyle = state.primaryColour;
  ctx.lineWidth = state.brushSize;
}
