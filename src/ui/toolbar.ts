import { state, setTool, setBrushSize, subscribe } from "../core/state";
import { getAllTools } from "../tools/registry";
import { DrawTool } from "../core/types";

const BRUSH_SIZES = [1, 2, 4, 8];

export function initToolbar(): void {
  const container = document.getElementById("toolbar")!;
  render(container);
  subscribe(() => render(container));
}

function createToolButton(tool: DrawTool): HTMLButtonElement {
  const btn = document.createElement("button");
  btn.className = "tool-button";
  btn.classList.toggle("active", state.activeTool === tool.name);
  btn.title = tool.label;
  btn.textContent = tool.icon;
  btn.addEventListener("click", () => setTool(tool.name));
  return btn;
}

function createBrushSizePicker(): HTMLDivElement {
  const sizeContainer = document.createElement("div");
  sizeContainer.className = "brush-size-picker";

  for (const size of BRUSH_SIZES) {
    const btn = document.createElement("button");
    btn.className = "brush-size-option";
    btn.classList.toggle("active", state.brushSize === size);
    btn.title = `${size}px`;

    const dot = document.createElement("span");
    dot.className = "brush-size-dot";
    Object.assign(dot.style, { width: `${size}px`, height: `${size}px` });
    btn.appendChild(dot);

    btn.addEventListener("click", () => setBrushSize(size));
    sizeContainer.appendChild(btn);
  }

  return sizeContainer;
}

function render(container: HTMLElement): void {
  container.innerHTML = "";

  for (const tool of getAllTools()) {
    container.appendChild(createToolButton(tool));
  }

  container.appendChild(createBrushSizePicker());
}
