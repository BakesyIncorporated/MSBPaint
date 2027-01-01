import { state, setPrimaryColour, setSecondaryColour, subscribe } from "../core/state";

// Classic MS Paint colour palette (non-basic colours theme: desert dusk)
const COLOURS = [
  "#000000", "#808080", "#800000", "#f6e9dc",
  "#008000", "#8c5a4a", "#3b2a4a", "#800080",
  "#c97b63", "#1f1a33", "#e8a84f", "#b84a5e",
  "#5a3e6b", "#804000",
  "#ffffff", "#c0c0c0", "#ff0000", "#ffff00",
  "#00ff00", "#f0cf9a", "#0000ff", "#ff00ff",
  "#d8a58f", "#a8889c", "#f29a76", "#7c4a6e",
  "#6b7f86", "#ff8040",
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
