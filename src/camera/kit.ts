// Motion Prompt camera kit · MIT License (c) 2026 Shohei Ohtaki
// https://showheyohtaki.github.io/motion-prompt/api/v1/kit/camera.js
//
// Ported for the Kun smash cut. Shapes, timing helpers and colours match the
// reference. The blue mannequin is not used; the shot supplies Kun instead.

export const CW = 539;
export const CH = 208;
export const FPS = 30;
export const HOLD = 9.4;
export const CYC = HOLD / 2;
export const RESET = 0.5;

export const C = {
  bg: "#F4F3F0",
  card: "#FFFFFF",
  border: "#E3E1DC",
  ink: "#1E1E21",
  sub: "#8E8E93",
  faint: "#C9C9CC",
  blue: "#2F6BEB",
  blueM: "#9DB8F6",
  blueL: "#C9D8FB",
  blueXL: "#E4ECFE",
  blueBg: "#F1F5FF",
  grid: "#ECECEC",
  g1: "#F1F0EE",
  g2: "#E2E1DE",
  g3: "#CFCECB",
  g4: "#A9A8A5",
} as const;

export const EN = '"Helvetica Neue", "SF Pro Display", "Liberation Sans", system-ui, sans-serif';
export const MONO =
  '"SF Mono", ui-monospace, Menlo, "DejaVu Sans Mono", "WenQuanYi Micro Hei", "Droid Sans Fallback", monospace';

export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a: number, b: number, x: number) => a + (b - a) * x;
export const P = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
export const eIOs = (x: number) => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
export const mod = (a: number, n: number) => ((a % n) + n) % n;

