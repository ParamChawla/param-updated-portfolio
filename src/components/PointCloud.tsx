import {useEffect, useRef} from 'react';

const NX = 124;
const NZ = 82;
const FIELD_X = 1.2;
const FIELD_Z = 0.92;

type Point = {
  x: number;
  y: number;
  z: number;
  t: number; // height normalised 0..1
  found: boolean;
  seed: number;
};

function hash(ix: number, iz: number) {
  const s = Math.sin(ix * 127.1 + iz * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

function smooth(t: number) {
  return t * t * (3 - 2 * t);
}

function valueNoise(x: number, z: number) {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const fx = x - ix;
  const fz = z - iz;
  const a = hash(ix, iz);
  const b = hash(ix + 1, iz);
  const c = hash(ix, iz + 1);
  const d = hash(ix + 1, iz + 1);
  const u = smooth(fx);
  const v = smooth(fz);
  return a * (1 - u) * (1 - v) + b * u * (1 - v) + c * (1 - u) * v + d * u * v;
}

function fbm(x: number, z: number) {
  let amp = 0.55;
  let freq = 1.55;
  let sum = 0;
  let norm = 0;
  for (let o = 0; o < 4; o++) {
    sum += amp * valueNoise(x * freq, z * freq);
    norm += amp;
    amp *= 0.5;
    freq *= 2.07;
  }
  return sum / norm;
}

/** A ridge landscape: one main spine running left to right, a cross ridge, and rolling ground. */
function terrain(x: number, z: number) {
  const base = fbm(x * 1.1 + 3.1, z * 1.1 + 7.7);
  const spine = Math.exp(-Math.pow((z + 0.1 + 0.24 * Math.sin(x * 1.9 + 0.4)) / 0.24, 2));
  const cross = Math.exp(-Math.pow((x - 0.42 - 0.16 * Math.cos(z * 2.2)) / 0.22, 2));
  const knoll = Math.exp(-Math.pow((x + 0.5) / 0.26, 2) - Math.pow((z - 0.34) / 0.22, 2));
  return 0.08 + 0.2 * base + 0.36 * spine * (0.5 + 0.5 * base) + 0.2 * cross + 0.16 * knoll;
}

function buildPoints(): Point[] {
  const raw: {x: number; y: number; z: number; seed: number}[] = [];
  let min = Infinity;
  let max = -Infinity;
  for (let ix = 0; ix < NX; ix++) {
    for (let iz = 0; iz < NZ; iz++) {
      const x = (ix / (NX - 1)) * 2 * FIELD_X - FIELD_X;
      const z = (iz / (NZ - 1)) * 2 * FIELD_Z - FIELD_Z;
      const y = terrain(x, z);
      if (y < min) min = y;
      if (y > max) max = y;
      raw.push({x, y, z, seed: hash(ix + 0.5, iz + 0.5)});
    }
  }
  const pts: Point[] = raw.map((p, i) => {
    // A soft elliptical edge: fewer stray points at the far corners.
    const edge = Math.pow(Math.abs(p.x) / FIELD_X, 3) * 0.55 + Math.pow(Math.abs(p.z) / FIELD_Z, 3) * 0.55;
    const keep = p.seed > edge * 0.34 || i % 3 === 0;
    const t = Math.max(0, Math.min(1, (p.y - min) / (max - min)));
    return {
      x: p.x,
      y: keep ? p.y : min,
      z: p.z,
      t,
      // The crest counts as "found": coral markers along the two ridges.
      found: p.y > min + (max - min) * 0.7 && p.seed > 0.18,
      seed: p.seed,
    };
  });
  return pts;
}

const POINTS = buildPoints();
const POINT_COUNT = POINTS.length;

// Warm survey ramp: low ember -> warm tone -> cream, straight from the Signal & Sand tokens.
const LO = [70, 56, 46];
const MID = [168, 140, 114];
const HI = [242, 230, 210];
const LIFT = [255, 246, 232];
const SIGNAL = [255, 122, 82];
const LEVELS = 48;

function ramp(t: number) {
  if (t < 0.5) {
    const k = t * 2;
    return [LO[0] + (MID[0] - LO[0]) * k, LO[1] + (MID[1] - LO[1]) * k, LO[2] + (MID[2] - LO[2]) * k];
  }
  const k = (t - 0.5) * 2;
  return [MID[0] + (HI[0] - MID[0]) * k, MID[1] + (HI[1] - MID[1]) * k, MID[2] + (HI[2] - MID[2]) * k];
}

const LUT: string[] = [];
for (let i = 0; i < LEVELS; i++) {
  const c = ramp(i / (LEVELS - 1));
  LUT.push(`rgb(${Math.round(c[0])},${Math.round(c[1])},${Math.round(c[2])})`);
}

function clamp(v: number, a: number, b: number) {
  return Math.max(a, Math.min(b, v));
}

function smoothstep(a: number, b: number, v: number) {
  const t = clamp((v - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * The hero's live point cloud: a ridge surveyed as measured points on a warm ink
 * ground. It turns slowly, tilts a few degrees toward the pointer, and every few
 * seconds a sweep plane passes through, lifting points it touches toward cream
 * while the "found" crest lights coral. Pauses off screen; one still frame when
 * the visitor prefers reduced motion.
 */
export function PointCloud({className}: {className?: string}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', {alpha: true});
    if (!ctx) return;

    const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const hoverQuery = window.matchMedia('(hover: hover)');
    const host = canvas.parentElement ?? canvas;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let running = false;
    let onScreen = true;
    let t0 = performance.now();
    const pointer = {x: 0, y: 0, tx: 0, ty: 0};

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
    };

    const draw = (now: number) => {
      if (width < 2 || height < 2) return;
      const still = reduceQuery.matches;
      // A fixed mid-sweep frame for reduced motion, so the coral crest still shows.
      const time = still ? 4650 : now - t0;
      const px = still ? 0 : pointer.x;
      const py = still ? 0 : pointer.y;

      // The canvas is either the right half of the hero or a banner above the
      // copy on narrow screens; either way the ridge sits centred in it.
      const narrow = width < 860;
      const R = narrow ? Math.min(width * 0.38, height * 0.42) : Math.min(width * 0.365, height * 0.5);
      const cx = width * 0.5;
      const cy = height * 0.5;

      const yaw = -0.52 + px * 0.26 + Math.sin(time * 0.00018) * 0.1;
      const pitch = 0.9 - py * 0.07 + Math.cos(time * 0.00013) * 0.015;
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);
      const focal = 3.5;
      const yc = 0.3;

      // Sweep plane crossing the field roughly every 7.6 seconds.
      const period = 7600;
      const phase = (time % period) / period;
      const sweepX = -1.55 + phase * 3.1;
      const sweepOn = still ? 1 : smoothstep(0, 0.06, phase) * (1 - smoothstep(0.94, 1, phase));
      const sigma = 0.075;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < POINT_COUNT; i++) {
        const p = POINTS[i];
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.x * sinY + p.z * cosY;
        const yv = (p.y - yc) * cosP + z1 * sinP;
        const zv = focal + z1 * cosP - (p.y - yc) * sinP;
        if (zv < 0.6) continue;
        const persp = focal / zv;
        const sx = cx + x1 * persp * R;
        const sy = cy - yv * persp * R;

        // Soft elliptical falloff so the cloud dissolves into the paper.
        const dx = (sx - cx) / (R * 1.28);
        const dy = (sy - cy) / (R * 0.8);
        const d = Math.sqrt(dx * dx + dy * dy);
        const vig = 1 - smoothstep(0.58, 1.04, d);
        if (vig <= 0.012) continue;

        const near = 1 - smoothstep(-0.6, 1.0, z1);
        const alpha = (0.16 + 0.6 * near) * vig * (0.72 + 0.28 * p.t);

        const sweep = sweepOn * Math.exp(-Math.pow((p.x - sweepX) / sigma, 2));
        const sweepRot = sweepOn * Math.exp(-Math.pow((x1 - sweepX) / sigma, 2));
        const lift = Math.max(sweep, sweepRot * 0.7);

        let size = (0.78 + 1.05 * Math.pow(p.t, 1.5) + lift * 1.15) * persp;
        if (p.found) size *= 1.28;

        let r: number;
        let g: number;
        let b: number;
        let a = alpha;

        if (p.found) {
          // Signal coral marks what the survey "found"; it flares as the sweep passes.
          const glow = 0.5 + 0.5 * lift;
          r = 132 + (SIGNAL[0] - 132) * glow;
          g = 88 + (SIGNAL[1] - 88) * glow;
          b = 64 + (SIGNAL[2] - 64) * glow;
          a = Math.min(1, alpha * 1.35 + lift * 0.4) * (0.72 + 0.28 * glow);
          ctx.fillStyle = `rgb(${Math.round(r)},${Math.round(g)},${Math.round(b)})`;
        } else if (lift > 0.035) {
          const base = ramp(p.t);
          const k = Math.min(1, lift * 0.92);
          r = base[0] + (LIFT[0] - base[0]) * k;
          g = base[1] + (LIFT[1] - base[1]) * k;
          b = base[2] + (LIFT[2] - base[2]) * k;
          a = Math.min(1, alpha * (1 + lift * 0.9));
          ctx.fillStyle = `rgb(${Math.round(r)},${Math.round(g)},${Math.round(b)})`;
        } else {
          const idx = Math.min(LEVELS - 1, Math.floor(p.t * (LEVELS - 1)));
          ctx.fillStyle = LUT[idx];
          a *= 0.92;
        }

        ctx.globalAlpha = a;
        const s = Math.max(0.55, size);
        ctx.fillRect(sx - s / 2, sy - s / 2, s, s);
      }
      ctx.globalAlpha = 1;
    };

    const loop = (now: number) => {
      if (!running) return;
      pointer.x += (pointer.tx - pointer.x) * 0.055;
      pointer.y += (pointer.ty - pointer.y) * 0.055;
      draw(now);
      raf = requestAnimationFrame(loop);
    };

    const start = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const updateRunning = () => {
      if (reduceQuery.matches) {
        stop();
        draw(performance.now());
        return;
      }
      if (onScreen && !document.hidden) start();
      else stop();
    };

    const onMove = (e: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      pointer.tx = clamp(((e.clientX - rect.left) / rect.width) * 2 - 1, -1, 1);
      pointer.ty = clamp(((e.clientY - rect.top) / rect.height) * 2 - 1, -1, 1);
    };
    const onLeave = () => {
      pointer.tx = 0;
      pointer.ty = 0;
    };

    const onResize = () => {
      resize();
      if (!running) draw(performance.now());
    };

    resize();
    draw(performance.now());
    updateRunning();

    const ro = new ResizeObserver(onResize);
    ro.observe(canvas);

    const io = new IntersectionObserver(
      (entries) => {
        onScreen = entries[0]?.isIntersecting ?? true;
        updateRunning();
      },
      {threshold: 0.02},
    );
    io.observe(canvas);

    const onVisibility = () => updateRunning();
    document.addEventListener('visibilitychange', onVisibility);
    reduceQuery.addEventListener('change', updateRunning);
    window.addEventListener('resize', onResize, {passive: true});

    if (hoverQuery.matches) {
      host.addEventListener('pointermove', onMove, {passive: true});
      host.addEventListener('pointerleave', onLeave, {passive: true});
    }

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      reduceQuery.removeEventListener('change', updateRunning);
      window.removeEventListener('resize', onResize);
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
