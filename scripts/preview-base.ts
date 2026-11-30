import { mkdirSync, writeFileSync } from "fs";
import { PNG } from "pngjs";
import { IDLE_FRONT, IDLE_SIDE_RIGHT, BASE_LAYOUT } from "../src/kun/base/poses";
import { EXPLODED_SLOTS, rasterizeBase, rasterizeExploded, rasterizePart } from "../src/kun/base/raster";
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
        const check = (Math.floor(sx / 4) + Math.floor(sy / 4)) % 2 === 0;
        const g = check ? 214 : 236;
        png.data[o] = g;
        png.data[o + 1] = g;
        png.data[o + 2] = g;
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

const dir = "preview/base";
mkdirSync(dir, { recursive: true });
for (const pose of [IDLE_FRONT, IDLE_SIDE_RIGHT]) {
  const raster = rasterizeBase(pose);
  writeFileSync(`${dir}/${pose.id}@4x.png`, PNG.sync.write(pngOf(raster, 4)));
  console.log(pose.id, "clipped", raster.clipped);
}
writeFileSync(`${dir}/exploded@4x.png`, PNG.sync.write(pngOf(rasterizeExploded(), 4)));
for (const slot of EXPLODED_SLOTS) {
  const raster = rasterizePart(slot.part, slot.variant);
  writeFileSync(`${dir}/part-${slot.part}-${slot.variant}.png`, PNG.sync.write(pngOf(raster, 1)));
}
console.log("layout", BASE_LAYOUT);