export function rr(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

export function txt(
  ctx: CanvasRenderingContext2D,
  s: string,
  x: number,
  y: number,
  font: string,
  col: string,
  align: CanvasTextAlign = "left",
  base: CanvasTextBaseline = "alphabetic",
) {
  ctx.font = font;
  ctx.fillStyle = col;
  ctx.textAlign = align;
  ctx.textBaseline = base;
  ctx.letterSpacing = "0px";
  ctx.fillText(s, x, y);
}

export function tw(ctx: CanvasRenderingContext2D, s: string, font: string) {
  ctx.font = font;
  return ctx.measureText(s).width;
}

export const F0 = 330;
export type Cam = {
  x: number;
  y: number;
  z: number;
  yaw: number;
  pitch: number;
  roll: number;
  f: number;
};

export function cam(o: Partial<Cam> = {}): Cam {
  return { x: 0, y: 1.5, z: 0, yaw: 0, pitch: 0, roll: 0, f: F0, ...o };
}

export type Proj = { x: number; y: number; z: number; s: number; cx: number; cy: number };

export function proj(c: Cam, X: number, Y: number, Z: number): Proj {
  const dx = X - c.x;
  const dy = Y - c.y;
  const dz = Z - c.z;
  const cy = Math.cos(c.yaw);
  const sy = Math.sin(c.yaw);
  const x1 = dx * cy - dz * sy;
  const z1 = dx * sy + dz * cy;
  const cp = Math.cos(c.pitch);
  const sp = Math.sin(c.pitch);
  const y2 = dy * cp - z1 * sp;
  const z2 = dy * sp + z1 * cp;
  return { x: (c.f * x1) / z2, y: (-c.f * y2) / z2, z: z2, s: c.f / z2, cx: x1, cy: y2 };
}

function camZ(c: Cam, X: number, Y: number, Z: number) {
  return proj(c, X, Y, Z).z;
}

const NEAR = 0.25;

function seg(ctx: CanvasRenderingContext2D, c: Cam, a: number[], b: number[]) {
  let za = camZ(c, a[0], a[1], a[2]);
  let zb = camZ(c, b[0], b[1], b[2]);
  if (za < NEAR && zb < NEAR) return;
  if (za < NEAR) {
    const t = (NEAR - za) / (zb - za);
    a = a.map((v, i) => lerp(v, b[i], t));
  } else if (zb < NEAR) {
    const t = (NEAR - zb) / (za - zb);
    b = b.map((v, i) => lerp(v, a[i], t));
  }
  const p = proj(c, a[0], a[1], a[2]);
  const q = proj(c, b[0], b[1], b[2]);
  ctx.moveTo(p.x, p.y);
  ctx.lineTo(q.x, q.y);
}

function poly(ctx: CanvasRenderingContext2D, c: Cam, pts: number[][]) {
  ctx.beginPath();
  pts.forEach((p, i) => {
    const q = proj(c, p[0], p[1], p[2]);
    if (i) ctx.lineTo(q.x, q.y);
    else ctx.moveTo(q.x, q.y);
  });
  ctx.closePath();
}

function sprite(
  ctx: CanvasRenderingContext2D,
  c: Cam,
  X: number,
  Y: number,
  Z: number,
  fn: (ctx: CanvasRenderingContext2D, s: number) => void,
) {
  const p = proj(c, X, Y, Z);
  if (p.z < NEAR) return;
  ctx.save();
  ctx.translate(p.x, p.y);
  ctx.scale(p.s, -p.s);
  fn(ctx, p.s);
  ctx.restore();
}

function tree(ctx: CanvasRenderingContext2D, _s: number, h = 4, col: string = C.g2) {
  ctx.fillStyle = C.g3;
  ctx.fillRect((-0.09 * h) / 4, 0, (0.18 * h) / 4, h * 0.55);
  ctx.fillStyle = col;
  ctx.beginPath();
  ctx.arc(0, h * 0.68, h * 0.3, 0, 7);
  ctx.fill();
}

function building(ctx: CanvasRenderingContext2D, s: number, w: number, h: number, col: string = C.g1) {
  ctx.fillStyle = col;
  ctx.fillRect(-w / 2, 0, w, h);
  ctx.strokeStyle = C.g3;
  ctx.lineWidth = 1.4 / s;
  ctx.strokeRect(-w / 2, 0, w, h);
  ctx.fillStyle = C.g2;
  for (let y = h - 1.6; y > 1; y -= 1.8) {
    for (let x = -w / 2 + 0.6; x < w / 2 - 0.7; x += 1.3) ctx.fillRect(x, y, 0.6, 0.8);
  }
}

const MTN_FAR = [
  [-420, 0], [-300, 22], [-230, 8], [-150, 30], [-80, 12], [-20, 34],
  [50, 14], [120, 28], [190, 6], [260, 26], [340, 10], [420, 0],
];
const MTN_NEAR = [
  [-260, 0], [-190, 12], [-140, 4], [-70, 18], [-20, 6], [30, 15],
  [95, 3], [160, 16], [230, 5], [300, 0],
];
const BLD: number[][] = [
  [-17, 4, 9], [-12, 3.2, 13], [-8, 2.6, 7], [11, 3.4, 11], [15.5, 4, 8],
  [20, 3, 15], [-24, 3.5, 10], [26, 4, 7],
];

export type KunDraw = {
  x: number;
  y: number;
  z: number;
  draw: (ctx: CanvasRenderingContext2D, camera: Cam, w: number, h: number) => void;
};

export type WorldOpts = {
  buildings?: boolean;
  trees?: boolean;
  mountains?: boolean;
  grid?: boolean;
  city?: boolean;
  sky?: string;
  sun?: number[] | null;
  sunCol?: string;
  sunScale?: number;
  blurBg?: number;
  blurFg?: number;
  gridX?: number;
  mtnZ?: number;
  kun?: KunDraw;
  extra?: [number, number, number, (ctx: CanvasRenderingContext2D, s: number) => void, boolean?][];
  after?: (ctx: CanvasRenderingContext2D, c: Cam) => void;
};

export function world(ctx: CanvasRenderingContext2D, w: number, h: number, c: Cam, o: WorldOpts = {}) {
  ctx.save();
  ctx.translate(w / 2, h / 2);
  ctx.rotate(c.roll || 0);
  const blurBg = o.blurBg || 0;
  const blurFg = o.blurFg || 0;
  const setBlur = (b: number) => {
    ctx.filter = b > 0.05 ? `blur(${b.toFixed(2)}px)` : "none";
  };
  if (o.sky) {
    ctx.fillStyle = o.sky;
    ctx.fillRect(-w * 2, -h * 3, w * 4, h * 6);
  }
  setBlur(blurBg);
  const sun = o.sun === undefined ? [30, 30, 170] : o.sun;
  if (sun) {
    const p = proj(c, sun[0], sun[1], sun[2]);
    if (p.z > NEAR) {
      ctx.fillStyle = o.sunCol || C.blueL;
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(0, 5.5 * p.s * (o.sunScale || 1)), 0, 7);
      ctx.fill();
    }
  }
  if (o.mountains !== false) {
    const off = o.mtnZ || 0;
    ctx.fillStyle = C.blueXL;
    poly(ctx, c, MTN_FAR.map(([x, y]) => [x, y, 175 + off]));
    ctx.fill();
    ctx.fillStyle = C.blueL;
    poly(ctx, c, MTN_NEAR.map(([x, y]) => [x, y, 120 + off]));
    ctx.fill();
  }
  if (o.grid !== false) {
    ctx.save();
    setBlur(blurBg * 0.6);
    ctx.strokeStyle = C.grid;
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    const z0 = Math.floor(c.z / 2) * 2;
    const xs = o.gridX || 40;
    for (let z = z0 + 2; z <= z0 + 90; z += z - z0 < 30 ? 2 : 6) seg(ctx, c, [-xs + c.x, 0, z], [xs + c.x, 0, z]);
    for (let x = Math.floor(c.x / 2) * 2 - xs; x <= c.x + xs; x += 2) seg(ctx, c, [x, 0, z0 + 0.5], [x, 0, z0 + 90]);
    ctx.stroke();
    ctx.strokeStyle = C.g2;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    seg(ctx, c, [c.x - 400, 0, c.z + 300], [c.x + 400, 0, c.z + 300]);
    ctx.stroke();
    ctx.restore();
  }
  const list: {
    z: number;
    X: number;
    Y: number;
    Z: number;
    fn: (ctx: CanvasRenderingContext2D, s: number) => void;
    fg?: boolean;
  }[] = [];
  const add = (
    X: number,
    Y: number,
    Z: number,
    fn: (ctx: CanvasRenderingContext2D, s: number) => void,
    fg?: boolean,
  ) => list.push({ z: camZ(c, X, Y, Z), X, Y, Z, fn, fg });
  if (o.buildings !== false) {
    BLD.forEach(([x, bw, bh]) => add(x, 0, 48, (k, s) => building(k, s, bw, bh)));
  }
  if (o.trees !== false) {
    ([[-7, 22], [6.5, 19], [9.5, 24], [-11, 26], [3, 30]] as const).forEach(([x, z]) =>
      add(x, 0, z, (k, s) => tree(k, s, 4)),
    );
  }
  if (o.extra) o.extra.forEach((e) => add(e[0], e[1], e[2], e[3], e[4]));
  if (o.kun) {
    const kp = o.kun;
    add(kp.x, kp.y, kp.z, (k) => kp.draw(k, c, w, h));
  }
  list.sort((a, b) => b.z - a.z);
  for (const it of list) {
    setBlur(it.fg ? blurFg : blurBg);
    sprite(ctx, c, it.X, it.Y, it.Z, it.fn);
  }
  ctx.filter = "none";
  if (o.after) o.after(ctx, c);
  ctx.restore();
}

