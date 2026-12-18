export const PAKISTAN_CENTER = { lat: 30.3753, lon: 69.3451 };
export const LAHORE_CENTER = { lat: 31.5204, lon: 74.3587 };

export const REGIONAL_BOUNDS = {
  west: 60.8,
  east: 77.8,
  south: 23.5,
  north: 37.2,
};

export function projectRegional(lon: number, lat: number) {
  const x =
    ((lon - REGIONAL_BOUNDS.west) /
      (REGIONAL_BOUNDS.east - REGIONAL_BOUNDS.west)) *
      16 -
    8;
  const y =
    ((lat - REGIONAL_BOUNDS.south) /
      (REGIONAL_BOUNDS.north - REGIONAL_BOUNDS.south)) *
      10 -
    5;
  return [x, y] as const;
}

export function smoothstep(value: number) {
  const t = Math.min(1, Math.max(0, value));
  return t * t * (3 - 2 * t);
}
