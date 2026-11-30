import { useLayoutEffect, useRef } from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { BLOCK_IDLE_FRONT, BLOCK_IDLE_SIDE_RIGHT } from "./kun/block/poses";
import { rasterizeBlock } from "./kun/block/raster";
import { paletteRgb } from "./kun/palette";
import type { Raster } from "./kun/raster";

/** Integer scale. Every source pixel is a 4×4 block. */
export const BLOCK_SCALE = 4;
const PAD = 16;
const GAP = 16;
const PANEL = 128 * BLOCK_SCALE;

export const BLOCK_SHEET_W = PAD + PANEL + GAP + PANEL + PAD;
export const BLOCK_SHEET_H = PAD + PANEL + PAD;

const PANELS: Raster[] = [rasterizeBlock(BLOCK_IDLE_FRONT), rasterizeBlock(BLOCK_IDLE_SIDE_RIGHT)];

function blit(ctx: CanvasRenderingContext2D, raster: Raster, ox: number, oy: number) {
  for (let y = 0; y < raster.h; y++) {
    for (let x = 0; x < raster.w; x++) {
      const col = raster.pixels[y * raster.w + x];
      const px = ox + x * BLOCK_SCALE;
      const py = oy + y * BLOCK_SCALE;
      if (col < 0) {
        const check = (Math.floor(x / 8) + Math.floor(y / 8)) % 2 === 0;
        ctx.fillStyle = check ? "#d0d0d0" : "#ececec";
      } else {
        const [r, g, b] = paletteRgb(col);
        ctx.fillStyle = `rgb(${r},${g},${b})`;
      }
      ctx.fillRect(px, py, BLOCK_SCALE, BLOCK_SCALE);
    }
  }
}

/** Static prototype sheet: standing front and standing side-right. */
export const KunBlockSheet: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  const { width, height } = useVideoConfig();

  useLayoutEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = "#111111";
    ctx.fillRect(0, 0, width, height);
    PANELS.forEach((raster, i) => {
      blit(ctx, raster, PAD + i * (PANEL + GAP), PAD);
    });
  }, [width, height]);

  return (
    <AbsoluteFill style={{ background: "#111111" }}>
      <canvas ref={ref} width={width} height={height} style={{ width, height, display: "block" }} />
    </AbsoluteFill>
  );
};
