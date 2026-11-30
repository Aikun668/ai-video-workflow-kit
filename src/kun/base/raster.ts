import { KUN_H, KUN_W } from "../palette";
import { stamp, type Raster } from "../raster";
import type { PartName } from "../types";
import type { BasePose } from "./poses";
import { baseSprite } from "./sprites";

export function rasterizeBase(pose: BasePose): Raster {
  const pixels = new Int16Array(KUN_W * KUN_H).fill(-1);
  let clipped = 0;
  for (const part of pose.parts) {
    clipped += stamp(pixels, KUN_W, KUN_H, baseSprite(part.part, part.variant), part);
  }
  return { w: KUN_W, h: KUN_H, pixels, clipped };
}

/** One part, unrotated, sitting inside its own 128×128 canvas. */
export function rasterizePart(part: PartName, variant = "default"): Raster {
  const sprite = baseSprite(part, variant);
  const pixels = new Int16Array(KUN_W * KUN_H).fill(-1);
  const x = Math.round((KUN_W - sprite.w) / 2);
  const y = Math.round((KUN_H - sprite.h) / 2);
  const clipped = stamp(pixels, KUN_W, KUN_H, sprite, { x: x + sprite.ax, y: y + sprite.ay, rot: 0 });
  return { w: KUN_W, h: KUN_H, pixels, clipped };
}

export type SheetSlot = { part: PartName; variant: string; x: number; y: number };

/** Parts laid out on one 128×128 canvas so each can be reviewed. */
export const EXPLODED_SLOTS: readonly SheetSlot[] = [
  { part: "head", variant: "front", x: 20, y: 40 },
  { part: "head", variant: "side", x: 52, y: 36 },
  { part: "body", variant: "front", x: 86, y: 8 },
  { part: "body", variant: "side", x: 110, y: 8 },
  { part: "arm", variant: "default", x: 86, y: 40 },
  { part: "leg", variant: "default", x: 108, y: 40 },
  { part: "ball", variant: "default", x: 48, y: 78 },
];

export function rasterizeExploded(): Raster {
  const pixels = new Int16Array(KUN_W * KUN_H).fill(-1);
  let clipped = 0;
  for (const slot of EXPLODED_SLOTS) {
    const sprite = baseSprite(slot.part, slot.variant);
    clipped += stamp(pixels, KUN_W, KUN_H, sprite, { x: slot.x, y: slot.y, rot: 0 });
  }
  return { w: KUN_W, h: KUN_H, pixels, clipped };
}
