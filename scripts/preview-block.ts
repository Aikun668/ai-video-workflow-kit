import { mkdirSync, writeFileSync } from "fs";
import { PNG } from "pngjs";
import { BLOCK_IDLE_FRONT, BLOCK_IDLE_SIDE_RIGHT, BLOCK_LAYOUT } from "../src/kun/block/poses";
import { rasterizeBlock } from "../src/kun/block/raster";
import { PALETTE } from "../src/kun/palette";
import type { Raster } from "../src/kun/raster";

function pngOf(raster: Raster, scale: number): PNG {
  const png = new PNG({ width: raster.w * scale, height: raster.h * scale });
  for (let y = 0; y < raster.h * scale; y++) {
    for (let x = 0; x < raster.w * scale; x++) {
      const sx = Math.floor(x / scale);
      const sy = Math.floor(y / scale);
      const col = raster.pixels[sy * raster.w + sx];
      const o = (y * raster.w * scale + x) * 4;
      if (col < 0) {
        png.data[o] = 236;
        png.data[o + 1] = 236;
        png.data[o + 2] = 236;
        png.data[o + 3] = 255;
      } else {
        const hex = PALETTE[col];
        png.data[o] = parseInt(hex.slice(1, 3), 16);
        png.data[o + 1] = parseInt(hex.slice(3, 5), 16);
        png.data[o + 2] = parseInt(hex.slice(5, 7), 16);
        png.data[o + 3] = 255;
      }
    }
  }
  return png;
}

function bounds(raster: Raster) {
  let minY = 128;
  let maxY = -1;
  const colors = new Set<number>();
  for (let y = 0; y < raster.h; y++) {
    for (let x = 0; x < raster.w; x++) {
      const c = raster.pixels[y * raster.w + x];
      if (c < 0) continue;
      colors.add(c);
      minY = Math.min(minY, y);
      maxY = Math.max(maxY, y);
    }
  }
  return { minY, maxY, colors: [...colors].sort((a, b) => a - b), clipped: raster.clipped };
}

mkdirSync("preview/block", { recursive: true });
for (const pose of [BLOCK_IDLE_FRONT, BLOCK_IDLE_SIDE_RIGHT]) {
  const raster = rasterizeBlock(pose);
  writeFileSync(`preview/block/${pose.id}@4x.png`, PNG.sync.write(pngOf(raster, 4)));
  console.log(pose.id, bounds(raster));
}
console.log(BLOCK_LAYOUT);
