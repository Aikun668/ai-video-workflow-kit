/** Kun pixel spec v1. Only these 16 colours, plus binary alpha. */
export const PALETTE = [
  "#0C0B0A", // 0 outline
  "#151211", // 1 deep shadow
  "#1E1E23", // 2 cloth dark
  "#272428", // 3 cloth
  "#A09AA2", // 4 hair dark
  "#A9A2A9", // 5 hair mid
  "#DBD5D9", // 6 hair
  "#E5E1E5", // 7 hair highlight
  "#BDB9BD", // 8 light gray
  "#FDFDFD", // 9 eye white / collar
  "#FCDD6D", // 10 face
  "#DEAD46", // 11 face shadow
  "#F08637", // 12 ball light
  "#ED7B34", // 13 ball
  "#CA6026", // 14 ball dark
  "#FC2624", // 15 blush
] as const;

export const KUN_W = 128;
export const KUN_H = 128;
export const STANDING_HEIGHT = 64;
/** Standing foot pivot. Ground line is y = 112; the lowest foot pixel is y = 111. */
export const STANDING_PIVOT = { x: 64, y: 112 };
/** Side-lying default: body centre, head to the left. */
export const SLEEP_PIVOT = { x: 64, y: 64 };
/** 64px standing height reads as 1.6m in the camera kit. */
export const STANDING_METERS = 1.6;
export const METERS_PER_PIXEL = STANDING_METERS / STANDING_HEIGHT;

const HEX = /^#([0-9a-f]{6})$/i;

export function paletteRgb(index: number): [number, number, number] {
  const hex = PALETTE[index];
  if (!hex) {
    throw new Error(`palette index ${index} is outside 0..15`);
  }
  const m = HEX.exec(hex);
  if (!m) {
    throw new Error(`bad palette colour ${hex}`);
  }
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
