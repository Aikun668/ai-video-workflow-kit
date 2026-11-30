import { KUN_H, KUN_W } from "./palette";
import { spriteOf } from "./sprites";
import type { KunPose, PartPose, Sprite } from "./types";

export type Raster = {
  w: number;
  h: number;
  /** Palette index or -1. */
  pixels: Int16Array;
  clipped: number;
};

/** Replace eye-white (and the pupil inside it) with a one-pixel closed line. */
export function closeEyes(sprite: Sprite): Sprite {
  const w = sprite.w;
  const pixels = new Int16Array(sprite.pixels);
  const whites: { x: number; y: number }[] = [];
  for (let i = 0; i < pixels.length; i++) {
    if (pixels[i] === 9) whites.push({ x: i % w, y: Math.floor(i / w) });
  }
  if (whites.length === 0) return { ...sprite, pixels };
  whites.sort((a, b) => a.x - b.x || a.y - b.y);
  const clusters: { x: number; y: number }[][] = [];
  for (const p of whites) {
    const last = clusters[clusters.length - 1];
    const prev = last?.[last.length - 1];
    if (!last || !prev || p.x - prev.x > 2) clusters.push([p]);
    else last.push(p);
  }
  for (const cluster of clusters) {
    let minX = Infinity;
    let maxX = -1;
    let minY = Infinity;
    let maxY = -1;
    for (const p of cluster) {
      minX = Math.min(minX, p.x);
      maxX = Math.max(maxX, p.x);
      minY = Math.min(minY, p.y);
      maxY = Math.max(maxY, p.y);
    }
    for (let y = minY; y <= maxY; y++) {
      for (let x = minX; x <= maxX; x++) {
        const i = y * w + x;
        if (pixels[i] === 9 || pixels[i] === 1) pixels[i] = 10;
      }
    }
    const mid = Math.round((minY + maxY) / 2);
    for (let x = minX; x <= maxX; x++) {
      const i = mid * w + x;
      if (pixels[i] === 10) pixels[i] = 0;
    }
  }
  return { ...sprite, pixels };
}

export function resolveSprite(part: PartPose): Sprite {
  const base = spriteOf(part.part, part.variant ?? (part.part === "head" ? "front" : "default"));
  if (part.part === "head" && part.eyes === "closed") return closeEyes(base);
  return base;
}

/**
 * Stamp a sprite with nearest-neighbour rotation.
 * Destination pixels are visited once, so the rotated part has no holes.
 * Returns how many opaque source pixels landed outside the canvas.
 */
export function stamp(
  dest: Int16Array,
  destW: number,
  destH: number,
  sprite: Sprite,
  pose: { x: number; y: number; rot: number; flipX?: boolean },
): number {
  const cos = Math.cos(pose.rot);
  const sin = Math.sin(pose.rot);
  const corners = [
    [-sprite.ax, -sprite.ay],
    [sprite.w - sprite.ax, -sprite.ay],
    [-sprite.ax, sprite.h - sprite.ay],
    [sprite.w - sprite.ax, sprite.h - sprite.ay],
  ].map(([x, y]) => {
    const fx = pose.flipX ? -x : x;
    const rx = fx * cos - y * sin;
    const ry = fx * sin + y * cos;
    return [pose.x + rx, pose.y + ry] as const;
  });
  const minX = Math.floor(Math.min(...corners.map((p) => p[0]))) - 1;
  const minY = Math.floor(Math.min(...corners.map((p) => p[1]))) - 1;
  const maxX = Math.ceil(Math.max(...corners.map((p) => p[0]))) + 1;
  const maxY = Math.ceil(Math.max(...corners.map((p) => p[1]))) + 1;
  let clipped = 0;
  for (let j = minY; j < maxY; j++) {
    for (let i = minX; i < maxX; i++) {
      const dx = i + 0.5 - pose.x;
      const dy = j + 0.5 - pose.y;
      let lx = dx * cos + dy * sin;
      const ly = -dx * sin + dy * cos;
      if (pose.flipX) lx = -lx;
      const sx = lx + sprite.ax;
      const sy = ly + sprite.ay;
      const ix = Math.floor(sx);
      const iy = Math.floor(sy);
      if (ix < 0 || iy < 0 || ix >= sprite.w || iy >= sprite.h) continue;
      const col = sprite.pixels[iy * sprite.w + ix];
      if (col < 0) continue;
      if (i < 0 || j < 0 || i >= destW || j >= destH) {
        clipped += 1;
        continue;
      }
      dest[j * destW + i] = col;
    }
  }
  return clipped;
}

export function rasterizePose(pose: KunPose): Raster {
  const pixels = new Int16Array(KUN_W * KUN_H).fill(-1);
  let clipped = 0;
  for (const part of pose.parts) {
    clipped += stamp(pixels, KUN_W, KUN_H, resolveSprite(part), part);
  }
  return { w: KUN_W, h: KUN_H, pixels, clipped };
}

const cache = new Map<string, Raster>();

export function rasterizePoseCached(pose: KunPose): Raster {
  const hit = cache.get(pose.id);
  if (hit) return hit;
  const raster = rasterizePose(pose);
  cache.set(pose.id, raster);
  return raster;
}

export function opaqueBounds(raster: Raster): {
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
} | null {
  let minX = raster.w;
  let minY = raster.h;
  let maxX = -1;
  let maxY = -1;
  for (let y = 0; y < raster.h; y++) {
    for (let x = 0; x < raster.w; x++) {
      if (raster.pixels[y * raster.w + x] < 0) continue;
      minX = Math.min(minX, x);
      minY = Math.min(minY, y);
      maxX = Math.max(maxX, x);
      maxY = Math.max(maxY, y);
    }
  }
  if (maxX < 0) return null;
  return { minX, minY, maxX, maxY };
}

/** Mean canvas position of pixels using any of the given palette indices. */
export function colorCentroid(
  raster: Raster,
  colors: readonly number[],
): { x: number; y: number; n: number } | null {
  const want = new Set(colors);
  let n = 0;
  let sx = 0;
  let sy = 0;
  for (let y = 0; y < raster.h; y++) {
    for (let x = 0; x < raster.w; x++) {
      const c = raster.pixels[y * raster.w + x];
      if (!want.has(c)) continue;
      n += 1;
      sx += x + 0.5;
      sy += y + 0.5;
    }
  }
  if (n === 0) return null;
  return { x: sx / n, y: sy / n, n };
}
