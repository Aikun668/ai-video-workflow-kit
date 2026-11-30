import type { PartName, Sprite } from "../types";

/**
 * Simplified Kun base kit. Chunkier shapes and fewer interior pixels than the
 * Smash-cut puppet. Same 16-color palette. Views: front, and side facing right.
 */
function sprite(ax: number, ay: number, rows: readonly string[]): Sprite {
  const w = rows[0]?.length ?? 0;
  if (w === 0) throw new Error("empty base sprite");
  const pixels = new Int16Array(w * rows.length);
  rows.forEach((row, y) => {
    if (row.length !== w) throw new Error(`base sprite row ${y} is ${row.length}px, expected ${w}`);
    for (let x = 0; x < w; x++) {
      const ch = row[x];
      pixels[y * w + x] = ch === "." ? -1 : parseInt(ch, 16);
      if (ch !== "." && Number.isNaN(pixels[y * w + x])) throw new Error(`bad pixel '${ch}'`);
    }
  });
  return { w, h: rows.length, ax, ay, pixels };
}

/** Block of one palette nibble, or dots. */
const n = (ch: string, count: number) => ch.repeat(count);
const d = (count: number) => ".".repeat(count);

// Front head. Big hair block, two eyes, orange beak, two blush marks. Neck at the bottom edge.
const headFront = sprite(12, 36, [
  ".........666666.........",
  ".......06666666660......",
  "......0666666666660.....",
  ".....0665555555555560...",
  "....066555555555555560..",
  "...0665555555555555550..",
  "..066555555555555555560.",
  ".0665555555555555555550.",
  ".06555555555555555555560",
  "065555555555555555555560",
  "065555555555555555555560",
  ".0655555555555555555550.",
  "......666666666666......",
  "....0666666666666660....",
  "...0665555555555555560..",
  "..06655555555555555560..",
  "..05555555555555555550..",
  ".0655555555555555555560.",
  ".0555555aaaaaaaa5555550.",
  ".05555aaaaaaaaaaaa55550.",
  ".055aaaaaaaaaaaaaaaa550.",
  ".05aaa09900099000aaaa50.",
  ".05aaa09900099000aaaa50.",
  ".0aaaaa000000000aaaaaa0.",
  ".0aaaaaaaaddddaaaaaaaa0.",
  ".0aaaaaaaaddddaaaaaaaa0.",
  ".0ffaaaaaaaaaaaaaaaaff0.",
  ".0ffaaaaaaaaaaaaaaaaff0.",
  ".055aaaaaaaaaaaaaaaa550.",
  "..05aaaaaaaaaaaaaa550...",
  "..000aaaaaaaaaaaa000....",
  "...0099999999999900.....",
  "....00111111111100......",
  ".....001111111100.......",
  "......0000000000........",
  ".......00000000.........",
]);

// Side head, face and beak pointing right. flipX turns it to face left.
const headSide = sprite(12, 28, [
  "..........666666........",
  "........0666666660......",
  ".......065555555560.....",
  "......06555555555560....",
  ".....0655555555555560...",
  "....065555555555555560..",
  "...0655555555555555550..",
  "..06555555555555555550..",
  "........666666666666....",
  "......0666666666666660..",
  ".....06555555555555560..",
  "....0655555555555555560.",
  "...06555555555555555550.",
  "...05555555555555555550.",
  "..0555555555aaaaaa55550.",
  "..05555555aaaaaaaaa550..",
  "..0555555aaa9990aaaa50..",
  "..055555aaaa9990aaaa0...",
  "..05555aaaaaaaaddddd0...",
  "..05555aaaaafffaaddd0...",
  "...0555aaaaaaaffaadd0...",
  "....055aaaaaaaaaaaa00...",
  ".....00aaaaaaaaaaaa0....",
  ".......00aaaaaaaa000....",
  ".........0099999900.....",
  "..........001111100.....",
  "...........0000000......",
  "............00000.......",
]);

