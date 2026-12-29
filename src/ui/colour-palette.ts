import { state, setPrimaryColour, setSecondaryColour, subscribe } from "../core/state";

// Classic MS Paint colour palette (non-basic colours theme: jewel tones)
const COLOURS = [
  "#000000", "#808080", "#800000", "#e8a0bf",
  "#008000", "#50c878", "#4c3a9e", "#800080",
  "#0f52ba", "#9b111e", "#30d5c8", "#ffc87c",
  "#733635", "#804000",
  "#ffffff", "#c0c0c0", "#ff0000", "#ffff00",
  "#00ff00", "#9966cc", "#0000ff", "#ff00ff",
  "#7fffd4", "#00a86b", "#2a9d8f", "#e4d00a",
  "#b03a8c", "#ff8040",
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
