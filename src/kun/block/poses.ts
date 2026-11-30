import { STANDING_PIVOT } from "../palette";
import type { PartPose } from "../types";
import { blockSprite } from "./sprites";

/** Upright idles in the chunky language. Side faces right; flipX turns the whole stand left. */
const HAIR_TOP = 48;
const GROUND = STANDING_PIVOT.y;

const frontHead = blockSprite("head", "front");
const sideHead = blockSprite("head", "side");
const leg = blockSprite("leg");

const frontHeadY = HAIR_TOP + frontHead.ay;
const frontBodyY = frontHeadY - 4;
const legY = GROUND - leg.h;
const shoulderY = frontBodyY + 2;

const sideHeadY = HAIR_TOP + sideHead.ay;
const sideBodyY = sideHeadY - 2;

export type BlockPart = PartPose & { variant: string };

export type BlockPose = {
  id: "block-idle-front" | "block-idle-side-right";
  label: string;
  facing: "front" | "right";
  pivot: { x: number; y: number };
  parts: readonly BlockPart[];
};

export const BLOCK_IDLE_FRONT: BlockPose = {
  id: "block-idle-front",
  label: "块面站立·正面",
  facing: "front",
  pivot: { ...STANDING_PIVOT },
  parts: [
    { part: "leg", variant: "default", x: 58, y: legY, rot: 0, flipX: true },
    { part: "leg", variant: "default", x: 70, y: legY, rot: 0 },
    { part: "body", variant: "front", x: 64, y: frontBodyY, rot: 0 },
    { part: "head", variant: "front", x: 64, y: frontHeadY, rot: 0 },
    { part: "arm", variant: "default", x: 50, y: shoulderY, rot: 0, flipX: true },
    { part: "arm", variant: "default", x: 78, y: shoulderY, rot: 0 },
    { part: "ball", variant: "default", x: 42, y: shoulderY + 8, rot: 0 },
  ],
};

export const BLOCK_IDLE_SIDE_RIGHT: BlockPose = {
  id: "block-idle-side-right",
  label: "块面站立·侧面朝右",
  facing: "right",
  pivot: { ...STANDING_PIVOT },
  parts: [
    { part: "leg", variant: "default", x: 62, y: legY, rot: 0, flipX: true },
    { part: "leg", variant: "default", x: 68, y: legY, rot: 0 },
    { part: "body", variant: "side", x: 64, y: sideBodyY, rot: 0 },
    { part: "arm", variant: "default", x: 74, y: sideBodyY + 2, rot: 0 },
    { part: "head", variant: "side", x: 62, y: sideHeadY, rot: 0 },
    { part: "ball", variant: "default", x: 84, y: sideBodyY + 8, rot: 0 },
  ],
};

export const BLOCK_LAYOUT = {
  hairTop: HAIR_TOP,
  ground: GROUND,
  frontHeadY,
  frontBodyY,
  sideHeadY,
  sideBodyY,
  legY,
  shoulderY,
};
