import { type Cam, proj } from "../camera/kit";
import { METERS_PER_PIXEL, paletteRgb } from "./palette";
import { opaqueBounds, rasterizePoseCached } from "./raster";
import type { KunPose } from "./types";

const NEAR = 0.25;

export type KunPlace = {
  pose: KunPose;
  /** World metres. Y is up. The pose pivot sits on this point. */
  x: number;
  y: number;
  z: number;
};

/**
 * Draw the posed puppet as a camera-facing billboard.
 * Scale and camera roll are nearest-neighbour, so the pixels stay crisp.
 * The kit's canvas transform is ignored; placement goes through proj().
 */
export function paintKun(
  ctx: CanvasRenderingContext2D,
  camera: Cam,
  canvasW: number,
  canvasH: number,
  place: KunPlace,
): void {
  const p = proj(camera, place.x, place.y, place.z);
  if (p.z < NEAR) return;
  const raster = rasterizePoseCached(place.pose);
  const bounds = opaqueBounds(raster);
  if (!bounds) return;

  const ppm = p.s;
  const roll = camera.roll || 0;
  const cr = Math.cos(roll);
  const sr = Math.sin(roll);
  const pivotX = place.pose.pivot.x;
  const pivotY = place.pose.pivot.y;

  const toScreen = (ax: number, ay: number): [number, number] => {
    const mx = (ax - pivotX) * METERS_PER_PIXEL;
    const my = -(ay - pivotY) * METERS_PER_PIXEL;
    const preX = p.x + mx * ppm;
    const preY = p.y - my * ppm;
    const sx = preX * cr - preY * sr;
    const sy = preX * sr + preY * cr;
    return [canvasW / 2 + sx, canvasH / 2 + sy];
  };

  const corners = [
    toScreen(bounds.minX, bounds.minY),
    toScreen(bounds.maxX + 1, bounds.minY),
    toScreen(bounds.minX, bounds.maxY + 1),
    toScreen(bounds.maxX + 1, bounds.maxY + 1),
  ];
  let minX = Math.floor(Math.min(...corners.map((c) => c[0]))) - 1;
  let minY = Math.floor(Math.min(...corners.map((c) => c[1]))) - 1;
  let maxX = Math.ceil(Math.max(...corners.map((c) => c[0]))) + 1;
  let maxY = Math.ceil(Math.max(...corners.map((c) => c[1]))) + 1;
  minX = Math.max(0, minX);
  minY = Math.max(0, minY);
  maxX = Math.min(canvasW, maxX);
  maxY = Math.min(canvasH, maxY);
  if (maxX <= minX || maxY <= minY) return;

  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 1;
  ctx.filter = "none";
  ctx.imageSmoothingEnabled = false;
  const bw = maxX - minX;
  const bh = maxY - minY;
  const image = ctx.getImageData(minX, minY, bw, bh);
  const data = image.data;

  for (let sy = minY; sy < maxY; sy++) {
    for (let sx = minX; sx < maxX; sx++) {
      const dx = sx + 0.5 - canvasW / 2;
      const dy = sy + 0.5 - canvasH / 2;
      const preX = dx * cr + dy * sr;
      const preY = -dx * sr + dy * cr;
      const mx = (preX - p.x) / ppm;
      const my = -(preY - p.y) / ppm;
      const ax = pivotX + mx / METERS_PER_PIXEL;
      const ay = pivotY - my / METERS_PER_PIXEL;
      const ix = Math.floor(ax);
      const iy = Math.floor(ay);
      if (ix < 0 || iy < 0 || ix >= raster.w || iy >= raster.h) continue;
      const col = raster.pixels[iy * raster.w + ix];
      if (col < 0) continue;
      const [r, g, b] = paletteRgb(col);
      const o = ((sy - minY) * bw + (sx - minX)) * 4;
      data[o] = r;
      data[o + 1] = g;
      data[o + 2] = b;
      data[o + 3] = 255;
    }
  }
  ctx.putImageData(image, minX, minY);
  ctx.restore();
}
