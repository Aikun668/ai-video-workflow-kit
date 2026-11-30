/** Flat block drawing for the chunky prototype. Two-pixel outlines, no ramps. */
export function blank(w: number, h: number): string[][] {
  return Array.from({ length: h }, () => Array.from({ length: w }, () => "."));
}

export function fill(grid: string[][], x: number, y: number, w: number, h: number, ch: string) {
  for (let yy = y; yy < y + h; yy++) {
    for (let xx = x; xx < x + w; xx++) {
      if (yy < 0 || xx < 0 || yy >= grid.length || xx >= grid[0].length) continue;
      grid[yy][xx] = ch;
    }
  }
}

/** Filled ellipse. rx/ry are radii in pixels. */
export function disc(grid: string[][], cx: number, cy: number, rx: number, ry: number, ch: string) {
  for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid[0].length; x++) {
      const dx = (x + 0.5 - cx) / rx;
      const dy = (y + 0.5 - cy) / ry;
      if (dx * dx + dy * dy <= 1) grid[y][x] = ch;
    }
  }
}

/** Solid mass with a 2px near-black outline. */
export function block(grid: string[][], x: number, y: number, w: number, h: number, fillColor: string) {
  fill(grid, x, y, w, h, "0");
  if (w > 4 && h > 4) fill(grid, x + 2, y + 2, w - 4, h - 4, fillColor);
}

/** Grow a 2px outline onto empty pixels so overlapping fills share one silhouette. */
export function outline(grid: string[][], thickness = 2): string[][] {
  let current = grid.map((row) => row.slice());
  for (let step = 0; step < thickness; step++) {
    const next = current.map((row) => row.slice());
    for (let y = 0; y < current.length; y++) {
      for (let x = 0; x < current[0].length; x++) {
        if (current[y][x] !== ".") continue;
        const edge =
          (y > 0 && current[y - 1][x] !== ".") ||
          (y + 1 < current.length && current[y + 1][x] !== ".") ||
          (x > 0 && current[y][x - 1] !== ".") ||
          (x + 1 < current[0].length && current[y][x + 1] !== ".");
        if (edge) next[y][x] = "0";
      }
    }
    current = next;
  }
  return current;
}

/** Drop empty margins so the top row is the top of the mass. */
export function crop(grid: string[][]): string[][] {
  let minX = grid[0].length;
  let minY = grid.length;
  let maxX = -1;
  let maxY = -1;
  for (let y = 0; y < grid.length; y++) {
    for (let x = 0; x < grid[0].length; x++) {
      if (grid[y][x] === ".") continue;
      minX = Math.min(minX, x);
      minY = Math.min(minY, y);
      maxX = Math.max(maxX, x);
      maxY = Math.max(maxY, y);
    }
  }
  const out: string[][] = [];
  for (let y = minY; y <= maxY; y++) out.push(grid[y].slice(minX, maxX + 1));
  return out;
}

export function rowsOf(grid: string[][]): string[] {
  return grid.map((row) => row.join(""));
}
