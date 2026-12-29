/**
 * Streamlines of ideal flow past a staggered bank of cylinders, such as battery cells
 * in a cooling duct. The lines are computed, not drawn: a uniform stream plus one
 * doublet per cylinder, dw/dz = 1 - Σ a² / (z - z_k)².
 */
const WIDTH = 900;
const HEIGHT = 640;
const RADIUS = 58;
const STEP = 6;
const CELLS = [
  [250, 170], [250, 470],
  [470, 320], [470, 20], [470, 620],
  [690, 170], [690, 470],
];

function velocity(x: number, y: number) {
  let u = 1;
  let v = 0;
  for (const [cx, cy] of CELLS) {
    const dx = x - cx;
    const dy = y - cy;
    const r4 = (dx * dx + dy * dy) ** 2;
    u -= (RADIUS ** 2 * (dx * dx - dy * dy)) / r4;
    v -= (RADIUS ** 2 * 2 * dx * dy) / r4;
  }
  return { u, v, speed: Math.hypot(u, v) };
}

function buildStreamlines() {
  // Slow, middling and fast stretches go in separate paths, so speed shows as brightness.
  const paths = ["", "", ""];
  for (let y0 = -40; y0 <= HEIGHT + 40; y0 += 17) {
    let x = -10;
    let y = y0;
    let last = -1;
    for (let i = 0; i < 400 && x < WIDTH + 10; i++) {
      const a = velocity(x, y);
      if (a.speed < 0.02) break;
      const b = velocity(x + (a.u / a.speed) * (STEP / 2), y + (a.v / a.speed) * (STEP / 2));
      const nx = x + (b.u / b.speed) * STEP;
      const ny = y + (b.v / b.speed) * STEP;
      const bucket = b.speed < 0.75 ? 0 : b.speed < 1.25 ? 1 : 2;
      if (bucket !== last) paths[bucket] += `M${x.toFixed(1)} ${y.toFixed(1)}`;
      paths[bucket] += `L${nx.toFixed(1)} ${ny.toFixed(1)}`;
      last = bucket;
      x = nx;
      y = ny;
    }
  }
  return paths;
}

const STREAMLINES = buildStreamlines();

export default function FlowField({ className = "" }: { className?: string }) {
  return (
    <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <g fill="none" strokeLinejoin="round">
        <path d={STREAMLINES[0]} stroke="#2A6F66" strokeWidth="1.2" />
        <path d={STREAMLINES[1]} stroke="#40BA8D" strokeWidth="1.5" />
        <path d={STREAMLINES[2]} stroke="#B9F0D8" strokeWidth="2" />
      </g>
      {CELLS.map(([cx, cy]) => (
        <g key={`${cx}-${cy}`}>
          <circle cx={cx} cy={cy} r={RADIUS} fill="#113350" stroke="#40BA8D" strokeWidth="1.5" />
          <circle cx={cx} cy={cy} r={RADIUS * 0.3} fill="#081A29" />
        </g>
      ))}
    </svg>
  );
}
