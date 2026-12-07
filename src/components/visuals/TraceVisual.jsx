import { CircleCheck, FileSearch, ShieldCheck } from "lucide-react";

// Illustration of blockchain fund tracing: funds leave the client's wallet,
// hop through intermediary wallets and a swap, and are located at an
// exchange. Pure SVG + CSS, so it is sharp on every screen and costs no
// image download.

const NODES = [
  { id: "you", x: 70, y: 210, label: "Your wallet", tone: "start" },
  { id: "w1", x: 205, y: 115, label: "Wallet A" },
  { id: "w2", x: 205, y: 305, label: "Wallet B" },
  { id: "swap", x: 335, y: 210, label: "Swap" },
  { id: "ex", x: 465, y: 210, label: "Exchange", tone: "end" },
];

const EDGES = [
  ["you", "w1"],
  ["you", "w2"],
  ["w1", "swap"],
  ["w2", "swap"],
  ["swap", "ex"],
];

const pos = Object.fromEntries(NODES.map((n) => [n.id, n]));

export default function TraceVisual({ className = "" }) {
  return (
    <div className={`relative ${className}`}>
      <div className="relative overflow-hidden rounded-[1.75rem] bg-ink-950 bg-grid-dark ring-1 ring-white/10 shadow-[0_40px_80px_-30px_rgba(6,13,34,0.6)]">
        <div aria-hidden="true" className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-brand-600/40 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-24 right-0 h-64 w-64 rounded-full bg-emerald-500/20 blur-3xl" />

        <div className="relative flex items-center justify-between px-5 pt-5 text-xs text-ink-300">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 font-medium text-white ring-1 ring-white/15">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse-soft" />
            Tracing in progress
          </span>
        </div>

        <svg viewBox="0 70 535 315" className="relative w-full h-auto" role="img" aria-label="Diagram: funds traced from your wallet through two wallets and a swap to an exchange">
          <defs>
            <linearGradient id="tv-edge" gradientUnits="userSpaceOnUse" x1="70" y1="0" x2="465" y2="0">
              <stop offset="0%" stopColor="#5A84FF" />
              <stop offset="100%" stopColor="#34D399" />
            </linearGradient>
            <radialGradient id="tv-glow">
              <stop offset="0%" stopColor="#34D399" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#34D399" stopOpacity="0" />
            </radialGradient>
          </defs>

          {EDGES.map(([a, b]) => {
            const p = pos[a];
            const q = pos[b];
            const mx = (p.x + q.x) / 2;
            const d = `M${p.x} ${p.y} C ${mx} ${p.y}, ${mx} ${q.y}, ${q.x} ${q.y}`;
            return (
              <g key={`${a}-${b}`}>
                <path d={d} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="6" />
                <path d={d} fill="none" stroke="url(#tv-edge)" strokeWidth="2.25" strokeDasharray="6 10" strokeLinecap="round" className="animate-dash-flow" />
              </g>
            );
          })}

          <circle cx={pos.ex.x} cy={pos.ex.y} r="62" fill="url(#tv-glow)" />

          {NODES.map((n) => {
            const isEnd = n.tone === "end";
            const isStart = n.tone === "start";
            return (
              <g key={n.id}>
                <circle
                  cx={n.x}
                  cy={n.y}
                  r={isEnd ? 26 : 20}
                  fill={isEnd ? "#052e2b" : "#0B1533"}
                  stroke={isEnd ? "#34D399" : isStart ? "#8AA9FF" : "rgba(255,255,255,0.35)"}
                  strokeWidth="2"
                />
                <circle cx={n.x} cy={n.y} r={isEnd ? 8 : 6} fill={isEnd ? "#34D399" : isStart ? "#8AA9FF" : "#C2C7D6"} />
                <text x={n.x} y={n.y + (isEnd ? 48 : 42)} textAnchor="middle" fontSize="13" fontWeight="600" fill="#E3E6EE" fontFamily="Inter, system-ui, sans-serif">
                  {n.label}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="relative grid grid-cols-2 gap-3 px-5 pb-5">
          <div className="rounded-2xl bg-white/5 p-3.5 ring-1 ring-white/10">
            <FileSearch size={18} className="text-brand-300" aria-hidden="true" />
            <p className="mt-2 text-sm font-semibold text-white">Evidence report</p>
            <p className="text-xs text-ink-400">Addresses, hashes, timeline</p>
          </div>
          <div className="rounded-2xl bg-emerald-400/10 p-3.5 ring-1 ring-emerald-400/30">
            <CircleCheck size={18} className="text-emerald-400" aria-hidden="true" />
            <p className="mt-2 text-sm font-semibold text-white">Funds located</p>
            <p className="text-xs text-ink-400">Exchange deposit address</p>
          </div>
        </div>
      </div>

      <div className="absolute -right-3 -top-6 md:-right-6 hidden sm:flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_20px_40px_-20px_rgba(6,13,34,0.45)] ring-1 ring-ink-200 animate-float-slow">
        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
          <ShieldCheck size={20} aria-hidden="true" />
        </span>
        <span className="text-sm">
          <span className="block font-semibold text-ink-900">Your keys stay yours</span>
          <span className="block text-ink-500">No seed phrase needed</span>
        </span>
      </div>
    </div>
  );
}
