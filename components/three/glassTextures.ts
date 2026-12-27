import * as THREE from 'three';

/* Canvas-drawn content for the floating glass objects in the hero.
   Transparent backgrounds: the glass body is rendered by the panel shader.
   Two palettes are baked: light (dark ink) and dark (light ink). */

const YELLOW = '#DFFF45';
const FONT = '"Plus Jakarta Sans", "Inter", "Helvetica Neue", Arial, sans-serif';
const MONO = '"JetBrains Mono", ui-monospace, Menlo, monospace';

export type TextureKey =
  | 'gst'
  | 'tds'
  | 'arch1'
  | 'arch2'
  | 'chart'
  | 'form3cd'
  | 'figures'
  | 'schedule'
  | 'ledger';

export type TextureSet = Record<TextureKey, THREE.CanvasTexture>;

interface Palette {
  ink: string;
  muted: string;
  bar: string;
  panel: string;
  hair: string;
  hairSoft: string;
  onAccent: string;
  bars: [string, string, string, string];
}

const LIGHT_PAL: Palette = {
  ink: '#141514',
  muted: '#636b67',
  bar: '#c6cdca',
  panel: 'rgba(17,17,17,0.06)',
  hair: 'rgba(17,17,17,0.16)',
  hairSoft: 'rgba(17,17,17,0.10)',
  onAccent: '#111111',
  bars: ['#c3c9c7', '#9aa29f', '#6f7774', '#454b49'],
};

const DARK_PAL: Palette = {
  ink: '#f4f6f4',
  muted: '#b6beb9',
  bar: '#4b5451',
  panel: 'rgba(255,255,255,0.08)',
  hair: 'rgba(255,255,255,0.24)',
  hairSoft: 'rgba(255,255,255,0.14)',
  onAccent: '#111111',
  bars: ['#3d4542', '#59635f', '#7a8581', '#a3aeaa'],
};

type DrawFn = (ctx: CanvasRenderingContext2D, w: number, h: number, P: Palette) => void;

interface TexSpec {
  key: TextureKey;
  w: number;
  h: number;
  draw: DrawFn;
}

function rr(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

function fillRR(ctx: CanvasRenderingContext2D, color: string, x: number, y: number, w: number, h: number, r: number) {
  rr(ctx, x, y, w, h, r);
  ctx.fillStyle = color;
  ctx.fill();
}

function check(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, bg = YELLOW, fg = '#111111') {
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = bg;
  ctx.fill();
  ctx.strokeStyle = fg;
  ctx.lineWidth = Math.max(4, r * 0.2);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(cx - r * 0.38, cy + r * 0.02);
  ctx.lineTo(cx - r * 0.08, cy + r * 0.32);
  ctx.lineTo(cx + r * 0.42, cy - r * 0.28);
  ctx.stroke();
  ctx.restore();
}

function hline(ctx: CanvasRenderingContext2D, x1: number, x2: number, y: number, color: string, lw = 2) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = lw;
  ctx.beginPath();
  ctx.moveTo(x1, y);
  ctx.lineTo(x2, y);
  ctx.stroke();
  ctx.restore();
}

/* GST checklist card */
const drawGst: DrawFn = (ctx, _w, _h, P) => {
  ctx.textBaseline = 'middle';
  ctx.fillStyle = P.ink;
  ctx.font = `700 26px ${FONT}`;
  ctx.fillText('GST reconciliation', 46, 68);
  hline(ctx, 46, 466, 102, P.hair);
  ['GSTR-1', 'GSTR-2B', 'GSTR-3B'].forEach((label, i) => {
    const y = 156 + i * 84;
    ctx.fillStyle = P.ink;
    ctx.font = `600 40px ${FONT}`;
    ctx.fillText(label, 48, y);
    hline(ctx, 48, 306, y + 34, P.hairSoft);
    check(ctx, 432, y - 4, 27);
  });
};

/* TDS pill */
const drawTds: DrawFn = (ctx, _w, _h, P) => {
  ctx.textBaseline = 'middle';
  check(ctx, 88, 100, 35);
  ctx.fillStyle = P.ink;
  ctx.font = `700 45px ${FONT}`;
  ctx.fillText('TDS Reconciliation', 148, 102);
};

