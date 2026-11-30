import { KUN_H, KUN_W } from "../palette";
import { stamp, type Raster } from "../raster";
import type { BlockPose } from "./poses";
import { blockSprite } from "./sprites";

export function rasterizeBlock(pose: BlockPose): Raster {
  const pixels = new Int16Array(KUN_W * KUN_H).fill(-1);
  let clipped = 0;
  for (const part of pose.parts) {
    clipped += stamp(pixels, KUN_W, KUN_H, blockSprite(part.part, part.variant), part);
  }
  return { w: KUN_W, h: KUN_H, pixels, clipped };
}
