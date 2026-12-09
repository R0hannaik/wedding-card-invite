/** Tiny event bus so any component can throw petals without sharing state. */
export function burstPetals(x: number, y: number, count: number) {
  window.dispatchEvent(new CustomEvent("petals:burst", { detail: { x, y, count } }));
}

export function startAmbientPetals() {
  window.dispatchEvent(new Event("petals:ambient"));
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