/* Architecture fragment A: monochrome tower corner */
const drawArch1: DrawFn = (ctx) => {
  const apex: [number, number] = [296, 92];
  const leftBottom: [number, number] = [126, 420];
  const leftTop: [number, number] = [126, 204];
  const rightTop: [number, number] = [404, 164];
  const rightBottom: [number, number] = [404, 404];
  const midBottom: [number, number] = [296, 400];

  // left face (light)
  const lg = ctx.createLinearGradient(126, 92, 296, 420);
  lg.addColorStop(0, '#eef0ee');
  lg.addColorStop(1, '#b9BFBB');
  ctx.beginPath();
  ctx.moveTo(...apex);
  ctx.lineTo(...leftBottom);
  ctx.lineTo(...midBottom);
  ctx.closePath();
  ctx.fillStyle = lg;
  ctx.fill();

  // right face (dark)
  const dg = ctx.createLinearGradient(296, 92, 404, 410);
  dg.addColorStop(0, '#8a918d');
  dg.addColorStop(1, '#333936');
  ctx.beginPath();
  ctx.moveTo(apex[0], apex[1] + 6);
  ctx.lineTo(404, 164);
  ctx.lineTo(...rightBottom);
  ctx.lineTo(...midBottom);
  ctx.closePath();
  ctx.fillStyle = dg;
  ctx.fill();

  // façade stripes on light face
  ctx.save();
  ctx.strokeStyle = 'rgba(17,17,17,0.16)';
  ctx.lineWidth = 3;
  for (let i = 1; i < 9; i++) {
    const t = i / 9;
    const x1 = 296 - (296 - 126) * t;
    const y1 = 92 + (420 - 92) * t;
    const x2 = 296 - (296 - 126) * t * 0.98;
    const y2 = 400 + (midBottom[1] - 92) * t;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }
  ctx.restore();

  // horizontal bands on dark face
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.22)';
  ctx.lineWidth = 3;
  for (let i = 1; i < 8; i++) {
    const t = i / 8;
    ctx.beginPath();
    ctx.moveTo(296, 92 + (midBottom[1] - 92) * t);
    ctx.lineTo(404, 164 + (404 - 164) * t - 8);
    ctx.stroke();
  }
  ctx.restore();

  // top face sliver
  ctx.beginPath();
  ctx.moveTo(...apex);
  ctx.lineTo(...leftTop);
  ctx.lineTo(404, 164);
  ctx.closePath();
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  ctx.fill();
  void rightTop;
};

/* Architecture fragment B: triangular wedge building */
const drawArch2: DrawFn = (ctx) => {
  const apex: [number, number] = [258, 96];
  const leftBase: [number, number] = [92, 408];
  const rightBase: [number, number] = [424, 408];

  // left face
  const lg = ctx.createLinearGradient(92, 96, 258, 408);
  lg.addColorStop(0, '#f0f2f0');
  lg.addColorStop(1, '#b3b9b5');
  ctx.beginPath();
  ctx.moveTo(...apex);
  ctx.lineTo(...leftBase);
  ctx.lineTo(264, 408);
  ctx.closePath();
  ctx.fillStyle = lg;
  ctx.fill();

  // right face
  const dg = ctx.createLinearGradient(258, 96, 424, 408);
  dg.addColorStop(0, '#7f8783');
  dg.addColorStop(1, '#2f3532');
  ctx.beginPath();
  ctx.moveTo(...apex);
  ctx.lineTo(264, 408);
  ctx.lineTo(...rightBase);
  ctx.closePath();
  ctx.fillStyle = dg;
  ctx.fill();

  // vertical fins on the light face
  ctx.save();
  ctx.strokeStyle = 'rgba(17,17,17,0.18)';
  ctx.lineWidth = 3;
  for (let i = 1; i < 10; i++) {
    const t = i / 10;
    const topX = apex[0] + (leftBase[0] - apex[0]) * t;
    const topY = apex[1] + (leftBase[1] - apex[1]) * t;
    ctx.beginPath();
    ctx.moveTo(topX, topY);
    ctx.lineTo(topX + (264 - apex[0]) * (1 - t) * -0.35 + 40 * (1 - t), 408 - 6 * (1 - t));
    ctx.stroke();
  }
  ctx.restore();

  // white rim highlight
  ctx.save();
  ctx.strokeStyle = 'rgba(255,255,255,0.85)';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(...leftBase);
  ctx.lineTo(...apex);
  ctx.lineTo(...rightBase);
  ctx.stroke();
  ctx.restore();
};