function mkCanvas(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
}

let tmp2: HTMLCanvasElement | null = null;
function getTmp2() {
  if (!tmp2) tmp2 = mkCanvas(CW, CH);
  return tmp2;
}

export function clear(k: CanvasRenderingContext2D, w = CW, h = CH) {
  k.setTransform(1, 0, 0, 1, 0, 0);
  k.globalAlpha = 1;
  k.filter = "none";
  k.fillStyle = "#FFFFFF";
  k.fillRect(0, 0, w, h);
}

export function blend(
  k: CanvasRenderingContext2D,
  fnA: (k: CanvasRenderingContext2D) => void,
  fnB: (k: CanvasRenderingContext2D) => void,
  a: number,
) {
  if (a <= 0.001) return fnA(k);
  if (a >= 0.999) return fnB(k);
  fnA(k);
  const off = getTmp2();
  const tk = off.getContext("2d", { willReadFrequently: true });
  if (!tk) return fnA(k);
  clear(tk);
  fnB(tk);
  k.save();
  k.globalAlpha = a;
  k.imageSmoothingEnabled = false;
  k.drawImage(off, 0, 0);
  k.restore();
}

export function viewfinder(
  k: CanvasRenderingContext2D,
  w: number,
  h: number,
  t: number,
  hud: string | null | undefined,
) {
  k.save();
  const m = 13;
  const L = 20;
  k.strokeStyle = "#8F8F94";
  k.lineWidth = 2.6;
  k.lineCap = "round";
  k.beginPath();
  ([[m, m, 1, 1], [w - m, m, -1, 1], [m, h - m, 1, -1], [w - m, h - m, -1, -1]] as const).forEach(
    ([x, y, sx, sy]) => {
      k.moveTo(x, y + sy * L);
      k.lineTo(x, y);
      k.lineTo(x + sx * L, y);
    },
  );
  k.stroke();
  k.strokeStyle = "rgba(143,143,148,.55)";
  k.lineWidth = 1.6;
  k.beginPath();
  k.moveTo(w / 2 - 7, h / 2);
  k.lineTo(w / 2 + 7, h / 2);
  k.moveTo(w / 2, h / 2 - 7);
  k.lineTo(w / 2, h / 2 + 7);
  k.stroke();
  const blink = 0.55 + 0.45 * Math.cos((t * Math.PI * 2 * 9) / HOLD);
  k.fillStyle = C.blue;
  k.globalAlpha = blink;
  k.beginPath();
  k.arc(m + 16, m + 17, 5, 0, 7);
  k.fill();
  k.globalAlpha = 1;
  txt(k, "REC", m + 27, m + 17, `600 14px ${MONO}`, "#7D7D82", "left", "middle");
  if (hud) {
    const f = `600 15px ${MONO}`;
    const ww = tw(k, hud, f);
    k.fillStyle = "rgba(255,255,255,.82)";
    rr(k, w - m - 14 - ww - 10, m + 6, ww + 20, 23, 6);
    k.fill();
    txt(k, hud, w - m - 14, m + 18, f, "#6E6E73", "right", "middle");
  }
  k.restore();
}

