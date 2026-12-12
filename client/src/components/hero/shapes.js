/**
 * Offscreen 800x800 shape drawers + point sampler for ParticleMorphCanvas.
 * To add a new shape: append a SHAPE_DRAWERS entry and add a keyframe in HERO_KEYFRAMES.
 */

export const SHAPE_CANVAS_SIZE = 800;

// 14-second seamless timeline: [startSec, endSec, fromKey, toKey]
export const HERO_KEYFRAMES = [
  [0.0, 1.0, 'AMBIENT', 'AMBIENT'],
  [1.0, 2.1, 'AMBIENT', 'THYROID'],
  [2.1, 3.5, 'THYROID', 'THYROID'],
  [3.5, 4.4, 'THYROID', 'VOICE'],
  [4.4, 5.8, 'VOICE', 'VOICE'],
  [5.8, 6.7, 'VOICE', 'CYCLE'],
  [6.7, 8.1, 'CYCLE', 'CYCLE'],
  [8.1, 9.0, 'CYCLE', 'LEAF'],
  [9.0, 10.4, 'LEAF', 'LEAF'],
  [10.4, 11.3, 'LEAF', 'PULSE'],
  [11.3, 12.2, 'PULSE', 'PULSE'],
  [12.2, 13.2, 'PULSE', 'AMBIENT'],
  [13.2, 14.0, 'AMBIENT', 'AMBIENT'],
];