/* Analytics bar chart */
const drawChart: DrawFn = (ctx, _w, _h, P) => {
  const heights = [62, 96, 132, 180, 244];
  const colors = [...P.bars, YELLOW];
  const barW = 48;
  const gap = 17;
  const startX = 104;
  const baseline = 358;
  hline(ctx, 84, 432, baseline + 4, P.hair);
  heights.forEach((h, i) => {
    const x = startX + i * (barW + gap);
    fillRR(ctx, colors[i], x, baseline - h, barW, h, 10);
  });
  ctx.fillStyle = P.muted;
  ctx.font = `600 20px ${MONO}`;
  ctx.textBaseline = 'middle';
  ctx.fillText('RECONCILED', 104, 66);
};

/* Form 3CD document */
const drawForm3cd: DrawFn = (ctx, _w, _h, P) => {
  ctx.save();
  ctx.strokeStyle = P.ink;
  ctx.lineWidth = 6;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(96, 84);
  ctx.lineTo(140, 84);
  ctx.lineTo(166, 110);
  ctx.lineTo(166, 176);
  ctx.lineTo(96, 176);
  ctx.closePath();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(140, 84);
  ctx.lineTo(140, 110);
  ctx.lineTo(166, 110);
  ctx.stroke();
  ctx.restore();

  ctx.textBaseline = 'middle';
  ctx.fillStyle = P.ink;
  ctx.font = `700 44px ${FONT}`;
  ctx.fillText('Form 3CD', 190, 124);
  ctx.fillStyle = P.muted;
  ctx.font = `500 19px ${MONO}`;
  ctx.fillText('CLAUSE-WISE WORKINGS', 190, 170);

  fillRR(ctx, P.bar, 92, 246, 330, 15, 8);
  fillRR(ctx, P.bar, 92, 288, 280, 15, 8);
  fillRR(ctx, P.bar, 92, 330, 216, 15, 8);
  fillRR(ctx, P.bar, 92, 372, 152, 15, 8);
};

/* Financial figures card */
const drawFigures: DrawFn = (ctx, _w, _h, P) => {
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  fillRR(ctx, YELLOW, 44, 58, 424, 96, 20);
  ctx.fillStyle = P.onAccent;
  ctx.font = `800 46px ${FONT}`;
  ctx.fillText('₹18,42,000', 256, 108);

  hline(ctx, 96, 416, 192, P.hair);
  ctx.fillStyle = P.ink;
  ctx.font = `700 42px ${FONT}`;
  ctx.fillText('₹2,76,500', 256, 242);

  hline(ctx, 96, 416, 292, P.hair);
  ctx.fillStyle = P.ink;
  ctx.font = `700 42px ${FONT}`;
  ctx.fillText('₹4,18,200', 256, 342);

  ctx.fillStyle = P.muted;
  ctx.font = `600 18px ${MONO}`;
  ctx.fillText('TRIAL BALANCE', 256, 402);
};

/* Schedule III financial statement panel */
const drawSchedule: DrawFn = (ctx, _w, _h, P) => {
  ctx.textBaseline = 'middle';
  ctx.fillStyle = P.ink;
  ctx.font = `700 30px ${FONT}`;
  ctx.fillText('Schedule III', 44, 64);
  ctx.fillStyle = P.muted;
  ctx.font = `600 16px ${MONO}`;
  ctx.fillText('FINANCIAL STATEMENTS', 44, 98);
  hline(ctx, 44, 468, 124, P.hair);

  // Balance Sheet block
  fillRR(ctx, P.panel, 44, 146, 424, 112, 18);
  ctx.fillStyle = P.ink;
  ctx.font = `700 24px ${FONT}`;
  ctx.fillText('Balance Sheet', 64, 174);
  ctx.fillStyle = P.muted;
  ctx.font = `500 16px ${MONO}`;
  ctx.fillText('EQUITY · LIABILITIES · ASSETS', 64, 206);
  fillRR(ctx, P.bar, 64, 228, 300, 12, 6);
  fillRR(ctx, YELLOW, 64, 228, 170, 12, 6);
  check(ctx, 436, 232, 18);

  // Profit & Loss block
  fillRR(ctx, P.panel, 44, 276, 424, 112, 18);
  ctx.fillStyle = P.ink;
  ctx.font = `700 24px ${FONT}`;
  ctx.fillText('Profit & Loss', 64, 304);
  ctx.fillStyle = P.muted;
  ctx.font = `500 16px ${MONO}`;
  ctx.fillText('REVENUE · MARGIN · PROFIT', 64, 336);
  fillRR(ctx, P.bar, 64, 358, 300, 12, 6);
  fillRR(ctx, YELLOW, 64, 358, 122, 12, 6);
  check(ctx, 436, 362, 18);
};

