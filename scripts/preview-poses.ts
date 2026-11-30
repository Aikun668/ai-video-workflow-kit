import { mkdirSync, writeFileSync } from "fs";
import { PNG } from "pngjs";
import { PALETTE } from "../src/kun/palette";
import { ARMS_UP, SLEEP } from "../src/kun/poses";
import { opaqueBounds, rasterizePose } from "../src/kun/raster";
import { SPRITES } from "../src/kun/sprites";
import type { Sprite } from "../src/kun/types";

function pngFromIndices(pixels: Int16Array, w: number, h: number, scale: number): PNG {
  const png = new PNG({ width: w * scale, height: h * scale });
  for (let y = 0; y < h * scale; y++) {
    for (let x = 0; x < w * scale; x++) {
      const sx = Math.floor(x / scale);
      const sy = Math.floor(y / scale);
      const col = pixels[sy * w + sx];
      const o = (y * w * scale + x) * 4;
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

function spriteSheet(): PNG {
  const entries: { name: string; sprite: Sprite }[] = [
    { name: "head", sprite: SPRITES.head.front },
    { name: "head-side", sprite: SPRITES.head.side },
    { name: "body", sprite: SPRITES.body.front },
    { name: "body-side", sprite: SPRITES.body.side },
    { name: "arm", sprite: SPRITES.arm.default },
    { name: "leg", sprite: SPRITES.leg.default },
    { name: "ball", sprite: SPRITES.ball.default },
  ];
  const scale = 6;
  const gap = 12;
  const h = Math.max(...entries.map((e) => e.sprite.h)) * scale + 8;
  const w = entries.reduce((sum, e) => sum + e.sprite.w * scale + gap, gap);
  const png = new PNG({ width: w, height: h });
  png.data.fill(0);
  for (let i = 3; i < png.data.length; i += 4) png.data[i] = 255;
  let x0 = gap;
  for (const e of entries) {
    const s = e.sprite;
    for (let y = 0; y < s.h; y++) {
      for (let x = 0; x < s.w; x++) {
        const col = s.pixels[y * s.w + x];
        if (col < 0) continue;
        const hex = PALETTE[col];
        const r = parseInt(hex.slice(1, 3), 16);
        const g = parseInt(hex.slice(3, 5), 16);
        const b = parseInt(hex.slice(5, 7), 16);
        for (let dy = 0; dy < scale; dy++) {
          for (let dx = 0; dx < scale; dx++) {
            const px = x0 + x * scale + dx;
            const py = 4 + y * scale + dy;
            const o = (py * w + px) * 4;
            png.data[o] = r;
            png.data[o + 1] = g;
            png.data[o + 2] = b;
            png.data[o + 3] = 255;
          }
        }
      }
    }
    x0 += s.w * scale + gap;
  }
  return png;
}

mkdirSync("preview", { recursive: true });
for (const pose of [SLEEP, ARMS_UP]) {
  const raster = rasterizePose(pose);
  const png = pngFromIndices(raster.pixels, raster.w, raster.h, 4);
  writeFileSync(`preview/kun-${pose.id}@4x.png`, PNG.sync.write(png));
  console.log(pose.id, "clipped", raster.clipped, "bounds", opaqueBounds(raster));
}
writeFileSync("preview/kun-parts@6x.png", PNG.sync.write(spriteSheet()));
console.log("wrote preview/");
