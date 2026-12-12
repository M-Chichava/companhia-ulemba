import type { CSSProperties } from 'react';

/*
 * Isometric structural frame that draws itself on load. Geometry is computed
 * once at module level: a 3×2-bay frame with 5 floors, bracing on the front
 * face and a dashed ground grid.
 */
const SCALE = 46;
const ORIGIN = { x: 290, y: 430 };
const COLS = 3;
const ROWS = 2;
const LEVELS = [0, 1.3, 2.6, 3.9, 5.2, 6.5];

type P = [number, number, number];

function iso([x, y, z]: P): [number, number] {
  return [ORIGIN.x + (x - y) * SCALE * 0.866, ORIGIN.y + (x + y) * SCALE * 0.5 - z * SCALE];
}

function line(a: P, b: P): string {
  const [x1, y1] = iso(a);
  const [x2, y2] = iso(b);
  return `M${x1.toFixed(1)} ${y1.toFixed(1)}L${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

const top = LEVELS[LEVELS.length - 1];

const columns: string[] = [];
for (let x = 0; x <= COLS; x++)
  for (let y = 0; y <= ROWS; y++) columns.push(line([x, y, 0], [x, y, top]));

const beams: string[] = [];
for (const z of LEVELS.slice(1)) {
  for (let y = 0; y <= ROWS; y++) beams.push(line([0, y, z], [COLS, y, z]));
  for (let x = 0; x <= COLS; x++) beams.push(line([x, 0, z], [x, ROWS, z]));
}

// X-bracing on the front-left face (y = ROWS) in alternating bays.
const bracing: string[] = [];
LEVELS.slice(0, -1).forEach((z, i) => {
  const zNext = LEVELS[i + 1];
  for (let x = 0; x < COLS; x++) {
    if ((x + i) % 2 === 0) {
      bracing.push(line([x, ROWS, z], [x + 1, ROWS, zNext]));
      bracing.push(line([x + 1, ROWS, z], [x, ROWS, zNext]));
    }
  }
});

const ground: string[] = [];
for (let x = -2; x <= COLS + 2; x++) ground.push(line([x, -2, 0], [x, ROWS + 2, 0]));
for (let y = -2; y <= ROWS + 2; y++) ground.push(line([-2, y, 0], [COLS + 2, y, 0]));

const nodes = [
  [0, 0, top],
  [COLS, 0, top],
  [COLS, ROWS, top],
  [0, ROWS, top],
  [COLS, ROWS, 0],
].map((p) => iso(p as P));

// Dimension line along the right edge.
const [dimX1, dimY1] = iso([COLS + 0.6, ROWS, 0]);
const [, dimY2] = iso([COLS + 0.6, ROWS, top]);

const delay = (ms: number) => ({ '--draw-delay': `${ms}ms` }) as CSSProperties;

function HeroGraphic({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 600 600" fill="none" aria-hidden className={className}>
      {/* Logo-echo rings */}
      <g
        className="origin-center motion-safe:animate-spin-slow"
        style={{ transformBox: 'fill-box' }}
      >
        <circle
          cx="300"
          cy="300"
          r="275"
          stroke="var(--color-draw-1)"
          strokeOpacity=".25"
          strokeDasharray="2 10"
        />
      </g>
      <circle cx="300" cy="300" r="240" stroke="var(--color-draw-1)" strokeOpacity=".1" />

      <g stroke="var(--color-draw-1)" strokeOpacity=".18" strokeDasharray="3 6">
        {ground.map((d, i) => (
          <path key={d} d={d} pathLength={1} className="draw-line" style={delay(i * 25)} />
        ))}
      </g>

      <g stroke="var(--color-draw-1)" strokeWidth="1.6" strokeLinecap="round">
        {columns.map((d, i) => (
          <path key={d} d={d} pathLength={1} className="draw-line" style={delay(300 + i * 60)} />
        ))}
      </g>
      <g stroke="var(--color-draw-2)" strokeOpacity=".8" strokeWidth="1.1" strokeLinecap="round">
        {beams.map((d, i) => (
          <path key={d} d={d} pathLength={1} className="draw-line" style={delay(900 + i * 22)} />
        ))}
      </g>
      <g stroke="var(--color-draw-3)" strokeOpacity=".7" strokeWidth="1">
        {bracing.map((d, i) => (
          <path key={d} d={d} pathLength={1} className="draw-line" style={delay(2000 + i * 40)} />
        ))}
      </g>

      {/* Dimension annotation */}
      <g className="fade-in" style={{ '--d': '2600ms' } as CSSProperties}>
        <path
          d={`M${dimX1 + 20} ${dimY1}V${dimY2}M${dimX1 + 12} ${dimY1}h16M${dimX1 + 12} ${dimY2}h16`}
          stroke="var(--color-draw-2)"
          strokeOpacity=".6"
        />
        <text
          x={dimX1 + 30}
          y={(dimY1 + dimY2) / 2}
          fill="var(--color-draw-2)"
          fillOpacity=".7"
          fontFamily="JetBrains Mono, monospace"
          fontSize="11"
          letterSpacing="2"
        >
          ELEV.
        </text>
        <text
          x="40"
          y="560"
          fill="var(--color-draw-1)"
          fillOpacity=".55"
          fontFamily="JetBrains Mono, monospace"
          fontSize="11"
          letterSpacing="3"
        >
          STR-01 · GRID A–D
        </text>
      </g>

      {nodes.map(([cx, cy], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r="7" fill="var(--color-draw-2)" fillOpacity=".15" />
          <circle
            cx={cx}
            cy={cy}
            r="3"
            fill="var(--color-draw-2)"
            className="motion-safe:animate-pulse-node"
            style={{ transformOrigin: `${cx}px ${cy}px`, animationDelay: `${i * 400}ms` }}
          />
        </g>
      ))}
    </svg>
  );
}

export default HeroGraphic;
