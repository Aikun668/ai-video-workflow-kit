import type { PartName, Sprite } from "../types";
import { blank, block, fill, outline, rowsOf } from "./grid";

function sprite(ax: number, ay: number, rows: readonly string[]): Sprite {
  const w = rows[0]?.length ?? 0;
  if (w === 0) throw new Error("empty block sprite");
  const pixels = new Int16Array(w * rows.length);
  rows.forEach((row, y) => {
    if (row.length !== w) throw new Error(`block sprite row ${y} is ${row.length}px, expected ${w}`);
    for (let x = 0; x < w; x++) {
      const ch = row[x];
      pixels[y * w + x] = ch === "." ? -1 : parseInt(ch, 16);
    }
  });
  return { w, h: rows.length, ax, ay, pixels };
}

/**
 * Front head. One silver hair block, yellow face, dot eyes, tiny mouth, orange beak.
 * No blush and no hair highlight ramp. Anchor is the bottom edge.
 */
function headFrontRows(): string[] {
  const g = blank(36, 44);
  fill(g, 4, 2, 28, 20, "6");
  fill(g, 6, 16, 24, 4, "5");
  fill(g, 8, 16, 20, 16, "a");
  fill(g, 11, 21, 3, 3, "0");
  fill(g, 21, 21, 3, 3, "0");
  fill(g, 16, 27, 4, 2, "0");
  fill(g, 14, 29, 8, 4, "d");
  fill(g, 14, 36, 8, 4, "1");
  return rowsOf(outline(g, 2));
}

/** Side head facing right. flipX makes it face left. */
function headSideRows(): string[] {
  const g = blank(40, 44);
  fill(g, 2, 2, 24, 22, "6");
  fill(g, 4, 18, 20, 4, "5");
  fill(g, 14, 16, 16, 16, "a");
  fill(g, 20, 21, 3, 3, "0");
  fill(g, 20, 27, 4, 2, "0");
  fill(g, 28, 24, 8, 5, "d");
  fill(g, 14, 34, 8, 6, "1");
  return rowsOf(outline(g, 2));
}

function bodyFrontRows(): string[] {
  const g = blank(18, 12);
  block(g, 0, 0, 18, 12, "1");
  fill(g, 2, 2, 14, 3, "9");
  return rowsOf(g);
}

function bodySideRows(): string[] {
  const g = blank(14, 12);
  block(g, 0, 0, 14, 12, "1");
  fill(g, 8, 2, 4, 3, "9");
  return rowsOf(g);
}

function armRows(): string[] {
  const g = blank(8, 12);
  block(g, 0, 0, 8, 12, "1");
  return rowsOf(g);
}

function legRows(): string[] {
  const g = blank(10, 18);
  block(g, 0, 0, 10, 18, "1");
  return rowsOf(g);
}

function ballRows(): string[] {
  const g = blank(14, 14);
  block(g, 0, 0, 14, 14, "d");
  fill(g, 3, 6, 8, 2, "e");
  return rowsOf(g);
}

function bottomAnchor(rows: string[]): Sprite {
  let minX = rows[0].length;
  let maxX = -1;
  let maxY = -1;
  rows.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      if (row[x] === ".") continue;
      minX = Math.min(minX, x);
      maxX = Math.max(maxX, x);
      maxY = Math.max(maxY, y);
    }
  });
  return sprite(Math.round((minX + maxX + 1) / 2), maxY + 1, rows);
}

const headFront = bottomAnchor(headFrontRows());
const headSide = bottomAnchor(headSideRows());
const bodyFront = sprite(9, 0, bodyFrontRows());
const bodySide = sprite(7, 0, bodySideRows());
const arm = sprite(4, 0, armRows());
const leg = sprite(5, 0, legRows());
const ball = sprite(7, 7, ballRows());

export const BLOCK_SPRITES: Record<PartName, Record<string, Sprite>> = {
  head: { front: headFront, side: headSide, default: headFront },
  body: { front: bodyFront, side: bodySide, default: bodyFront },
  arm: { default: arm },
  leg: { default: leg },
  ball: { default: ball },
};

export function blockSprite(part: PartName, variant = "default"): Sprite {
  const bank = BLOCK_SPRITES[part];
  const found = bank[variant] ?? bank.default;
  if (!found) throw new Error(`no block sprite ${part}/${variant}`);
  return found;
}
