import { useLayoutEffect, useRef } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { FPS } from "./camera/kit";
import { renderSmashCut, SMASH_H, SMASH_W } from "./camera/smashCut";

/** One smash cycle. 4.7s × 30fps = 141 frames, u in [0, 4.7). */
export const SMASH_FPS = FPS;
export const SMASH_FRAMES = 141;
export const SMASH_WIDTH = SMASH_W;
export const SMASH_HEIGHT = SMASH_H;

export const SmashCut: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  useLayoutEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;
    renderSmashCut(ctx, frame / fps);
  }, [frame, fps]);

  return (
    <AbsoluteFill style={{ background: "#ffffff" }}>
      <canvas
        ref={ref}
        width={width}
        height={height}
        style={{ width, height, display: "block" }}
      />
    </AbsoluteFill>
  );
};
