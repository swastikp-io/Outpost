import { useMemo } from "react";

export type DotArtVariant = "tower" | "signal" | "steps" | "position" | "decisions" | "voice";

type DotArtProps = {
  variant: DotArtVariant;
  color?: string;
  className?: string;
  cellSize?: number;
};

type Dot = { x: number; y: number; size: number };

const PITCH = 6;

function buildTower(): { dots: Dot[]; cols: number; rows: number } {
  const cols = 31;
  const rows = 27;
  const dots: Dot[] = [];
  const center = 15;

  // Top observation deck (rows 0..4, cols 7..23)
  for (let r = 0; r <= 4; r++) {
    for (let c = 7; c <= 23; c++) {
      if (r === 2 && (c === 11 || c === 15 || c === 19)) continue;
      const isEdge = r === 0 || r === 4 || c === 7 || c === 23;
      dots.push({ x: c, y: r, size: isEdge ? 4.4 : 3.8 });
    }
  }

  // Neck (rows 5..6)
  for (let r = 5; r <= 6; r++) {
    for (let c = 11; c <= 19; c++) {
      const isEdge = c === 11 || c === 19;
      dots.push({ x: c, y: r, size: isEdge ? 4.4 : 2.6 });
    }
  }

  // Tapered tower body (rows 7..24)
  for (let r = 7; r <= 24; r++) {
    const progress = (r - 7) / 17;
    const halfWidth = Math.round(4 + progress * 6.2);
    const isBand = r === 9 || r === 13 || r === 17 || r === 21 || r === 24;
    for (let c = center - halfWidth; c <= center + halfWidth; c++) {
      const isWall = c === center - halfWidth || c === center + halfWidth;
      if (isWall) {
        dots.push({ x: c, y: r, size: 4.5 });
      } else if (isBand) {
        dots.push({ x: c, y: r, size: r === 24 ? 4.5 : 3.6 });
      } else if ((c + r) % 2 === 0) {
        dots.push({ x: c, y: r, size: 2.0 });
      }
    }
  }

  // Base platform row (row 26)
  for (let c = 0; c <= 30; c++) {
    dots.push({ x: c, y: 26, size: c % 2 === 0 || (c >= 4 && c <= 26) ? 3.8 : 2.6 });
  }

  return { dots, cols, rows };
}

function buildSignal(): { dots: Dot[]; cols: number; rows: number } {
  const cols = 31;
  const rows = 27;
  const cx = 15;
  const cy = 13;
  const dots: Dot[] = [];

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const dx = c - cx;
      const dy = r - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);

      // Central 3x3 solid square mark
      if (Math.abs(dx) <= 1.2 && Math.abs(dy) <= 1.2) {
        if (dx === 0 && dy === 0) continue; // crisp 4-quadrant split inside core
        dots.push({ x: c, y: r, size: 4.4 });
        continue;
      }

      // Concentric rings
      const rings: { r: number; tol: number; size: number }[] = [
        { r: 4.6, tol: 0.55, size: 3.8 },
        { r: 7.4, tol: 0.55, size: 3.4 },
        { r: 10.2, tol: 0.52, size: 3.0 },
        { r: 12.8, tol: 0.45, size: 2.5 },
      ];

      for (const ring of rings) {
        if (Math.abs(dist - ring.r) <= ring.tol) {
          // Slight rhythmic break on outer ring so it feels plotted
          if (ring.r > 12 && (c + r) % 3 === 0) continue;
          if (ring.r === 10.2 && dx > 4 && Math.abs(dy) < 2) continue;
          dots.push({ x: c, y: r, size: ring.size });
          break;
        }
      }
    }
  }

  return { dots, cols, rows };
}

function buildSteps(): { dots: Dot[]; cols: number; rows: number } {
  const cols = 31;
  const rows = 27;
  const dots: Dot[] = [];

  const bars = [
    { startCol: 2, width: 5, topRow: 18 },
    { startCol: 9, width: 5, topRow: 13 },
    { startCol: 16, width: 5, topRow: 8 },
    { startCol: 23, width: 5, topRow: 3 },
  ];

  for (const bar of bars) {
    for (let r = bar.topRow; r <= 24; r++) {
      const isCap = r === bar.topRow || r === bar.topRow + 1;
      for (let c = bar.startCol; c < bar.startCol + bar.width; c++) {
        dots.push({
          x: c,
          y: r,
          size: isCap ? 4.4 : r <= bar.topRow + 4 ? 3.2 : 2.6,
        });
      }
    }
  }

  return { dots, cols, rows };
}