export function shot(
  fn: (k: CanvasRenderingContext2D, w: number, h: number, u: number, cyc: number) => string | null,
) {
  return (k: CanvasRenderingContext2D, w: number, h: number, u: number) => {
    // Stay on the exact frame time when it is already inside one cycle.
    // mod(2.4, 4.7) is 2.3999999999999995, which would miss the cut at 2.4.
    const uu = u >= 0 && u < CYC ? u : mod(u, CYC);
    const cyc = Math.floor(u / CYC);
    k.fillStyle = "#FFFFFF";
    k.fillRect(0, 0, w, h);
    k.save();
    const hud = fn(k, w, h, uu, cyc);
    k.restore();
    k.globalAlpha = 1;
    k.filter = "none";
    viewfinder(k, w, h, u, hud);
  };
}

/** 8-bar volume meter, bottom left. Levels and geometry match element 22. */
export function meter(k: CanvasRenderingContext2D, w: number, h: number, lv: number) {
  const x = 24;
  const y = h - 22;
  const n = 8;
  for (let i = 0; i < n; i++) {
    k.fillStyle = (i + 0.5) / n < lv ? C.blue : C.g2;
    k.fillRect(x + i * 9, y - 6 - i * 2.2, 6, 6 + i * 2.2);
  }
}
