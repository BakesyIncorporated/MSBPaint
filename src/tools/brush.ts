import { createFreehandTool } from "./freehand";
import { brushStrokeStyle } from "./stroke";

export const brushTool = createFreehandTool({
  name: "brush",
  label: "Brush",
  icon: "🖌️",

  dab(ctx, point, state) {
    ctx.fillStyle = state.primaryColour;
    const radius = state.brushSize / 2;
    ctx.beginPath();
    ctx.arc(point.x, point.y, radius, 0, Math.PI * 2);
    ctx.fill();
  },

  strokeStyle: (state) => brushStrokeStyle(state, "round"),
});
