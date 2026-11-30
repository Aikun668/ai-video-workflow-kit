import { IDLE_FRONT, IDLE_SIDE_RIGHT } from "../src/kun/base/poses";
import { rasterizeBase, rasterizeExploded, rasterizePart } from "../src/kun/base/raster";
import { BASE_SPRITES } from "../src/kun/base/sprites";
import { PALETTE } from "../src/kun/palette";
import { stamp } from "../src/kun/raster";

let failed = 0;
function expect(cond: unknown, message: string) {
  if (!cond) {
    failed += 1;
    console.error("FAIL", message);
  } else {
    console.log("ok  ", message);
  }
}

function scan(name: string, pixels: Int16Array) {
  const seen = new Set<number>();
  for (const v of pixels) {
    if (v < -1 || v > 15 || !Number.isInteger(v)) {
      expect(false, `${name} sample ${v}`);
      return;
    }
    if (v >= 0) seen.add(v);
  }
  for (const v of seen) expect(PALETTE[v].length === 7, `${name} colour ${v} is ${PALETTE[v]}`);
}

for (const pose of [IDLE_FRONT, IDLE_SIDE_RIGHT]) {
  const raster = rasterizeBase(pose);
  scan(pose.id, raster.pixels);
  expect(raster.clipped === 0, `${pose.id} fits in 128×128`);
  let minY = 128;
  let maxY = -1;
  let hair48 = false;
  for (let y = 0; y < 128; y++) {
    for (let x = 0; x < 128; x++) {
      const c = raster.pixels[y * 128 + x];
      if (c < 0) continue;
      minY = Math.min(minY, y);
      maxY = Math.max(maxY, y);
      if (y === 48 && c >= 4 && c <= 7) hair48 = true;
    }
  }
  expect(minY === 48, `${pose.id} hair top is y=48 (got ${minY})`);
  expect(hair48, `${pose.id} y=48 is hair`);
  expect(maxY === 111, `${pose.id} feet end on y=111 (got ${maxY})`);
}

function count(pixels: Int16Array, color: number) {
  let n = 0;
  for (const v of pixels) if (v === color) n += 1;
  return n;
}
const front = rasterizeBase(IDLE_FRONT);
const side = rasterizeBase(IDLE_SIDE_RIGHT);
expect(count(front.pixels, 13) > 0 && count(side.pixels, 13) > 0, "both stands have an orange beak or ball");
expect(count(front.pixels, 15) > 0 && count(side.pixels, 15) > 0, "both stands have blush");
expect(count(front.pixels, 9) > 0, "front has white eyes or collar");

let beakX = 0;
let beakN = 0;
const head = BASE_SPRITES.head.side;
for (let y = 0; y < head.h; y++) {
  for (let x = 0; x < head.w; x++) {
    if (head.pixels[y * head.w + x] !== 13) continue;
    beakN += 1;
    beakX += x;
  }
}
expect(beakN > 0 && beakX / beakN > head.w / 2, "authored side head faces right (beak on the right)");

const flipped = new Int16Array(64 * 64).fill(-1);
stamp(flipped, 64, 64, head, { x: 32, y: 40, rot: 0, flipX: true });
let left = 0;
let right = 0;
for (let y = 0; y < 64; y++) {
  for (let x = 0; x < 64; x++) {
    if (flipped[y * 64 + x] !== 13) continue;
    if (x < 32) left += 1;
    if (x > 32) right += 1;
  }
}
expect(left > right, "flipX sends the beak to the left");

const exploded = rasterizeExploded();
expect(exploded.clipped === 0, "exploded sheet fits on one 128 canvas");
for (const slot of [
  ["head", "front"],
  ["head", "side"],
  ["body", "front"],
  ["body", "side"],
  ["arm", "default"],
  ["leg", "default"],
  ["ball", "default"],
] as const) {
  const alone = rasterizePart(slot[0], slot[1]);
  expect(alone.clipped === 0 && count(alone.pixels, -1) < alone.pixels.length, `${slot[0]}/${slot[1]} has its own 128 canvas`);
}

if (failed) {
  console.error(`${failed} check(s) failed`);
  process.exit(1);
}
console.log("base kit checks passed");
