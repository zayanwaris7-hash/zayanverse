export type QualityProfile = "high" | "balanced" | "low";

export function detectQualityProfile(): QualityProfile {
  if (typeof window === "undefined") return "balanced";
  const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  const cores = navigator.hardwareConcurrency ?? 4;
  const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
  if (coarsePointer || (memory !== undefined && memory <= 4) || cores <= 4) {
    return "low";
  }
  return cores >= 8 ? "high" : "balanced";
}
