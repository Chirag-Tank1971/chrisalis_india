// Gold line-art motifs drawn with DrawSVG (each path has class "motif-line").
const common = { fill: "none", stroke: "var(--gold)", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

export function LotusMotif({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 160" className={className} aria-hidden>
      <g {...common}>
        <path className="motif-line" d="M100 20 C 80 55, 80 95, 100 130 C 120 95, 120 55, 100 20 Z" />
        <path className="motif-line" d="M100 130 C 70 115, 50 85, 52 50 C 75 62, 92 90, 100 130" />
        <path className="motif-line" d="M100 130 C 130 115, 150 85, 148 50 C 125 62, 108 90, 100 130" />
        <path className="motif-line" d="M100 130 C 60 132, 25 112, 12 85 C 45 82, 78 102, 100 130" />
        <path className="motif-line" d="M100 130 C 140 132, 175 112, 188 85 C 155 82, 122 102, 100 130" />
        <path className="motif-line" d="M40 142 C 80 150, 120 150, 160 142" />
      </g>
    </svg>
  );
}

export function PaisleyMotif({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 200" className={className} aria-hidden>
      <g {...common}>
        <path className="motif-line" d="M80 185 C 30 175, 18 120, 40 85 C 62 50, 110 40, 120 15 C 140 60, 150 110, 130 150 C 118 172, 100 188, 80 185 Z" />
        <path className="motif-line" d="M82 165 C 50 158, 44 122, 58 98 C 72 74, 100 66, 110 48 C 124 82, 128 116, 114 140 C 106 156, 96 167, 82 165 Z" />
        <circle className="motif-line" cx="86" cy="128" r="14" />
        <circle className="motif-line" cx="86" cy="128" r="5" />
        <path className="motif-line" d="M120 15 C 128 8, 138 8, 142 16" />
      </g>
    </svg>
  );
}

export function JaaliMotif({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 200" className={className} aria-hidden>
      <g {...common}>
        <path className="motif-line" d="M20 195 L20 80 C 20 40, 50 12, 80 6 C 110 12, 140 40, 140 80 L140 195 Z" />
        <path className="motif-line" d="M34 195 L34 84 C 34 52, 56 30, 80 24 C 104 30, 126 52, 126 84 L126 195" />
        <path className="motif-line" d="M34 100 L126 190 M34 140 L80 186 M60 92 L126 158 M34 160 L126 70 M34 120 L96 58 M58 190 L126 122" />
      </g>
    </svg>
  );
}

export function MandalaMotif({ className = "" }: { className?: string }) {
  const petals = Array.from({ length: 12 }, (_, i) => i * 30);
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden>
      <g {...common} transform="translate(100 100)">
        <circle className="motif-line" r="18" />
        <circle className="motif-line" r="88" />
        {petals.map((a) => (
          <path key={a} className="motif-line" transform={`rotate(${a})`} d="M0 -22 C 12 -40, 12 -62, 0 -80 C -12 -62, -12 -40, 0 -22 Z" />
        ))}
      </g>
    </svg>
  );
}