function buildPosition(): { dots: Dot[]; cols: number; rows: number } {
  const cols = 31;
  const rows = 27;
  const dots: Dot[] = [];
  const cx = 15;
  const cy = 13;

  // Crosshair axes with centered framed square
  for (let c = 2; c <= 28; c++) {
    if (Math.abs(c - cx) <= 4) continue;
    dots.push({ x: c, y: cy, size: c % 2 === 0 ? 3.8 : 2.4 });
  }
  for (let r = 2; r <= 24; r++) {
    if (Math.abs(r - cy) <= 4) continue;
    dots.push({ x: cx, y: r, size: r % 2 === 0 ? 3.8 : 2.4 });
  }

  // Outer bracketed square
  for (let r = cy - 7; r <= cy + 7; r++) {
    for (let c = cx - 7; c <= cx + 7; c++) {
      const dr = Math.abs(r - cy);
      const dc = Math.abs(c - cx);
      if (dr === 7 || dc === 7) {
        if (dr < 2 || dc < 2) continue;
        dots.push({ x: c, y: r, size: 4.0 });
      }
    }
  }

  // Solid inner block
  for (let r = cy - 2; r <= cy + 2; r++) {
    for (let c = cx - 2; c <= cx + 2; c++) {
      dots.push({ x: c, y: r, size: 4.4 });
    }
  }

  return { dots, cols, rows };
}

function buildDecisions(): { dots: Dot[]; cols: number; rows: number } {
  const cols = 31;
  const rows = 27;
  const dots: Dot[] = [];

  // 3 stacked horizontal ledger plates
  const plates = [
    { x0: 4, x1: 20, y0: 4, y1: 8 },
    { x0: 7, x1: 23, y0: 11, y1: 15 },
    { x0: 10, x1: 26, y0: 18, y1: 22 },
  ];

  for (const p of plates) {
    for (let r = p.y0; r <= p.y1; r++) {
      for (let c = p.x0; c <= p.x1; c++) {
        const isEdge = r === p.y0 || r === p.y1 || c === p.x0 || c === p.x1;
        const isCheck = c <= p.x0 + 2 && r >= p.y0 + 1 && r <= p.y1 - 1;
        if (isCheck) {
          dots.push({ x: c, y: r, size: 4.4 });
        } else if (isEdge) {
          dots.push({ x: c, y: r, size: 3.6 });
        } else if (r === p.y0 + 2 && c >= p.x0 + 5 && c <= p.x1 - 3) {
          dots.push({ x: c, y: r, size: 2.8 });
        }
      }
    }
  }

  return { dots, cols, rows };
}

function buildVoice(): { dots: Dot[]; cols: number; rows: number } {
  const cols = 31;
  const rows = 27;
  const dots: Dot[] = [];

  // Crisp ruled page with voice bars
  for (let r = 2; r <= 24; r++) {
    for (let c = 7; c <= 23; c++) {
      const isEdge = r === 2 || r === 24 || c === 7 || c === 23;
      if (isEdge) {
        dots.push({ x: c, y: r, size: 4.0 });
      }
    }
  }

  const lines = [
    { r: 6, end: 17, size: 4.2 },
    { r: 9, end: 20, size: 3.2 },
    { r: 12, end: 19, size: 3.2 },
    { r: 15, end: 20, size: 3.2 },
    { r: 18, end: 15, size: 3.2 },
  ];

  for (const line of lines) {
    for (let c = 10; c <= line.end; c++) {
      dots.push({ x: c, y: line.r, size: line.size });
    }
  }

  return { dots, cols, rows };
}

export function DotArt({ variant, color = "#1450DC", className, cellSize = PITCH }: DotArtProps) {
  const { dots, cols, rows } = useMemo(() => {
    switch (variant) {
      case "tower":
        return buildTower();
      case "signal":
        return buildSignal();
      case "steps":
        return buildSteps();
      case "position":
        return buildPosition();
      case "decisions":
        return buildDecisions();
      case "voice":
        return buildVoice();
    }
  }, [variant]);

  const width = cols * PITCH;
  const height = rows * PITCH;
  const scale = cellSize / PITCH;

  return (
    <svg
      width={Math.round(width * scale)}
      height={Math.round(height * scale)}
      viewBox={`0 0 ${width} ${height}`}
      fill={color}
      aria-hidden="true"
      className={className}
    >
      {dots.map((dot, idx) => (
        <rect
          key={idx}
          x={dot.x * PITCH + (PITCH - dot.size) / 2}
          y={dot.y * PITCH + (PITCH - dot.size) / 2}
          width={dot.size}
          height={dot.size}
        />
      ))}
    </svg>
  );
}
