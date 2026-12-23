import { useEffect, useState } from "react";

const INPUT_LABELS = ["Product", "Customers", "Competitors", "Decisions", "Results"] as const;

// 5 bezier curves from each input box right edge (x=156) to Outpost frame left center (x=416, y=156)
const INPUT_PATHS = [
  { label: "Product", y: 52, d: "M 156 52 C 266 52, 300 156, 416 156", delay: "0s" },
  { label: "Customers", y: 104, d: "M 156 104 C 266 104, 300 156, 416 156", delay: "0.14s" },
  { label: "Competitors", y: 156, d: "M 156 156 L 416 156", delay: "0.28s" },
  { label: "Decisions", y: 208, d: "M 156 208 C 266 208, 300 156, 416 156", delay: "0.42s" },
  { label: "Results", y: 260, d: "M 156 260 C 266 260, 300 156, 416 156", delay: "0.56s" },
] as const;

// Dashed empty slots in the 8x4 memory grid (PDF p.9)
const EMPTY_SLOTS = new Set(["0-2", "1-0", "1-7", "2-4", "3-5"]);

export function HeroDiagram() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (!prefersReduced) {
      setAnimate(true);
    }
  }, []);

  // 11x11 dot matrix inside the Outpost stack (x: 416..592, y: 68..244)
  const matrixDots: { x: number; y: number; s: number }[] = [];
  const gridCount = 11;
  const originX = 434;
  const originY = 86;
  const step = 14;
  const mid = 5;
  for (let r = 0; r < gridCount; r++) {
    for (let c = 0; c < gridCount; c++) {
      const dist = Math.hypot(c - mid, r - mid);
      let s = 3.2;
      if (dist < 1.2) s = 9.2;
      else if (dist < 2.2) s = 7.4;
      else if (dist < 3.4) s = 5.4;
      else if (dist < 4.5) s = 4.0;
      matrixDots.push({
        x: originX + c * step - s / 2,
        y: originY + r * step - s / 2,
        s,
      });
    }
  }

  // 8x4 memory cards grid (x: 684..948, y: 98..214)
  const memCells: { x: number; y: number; empty: boolean }[] = [];
  const memOriginX = 682;
  const memOriginY = 98;
  const memColStep = 33;
  const memRowStep = 35;
  const cardSize = 18;
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 8; c++) {
      memCells.push({
        x: memOriginX + c * memColStep,
        y: memOriginY + r * memRowStep,
        empty: EMPTY_SLOTS.has(`${r}-${c}`),
      });
    }
  }

  return (
    <div className="w-full" aria-hidden="true">
      <svg
        viewBox="0 0 1184 328"
        className="h-auto w-full overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Stage 1: converging lines from What you know to Outpost */}
        {INPUT_PATHS.map((p) => (
          <path key={p.label} d={p.d} stroke="#A9C4FF" strokeWidth="1" opacity="0.72" />
        ))}

        {/* Resting signal squares on the middle Competitors line (reduced-motion fallback, matches PDF p.9) */}
        {!animate ? (
          <>
            <rect x="180" y="153.5" width="12" height="5" fill="#A9C4FF" />
            <rect x="197" y="153.5" width="12" height="5" fill="#FFFFFF" />
          </>
        ) : null}

        {/* Horizontal connector from Outpost matrix to Memory grid */}
        <line x1="592" y1="156" x2="682" y2="156" stroke="#A9C4FF" strokeWidth="1" opacity="0.72" />

        {/* Horizontal connector from Memory grid through amber + to Claude */}
        <line
          x1="932"
          y1="156"
          x2="1044"
          y2="156"
          stroke="#A9C4FF"
          strokeWidth="1"
          opacity="0.72"
        />

        {/* Continuous left-to-right traveling squares (skipped under reduced motion) */}
        {animate ? (
          <>
            {INPUT_PATHS.map((p, idx) => (
              <rect
                key={`pulse-${p.label}`}
                x="-5"
                y="-2.5"
                width="10"
                height="5"
                fill={idx === 2 ? "#FFFFFF" : "#A9C4FF"}
                opacity="0"
              >
                <animateMotion
                  dur="2.8s"
                  begin={p.delay}
                  repeatCount="indefinite"
                  keyPoints="0;1;1"
                  keyTimes="0;0.58;1"
                  calcMode="spline"
                  keySplines="0.25 0.1 0.25 1;0 0 1 1"
                  path={p.d}
                />
                <animate
                  attributeName="opacity"
                  values="0;1;1;0;0"
                  keyTimes="0;0.08;0.52;0.58;1"
                  dur="2.8s"
                  begin={p.delay}
                  repeatCount="indefinite"
                />
              </rect>
            ))}

            {/* Pulse crossing from Outpost into Memory */}
            <rect x="-6" y="-2.5" width="12" height="5" fill="#FFFFFF" opacity="0">
              <animateMotion
                dur="2.8s"
                begin="0.9s"
                repeatCount="indefinite"
                keyPoints="0;1;1"
                keyTimes="0;0.4;1"
                calcMode="linear"
                path="M 592 156 L 682 156"
              />
              <animate
                attributeName="opacity"
                values="0;1;1;0;0"
                keyTimes="0;0.06;0.34;0.4;1"
                dur="2.8s"
                begin="0.9s"
                repeatCount="indefinite"
              />
            </rect>

            {/* Pulse crossing from Memory past amber + into Claude */}
            <rect x="-6" y="-2.5" width="12" height="5" fill="#FFC45C" opacity="0">
              <animateMotion
                dur="2.8s"
                begin="1.65s"
                repeatCount="indefinite"
                keyPoints="0;1;1"
                keyTimes="0;0.4;1"
                calcMode="linear"
                path="M 932 156 L 1044 156"
              />
              <animate
                attributeName="opacity"
                values="0;1;1;0;0"
                keyTimes="0;0.06;0.34;0.4;1"
                dur="2.8s"
                begin="1.65s"
                repeatCount="indefinite"
              />
            </rect>
          </>
        ) : null}

        {/* Stage 1 labels */}
        {INPUT_LABELS.map((label, idx) => {
          const y = INPUT_PATHS[idx]!.y;
          return (
            <g key={label}>
              <rect
                x="44"
                y={y - 14}
                width="112"
                height="28"
                fill="#1450DC"
                stroke="#A9C4FF"
                strokeWidth="1"
              />
              <text
                x="100"
                y={y + 4.5}
                textAnchor="middle"
                fill="#FFFFFF"
                fontFamily="Geist, system-ui, sans-serif"
                fontSize="12.5"
                fontWeight="400"
              >
                {label}
              </text>
            </g>
          );
        })}

        {/* Stage 2: Stacked Outpost wireframe frames */}
        <rect
          x="432"
          y="52"
          width="176"
          height="176"
          fill="#1450DC"
          stroke="#A9C4FF"
          strokeWidth="1"
          opacity="0.7"
        />
        <rect
          x="424"
          y="60"
          width="176"
          height="176"
          fill="#1450DC"
          stroke="#A9C4FF"
          strokeWidth="1"
          opacity="0.85"
        />
        <rect
          x="416"
          y="68"
          width="176"
          height="176"
          fill="#1450DC"
          stroke="#FFFFFF"
          strokeWidth="1"
        />

        {/* Dot matrix inside front frame */}
        {matrixDots.map((dot, idx) => (
          <rect key={idx} x={dot.x} y={dot.y} width={dot.s} height={dot.s} fill="#FFFFFF" />
        ))}

        {/* Stage 3: Memory grid (8x4) */}
        {memCells.map((cell, idx) =>
          cell.empty ? (
            <rect
              key={idx}
              x={cell.x}
              y={cell.y}
              width={cardSize}
              height={cardSize}
              fill="none"
              stroke="#A9C4FF"
              strokeWidth="1"
              strokeDasharray="2 2"
              opacity="0.85"
            />
          ) : (
            <g key={idx}>
              <rect
                x={cell.x - 2}
                y={cell.y + 2}
                width={cardSize}
                height={cardSize}
                fill="none"
                stroke="#A9C4FF"
                strokeWidth="1"
                opacity="0.75"
              />
              <rect x={cell.x} y={cell.y} width={cardSize} height={cardSize} fill="#FFFFFF" />
            </g>
          ),
        )}

        {/* Amber signal crosshair between Memory and Claude */}
        <g transform="translate(977, 146)">
          <rect x="9" y="0" width="2.5" height="20" fill="#FFC45C" />
          <rect x="0" y="8.75" width="20" height="2.5" fill="#FFC45C" />
        </g>

        {/* Stage 4: Claude destination box */}
        <rect x="1044" y="128" width="116" height="56" fill="#FFFFFF" />
        <text
          x="1102"
          y="161"
          textAnchor="middle"
          fill="#1450DC"
          fontFamily="Geist, system-ui, sans-serif"
          fontSize="16"
          fontWeight="600"
        >
          Claude
        </text>

        {/* Column captions */}
        <text
          x="44"
          y="306"
          fill="#E5EEFF"
          fontFamily="Geist, system-ui, sans-serif"
          fontSize="13"
          fontWeight="400"
        >
          What you know
        </text>
        <text
          x="416"
          y="306"
          fill="#E5EEFF"
          fontFamily="Geist, system-ui, sans-serif"
          fontSize="13"
          fontWeight="400"
        >
          Outpost
        </text>
        <text
          x="682"
          y="306"
          fill="#E5EEFF"
          fontFamily="Geist, system-ui, sans-serif"
          fontSize="13"
          fontWeight="400"
        >
          Memory
        </text>
        <text
          x="1044"
          y="306"
          fill="#E5EEFF"
          fontFamily="Geist, system-ui, sans-serif"
          fontSize="13"
          fontWeight="400"
        >
          Where you work
        </text>
      </svg>
    </div>
  );
}
