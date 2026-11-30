import type { PartName, Sprite } from "./types";

/**
 * Nibble characters are palette indices. "." is empty.
 * Rows of one sprite must share a width; the loader checks.
 */
function sprite(ax: number, ay: number, rows: readonly string[]): Sprite {
  const w = rows[0]?.length ?? 0;
  if (w === 0) {
    throw new Error("empty sprite");
  }
  const pixels = new Int16Array(w * rows.length);
  rows.forEach((row, y) => {
    if (row.length !== w) {
      throw new Error(`sprite row ${y} is ${row.length}px, expected ${w}`);
    }
    for (let x = 0; x < w; x++) {
      const ch = row[x];
      pixels[y * w + x] = ch === "." ? -1 : parseInt(ch, 16);
      if (ch !== "." && Number.isNaN(pixels[y * w + x])) {
        throw new Error(`bad pixel '${ch}'`);
      }
    }
  });
  return { w, h: rows.length, ax, ay, pixels };
}

/** Turn the outer opaque ring into outline colour 0 without changing the bounds. */
function edgeOutline(s: Sprite): Sprite {
  const pixels = new Int16Array(s.pixels);
  const on = (x: number, y: number) =>
    x >= 0 && y >= 0 && x < s.w && y < s.h && s.pixels[y * s.w + x] >= 0;
  for (let y = 0; y < s.h; y++) {
    for (let x = 0; x < s.w; x++) {
      if (!on(x, y)) continue;
      if (!on(x - 1, y) || !on(x + 1, y) || !on(x, y - 1) || !on(x, y + 1)) {
        pixels[y * s.w + x] = 0;
      }
    }
  }
  return { ...s, pixels };
}

function ballSprite(): Sprite {
  const w = 15;
  const h = 15;
  const pixels = new Int16Array(w * h).fill(-1);
  const cx = 7.5;
  const cy = 7.5;
  const r = 6.55;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const dx = x + 0.5 - cx;
      const dy = y + 0.5 - cy;
      const d = Math.hypot(dx, dy);
      if (d > r) continue;
      let col = 13;
      if (d > r - 1.05) col = 0;
      else if (Math.abs(dx) < 0.85 || Math.abs(dy) < 0.85) col = 14;
      else if (dx < -1.2 && dy < -1.2) col = 12;
      pixels[y * w + x] = col;
    }
  }
  return { w, h, ax: 7.5, ay: 7.5, pixels };
}

// Side-left head for sleep. Drawn in profile, face to the left, eye already closed.
// Not a rotated front head: the hair keeps the side-view volume. Neck is the bottom edge.
// Hair is stored one step lighter in the drawing and shifted onto the same stops the
// front head actually shows: highlight 7→6, light 6→5, mid 5→4, dark 4 stays 4.
const SIDE_HAIR_DEPTH: Record<string, string> = { "7": "6", "6": "5", "5": "4", "4": "4" };
function sideHairRows(rows: readonly string[]): string[] {
  return rows.map((row) => row.replace(/[4567]/g, (ch) => SIDE_HAIR_DEPTH[ch]));
}
const headSide = edgeOutline(
  sprite(17, 28, sideHairRows([
    ".............777777...............",
    "...........7777777777.............",
    ".........77666666666677...........",
    "........76655555555555667.........",
    ".......6655555555555555556........",
    "......655555555555555555556.......",
    "......6555544444444455555556......",
    ".....65555..........555555556.....",
    "....6555.aaaaaaaaaaa.55555556.....",
    "...655.aaaaaaaaaaaaaaa.5555556....",
    "...65.aaaaaaaaaaaaaaaaa.555556....",
    "..65.aaaaaa0000000aaaaaa.55556....",
    "..5.aaaaaaaa0aaa0aaaaaaa.55556....",
    "..5.aaaaaaa0000000aaaaaaa.5556....",
    "...aaaaaaaaaaaaaaaaaaaaaa.5556....",
    "...aaaaaaaaafffaaaaaaaaaa.556.....",
    "....aaaaaaaaffffaaaaaaaa.5556.....",
    "....aaaaaaaaaaaaaaaaaaa.55556.....",
    ".....555aaaaaaaaaaaaa.5555556.....",
    "......6555aaaaaaaaaa55555556......",
    ".......65555555555555555556.......",
    "........666555555555555566........",
    ".........6666555555555566.........",
    "..........066666666666660.........",
    "...........0666666666660..........",
    "............000000000000..........",
    ".............0000000000...........",
    "..............00000000............",
  ])),
);