function mulberry32(seed) {
  let a = seed >>> 0;
  return function rand() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const SHAPE_DRAWERS = {
  THYROID(ctx) {
    // Faint vertical dotted windpipe column behind the gland
    ctx.fillStyle = '#6B4BB8';
    for (let y = 135; y <= 665; y += 44) {
      ctx.beginPath();
      ctx.arc(386, y, 7, 0, Math.PI * 2);
      ctx.arc(414, y, 7, 0, Math.PI * 2);
      ctx.fill();
    }

    // Butterfly-shaped thyroid gland gradient (#8B6CF6 -> #E879B9)
    const grad = ctx.createLinearGradient(130, 170, 670, 630);
    grad.addColorStop(0, '#8B6CF6');
    grad.addColorStop(0.55, '#B772E0');
    grad.addColorStop(1, '#E879B9');

    ctx.fillStyle = grad;

    // Left lobe
    ctx.beginPath();
    ctx.moveTo(355, 365);
    ctx.bezierCurveTo(330, 210, 240, 145, 175, 225);
    ctx.bezierCurveTo(115, 300, 120, 505, 195, 595);
    ctx.bezierCurveTo(255, 665, 330, 590, 355, 455);
    ctx.closePath();
    ctx.fill();

    // Right lobe
    ctx.beginPath();
    ctx.moveTo(445, 365);
    ctx.bezierCurveTo(470, 210, 560, 145, 625, 225);
    ctx.bezierCurveTo(685, 300, 680, 505, 605, 595);
    ctx.bezierCurveTo(545, 665, 470, 590, 445, 455);
    ctx.closePath();
    ctx.fill();

    // Thin central isthmus joining lobes
    ctx.beginPath();
    ctx.roundRect(330, 372, 140, 74, 34);
    ctx.fill();

    // Soft highlight strokes (#FFC2D6)
    ctx.strokeStyle = '#FFC2D6';
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(212, 265);
    ctx.quadraticCurveTo(175, 385, 214, 515);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(588, 265);
    ctx.quadraticCurveTo(625, 385, 586, 515);
    ctx.stroke();
  },

  VOICE(ctx) {
    // Symmetric audio waveform: 29 vertical rounded bars, purple -> pink -> peach
    const barCount = 29;
    const totalW = 700;
    const startX = (SHAPE_CANVAS_SIZE - totalW) / 2;
    const step = totalW / (barCount - 1);
    const barW = 10;

    const grad = ctx.createLinearGradient(startX, 400, startX + totalW, 400);
    grad.addColorStop(0, '#8B6CF6');
    grad.addColorStop(0.5, '#E879B9');
    grad.addColorStop(1, '#FFD9A8');
    ctx.fillStyle = grad;

    const pattern = [
      0.16, 0.24, 0.36, 0.28, 0.48, 0.64, 0.42, 0.78, 0.56, 0.92,
      0.66, 0.84, 0.98, 0.74, 1.0, 0.74, 0.98, 0.84, 0.66, 0.92,
      0.56, 0.78, 0.42, 0.64, 0.48, 0.28, 0.36, 0.24, 0.16,
    ];

    for (let i = 0; i < barCount; i++) {
      const h = Math.max(48, pattern[i] * 540);
      const x = startX + i * step - barW / 2;
      const y = 400 - h / 2;
      ctx.beginPath();
      ctx.roundRect(x, y, barW, h, barW / 2);
      ctx.fill();
    }
  },

  CYCLE(ctx) {
    // Ring of 28 cycle-day dots: #D7B8FF base, 5 period days #E879B9, 1 ovulation #FFD9A8
    const cx = 400;
    const cy = 400;
    const radius = 265;
    const days = 28;

    for (let i = 0; i < days; i++) {
      const angle = (i / days) * Math.PI * 2 - Math.PI / 2;
      const x = cx + Math.cos(angle) * radius;
      const y = cy + Math.sin(angle) * radius;

      const isPeriod = i < 5;
      const isOvulation = i === 13;

      let dotR = 16;
      if (isPeriod) {
        ctx.fillStyle = '#E879B9';
        dotR = 20;
      } else if (isOvulation) {
        ctx.fillStyle = '#FFD9A8';
        dotR = 28;
      } else {
        ctx.fillStyle = '#D7B8FF';
      }

      ctx.beginPath();
      ctx.arc(x, y, dotR, 0, Math.PI * 2);
      ctx.fill();
    }

    // Inner crescent moon
    ctx.save();
    const moonGrad = ctx.createLinearGradient(310, 290, 490, 510);
    moonGrad.addColorStop(0, '#D7B8FF');
    moonGrad.addColorStop(1, '#FFC2D6');
    ctx.fillStyle = moonGrad;
    ctx.beginPath();
    ctx.arc(395, 400, 118, 0, Math.PI * 2);
    ctx.fill();

    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(445, 376, 98, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  },

  LEAF(ctx) {
    // Pointed herb/lotus leaf: mint #34d399 -> #a7f3d0 with midrib, veins & 3 peach droplets
    const grad = ctx.createLinearGradient(200, 140, 600, 660);
    grad.addColorStop(0, '#34d399');
    grad.addColorStop(1, '#a7f3d0');

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(400, 115);
    ctx.bezierCurveTo(605, 225, 625, 495, 400, 665);
    ctx.bezierCurveTo(175, 495, 195, 225, 400, 115);
    ctx.closePath();
    ctx.fill();

    // Carve midrib & veins cleanly so outline detection traces them as bright veins
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(400, 170);
    ctx.lineTo(400, 640);
    ctx.stroke();

    ctx.lineWidth = 8;
    const veinPairs = [
      [400, 275, 295, 225, 505, 225],
      [400, 365, 265, 305, 535, 305],
      [400, 460, 268, 398, 532, 398],
      [400, 550, 305, 495, 495, 495],
    ];
    for (const [mx, my, lx, ly, rx, ry] of veinPairs) {
      ctx.beginPath();
      ctx.moveTo(mx, my);
      ctx.quadraticCurveTo((mx + lx) / 2, my - 10, lx, ly);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(mx, my);
      ctx.quadraticCurveTo((mx + rx) / 2, my - 10, rx, ry);
      ctx.stroke();
    }
    ctx.restore();

    // Stem base
    ctx.strokeStyle = '#6ee7b7';
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(400, 650);
    ctx.lineTo(400, 705);
    ctx.stroke();

    // 3 small peach relief droplets
    ctx.fillStyle = '#FFD9A8';
    const drops = [
      [185, 240, 22],
      [620, 260, 24],
      [585, 565, 20],
    ];
    for (const [dx, dy, dr] of drops) {
      ctx.beginPath();
      ctx.moveTo(dx, dy - dr * 1.45);
      ctx.bezierCurveTo(dx + dr * 1.1, dy - dr * 0.1, dx + dr, dy + dr, dx, dy + dr);
      ctx.bezierCurveTo(dx - dr, dy + dr, dx - dr * 1.1, dy - dr * 0.1, dx, dy - dr * 1.45);
      ctx.fill();
    }
  },

  PULSE(ctx) {
    // Faint grid dots
    ctx.fillStyle = '#D7B8FF';
    for (let gx = 120; gx <= 680; gx += 70) {
      for (let gy = 200; gy <= 600; gy += 80) {
        ctx.beginPath();
        ctx.arc(gx, gy, 7, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Thick pink ECG line across the width with one tall spike
    const grad = ctx.createLinearGradient(70, 400, 730, 400);
    grad.addColorStop(0, '#8B6CF6');
    grad.addColorStop(0.5, '#E879B9');
    grad.addColorStop(1, '#FFC2D6');

    ctx.strokeStyle = grad;
    ctx.lineWidth = 24;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(75, 420);
    ctx.lineTo(210, 420);
    ctx.lineTo(245, 365);
    ctx.lineTo(280, 420);
    ctx.lineTo(340, 420);
    ctx.lineTo(372, 495);
    ctx.lineTo(418, 165);
    ctx.lineTo(462, 575);
    ctx.lineTo(500, 420);
    ctx.lineTo(555, 420);
    ctx.lineTo(592, 355);
    ctx.lineTo(632, 420);
    ctx.lineTo(725, 420);
    ctx.stroke();

    // White-pink peak dot
    ctx.fillStyle = '#FFF1F6';
    ctx.beginPath();
    ctx.arc(418, 165, 24, 0, Math.PI * 2);
    ctx.fill();
  },
};

/**
 * Sample N points (~40% outline, ~60% fill) from an offscreen 800x800 shape draw.
 * Returns normalized [-0.5..0.5] coordinates and RGB color bytes.
 */
export function sampleShapePoints(shapeKey, count, seed = 1337) {
  const tx = new Float32Array(count);
  const ty = new Float32Array(count);
  const tr = new Uint8Array(count);
  const tg = new Uint8Array(count);
  const tb = new Uint8Array(count);

  const drawer = SHAPE_DRAWERS[shapeKey];
  if (!drawer || typeof document === 'undefined') {
    return { tx, ty, tr, tg, tb };
  }

  const canvas = document.createElement('canvas');
  canvas.width = SHAPE_CANVAS_SIZE;
  canvas.height = SHAPE_CANVAS_SIZE;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.clearRect(0, 0, SHAPE_CANVAS_SIZE, SHAPE_CANVAS_SIZE);
  drawer(ctx);

  const img = ctx.getImageData(0, 0, SHAPE_CANVAS_SIZE, SHAPE_CANVAS_SIZE).data;
  const edgePixels = [];
  const fillPixels = [];
  const stride = 2;
  const w = SHAPE_CANVAS_SIZE;

  for (let y = stride; y < w - stride; y += stride) {
    for (let x = stride; x < w - stride; x += stride) {
      const idx = (y * w + x) * 4;
      if (img[idx + 3] <= 24) continue;

      const aL = img[((y * w + (x - stride)) * 4) + 3];
      const aR = img[((y * w + (x + stride)) * 4) + 3];
      const aU = img[(((y - stride) * w + x) * 4) + 3];
      const aD = img[(((y + stride) * w + x) * 4) + 3];

      if (aL <= 24 || aR <= 24 || aU <= 24 || aD <= 24) {
        edgePixels.push(x, y, idx);
      } else {
        fillPixels.push(x, y, idx);
      }
    }
  }

  const edges = edgePixels.length > 0 ? edgePixels : fillPixels;
  const fills = fillPixels.length > 0 ? fillPixels : edgePixels;
  const edgeLen = edges.length / 3;
  const fillLen = fills.length / 3;

  if (edgeLen === 0 && fillLen === 0) {
    return { tx, ty, tr, tg, tb };
  }

  const rand = mulberry32(seed);
  const outlineCount = Math.floor(count * 0.4);

  for (let i = 0; i < count; i++) {
    const fromEdge = i < outlineCount;
    const pool = fromEdge ? edges : fills;
    const poolLen = fromEdge ? edgeLen : fillLen;
    const pick = Math.floor(rand() * poolLen) * 3;

    const px = pool[pick] + (rand() - 0.5) * stride;
    const py = pool[pick + 1] + (rand() - 0.5) * stride;
    const pIdx = pool[pick + 2];

    tx[i] = px / w - 0.5;
    ty[i] = py / w - 0.5;
    tr[i] = img[pIdx];
    tg[i] = img[pIdx + 1];
    tb[i] = img[pIdx + 2];
  }

  return { tx, ty, tr, tg, tb };
}
