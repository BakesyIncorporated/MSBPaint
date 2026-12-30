import { state, setPrimaryColour, setSecondaryColour, subscribe } from "../core/state";

// Classic MS Paint colour palette (non-basic colours theme: jewel tones)
const COLOURS = [
  "#000000", "#808080", "#800000", "#d4c1ec",
  "#008000", "#0f6b5c", "#2a1b5e", "#800080",
  "#2fa59a", "#1b2a49", "#3aa8d8", "#c2185b",
  "#7b2d5b", "#804000",
  "#ffffff", "#c0c0c0", "#ff0000", "#ffff00",
  "#00ff00", "#9fe2bf", "#0000ff", "#ff00ff",
  "#e8b4c8", "#5c6bc0", "#f0c75e", "#1e5aa8",
  "#4c9f70", "#ff8040",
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
