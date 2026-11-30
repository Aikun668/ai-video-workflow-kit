import { useLayoutEffect, useRef } from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { IDLE_FRONT, IDLE_SIDE_RIGHT } from "./kun/base/poses";
import { rasterizeBase, rasterizeExploded } from "./kun/base/raster";
import { paletteRgb } from "./kun/palette";
import type { Raster } from "./kun/raster";

/** Integer scale so every source pixel stays a sharp block. */
export const BASE_SCALE = 4;
export const BASE_FPS = 30;
export const BASE_FRAMES = 60;

const PAD = 16;
const GAP = 16;
const LABEL = 28;
const PANEL = 128 * BASE_SCALE;

export const BASE_KIT_W = PAD + PANEL * 3 + GAP * 2 + PAD;
export const BASE_KIT_H = LABEL + PANEL + PAD;

function blit(ctx: CanvasRenderingContext2D, raster: Raster, ox: number, oy: number) {
  for (let y = 0; y < raster.h; y++) {
    for (let x = 0; x < raster.w; x++) {
      const col = raster.pixels[y * raster.w + x];
      const px = ox + x * BASE_SCALE;
      const py = oy + y * BASE_SCALE;
      if (col < 0) {
        const check = (Math.floor(x / 4) + Math.floor(y / 4)) % 2 === 0;
        ctx.fillStyle = check ? "#cfcfcf" : "#e8e8e8";
      } else {
        const [r, g, b] = paletteRgb(col);
        ctx.fillStyle = `rgb(${r},${g},${b})`;
      }
      ctx.fillRect(px, py, BASE_SCALE, BASE_SCALE);
    }
  }
}

const PANELS: { title: string; raster: Raster }[] = [
  { title: "idle-front", raster: rasterizeBase(IDLE_FRONT) },
  { title: "idle-side-right", raster: rasterizeBase(IDLE_SIDE_RIGHT) },
  { title: "parts", raster: rasterizeExploded() },
];

/** Standing front, standing side (facing right), and the exploded base kit. */
export const KunBaseKit: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  const { width, height } = useVideoConfig();

  useLayoutEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = "#1c1c1c";
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = "#f3efe6";
    ctx.font = "600 18px sans-serif";
    ctx.textBaseline = "middle";
    PANELS.forEach((panel, i) => {
      const ox = PAD + i * (PANEL + GAP);
      ctx.fillText(panel.title, ox, LABEL / 2);
      blit(ctx, panel.raster, ox, LABEL);
    });
  }, [width, height]);

  return (
    <AbsoluteFill style={{ background: "#1c1c1c" }}>
      <canvas ref={ref} width={width} height={height} style={{ width, height, display: "block" }} />
    </AbsoluteFill>
  );
};
