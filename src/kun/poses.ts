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
 * Side-lying, head to the left. Head and body are the side viewpoint,
 * already drawn for this pose (rotation stays near 0). Limbs are the
 * shared parts, turned so the feet point right and the arms rest on the chest.
 */
const sideHead = spriteOf("head", "side");
const sideBody = spriteOf("body", "side");
const sleepBodyX = SLEEP_PIVOT.x;
const sleepBodyY = SLEEP_PIVOT.y;
const sleepHeadX = sleepBodyX - 14;
// Neck (bottom edge of the side head) tucks into the top of the side body.
const sleepHeadY = sleepBodyY - sideBody.ay + 8;
const sleepHipX = sleepBodyX + 16;

const sleepParts: readonly PartPose[] = [
  { part: "leg", variant: "default", x: sleepHipX, y: sleepBodyY + 3, rot: -Math.PI / 2 + 0.08, flipX: false },
  { part: "leg", variant: "default", x: sleepHipX - 2, y: sleepBodyY - 3, rot: -Math.PI / 2 - 0.04, flipX: true },
  { part: "arm", variant: "default", x: sleepBodyX - 8, y: sleepBodyY + 4, rot: -Math.PI / 2 + 0.35, flipX: false },
  { part: "body", variant: "side", x: sleepBodyX, y: sleepBodyY, rot: 0 },
  { part: "head", variant: "side", x: sleepHeadX, y: sleepHeadY, rot: 0 },
  { part: "arm", variant: "default", x: sleepBodyX + 2, y: sleepBodyY - 2, rot: -Math.PI / 2 + 0.7, flipX: true },
  // Basketball held on the chest, drawn last.
  { part: "ball", variant: "default", x: sleepBodyX + 2, y: sleepBodyY + 6, rot: 0.25 },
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
  sleepHead: { x: sleepHeadX, y: sleepHeadY, variant: "side" as const },
  sleepBody: { x: sleepBodyX, y: sleepBodyY, variant: "side" as const },
};
