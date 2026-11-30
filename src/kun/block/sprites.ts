import type { PartName, Sprite } from "../types";
import { blank, block, crop, disc, fill, outline, rowsOf } from "./grid";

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
  const g = blank(40, 48);
  disc(g, 20, 16, 16, 14, "6");
  disc(g, 20, 22, 15, 10, "5");
  disc(g, 20, 14, 15, 11, "6");
  disc(g, 20, 28, 11, 11, "a");
  fill(g, 13, 26, 3, 3, "0");
  fill(g, 24, 26, 3, 3, "0");
  fill(g, 18, 32, 4, 2, "0");
  disc(g, 20, 36, 5, 3.2, "d");
  fill(g, 16, 40, 8, 4, "1");
  return rowsOf(crop(outline(g, 2)));
}

/** Side head facing right. flipX makes it face left. */
function headSideRows(): string[] {
  const g = blank(46, 48);
  disc(g, 18, 16, 15, 14, "6");
  disc(g, 14, 24, 12, 10, "5");
  disc(g, 20, 14, 13, 10, "6");
  disc(g, 26, 26, 10, 10, "a");
  fill(g, 28, 24, 3, 3, "0");
  fill(g, 26, 30, 4, 2, "0");
  disc(g, 36, 28, 5.5, 3.4, "d");
  fill(g, 18, 38, 8, 5, "1");
  return rowsOf(crop(outline(g, 2)));
}

function bodyFrontRows(): string[] {
  const g = blank(22, 16);
  disc(g, 11, 8, 10, 7, "2");
  disc(g, 11, 11, 8, 4, "1");
  fill(g, 6, 3, 10, 3, "9");
  return rowsOf(crop(outline(g, 2)));
}

function bodySideRows(): string[] {
  const g = blank(26, 20);
  disc(g, 13, 10, 11, 8, "2");
  disc(g, 13, 13, 9, 5, "1");
  disc(g, 17, 7, 4, 3, "3");
  fill(g, 8, 3, 8, 3, "9");
  return rowsOf(crop(outline(g, 2)));
}

function armRows(): string[] {
  const g = blank(12, 22);
  disc(g, 6, 5, 3.6, 4.2, "2");
  disc(g, 6, 12, 2.8, 6, "2");
  disc(g, 4.6, 11, 1.5, 4.6, "1");
  disc(g, 7.6, 6, 1.3, 2, "3");
  disc(g, 6, 17.2, 2.8, 2.6, "2");
  return rowsOf(crop(outline(g, 2)));
}

function legRows(): string[] {
  const g = blank(16, 26);
  disc(g, 8, 7, 4.2, 6, "2");
  disc(g, 8, 15, 3.4, 6.2, "2");
  disc(g, 6.2, 14, 1.8, 5.2, "1");
  disc(g, 10, 8, 1.6, 2.4, "3");
  disc(g, 8, 21.2, 4.8, 3.2, "1");
  return rowsOf(crop(outline(g, 2)));
}

function ballRows(): string[] {
  const g = blank(18, 18);
  disc(g, 9, 9, 7.2, 7.2, "d");
  disc(g, 9, 11, 5.5, 3.4, "e");
  fill(g, 4, 8, 10, 2, "e");
  return rowsOf(crop(outline(g, 2)));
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

function topCenter(rows: string[]): Sprite {
  return sprite(Math.round(rows[0].length / 2), 0, rows);
}

function center(rows: string[]): Sprite {
  return sprite(Math.round(rows[0].length / 2), Math.round(rows.length / 2), rows);
}

const headFront = bottomAnchor(headFrontRows());
const headSide = bottomAnchor(headSideRows());
const bodyFront = topCenter(bodyFrontRows());
const bodySide = topCenter(bodySideRows());
const arm = topCenter(armRows());
const leg = topCenter(legRows());
const ball = center(ballRows());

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