/* Small ledger card (adds depth behind the hero composition) */
const drawLedger: DrawFn = (ctx, _w, _h, P) => {
  ctx.textBaseline = 'middle';
  ctx.fillStyle = P.ink;
  ctx.font = `700 24px ${FONT}`;
  ctx.fillText('Ledger scrutiny', 44, 62);
  hline(ctx, 44, 468, 94, P.hair);

  const rows = ['Opening balance sync', 'Large cash payment', 'Year-end provision', 'Post year-end entry'];
  rows.forEach((label, i) => {
    const y = 136 + i * 68;
    ctx.fillStyle = P.ink;
    ctx.font = `600 24px ${FONT}`;
    ctx.fillText(label, 44, y);
    const risky = i >= 1;
    ctx.beginPath();
    ctx.arc(448, y, 10, 0, Math.PI * 2);
    ctx.fillStyle = risky ? '#d9694f' : YELLOW;
    ctx.fill();
    if (i < rows.length - 1) hline(ctx, 44, 468, y + 34, P.hairSoft, 1.5);
  });
};

const SPECS: TexSpec[] = [
  { key: 'gst', w: 512, h: 424, draw: drawGst },
  { key: 'tds', w: 640, h: 200, draw: drawTds },
  { key: 'arch1', w: 512, h: 512, draw: drawArch1 },
  { key: 'arch2', w: 512, h: 512, draw: drawArch2 },
  { key: 'chart', w: 512, h: 425, draw: drawChart },
  { key: 'form3cd', w: 512, h: 425, draw: drawForm3cd },
  { key: 'figures', w: 512, h: 436, draw: drawFigures },
  { key: 'schedule', w: 512, h: 425, draw: drawSchedule },
  { key: 'ledger', w: 512, h: 424, draw: drawLedger },
];

interface Entry {
  canvas: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  spec: TexSpec;
  texture: THREE.CanvasTexture;
}

export interface TextureBundle {
  textures: TextureSet;
  darkTextures: TextureSet;
  redraw: () => void;
}

export function createGlassTextures(anisotropy: number): TextureBundle {
  const scale = 2;

  const buildSet = (pal: Palette) => {
    const entries = {} as Record<TextureKey, Entry>;
    SPECS.forEach((spec) => {
      const canvas = document.createElement('canvas');
      canvas.width = spec.w * scale;
      canvas.height = spec.h * scale;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = Math.min(16, Math.max(1, anisotropy));
      texture.minFilter = THREE.LinearMipmapLinearFilter;
      texture.magFilter = THREE.LinearFilter;
      texture.generateMipmaps = true;

      const paint = () => {
        ctx.setTransform(scale, 0, 0, scale, 0, 0);
        ctx.clearRect(0, 0, spec.w, spec.h);
        spec.draw(ctx, spec.w, spec.h, pal);
        texture.needsUpdate = true;
      };
      paint();
      entries[spec.key] = { canvas, ctx, spec, texture };
    });

    const set = {} as TextureSet;
    (Object.keys(entries) as TextureKey[]).forEach((key) => {
      set[key] = entries[key].texture;
    });

    const redraw = () => {
      (Object.keys(entries) as TextureKey[]).forEach((key) => {
        const e = entries[key];
        e.ctx.setTransform(scale, 0, 0, scale, 0, 0);
        e.ctx.clearRect(0, 0, e.spec.w, e.spec.h);
        e.spec.draw(e.ctx, e.spec.w, e.spec.h, pal);
        e.texture.needsUpdate = true;
      });
    };

    return { set, redraw };
  };

  const light = buildSet(LIGHT_PAL);
  const dark = buildSet(DARK_PAL);

  return {
    textures: light.set,
    darkTextures: dark.set,
    redraw: () => {
      light.redraw();
      dark.redraw();
    },
  };
}
