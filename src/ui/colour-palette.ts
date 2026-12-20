import { state, setPrimaryColour, setSecondaryColour, subscribe } from "../core/state";

// Classic MS Paint colour palette (non-basic colours theme: ocean tones)
const COLOURS = [
  "#000000", "#808080", "#800000", "#e6f1f5",
  "#008000", "#2f6f6a", "#1f3b66", "#800080",
  "#6fae8f", "#0f2a3d", "#e0b66a", "#e3665a",
  "#5a5fa8", "#804000",
  "#ffffff", "#c0c0c0", "#ff0000", "#ffff00",
  "#00ff00", "#f6e7b4", "#0000ff", "#ff00ff",
  "#bfe3e8", "#a9b8d6", "#f2b5a7", "#2f8fb5",
  "#1c6e8c", "#ff8040",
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
