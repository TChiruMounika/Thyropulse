import { useEffect, useRef } from 'react';
import { HERO_KEYFRAMES, sampleShapePoints } from './shapes';

const LOOP_SECONDS = 14;
const MAX_PARTICLES = 9000;
const MOBILE_PARTICLES = 3500;
const MIN_DEGRADED_PARTICLES = 2500;

const AMBIENT_PALETTE = [
  [139, 108, 246], // #8B6CF6
  [109, 74, 224],  // #6D4AE0
  [232, 121, 185], // #E879B9
  [215, 184, 255], // #D7B8FF
  [255, 194, 214], // #FFC2D6
  [255, 217, 168], // #FFD9A8
  [248, 244, 255], // near-white lavender
];

const SHAPE_KEYS = ['THYROID', 'VOICE', 'CYCLE', 'LEAF', 'PULSE'];

const SPRITE_SWATCHES = [
  [139, 108, 246],
  [109, 74, 224],
  [232, 121, 185],
  [215, 184, 255],
  [255, 194, 214],
  [255, 217, 168],
  [52, 211, 153],
  [167, 243, 208],
  [255, 244, 250],
];

function createGlowSprites() {
  const size = 24;
  const half = size / 2;
  return SPRITE_SWATCHES.map(([r, g, b]) => {
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const gctx = c.getContext('2d');
    const grad = gctx.createRadialGradient(half, half, 0, half, half, half);
    grad.addColorStop(0, `rgba(${r},${g},${b},1)`);
    grad.addColorStop(0.35, `rgba(${r},${g},${b},0.48)`);
    grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
    gctx.fillStyle = grad;
    gctx.fillRect(0, 0, size, size);
    return c;
  });
}

function pickNearestSpriteIndex(r, g, b) {
  let bestIdx = 0;
  let bestDist = Infinity;
  for (let i = 0; i < SPRITE_SWATCHES.length; i++) {
    const sw = SPRITE_SWATCHES[i];
    const dr = r - sw[0];
    const dg = g - sw[1];
    const db = b - sw[2];
    const dist = dr * dr + dg * dg + db * db;
    if (dist < bestDist) {
      bestDist = dist;
      bestIdx = i;
    }
  }
  return bestIdx;
}

