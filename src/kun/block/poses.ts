import { STANDING_PIVOT } from "../palette";
import type { PartPose } from "../types";
import { blockSprite } from "./sprites";

/** Upright idles in the chunky language. Side faces right; flipX turns the whole stand left. */
const HAIR_TOP = 48;
const GROUND = STANDING_PIVOT.y;

const frontHead = blockSprite("head", "front");
const sideHead = blockSprite("head", "side");
const leg = blockSprite("leg");
const armSprite = blockSprite("arm");

const frontHeadY = HAIR_TOP + frontHead.ay;
const frontBodyY = frontHeadY - 4;
const legY = GROUND - leg.h;
const shoulderY = frontBodyY + 2;
const armY = Math.min(shoulderY, GROUND - armSprite.h);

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
    { part: "leg", variant: "default", x: 52, y: legY, rot: 0, flipX: true },
    { part: "leg", variant: "default", x: 76, y: legY, rot: 0 },
    { part: "body", variant: "front", x: 64, y: frontBodyY, rot: 0 },
    { part: "head", variant: "front", x: 64, y: frontHeadY, rot: 0 },
    { part: "arm", variant: "default", x: 42, y: armY, rot: 0, flipX: true },
    { part: "arm", variant: "default", x: 90, y: armY, rot: 0 },
    { part: "ball", variant: "default", x: 32, y: armY + armSprite.h - 10, rot: 0 },
  ],
};

export const BLOCK_IDLE_SIDE_RIGHT: BlockPose = {
  id: "block-idle-side-right",
  label: "块面站立·侧面朝右",
  facing: "right",
  pivot: { ...STANDING_PIVOT },
  parts: [
    { part: "leg", variant: "default", x: 58, y: legY, rot: 0, flipX: true },
    { part: "leg", variant: "default", x: 72, y: legY, rot: 0 },
    { part: "body", variant: "side", x: 64, y: sideBodyY, rot: 0 },
    { part: "arm", variant: "default", x: 80, y: Math.min(sideBodyY + 2, GROUND - armSprite.h), rot: 0 },
    { part: "head", variant: "side", x: 62, y: sideHeadY, rot: 0 },
    { part: "ball", variant: "default", x: 90, y: Math.min(sideBodyY + 2, GROUND - armSprite.h) + armSprite.h - 10, rot: 0 },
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
