import { SLEEP_PIVOT, STANDING_PIVOT } from "./palette";
import { spriteOf } from "./sprites";
import type { KunPose, PartPose } from "./types";

/**
 * Named pose parameter sets.
 *
 * Canvas is 128×128, y grows downward.
 * `rot` is clockwise radians. `flipX` mirrors the part around its anchor
 * before that rotation. Arms-up keeps the standing foot pivot (64, 112)
 * and a 64px hair-to-ground span. Sleep uses the body-centre pivot (64, 64)
 * with the head turned to the left (top of the head points left).
 *
 * Head top edge sits on y = 48, so hair-to-ground is exactly 64px.
 * Leg bottom edge sits on y = 112.
 */
const head = spriteOf("head", "front");
const body = spriteOf("body", "front");
const leg = spriteOf("leg");

const HAIR_TOP = 48;
const GROUND = STANDING_PIVOT.y;
const headY = HAIR_TOP + head.ay;
const bodyY = headY - 8;
const legY = GROUND - (leg.h - leg.ay);

const shoulderY = bodyY + 3;
const shoulderSpread = 10;
const hipSpread = 6;

/** Outward from straight up. Hands finish beside the ball. */
const ARM_OUT = 0.42;

const armsUpParts: readonly PartPose[] = [
  { part: "leg", variant: "default", x: STANDING_PIVOT.x - hipSpread, y: legY, rot: -0.16, flipX: true },
  { part: "leg", variant: "default", x: STANDING_PIVOT.x + hipSpread, y: legY, rot: 0.16, flipX: false },
  { part: "body", variant: "front", x: STANDING_PIVOT.x, y: bodyY, rot: 0 },
  { part: "head", variant: "front", x: STANDING_PIVOT.x, y: headY, rot: 0, eyes: "open" },
  {
    part: "arm",
    variant: "default",
    x: STANDING_PIVOT.x - shoulderSpread,
    y: shoulderY,
    rot: Math.PI - ARM_OUT,
    flipX: true,
  },
  {
    part: "arm",
    variant: "default",
    x: STANDING_PIVOT.x + shoulderSpread,
    y: shoulderY,
    rot: Math.PI + ARM_OUT,
    flipX: false,
  },
  // Ball rests on the hair, between the raised hands.
  { part: "ball", variant: "default", x: STANDING_PIVOT.x, y: HAIR_TOP - 1, rot: 0.2 },
];

/**
 * Side-lying, facing the camera, head to the left.
 * Each upright part is turned a quarter-turn counter-clockwise (−π/2),
 * so hair / shoulders / hips point left and feet point right.
 * The jacket's midpoint sits on the body-centre pivot.
 */
const LAY = -Math.PI / 2;
const sleepNeckY = SLEEP_PIVOT.y;
const sleepShoulderX = SLEEP_PIVOT.x - body.h / 2;
// Neck sits inside the shoulder so the rotated head meets the jacket.
const sleepNeckX = sleepShoulderX + 8;

const sleepParts: readonly PartPose[] = [
  {
    part: "leg",
    variant: "default",
    x: sleepShoulderX + body.h - 6,
    y: sleepNeckY + 4,
    rot: LAY + 0.12,
    flipX: false,
  },
  {
    part: "leg",
    variant: "default",
    x: sleepShoulderX + body.h - 8,
    y: sleepNeckY - 2,
    rot: LAY + 0.02,
    flipX: true,
  },
  { part: "arm", variant: "default", x: sleepShoulderX + 6, y: sleepNeckY + 5, rot: LAY + 0.2, flipX: false },
  { part: "body", variant: "front", x: sleepShoulderX, y: sleepNeckY, rot: LAY },
  {
    part: "head",
    variant: "front",
    x: sleepNeckX,
    y: sleepNeckY,
    rot: LAY,
    eyes: "closed",
  },
  {
    part: "arm",
    variant: "default",
    x: sleepShoulderX + 16,
    y: sleepNeckY - 1,
    rot: LAY + 0.45,
    flipX: true,
  },
  // Basketball hugged against the chest, drawn last so it sits in front.
  { part: "ball", variant: "default", x: SLEEP_PIVOT.x + 2, y: sleepNeckY + 8, rot: 0.3 },
];

export const ARMS_UP: KunPose = {
  id: "arms-up",
  label: "双手举起",
  pivot: { ...STANDING_PIVOT },
  parts: armsUpParts,
};

export const SLEEP: KunPose = {
  id: "sleep",
  label: "侧躺睡觉",
  pivot: { ...SLEEP_PIVOT },
  parts: sleepParts,
};

export const POSES = {
  sleep: SLEEP,
  "arms-up": ARMS_UP,
} as const;

export type PoseId = keyof typeof POSES;

export function poseById(id: PoseId): KunPose {
  return POSES[id];
}

/** Body metrics used to place the standing pose. Exposed for the report and tests. */
export const POSE_LAYOUT = {
  hairTop: HAIR_TOP,
  ground: GROUND,
  headY,
  bodyY,
  legY,
  shoulderY,
  shoulderSpread,
  hipSpread,
  armOut: ARM_OUT,
  sleepNeck: { x: sleepNeckX, y: sleepNeckY },
  lay: LAY,
};
