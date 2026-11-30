import { CYC, F0, RESET, eIOs } from "../src/camera/kit";
import { CUT, LOUD_LABEL, QUIET_LABEL, smashHud } from "../src/camera/smashCut";
import { PALETTE } from "../src/kun/palette";
import { ARMS_UP, POSE_LAYOUT, SLEEP } from "../src/kun/poses";
import { colorCentroid, opaqueBounds, rasterizePose, stamp } from "../src/kun/raster";
import type { Sprite } from "../src/kun/types";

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
      expect(false, `${name} has a non-palette sample ${v}`);
      return;
    }
    if (v >= 0) seen.add(v);
  }
  for (const v of seen) {
    expect(PALETTE[v].length === 7, `${name} colour ${v} is ${PALETTE[v]}`);
  }
}

const arms = rasterizePose(ARMS_UP);
const sleep = rasterizePose(SLEEP);
scan("arms-up", arms.pixels);
scan("sleep", sleep.pixels);
expect(arms.clipped === 0, `arms-up stays inside 128×128 (clipped ${arms.clipped})`);
expect(sleep.clipped === 0, `sleep stays inside 128×128 (clipped ${sleep.clipped})`);

const armsBox = opaqueBounds(arms);
const sleepBox = opaqueBounds(sleep);
console.log("arms bounds", armsBox, "layout", POSE_LAYOUT);
console.log("sleep bounds", sleepBox);

expect(armsBox?.maxY === 111, `arms-up feet end on y=111 (got ${armsBox?.maxY})`);
expect(
  arms.pixels[48 * arms.w + 64] >= 0 || (armsBox && armsBox.minY <= 48),
  "arms-up reaches the standing hair line",
);
let hairAt48 = false;
for (let x = 0; x < arms.w; x++) {
  const c = arms.pixels[48 * arms.w + x];
  if (c === 0 || c === 4 || c === 5 || c === 6 || c === 7) hairAt48 = true;
}
expect(hairAt48, "y=48 is the top of the hair (outline or hair colour)");

const face = colorCentroid(sleep, [10, 11]);
console.log("sleep face centroid", face);
expect(!!face && face.x < SLEEP.pivot.x - 4, `sleep head is left of the body centre (face x=${face?.x})`);
expect((sleepBox?.minX ?? 99) < 52, `sleep extends to the left (minX ${sleepBox?.minX})`);
expect((sleepBox?.maxX ?? 0) > SLEEP.pivot.x + 12, `sleep feet reach the right (maxX ${sleepBox?.maxX})`);

const count = (pixels: Int16Array, color: number) => {
  let n = 0;
  for (const v of pixels) if (v === color) n += 1;
  return n;
};
const sleepHeadPart = SLEEP.parts.find((p) => p.part === "head");
const sleepBodyPart = SLEEP.parts.find((p) => p.part === "body");
const armsHead = ARMS_UP.parts.find((p) => p.part === "head");
const armsBody = ARMS_UP.parts.find((p) => p.part === "body");
expect(sleepHeadPart?.variant === "side" && Math.abs(sleepHeadPart.rot) < 0.2, "sleep head is the side view, not a quarter-turn");
expect(sleepBodyPart?.variant === "side" && Math.abs(sleepBodyPart.rot) < 0.2, "sleep body is the side view, not a quarter-turn");
expect(armsHead?.variant === "front" && armsHead.rot === 0, "arms-up keeps the front head");
expect(armsBody?.variant === "front" && armsBody.rot === 0, "arms-up keeps the front body");
expect(count(arms.pixels, 9) > count(sleep.pixels, 9), "sleep closes the eyes (fewer eye-white pixels)");
expect(count(arms.pixels, 13) > 0 && count(sleep.pixels, 13) > 0, "both poses include the basketball");
expect(count(arms.pixels, 15) > 0 && count(sleep.pixels, 15) > 0, "both poses keep the blush");

// Clockwise quarter-turn sends a downward pixel to the left.
const down = new Int16Array([3, 3, 3]);
const vertical: Sprite = { w: 1, h: 3, ax: 0.5, ay: 0.5, pixels: down };
const buf = new Int16Array(16 * 16).fill(-1);
stamp(buf, 16, 16, vertical, { x: 8, y: 8, rot: Math.PI / 2 });
let left = 0;
let below = 0;
for (let y = 0; y < 16; y++) {
  for (let x = 0; x < 16; x++) {
    if (buf[y * 16 + x] < 0) continue;
    if (x < 8) left += 1;
    if (y > 8) below += 1;
  }
}
expect(left > 0 && below === 0, `clockwise rotation points the limb left (left ${left}, below ${below})`);

expect(smashHud(1) === QUIET_LABEL, "quiet readout before the cut");
expect(smashHud(2.4) === LOUD_LABEL, "loud readout at the cut");
expect(smashHud(3.2) === LOUD_LABEL, "loud readout during the shake");
expect(smashHud(4.6) === QUIET_LABEL, "quiet readout after the fade passes halfway");
expect(eIOs(0) === 0 && eIOs(1) === 1 && Math.abs(eIOs(0.5) - 0.5) < 1e-9, "quadratic ease-in-out");
expect(Math.abs(F0 * 2.6 - 858) < 1e-6, `loud focal length is 858 (got ${F0 * 2.6})`);
expect(CYC === 4.7 && RESET === 0.5 && CUT === 2.4, `cycle ${CYC} cut ${CUT}`);

if (failed) {
  console.error(`${failed} check(s) failed`);
  process.exit(1);
}
console.log("all puppet checks passed");
