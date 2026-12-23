/** Large dot-matrix lowercase "outpost" wordmark for the footer (PDF p.14). */

const GLYPHS: Record<string, string[]> = {
  o: [
    ".......",
    ".......",
    ".#####.",
    "#.....#",
    "#.....#",
    "#.....#",
    ".#####.",
    ".......",
    ".......",
  ],
  u: [
    ".......",
    ".......",
    "#.....#",
    "#.....#",
    "#.....#",
    "#....##",
    ".####.#",
    ".......",
    ".......",
  ],
  t: [
    "..#....",
    "..#....",
    "#####..",
    "..#....",
    "..#....",
    "..#..#.",
    "...##..",
    ".......",
    ".......",
  ],
  p: [
    ".......",
    ".......",
    "######.",
    "#.....#",
    "#.....#",
    "#.....#",
    "######.",
    "#......",
    "#......",
  ],
  s: [
    ".......",
    ".......",
    ".#####.",
    "#......",
    ".####..",
    ".....#.",
    "#####..",
    ".......",
    ".......",
  ],
};

const WORD = "outpost";
const PITCH = 9;
const DOT_SIZE = 7;
const LETTER_GAP = 2;

function buildDots() {
  const dots: { x: number; y: number }[] = [];
  let cursorX = 0;

  for (const ch of WORD) {
    const glyph = GLYPHS[ch];
    if (!glyph) continue;
    for (let r = 0; r < glyph.length; r++) {
      const row = glyph[r] ?? "";
      for (let c = 0; c < row.length; c++) {
        if (row[c] === "#") {
          dots.push({ x: cursorX + c, y: r });
        }
      }
    }
    const width = glyph[0]?.length ?? 0;
    cursorX += width + LETTER_GAP;
  }

  return {
    dots,
    cols: Math.max(1, cursorX - LETTER_GAP),
    rows: 9,
  };
}

const WORDMARK_DATA = buildDots();

export function WordmarkDots() {
  const width = WORDMARK_DATA.cols * PITCH;
  const height = WORDMARK_DATA.rows * PITCH;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      fill="#A9C4FF"
      aria-hidden="true"
      className="mx-auto block h-auto w-full max-w-[760px] select-none"
    >
      {WORDMARK_DATA.dots.map((d, idx) => (
        <rect
          key={idx}
          x={d.x * PITCH + (PITCH - DOT_SIZE) / 2}
          y={d.y * PITCH + (PITCH - DOT_SIZE) / 2}
          width={DOT_SIZE}
          height={DOT_SIZE}
        />
      ))}
    </svg>
  );
}
