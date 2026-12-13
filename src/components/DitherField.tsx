import { useEffect, useRef } from "react";

import { prefersReducedMotion } from "@/hooks/useInView";
import { cn } from "@/lib/utils";

// x, y and r are fractions of the field's width (x, r) and height (y).
export type DitherBlob = { x: number; y: number; r: number; strength?: number };
export type DitherStop = { at: number; color: string };

export const WARM_STOPS: DitherStop[] = [
  { at: 0, color: "#221F23" },
  { at: 0.2, color: "#5B2E1E" },
  { at: 0.42, color: "#FF5EA9" },
  { at: 0.66, color: "#FF6B2C" },
  { at: 0.84, color: "#FFA25F" },
  { at: 1, color: "#FFBCB2" },
];

type Props = {
  blobs: DitherBlob[];
  stops?: DitherStop[];
  /** Size of one dither square in CSS px. */
  cell?: number;
  /** Field values between these two are drawn as the Bayer-dithered band. */
  band?: [number, number];
  /** Fades the field toward the box edges, as a fraction of the shorter side. */
  edge?: number;
  className?: string;
};

const BAYER4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const INK: [number, number, number] = [34, 31, 35];
const GRAIN = 0.07;

function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function buildLut(stops: DitherStop[]): Uint8ClampedArray {
  const sorted = [...stops].sort((a, b) => a.at - b.at).map((s) => ({ at: s.at, rgb: hexToRgb(s.color) }));
  const lut = new Uint8ClampedArray(256 * 3);
  for (let i = 0; i < 256; i++) {
    const v = i / 255;
    let lo = sorted[0];
    let hi = sorted[sorted.length - 1];
    for (let s = 0; s < sorted.length - 1; s++) {
      const a = sorted[s];
      const b = sorted[s + 1];
      if (a && b && v >= a.at && v <= b.at) {
        lo = a;
        hi = b;
        break;
      }
    }
    if (!lo || !hi) continue;
    const span = hi.at - lo.at || 1;
    const t = Math.min(1, Math.max(0, (v - lo.at) / span));
    for (let c = 0; c < 3; c++) {
      lut[i * 3 + c] = (lo.rgb[c] ?? 0) + ((hi.rgb[c] ?? 0) - (lo.rgb[c] ?? 0)) * t;
    }
  }
  return lut;
}

function makeGrain(): HTMLCanvasElement {
  const size = 160;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;
  const img = ctx.createImageData(size, size);
  for (let i = 0; i < img.data.length; i += 4) {
    const g = Math.random() < 0.5 ? 0 : 255;
    img.data[i] = g;
    img.data[i + 1] = g;
    img.data[i + 2] = g;
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  return canvas;
}

// Decorative canvas: blurred smooth core, Bayer 4x4 dithered square band where the
// field falls off, 7% grain. Drifts slowly; static under prefers-reduced-motion.
export function DitherField({
  blobs,
  stops = WARM_STOPS,
  cell = 10,
  band = [0.16, 0.5],
  edge = 0,
  className,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const config = useRef({ blobs, stops, cell, band, edge });
  config.current = { blobs, stops, cell, band, edge };

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const low = document.createElement("canvas");
    const crisp = document.createElement("canvas");
    const lowCtx = low.getContext("2d");
    const crispCtx = crisp.getContext("2d");
    if (!lowCtx || !crispCtx) return;
    const grain = makeGrain();
    const lut = buildLut(config.current.stops);
    const reduced = prefersReducedMotion();

    let width = 0;
    let height = 0;
    let dpr = 1;
    let cols = 0;
    let rows = 0;
    let lowImg: ImageData | null = null;
    let crispImg: ImageData | null = null;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      const size = config.current.cell;
      cols = Math.ceil(width / size);
      rows = Math.ceil(height / size);
      low.width = crisp.width = cols;
      low.height = crisp.height = rows;
      lowImg = lowCtx.createImageData(cols, rows);
      crispImg = crispCtx.createImageData(cols, rows);
    };

    const render = (seconds: number) => {
      if (!lowImg || !crispImg) return;
      const { blobs: list, cell: size, band: range, edge: edgeFade } = config.current;
      const [b0, b1] = range;
      const edgePx = edgeFade * Math.min(width, height);
      const live = list.map((b, i) => {
        const r = b.r * width;
        return {
          x: (b.x + 0.025 * Math.sin(seconds * 0.16 + i * 1.7)) * width,
          y: (b.y + 0.035 * Math.cos(seconds * 0.13 + i * 2.3)) * height,
          r2: r * r,
          s: b.strength ?? 1,
        };
      });
      const smooth = lowImg.data;
      const hard = crispImg.data;
      for (let j = 0; j < rows; j++) {
        const py = (j + 0.5) * size;
        for (let i = 0; i < cols; i++) {
          const px = (i + 0.5) * size;
          let v = 0;
          for (const b of live) {
            const dx = px - b.x;
            const dy = py - b.y;
            v += b.s * Math.exp(-(dx * dx + dy * dy) / b.r2);
          }
          if (edgePx > 0) {
            const d = Math.min(px, py, width - px, height - py) / edgePx;
            if (d < 1) v *= d * d * (3 - 2 * d);
          }
          if (v > 1) v = 1;
          const o = (j * cols + i) * 4;
          const k = ((v * 255) | 0) * 3;
          smooth[o] = lut[k] ?? 0;
          smooth[o + 1] = lut[k + 1] ?? 0;
          smooth[o + 2] = lut[k + 2] ?? 0;
          smooth[o + 3] = 255;
          if (v >= b1) {
            hard[o + 3] = 0;
            continue;
          }
          const t = (v - b0) / (b1 - b0);
          const threshold = ((BAYER4[(j & 3) * 4 + (i & 3)] ?? 0) + 0.5) / 16;
          if (t > threshold) {
            const kk = (((Math.max(v, b0) * 0.45 + b1 * 0.55) * 255) | 0) * 3;
            hard[o] = lut[kk] ?? 0;
            hard[o + 1] = lut[kk + 1] ?? 0;
            hard[o + 2] = lut[kk + 2] ?? 0;
          } else {
            hard[o] = INK[0];
            hard[o + 1] = INK[1];
            hard[o + 2] = INK[2];
          }
          hard[o + 3] = 255;
        }
      }
      lowCtx.putImageData(lowImg, 0, 0);
      crispCtx.putImageData(crispImg, 0, 0);

      const scale = size * dpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.filter = `blur(${Math.round(scale * 0.9)}px)`;
      ctx.drawImage(low, 0, 0, cols, rows, 0, 0, cols * scale, rows * scale);
      ctx.filter = "none";
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(crisp, 0, 0, cols, rows, 0, 0, cols * scale, rows * scale);

      const pattern = ctx.createPattern(grain, "repeat");
      if (pattern) {
        ctx.globalAlpha = GRAIN;
        ctx.fillStyle = pattern;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.globalAlpha = 1;
      }
    };

    let frame = 0;
    let last = 0;
    let visible = false;
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (now - last < 90) return;
      last = now;
      render(now / 1000);
    };
    const start = () => {
      if (reduced || frame || !visible) return;
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    };

    resize();
    render(0);

    const resizer = new ResizeObserver(() => {
      resize();
      render(last / 1000);
    });
    resizer.observe(canvas);

    const watcher = new IntersectionObserver((entries) => {
      visible = entries.some((entry) => entry.isIntersecting);
      if (visible) start();
      else stop();
    });
    watcher.observe(canvas);

    return () => {
      stop();
      resizer.disconnect();
      watcher.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={cn("pointer-events-none absolute inset-0 size-full", className)}
    />
  );
}
