import { STANDING_PIVOT } from "../palette";
import type { PartPose } from "../types";
import { baseSprite } from "./sprites";

/**
 * Upright idle stands for the simplified base kit.
 * Pivot is the standing foot point (64, 112). Hair top is y = 48.
 * The side stand faces right. flipX on every part turns it to face left.
 */
const HAIR_TOP = 48;
const GROUND = STANDING_PIVOT.y;

const frontHead = baseSprite("head", "front");
const frontBody = baseSprite("body", "front");
const sideHead = baseSprite("head", "side");
const leg = baseSprite("leg");

const frontHeadY = HAIR_TOP + frontHead.ay;
const frontBodyY = frontHeadY - 6;
const legY = GROUND - leg.h;
const shoulderY = frontBodyY + 2;

const sideHeadY = HAIR_TOP + sideHead.ay;
const sideBodyY = sideHeadY;

export type BasePart = PartPose & { variant: string };

export type BasePose = {
  id: "idle-front" | "idle-side-right";
  label: string;
  facing: "front" | "right";
  pivot: { x: number; y: number };
  parts: readonly BasePart[];
};

const frontParts: readonly BasePart[] = [
  { part: "leg", variant: "default", x: 58, y: legY, rot: 0, flipX: true },
  { part: "leg", variant: "default", x: 70, y: legY, rot: 0, flipX: false },
  { part: "body", variant: "front", x: 64, y: frontBodyY, rot: 0 },
  { part: "head", variant: "front", x: 64, y: frontHeadY, rot: 0 },
  { part: "arm", variant: "default", x: 52, y: shoulderY, rot: 0, flipX: true },
  { part: "arm", variant: "default", x: 76, y: shoulderY, rot: 0, flipX: false },
  { part: "ball", variant: "default", x: 46, y: 88, rot: 0 },
];

const sideParts: readonly BasePart[] = [
  { part: "arm", variant: "default", x: 60, y: sideBodyY + 2, rot: 0, flipX: true },
  { part: "leg", variant: "default", x: 62, y: legY, rot: 0, flipX: true },
  { part: "leg", variant: "default", x: 68, y: legY, rot: 0, flipX: false },
  { part: "body", variant: "side", x: 64, y: sideBodyY, rot: 0 },
  { part: "head", variant: "side", x: 64, y: sideHeadY, rot: 0 },
  { part: "arm", variant: "default", x: 76, y: sideBodyY + 2, rot: 0, flipX: false },
  { part: "ball", variant: "default", x: 84, y: 88, rot: 0 },
];

export const IDLE_FRONT: BasePose = {
  id: "idle-front",
  label: "站立正面",
  facing: "front",
  pivot: { ...STANDING_PIVOT },
  parts: frontParts,
};

export const IDLE_SIDE_RIGHT: BasePose = {
  id: "idle-side-right",
  label: "站立侧面（朝右）",
  facing: "right",
  pivot: { ...STANDING_PIVOT },
  parts: sideParts,
};

export const BASE_POSES = {
  "idle-front": IDLE_FRONT,
  "idle-side-right": IDLE_SIDE_RIGHT,
} as const;

export const BASE_LAYOUT = {
  hairTop: HAIR_TOP,
  ground: GROUND,
  frontHeadY,
  frontBodyY,
  sideHeadY,
  sideBodyY,
  legY,
  shoulderY,
};