function createPrng(seed = 4242) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export default function ParticleMorphCanvas() {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const bloomCanvas = document.createElement('canvas');
    const bloomCtx = bloomCanvas.getContext('2d');
    const glowSprites = createGlowSprites();
    const colorCache = new Array(4096);

    const getRgbString = (r, g, b) => {
      const rq = r >> 4;
      const gq = g >> 4;
      const bq = b >> 4;
      const key = (rq << 8) | (gq << 4) | bq;
      let str = colorCache[key];
      if (!str) {
        str = `rgb(${rq * 17},${gq * 17},${bq * 17})`;
        colorCache[key] = str;
      }
      return str;
    };

    // Preallocate particle buffers (zero per-frame allocations)
    const rand = createPrng(9001);
    const zBuf = new Float32Array(MAX_PARTICLES);
    const baseX = new Float32Array(MAX_PARTICLES);
    const baseY = new Float32Array(MAX_PARTICLES);
    const driftAx = new Float32Array(MAX_PARTICLES);
    const driftAy = new Float32Array(MAX_PARTICLES);
    const driftCx = new Uint8Array(MAX_PARTICLES);
    const driftCy = new Uint8Array(MAX_PARTICLES);
    const driftPhase = new Float32Array(MAX_PARTICLES);
    const twinklePhase = new Float32Array(MAX_PARTICLES);
    const delayBuf = new Float32Array(MAX_PARTICLES);
    const ambR = new Uint8Array(MAX_PARTICLES);
    const ambG = new Uint8Array(MAX_PARTICLES);
    const ambB = new Uint8Array(MAX_PARTICLES);

    for (let i = 0; i < MAX_PARTICLES; i++) {
      zBuf[i] = rand();
      baseX[i] = rand();
      baseY[i] = rand();
      driftAx[i] = 10 + rand() * 26;
      driftAy[i] = 10 + rand() * 26;
      driftCx[i] = 1 + Math.floor(rand() * 2); // integer cycle count -> seamless loop
      driftCy[i] = 1 + Math.floor(rand() * 2);
      driftPhase[i] = rand() * Math.PI * 2;
      twinklePhase[i] = rand() * Math.PI * 2;
      delayBuf[i] = rand();

      // Weight palette so near-white is rarer
      const palPick = rand() < 0.08 ? 6 : Math.floor(rand() * 6);
      const col = AMBIENT_PALETTE[palPick];
      ambR[i] = col[0];
      ambG[i] = col[1];
      ambB[i] = col[2];
    }

    // Sample all shapes once in normalized [-0.5..0.5] space
    const rawShapes = {};
    const scaledShapes = {};
    SHAPE_KEYS.forEach((key, idx) => {
      rawShapes[key] = sampleShapePoints(key, MAX_PARTICLES, 2025 + idx * 97);
      scaledShapes[key] = {
        x: new Float32Array(MAX_PARTICLES),
        y: new Float32Array(MAX_PARTICLES),
        r: rawShapes[key].tr,
        g: rawShapes[key].tg,
        b: rawShapes[key].tb,
      };
    });

    let width = 1;
    let height = 1;
    let dpr = 1;
    let isMobile = false;
    let activeCount = MAX_PARTICLES;
    let degradeScale = 1;

    const rebuildShapeTargets = () => {
      isMobile = width < 768;
      const hw = typeof navigator !== 'undefined' && navigator.hardwareConcurrency ? navigator.hardwareConcurrency : 8;
      const baseCount = isMobile || hw <= 4 ? MOBILE_PARTICLES : MAX_PARTICLES;
      activeCount = Math.max(
        Math.min(baseCount, MIN_DEGRADED_PARTICLES),
        Math.min(baseCount, Math.floor(baseCount * degradeScale))
      );

      const cx = isMobile ? width * 0.5 : width * 0.74;
      const cy = height * 0.5;
      const shapeSpan = isMobile
        ? Math.min(width * 0.84, height * 0.56)
        : Math.min(height * 0.68, width * 0.46);

      for (let k = 0; k < SHAPE_KEYS.length; k++) {
        const key = SHAPE_KEYS[k];
        const src = rawShapes[key];
        const dst = scaledShapes[key];
        for (let i = 0; i < MAX_PARTICLES; i++) {
          dst.x[i] = cx + src.tx[i] * shapeSpan;
          dst.y[i] = cy + src.ty[i] * shapeSpan;
        }
      }
    };

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);

      bloomCanvas.width = Math.max(1, Math.floor(width / 4));
      bloomCanvas.height = Math.max(1, Math.floor(height / 4));

      rebuildShapeTargets();
    };

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReduced = reducedMotionQuery.matches;
    let tabVisible = !document.hidden;
    let inView = true;
    let rafId = 0;
    let lastNow = 0;
    let elapsedSec = 0;
    let frameTimeSum = 0;
    let frameTimeCount = 0;

    const renderFrame = (timeSec) => {
      const t = ((timeSec % LOOP_SECONDS) + LOOP_SECONDS) % LOOP_SECONDS;
      const loopNorm = t / LOOP_SECONDS;
      const twoPi = Math.PI * 2;

      // Determine current keyframe segment
      let segIdx = 0;
      for (let s = 0; s < HERO_KEYFRAMES.length; s++) {
        if (t >= HERO_KEYFRAMES[s][0] && t <= HERO_KEYFRAMES[s][1]) {
          segIdx = s;
          break;
        }
      }

      const [t0, t1, fromKey, toKey] = HERO_KEYFRAMES[segIdx];
      const segProgress = t1 > t0 ? (t - t0) / (t1 - t0) : 0;
      const isStaticHold = fromKey === toKey;
      const fromShape = fromKey === 'AMBIENT' ? null : scaledShapes[fromKey];
      const toShape = toKey === 'AMBIENT' ? null : scaledShapes[toKey];

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      ctx.globalAlpha = 1;
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';

      const shapeAlphaScale = isMobile ? 0.42 : 1;

      for (let i = 0; i < activeCount; i++) {
        const z = zBuf[i];
        const delay = delayBuf[i];
        const phase = driftPhase[i];

        // Seamless periodic ambient drift
        const ambX =
          baseX[i] * width +
          Math.sin(twoPi * driftCx[i] * loopNorm + phase) * driftAx[i];
        const ambY =
          baseY[i] * height +
          Math.cos(twoPi * driftCy[i] * loopNorm + phase) * driftAy[i];

        const fx = fromShape ? fromShape.x[i] : ambX;
        const fy = fromShape ? fromShape.y[i] : ambY;
        const tx = toShape ? toShape.x[i] : ambX;
        const ty = toShape ? toShape.y[i] : ambY;

        let u = 1;
        if (!isStaticHold) {
          const rawU = (segProgress - delay * 0.35) / 0.65;
          u = rawU < 0 ? 0 : rawU > 1 ? 1 : rawU;
        }
        const e = u * u * (3 - 2 * u); // smoothstep

        let px = fx + (tx - fx) * e;
        let py = fy + (ty - fy) * e;

        // Swirl perpendicular to travel during morph
        if (!isStaticHold && e > 0.001 && e < 0.999) {
          const dx = tx - fx;
          const dy = ty - fy;
          const dist = Math.hypot(dx, dy);
          if (dist > 1) {
            const nx = -dy / dist;
            const ny = dx / dist;
            const swirl = Math.sin(Math.PI * e) * 90 * (delay - 0.5) * 2;
            px += nx * swirl;
            py += ny * swirl;
          }
        }

        const fromShapeFactor = fromShape ? 1 : 0;
        const toShapeFactor = toShape ? 1 : 0;
        const shapeFactor = fromShapeFactor + (toShapeFactor - fromShapeFactor) * e;

        // Breathing jitter inside shapes (1.5-3.5px so bar & vein edges stay crisp)
        if (shapeFactor > 0.05) {
          const jitterAmp = (1.5 + z * 2.0) * shapeFactor;
          px += Math.sin(twoPi * 2 * loopNorm + twinklePhase[i]) * jitterAmp;
          py += Math.cos(twoPi * 2 * loopNorm + phase) * jitterAmp;
        }

        // Skip off-bounds particles
        if (px < -24 || px > width + 24 || py < -24 || py > height + 24) continue;

        // Interpolate color from ambient -> shape
        const fr = fromShape ? fromShape.r[i] : ambR[i];
        const fg = fromShape ? fromShape.g[i] : ambG[i];
        const fb = fromShape ? fromShape.b[i] : ambB[i];
        const tr = toShape ? toShape.r[i] : ambR[i];
        const tg = toShape ? toShape.g[i] : ambG[i];
        const tb = toShape ? toShape.b[i] : ambB[i];

        const r = (fr + (tr - fr) * e) | 0;
        const g = (fg + (tg - fg) * e) | 0;
        const b = (fb + (tb - fb) * e) | 0;

        // Twinkle + depth brightness (low ~0.4 ambient, high ~1.3 inside shapes)
        const twinkle = 0.78 + 0.22 * Math.sin(timeSec * 3.1 + twinklePhase[i]);
        const brightness = (0.40 + shapeFactor * 0.90) * twinkle;
        const depthAlpha = (0.34 + z * 0.60) * brightness * (shapeFactor > 0.2 ? shapeAlphaScale : 1);
        const alpha = depthAlpha > 1 ? 1 : depthAlpha < 0.05 ? 0.05 : depthAlpha;

        ctx.globalAlpha = alpha;

        if (z >= 0.55) {
          // Near particles: 1.4-2.4px sharp glowing dots
          const dotSize = (1.2 + z * 1.1) + shapeFactor * 0.6;
          ctx.fillStyle = getRgbString(r, g, b);
          ctx.fillRect(px - dotSize * 0.5, py - dotSize * 0.5, dotSize, dotSize);
        } else {
          // Far particles: pre-rendered soft radial glow sprite
          const spriteSize = 6 + (1 - z) * 9 + shapeFactor * 3;
          const sIdx = pickNearestSpriteIndex(r, g, b);
          ctx.drawImage(
            glowSprites[sIdx],
            px - spriteSize * 0.5,
            py - spriteSize * 0.5,
            spriteSize,
            spriteSize
          );
        }
      }

      // Cheap bloom pass via downscaled offscreen blur
      if (bloomCtx && bloomCanvas.width > 0 && bloomCanvas.height > 0) {
        const bw = bloomCanvas.width;
        const bh = bloomCanvas.height;
        bloomCtx.clearRect(0, 0, bw, bh);
        if ('filter' in bloomCtx) {
          bloomCtx.filter = 'blur(8px)';
        }
        bloomCtx.drawImage(canvas, 0, 0, bw, bh);
        if ('filter' in bloomCtx) {
          bloomCtx.filter = 'none';
        }

        ctx.save();
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = isMobile ? 0.28 : 0.42;
        ctx.drawImage(bloomCanvas, 0, 0, width, height);
        ctx.restore();
      }
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const tick = (now) => {
      if (prefersReduced || !tabVisible || !inView) {
        rafId = 0;
        return;
      }

      if (lastNow > 0) {
        const dtMs = Math.min(now - lastNow, 80);
        elapsedSec = (elapsedSec + dtMs / 1000) % LOOP_SECONDS;

        frameTimeSum += dtMs;
        frameTimeCount += 1;
        if (frameTimeSum >= 1000) {
          const avgFrameMs = frameTimeSum / frameTimeCount;
          if (avgFrameMs > 24 && activeCount > MIN_DEGRADED_PARTICLES) {
            degradeScale *= 0.7;
            activeCount = Math.max(MIN_DEGRADED_PARTICLES, Math.floor(activeCount * 0.7));
          }
          frameTimeSum = 0;
          frameTimeCount = 0;
        }
      }
      lastNow = now;

      renderFrame(elapsedSec);
      rafId = requestAnimationFrame(tick);
    };

    const startLoopIfAllowed = () => {
      if (prefersReduced) {
        stopLoop();
        renderFrame(2.8); // static THYROID frame
        return;
      }
      if (tabVisible && inView && !rafId) {
        lastNow = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    const handleVisibilityChange = () => {
      tabVisible = !document.hidden;
      if (!tabVisible) {
        stopLoop();
      } else {
        startLoopIfAllowed();
      }
    };

    const handleReducedMotionChange = (e) => {
      prefersReduced = e.matches;
      startLoopIfAllowed();
    };

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (prefersReduced) {
        renderFrame(2.8);
      }
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        inView = entries.some((entry) => entry.isIntersecting);
        if (!inView) {
          stopLoop();
        } else {
          startLoopIfAllowed();
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    document.addEventListener('visibilitychange', handleVisibilityChange);
    reducedMotionQuery.addEventListener('change', handleReducedMotionChange);

    resize();
    startLoopIfAllowed();

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      reducedMotionQuery.removeEventListener('change', handleReducedMotionChange);
    };
  }, []);

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
      <canvas ref={canvasRef} className="w-full h-full block" aria-hidden="true" />
    </div>
  );
}
