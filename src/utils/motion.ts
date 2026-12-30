/** Clamp a value within [min, max]. */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/** Map a value from one range to another, optionally clamped. */
export function mapRange(
  value: number,
  inMin: number,
  inMax: number,
  outMin: number,
  outMax: number,
  shouldClamp = true,
): number {
  if (inMax === inMin) return outMin;
  const ratio = (value - inMin) / (inMax - inMin);
  const mapped = outMin + ratio * (outMax - outMin);
  return shouldClamp ? clamp(mapped, Math.min(outMin, outMax), Math.max(outMin, outMax)) : mapped;
}

/** Compute a subtle 3D tilt from pointer position within an element. */
export function getPointerTilt(
  pointerX: number,
  pointerY: number,
  width: number,
  height: number,
  maxDegrees = 8,
): { rotateX: number; rotateY: number } {
  if (width <= 0 || height <= 0) return { rotateX: 0, rotateY: 0 };
  const nx = clamp((pointerX / width) * 2 - 1, -1, 1);
  const ny = clamp((pointerY / height) * 2 - 1, -1, 1);
  return {
    rotateX: -ny * maxDegrees || 0,
    rotateY: nx * maxDegrees || 0,
  };
}

/** Normalize a cursor label from a `data-cursor` attribute. */
export function getCursorLabel(raw: string | null | undefined): string {
  return raw ? raw.trim().slice(0, 24) : "";
}
