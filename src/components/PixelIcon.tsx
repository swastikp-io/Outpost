import { cn } from "@/lib/utils";

// 7x7 pixel icons. "#" is ink (currentColor), "p" is the single pink pixel.
const ICONS = {
  search: [".###...", "#...#..", "#.p.#..", "#...#..", ".###...", "....##.", ".....##"],
  target: ["...#...", "...#...", "..###..", "###p###", "..###..", "...#...", "...#..."],
  chip: ["#.#.#.#", ".#####.", "##...##", ".#.p.#.", "##...##", ".#####.", "#.#.#.#"],
  quote: ["##.##..", "##.##..", "#..#...", ".....pp", "....pp.", "...p...", "......."],
  launch: ["..#....", "..##...", "#####..", "###p##.", "#####..", "..##...", "..#...."],
  network: ["#.....#", "##...##", ".##.##.", "...p...", ".##.##.", "##...##", "#.....#"],
  growth: ["......#", ".....##", "....###", "...####", "..#####", ".p#####", "#######"],
  funnel: ["#######", ".#####.", "..###..", "..#p#..", "...#...", "...#...", "...#..."],
  chart: ["......p", ".....p.", "..#.p..", ".#.#...", "#..#...", "...#...", "...#..."],
} as const;

export type PixelIconName = keyof typeof ICONS;

export function PixelIcon({
  name,
  size = 42,
  className,
}: {
  name: PixelIconName;
  size?: number;
  className?: string;
}) {
  const rows = ICONS[name];
  return (
    <svg
      viewBox="0 0 7 7"
      width={size}
      height={size}
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
      className={cn("shrink-0", className)}
    >
      {rows.flatMap((row, y) =>
        [...row].map((cell, x) =>
          cell === "." ? null : (
            <rect
              key={`${x}-${y}`}
              x={x}
              y={y}
              width="1"
              height="1"
              {...(cell === "p" ? { className: "fill-pink" } : { fill: "currentColor" })}
            />
          ),
        ),
      )}
    </svg>
  );
}