// Black jacket, white collar. Anchor is the top centre.
const bodyFront = sprite(7, 0, [
  d(2) + n("9", 10) + d(2),
  d(1) + "0" + n("9", 10) + "0" + d(1),
  "0" + n("1", 12) + "0",
  "0" + "19" + n("1", 8) + "91" + "0",
  "0" + "19" + n("1", 8) + "91" + "0",
  "0" + n("1", 12) + "0",
  "0" + n("1", 12) + "0",
  "0" + n("2", 12) + "0",
  "0" + n("1", 12) + "0",
  "0" + n("1", 12) + "0",
  d(1) + "0" + n("1", 10) + "0" + d(1),
  d(1) + "0" + n("1", 10) + "0" + d(1),
  d(2) + "0" + n("1", 8) + "0" + d(2),
  d(2) + n("0", 10) + d(2),
]);

// Profile torso, front of the jacket to the right (white trim on the right).
const bodySide = sprite(6, 0, [
  "..99999999..",
  ".0999999990.",
  "011111111990",
  "011111111910",
  "011111111110",
  "011111111110",
  "022222222220",
  "011111111110",
  "011111111110",
  ".0111111110.",
  ".0111111110.",
  "..00000000..",
]);

// One arm. The other side is flipX. Anchor is the top centre.
const arm = sprite(3, 0, [
  n("0", 6),
  "0" + n("1", 4) + "0",
  "0" + n("1", 4) + "0",
  "0" + n("2", 4) + "0",
  "0" + n("1", 4) + "0",
  "0" + n("1", 4) + "0",
  "0" + n("1", 4) + "0",
  "0" + n("1", 4) + "0",
  d(1) + n("0", 4) + d(1),
  d(1) + n("0", 4) + d(1),
  d(2) + n("0", 2) + d(2),
]);

// One leg with a flat shoe. Anchor is the top centre.
const leg = sprite(4, 0, [
  n("0", 8),
  "0" + n("1", 6) + "0",
  "0" + n("1", 6) + "0",
  "0" + n("1", 6) + "0",
  "0" + n("1", 6) + "0",
  "0" + n("1", 6) + "0",
  "0" + n("1", 6) + "0",
  "0" + n("1", 6) + "0",
  "0" + n("1", 6) + "0",
  "0" + n("1", 6) + "0",
  "0" + n("1", 6) + "0",
  "0" + n("1", 6) + "0",
  "0" + n("1", 6) + "0",
  "0" + n("2", 6) + "0",
  "0" + n("1", 6) + "0",
  "0" + n("1", 6) + "0",
  "0" + n("1", 6) + "0",
  "0" + n("1", 6) + "0",
  "0" + n("1", 6) + "0",
  "0" + n("1", 6) + "0",
  d(1) + "0" + n("1", 4) + "0" + d(1),
  d(1) + n("0", 6) + d(1),
  n("0", 8),
  n("0", 8),
  d(1) + n("0", 6) + d(1),
]);

// Chunky ball. Anchor is the centre.
const ball = sprite(6, 6, [
  "...00000...",
  ".00dddd00..",
  "0dddceddd0.",
  "0cdeeeeed0.",
  "0eeeeeeee0.",
  "0eeeeeeee0.",
  "0eeeeeeee0.",
  "0deeeeeed0.",
  "0dddceddd0.",
  ".00dddd00..",
  "...00000...",
]);

export const BASE_SPRITES: Record<PartName, Record<string, Sprite>> = {
  head: { front: headFront, side: headSide, default: headFront },
  body: { front: bodyFront, side: bodySide, default: bodyFront },
  arm: { default: arm },
  leg: { default: leg },
  ball: { default: ball },
};

export function baseSprite(part: PartName, variant = "default"): Sprite {
  const bank = BASE_SPRITES[part];
  const found = bank[variant] ?? bank.default;
  if (!found) throw new Error(`no base sprite for ${part}/${variant}`);
  return found;
}
