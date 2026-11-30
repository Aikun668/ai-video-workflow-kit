import { paintKun } from "../kun/billboard";
import { METERS_PER_PIXEL } from "../kun/palette";
import { ARMS_UP, SLEEP } from "../kun/poses";
import { colorCentroid, opaqueBounds, rasterizePose } from "../kun/raster";
import {
  C,
  CH,
  CW,
  CYC,
  EN,
  F0,
  P,
  RESET,
  blend,
  cam,
  eIOs,
  meter,
  mod,
  proj,
  shot,
  txt,
  world,
  type Cam,
} from "./kit";

export const CUT = 2.4;
export const QUIET_LABEL = "♪ 静か";
export const LOUD_LABEL = "♪ 大音量";

const sleepRaster = rasterizePose(SLEEP);
const sleepFace = colorCentroid(sleepRaster, [10, 11, 15]);
const sleepBounds = opaqueBounds(sleepRaster);

/** Put the sleeping head near the reference z-source at world x = -0.55. */
const sleepFaceOffsetM = ((sleepFace?.x ?? SLEEP.pivot.x) - SLEEP.pivot.x) * METERS_PER_PIXEL;
export const SLEEP_WORLD_X = -0.55 - sleepFaceOffsetM;
/** Lowest pixel edge rests on the ground plane Y = 0. */
const sleepBelowPivot = (sleepBounds ? sleepBounds.maxY + 1 : SLEEP.pivot.y) - SLEEP.pivot.y;
export const SLEEP_WORLD_Y = sleepBelowPivot * METERS_PER_PIXEL;

function placeKun(
  ctx: CanvasRenderingContext2D,
  camera: Cam,
  w: number,
  h: number,
  pose: typeof SLEEP | typeof ARMS_UP,
  x: number,
  y: number,
  z: number,
) {
  paintKun(ctx, camera, w, h, { pose, x, y, z });
}

function quiet(kk: CanvasRenderingContext2D, w: number, h: number, uu: number) {
  const c0 = cam({ y: 1.2 });
  world(kk, w, h, c0, {
    buildings: false,
    sun: [24, 26, 170],
    sunCol: C.blueXL,
    kun: {
      x: SLEEP_WORLD_X,
      y: SLEEP_WORLD_Y,
      z: 7,
      draw: (ctx, camera, cw, ch) => placeKun(ctx, camera, cw, ch, SLEEP, SLEEP_WORLD_X, SLEEP_WORLD_Y, 7),
    },
    after: (k2, cc) => {
      const p0 = proj(cc, -0.6, 1.0, 7);
      for (let i = 0; i < 3; i++) {
        const ph = mod(uu * 0.35 + i / 3, 1);
        k2.globalAlpha = Math.sin(ph * Math.PI) * 0.8;
        txt(k2, "z", p0.x - 10 - ph * 20 - i * 4, p0.y - ph * 50, `600 ${16 + i * 4}px ${EN}`, C.sub, "center", "middle");
      }
      k2.globalAlpha = 1;
    },
  });
  meter(kk, w, h, 0.08 + 0.04 * Math.sin(uu * 5));
}

function loud(kk: CanvasRenderingContext2D, w: number, h: number, uu: number) {
  const T = uu * 40;
  const c = cam({
    y: 1.25,
    f: F0 * 2.6,
    roll: -0.12 + Math.sin(T) * 0.03,
    yaw: Math.sin(T * 1.3) * 0.006,
  });
  world(kk, w, h, c, {
    buildings: false,
    trees: false,
    mountains: false,
    grid: true,
    sun: null,
    kun: {
      x: 0,
      y: 0,
      z: 7,
      draw: (ctx, camera, cw, ch) => placeKun(ctx, camera, cw, ch, ARMS_UP, 0, 0, 7),
    },
    after: (k2) => {
      k2.strokeStyle = C.blue;
      k2.lineWidth = 3.5;
      for (let i = 0; i < 18; i++) {
        const a = (i / 18) * Math.PI * 2 + 0.1;
        const r0 = 92 + (i % 3) * 14;
        k2.beginPath();
        k2.moveTo(Math.cos(a) * r0 * 1.7, Math.sin(a) * r0);
        k2.lineTo(Math.cos(a) * 500, Math.sin(a) * 300);
        k2.stroke();
      }
    },
  });
  meter(kk, w, h, 0.85 + 0.15 * Math.sin(uu * 31));
}

export function smashHud(u: number): string {
  const r = P(u, CYC - RESET, CYC);
  return u < CUT || r > 0.5 ? QUIET_LABEL : LOUD_LABEL;
}

const cell = shot((k, w, h, u) => {
  const r = P(u, CYC - RESET, CYC);
  if (u < CUT) quiet(k, w, h, u);
  else blend(k, (kk) => loud(kk, w, h, u), (kk) => quiet(kk, w, h, 0), eIOs(r));
  return smashHud(u);
});

export function renderSmashCut(ctx: CanvasRenderingContext2D, u: number) {
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";
  ctx.filter = "none";
  ctx.imageSmoothingEnabled = false;
  cell(ctx, CW, CH, u);
}

export { CW as SMASH_W, CH as SMASH_H, CYC as SMASH_CYCLE };
