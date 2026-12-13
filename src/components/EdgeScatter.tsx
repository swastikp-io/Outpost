import { useEffect, useRef } from "react";

import { cn } from "@/lib/utils";

type Props = {
  corner?: "tl" | "tr" | "bl" | "br";
  count?: number;
  cell?: number;
  seed?: number;
  colors?: string[];
  className?: string;
};

const DEFAULT_COLORS = ["#FF5EA9", "#FF6B2C", "#FF6B2C", "#FFA25F", "#FFA25F", "#FFBCB2"];

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Decorative canvas: random squares on a grid, dense in one corner and thinning out.
export function EdgeScatter({
  corner = "tr",
  count = 110,
  cell = 9,
  seed = 11,
  colors = DEFAULT_COLORS,
  className,
}: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const draw = () => {
      const rect = canvas.getBoundingClientRect();
      const width = Math.max(1, Math.round(rect.width));
      const height = Math.max(1, Math.round(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      const random = mulberry32(seed);
      const used = new Set<string>();
      for (let i = 0; i < count; i++) {
        // Squaring pulls points toward the corner.
        const u = Math.pow(random(), 2.1);
        const v = Math.pow(random(), 2.6);
        const big = random() < 0.22;
        const small = !big && random() < 0.3;
        const color = colors[Math.floor(random() * colors.length)] ?? "#FF6B2C";
        const gx = Math.floor((u * width) / cell);
        const gy = Math.floor((v * height) / cell);
        const key = `${gx}:${gy}`;
        if (used.has(key)) continue;
        used.add(key);
        const size = big ? cell * 1.6 : small ? cell * 0.55 : cell;
        const x = corner === "tr" || corner === "br" ? width - gx * cell - size : gx * cell;
        const y = corner === "bl" || corner === "br" ? height - gy * cell - size : gy * cell;
        ctx.fillStyle = color;
        ctx.fillRect(Math.round(x), Math.round(y), Math.round(size), Math.round(size));
      }
    };

    draw();
    const resizer = new ResizeObserver(draw);
    resizer.observe(canvas);
    return () => resizer.disconnect();
  }, [corner, count, cell, seed, colors]);

  return <canvas ref={canvasRef} aria-hidden="true" className={cn("pointer-events-none", className)} />;
}
