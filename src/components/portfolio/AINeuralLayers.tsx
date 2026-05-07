/**
 * Static, premium AI background layers — no animation, GPU-cheap.
 * Renders: circuit grid, hex mesh, radial node constellation, scanline glow.
 */
export const AINeuralLayers = () => {
  // Pre-computed node positions for the constellation (deterministic, no motion)
  const nodes = [
    { x: 12, y: 18 }, { x: 28, y: 10 }, { x: 44, y: 22 }, { x: 62, y: 14 },
    { x: 78, y: 26 }, { x: 90, y: 12 }, { x: 8, y: 42 }, { x: 24, y: 50 },
    { x: 40, y: 38 }, { x: 56, y: 48 }, { x: 72, y: 40 }, { x: 88, y: 52 },
    { x: 16, y: 70 }, { x: 32, y: 82 }, { x: 50, y: 72 }, { x: 68, y: 84 },
    { x: 84, y: 74 }, { x: 6, y: 88 }, { x: 46, y: 92 }, { x: 94, y: 90 },
  ];
  const links: [number, number][] = [
    [0, 1], [1, 2], [2, 3], [3, 4], [4, 5],
    [0, 6], [2, 8], [4, 10], [5, 11],
    [6, 7], [7, 8], [8, 9], [9, 10], [10, 11],
    [7, 12], [8, 14], [10, 16],
    [12, 13], [13, 14], [14, 15], [15, 16],
    [12, 17], [14, 18], [16, 19],
  ];

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Layer 1: Circuit grid */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.18]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="circuit" width="80" height="80" patternUnits="userSpaceOnUse">
            <path
              d="M0 40 H30 L40 30 V0 M40 80 V50 L50 40 H80 M0 0 L20 20 M60 60 L80 80"
              fill="none"
              stroke="hsl(217 91% 60%)"
              strokeWidth="0.6"
            />
            <circle cx="40" cy="40" r="1.6" fill="hsl(217 100% 70%)" />
            <circle cx="0" cy="40" r="1" fill="hsl(270 91% 65%)" />
            <circle cx="80" cy="40" r="1" fill="hsl(270 91% 65%)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#circuit)" />
      </svg>

      {/* Layer 2: Hex mesh */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.12]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="hex" width="56" height="48" patternUnits="userSpaceOnUse" patternTransform="translate(0 0)">
            <polygon
              points="14,0 42,0 56,24 42,48 14,48 0,24"
              fill="none"
              stroke="hsl(270 91% 65%)"
              strokeWidth="0.5"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hex)" />
      </svg>

      {/* Layer 3: Node constellation */}
      <svg
        className="absolute inset-0 w-full h-full opacity-60"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="link" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="hsl(217 91% 60%)" stopOpacity="0.7" />
            <stop offset="100%" stopColor="hsl(270 91% 65%)" stopOpacity="0.3" />
          </linearGradient>
          <radialGradient id="node">
            <stop offset="0%" stopColor="hsl(217 100% 80%)" />
            <stop offset="100%" stopColor="hsl(217 91% 60%)" stopOpacity="0" />
          </radialGradient>
        </defs>
        {links.map(([a, b], i) => (
          <line
            key={i}
            x1={nodes[a].x}
            y1={nodes[a].y}
            x2={nodes[b].x}
            y2={nodes[b].y}
            stroke="url(#link)"
            strokeWidth="0.15"
            vectorEffect="non-scaling-stroke"
          />
        ))}
        {nodes.map((n, i) => (
          <g key={i}>
            <circle cx={n.x} cy={n.y} r="1.4" fill="url(#node)" />
            <circle cx={n.x} cy={n.y} r="0.4" fill="hsl(217 100% 85%)" />
          </g>
        ))}
      </svg>

      {/* Layer 4: Soft radial vignette to focus center */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 30%, hsl(var(--background) / 0.6) 90%)",
        }}
      />
    </div>
  );
};