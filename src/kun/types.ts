export type PartName = "head" | "body" | "arm" | "leg" | "ball";

export type Sprite = {
  w: number;
  h: number;
  /** Joint in sprite pixel space. Pixel (i, j) covers [i, i+1) × [j, j+1). */
  ax: number;
  ay: number;
  /** Row-major palette index, or -1 for empty. */
  pixels: Int16Array;
};

/** One placed part. Later actions should retune these fields before adding parts. */
export type PartPose = {
  part: PartName;
  /** Defaults to "default". Head uses "front". */
  variant?: string;
  /** Anchor position on the 128×128 canvas (y grows downward). */
  x: number;
  y: number;
  /** Clockwise radians in canvas space. 0 keeps the sprite's authored direction. */
  rot: number;
  flipX?: boolean;
  /** Head only. Closed eyes are derived from the front head, not a new drawing. */
  eyes?: "open" | "closed";
};

export type KunPose = {
  id: "sleep" | "arms-up";
  label: string;
  pivot: { x: number; y: number };
  parts: readonly PartPose[];
};
