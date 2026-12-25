import { state, setCanvasSize, setZoom } from "./state";
import { CanvasSize, Point } from "./types";
import { getActiveTool } from "../tools/registry";
import { setStatusCoords } from "../ui/status-text";

let canvas: HTMLCanvasElement;
let wrapper: HTMLElement;
let ctx: CanvasRenderingContext2D;
let drawing = false;

const MIN_CANVAS_SIZE = 1;
export const MAX_CANVAS_SIZE = 5000;

export const ZOOM_LEVELS = [0.25, 0.5, 1, 2, 3, 4, 6, 8];

export function initCanvas(): void {
  canvas = document.getElementById("paint-canvas") as HTMLCanvasElement;
  ctx = canvas.getContext("2d")!;
  wrapper = document.getElementById("canvas-wrapper")!;

  canvas.width = state.canvasWidth;
  canvas.height = state.canvasHeight;

  clearCanvas();

  canvas.addEventListener("pointerdown", onPointerDown);
  canvas.addEventListener("pointermove", onPointerMove);
  canvas.addEventListener("pointerup", onPointerUp);
  canvas.addEventListener("pointerleave", onPointerUp);
}

// Maps a pointer position on screen to a canvas pixel, undoing the zoom
function getCanvasPoint(e: PointerEvent): Point {
  const rect = canvas.getBoundingClientRect();
  return {
    x: Math.floor(((e.clientX - rect.left) * canvas.width) / rect.width),
    y: Math.floor(((e.clientY - rect.top) * canvas.height) / rect.height),
  };
}

type PointerMethod = "onPointerDown" | "onPointerMove" | "onPointerUp";

// Forwards a pointer event to the active tool at the matching canvas pixel
function dispatch(e: PointerEvent, method: PointerMethod): void {
  getActiveTool()[method](ctx, getCanvasPoint(e), state);
}

function onPointerDown(e: PointerEvent): void {
  drawing = true;
  canvas.setPointerCapture(e.pointerId);
  dispatch(e, "onPointerDown");
}

function onPointerMove(e: PointerEvent): void {
  setStatusCoords(getCanvasPoint(e));

  if (!drawing) return;
  dispatch(e, "onPointerMove");
}

function onPointerUp(e: PointerEvent): void {
  if (!drawing) return;
  drawing = false;
  dispatch(e, "onPointerUp");
}

export function getCanvas(): HTMLCanvasElement {
  return canvas;
}

export function getCanvasWrapper(): HTMLElement {
  return wrapper;
}

export function clearCanvas(): void {
  ctx.fillStyle = state.secondaryColour;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

export function clampCanvasSize(size: number): number {
  return Math.min(MAX_CANVAS_SIZE, Math.max(MIN_CANVAS_SIZE, Math.round(size)));
}

export function currentSize(): CanvasSize {
  return { width: canvas.width, height: canvas.height };
}

export function isCurrentSize(size: CanvasSize): boolean {
  return size.width === canvas.width && size.height === canvas.height;
}

// Resizes the canvas, keeping the existing drawing anchored at the top-left.
// Any newly exposed area is filled with the secondary colour.
export function resizeCanvas(width: number, height: number): void {
  width = clampCanvasSize(width);
  height = clampCanvasSize(height);
  if (isCurrentSize({ width, height })) return;

  const snapshot = document.createElement("canvas");
  snapshot.width = canvas.width;
  snapshot.height = canvas.height;
  snapshot.getContext("2d")!.drawImage(canvas, 0, 0);

  // Changing the size clears the canvas and resets the context state
  canvas.width = width;
  canvas.height = height;
  clearCanvas();
  ctx.drawImage(snapshot, 0, 0);

  setCanvasSize(width, height);
  updateZoomLayout();
}

// transform: scale() leaves the wrapper's layout size unscaled, so below 100% the
// canvas area would still scroll to the full size. Pull the margins in to match.
function updateZoomLayout(): void {
  const shrink = Math.min(0, state.zoom - 1);
  wrapper.style.setProperty("--zoom-shrink-x", `${shrink * wrapper.offsetWidth}px`);
  wrapper.style.setProperty("--zoom-shrink-y", `${shrink * wrapper.offsetHeight}px`);
}

export function setZoomLevel(zoom: number): void {
  zoom = Math.min(ZOOM_LEVELS[ZOOM_LEVELS.length - 1], Math.max(ZOOM_LEVELS[0], zoom));
  if (zoom === state.zoom) return;

  wrapper.style.transform = `scale(${zoom})`;
  wrapper.style.setProperty("--zoom", String(zoom));
  setZoom(zoom);
  updateZoomLayout();
}

export function zoomIn(): void {
  const next = ZOOM_LEVELS.find((z) => z > state.zoom);
  if (next !== undefined) setZoomLevel(next);
}

export function zoomOut(): void {
  const prev = [...ZOOM_LEVELS].reverse().find((z) => z < state.zoom);
  if (prev !== undefined) setZoomLevel(prev);
}

export function resetZoom(): void {
  setZoomLevel(1);
}