// Front head, neck joint at the bottom edge. Glasses, blush, silver hair.
// Anchor (16, 26) is the bottom-centre edge so the neck meets the body.
const headFront = edgeOutline(
  sprite(16, 26, [
    "...........7777777777...........",
    ".........77666666666677.........",
    ".......766555555555555667.......",
    "......66555555555555555566......",
    ".....06555555555555555555560....",
    "....0655555444444444455555560...",
    "....0555aaaaaaaaaaaaaaaa55550...",
    "...055aaaaaaaaaaaaaaaaaaaa5550..",
    "...05aa0000000000000000aaa550...",
    "...05a00999110099911000aa550....",
    "...05a09999999099999990aa550....",
    "...05a09999999099999990aa50.....",
    "...05a00999110099911000aa50.....",
    "...055aa00000000000000aaa550....",
    "....055aaaaaaaaaaaaaaaaaa550....",
    "....05aaaffffaaaaaaffffaa550....",
    "....055aaffffaaaaaaffffa5550....",
    ".....055aaaaaaaaaaaaaaaa550.....",
    ".....0655aaaaaaaaaaaaaa5560.....",
    "......06555aaaaaaaaaa55560......",
    ".......066655aaaaaa555660.......",
    "........066600000006660.........",
    ".........0666666666660..........",
    "..........06666666660...........",
    "...........000000000............",
    "............00000000............",
  ]),
);

// Jacket with a white collar and placket. Anchor is the top-centre shoulder line.
// Built on a fixed grid so every row stays 16px; the coat reaches the hips.
const bodyFront = sprite(8, 0, Array.from({ length: 34 }, (_, y) => {
  const row = Array.from({ length: 16 }, () => "0");
  if (y > 0 && y < 33) {
    for (let x = 2; x <= 13; x++) row[x] = "3";
    row[2] = "2";
    row[13] = "1";
    if (y < 4) {
      for (let x = 4; x <= 11; x++) row[x] = "9";
    } else if (y < 26) {
      row[7] = "9";
      row[8] = "9";
    }
  }
  return row.join("");
}));

// Horizontal side torso for sleep. Thicker than the front jacket's width,
// so lying down does not collapse into a bar. Anchor is the body centre.
const bodySide = sprite(21, 12, Array.from({ length: 24 }, (_, y) => {
  let row = "";
  for (let x = 0; x < 42; x++) {
    const dx = (x + 0.5 - 21) / 20;
    const dy = (y + 0.5 - 12) / 11;
    const d = dx * dx + dy * dy;
    if (d > 1) {
      row += ".";
      continue;
    }
    if (d > 0.72) row += "0";
    else if (x >= 8 && x <= 13 && y >= 7 && y <= 12) row += "9";
    else if (dy > 0.35) row += "1";
    else if (dy < -0.15) row += "3";
    else row += "2";
  }
  return row;
}));

// Hanging arm, lighter on the left edge. Anchor is the top-centre shoulder.
const arm = edgeOutline(
  sprite(3, 0, [
    "033330",
    "033320",
    "033320",
    "033320",
    "023220",
    "023220",
    "023220",
    "022220",
    "022220",
    "022220",
    "012210",
    "012210",
    "011110",
    "011110",
    "001100",
    "001100",
    ".0000.",
    "..00..",
  ]),
);

// Short leg with a flat shoe. Anchor is the top-centre hip.
const leg = edgeOutline(
  sprite(4, 0, [
    "03333330",
    "03333330",
    "02333220",
    "02222220",
    "02222220",
    "01222110",
    "01111110",
    "00111100",
    "00111100",
    ".000000.",
    ".000000.",
    "00000000",
    "00000000",
    "00000000",
    ".000000.",
  ]),
);

export const SPRITES: Record<PartName, Record<string, Sprite>> = {
  head: { front: headFront, side: headSide, default: headFront },
  body: { front: bodyFront, side: bodySide, default: bodyFront },
  arm: { default: arm },
  leg: { default: leg },
  ball: { default: ballSprite() },
};

export function spriteOf(part: PartName, variant = "default"): Sprite {
  const bank = SPRITES[part];
  const sprite = bank[variant] ?? bank.default;
  if (!sprite) {
    throw new Error(`no sprite for ${part}/${variant}`);
  }
  return sprite;
}
