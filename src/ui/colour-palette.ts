import { state, setPrimaryColour, setSecondaryColour, subscribe } from "../core/state";

// Classic MS Paint colour palette (non-basic colours theme: jewel tones)
const COLOURS = [
  "#000000", "#808080", "#800000", "#e6f2f0",
  "#008000", "#0f5c4d", "#2a1a5e", "#800080",
  "#50c9a8", "#1b1030", "#e0b01e", "#c2185b",
  "#7b1e3a", "#804000",
  "#ffffff", "#c0c0c0", "#ff0000", "#ffff00",
  "#00ff00", "#f2d98a", "#0000ff", "#ff00ff",
  "#9fb7ff", "#3f6fb5", "#d36bb0", "#6a3fa0",
  "#168a6f", "#ff8040",
];

export function initColourPalette(): void {
  const container = document.getElementById("colour-palette")!;
  render(container);
  subscribe(() => render(container));
}

function createColourBox(className: string, colour: string): HTMLDivElement {
  const box = document.createElement("div");
  box.className = className;
  box.style.background = colour;
  return box;
}

function render(container: HTMLElement): void {
  container.innerHTML = "";

  // Active colour display
  const activeDisplay = document.createElement("div");
  activeDisplay.className = "active-colours";

  const primary = createColourBox("active-colour-primary", state.primaryColour);
  const secondary = createColourBox("active-colour-secondary", state.secondaryColour);

  activeDisplay.appendChild(secondary);
  activeDisplay.appendChild(primary);
  container.appendChild(activeDisplay);

  // Swatches
  for (const colour of COLOURS) {
    const swatch = document.createElement("button");
    swatch.className = "colour-swatch";
    swatch.classList.toggle("active-primary", colour === state.primaryColour);
    swatch.style.background = colour;
    swatch.title = colour;

    swatch.addEventListener("click", () => setPrimaryColour(colour));
    swatch.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      setSecondaryColour(colour);
    });

    container.appendChild(swatch);
  }
}
