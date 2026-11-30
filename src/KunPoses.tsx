import { useLayoutEffect, useRef } from "react";
import { AbsoluteFill, useVideoConfig } from "remotion";
import { ARMS_UP, SLEEP } from "./kun/poses";
import { paletteRgb } from "./kun/palette";
import { rasterizePose } from "./kun/raster";
import type { KunPose } from "./kun/types";

const SCALE = 4;

function paintPose(
  ctx: CanvasRenderingContext2D,
  pose: KunPose,
  ox: number,
  oy: number,
) {
  const raster = rasterizePose(pose);
  for (let y = 0; y < raster.h; y++) {
    for (let x = 0; x < raster.w; x++) {
      const col = raster.pixels[y * raster.w + x];
      const px = ox + x * SCALE;
      const py = oy + y * SCALE;
      if (col < 0) {
        const check = (Math.floor(x / 4) + Math.floor(y / 4)) % 2 === 0;
        ctx.fillStyle = check ? "#d7d7d7" : "#efefef";
      } else {
        const [r, g, b] = paletteRgb(col);
        ctx.fillStyle = `rgb(${r},${g},${b})`;
      }
      ctx.fillRect(px, py, SCALE, SCALE);
    }
  }
  ctx.strokeStyle = "#FC2624";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(ox + pose.pivot.x * SCALE, oy);
  ctx.lineTo(ox + pose.pivot.x * SCALE, oy + raster.h * SCALE);
  ctx.moveTo(ox, oy + pose.pivot.y * SCALE);
  ctx.lineTo(ox + raster.w * SCALE, oy + pose.pivot.y * SCALE);
  ctx.stroke();
}

/** Both named poses, nearest-neighbour ×4, for checking the puppet on its own. */
export const KunPoses: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  const { width, height } = useVideoConfig();

  useLayoutEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = "#1a1a1a";
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = "#f4f1ea";
    ctx.font = "600 22px sans-serif";
    ctx.fillText("sleep  侧躺 · 头朝左", 24, 36);
    ctx.fillText("arms-up  双手举起", 24 + 128 * SCALE + 48, 36);
    paintPose(ctx, SLEEP, 24, 56);
    paintPose(ctx, ARMS_UP, 24 + 128 * SCALE + 48, 56);
  }, [width, height]);

  return (
    <AbsoluteFill style={{ background: "#1a1a1a" }}>
      <canvas ref={ref} width={width} height={height} style={{ width, height, display: "block" }} />
    </AbsoluteFill>
  );
};

export const POSE_SHEET_W = 24 + 128 * SCALE + 48 + 128 * SCALE + 24;
export const POSE_SHEET_H = 56 + 128 * SCALE + 24;
