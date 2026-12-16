import { Point, AppState } from "../core/types";

export interface StrokeStyle {
  colour: string;
  width: number;
  cap: CanvasLineCap;
  join?: CanvasLineJoin;
}

// Round-capped stroke in the primary colour at the current brush size.
export function brushStrokeStyle(state: AppState, join?: CanvasLineJoin): StrokeStyle {
  return { colour: state.primaryColour, width: state.brushSize, cap: "round", join };
}

export function strokeSegment(
  ctx: CanvasRenderingContext2D,
  from: Point,
  to: Point,
  style: StrokeStyle
): void {
  ctx.strokeStyle = style.colour;
  ctx.lineWidth = style.width;
  ctx.lineCap = style.cap;
  if (style.join) ctx.lineJoin = style.join;
  ctx.beginPath();
  ctx.moveTo(from.x, from.y);
  ctx.lineTo(to.x, to.y);
  ctx.stroke();
}
