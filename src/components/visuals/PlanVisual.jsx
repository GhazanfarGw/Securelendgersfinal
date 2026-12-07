import { CircleCheck, TrendingUp } from "lucide-react";

// Illustration of a consulting deliverable: an example allocation and the
// rules that come with it. The figures are an example, labelled as such.

const SLICES = [
  { label: "Long-term core", value: 60, color: "#0B4BF0" },
  { label: "Growth positions", value: 25, color: "#5A84FF" },
  { label: "Stablecoins / cash", value: 15, color: "#34D399" },
];

const RULES = ["Take-profit levels set in advance", "Maximum loss per trade defined", "Hardware wallet backup checked"];

function arc(cx, cy, r, start, end) {
  const toXY = (a) => [cx + r * Math.cos(((a - 90) * Math.PI) / 180), cy + r * Math.sin(((a - 90) * Math.PI) / 180)];
  const [x1, y1] = toXY(start);
  const [x2, y2] = toXY(end);
  const large = end - start > 180 ? 1 : 0;
  return `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`;
}

export default function PlanVisual({ className = "" }) {
  let angle = 0;
  const segments = SLICES.map((s) => {
    const start = angle;
    angle += (s.value / 100) * 360;
    return { ...s, start, end: angle - 2 };
  });

  return (
    <div className={`relative ${className}`}>
      <div className="rounded-[1.75rem] bg-white p-6 md:p-8 ring-1 ring-ink-200 shadow-[0_40px_80px_-30px_rgba(6,13,34,0.35)]">
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-ink-900">Your crypto plan</p>
          <span className="rounded-full bg-ink-100 px-2.5 py-1 text-xs font-medium text-ink-600">Example</span>
        </div>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 sm:items-center">
          <svg viewBox="0 0 200 200" className="mx-auto w-44 h-44" role="img" aria-label="Example allocation: 60% long-term core, 25% growth positions, 15% stablecoins or cash">
            <circle cx="100" cy="100" r="70" fill="none" stroke="#F1F3F8" strokeWidth="26" />
            {segments.map((s) => (
              <path key={s.label} d={arc(100, 100, 70, s.start, s.end)} fill="none" stroke={s.color} strokeWidth="26" />
            ))}
            <text x="100" y="96" textAnchor="middle" fontSize="13" fill="#646D8A" fontFamily="Inter, system-ui, sans-serif">Risk level</text>
            <text x="100" y="118" textAnchor="middle" fontSize="20" fontWeight="700" fill="#0B1533" fontFamily="Inter, system-ui, sans-serif">Balanced</text>
          </svg>
          <ul className="space-y-3">
            {SLICES.map((s) => (
              <li key={s.label} className="flex items-center gap-3 text-sm">
                <span className="h-3 w-3 rounded-full" style={{ background: s.color }} />
                <span className="text-ink-700">{s.label}</span>
                <span className="ml-auto font-semibold text-ink-900">{s.value}%</span>
              </li>
            ))}
          </ul>
        </div>
        <ul className="mt-6 space-y-2.5 border-t border-ink-100 pt-5">
          {RULES.map((r) => (
            <li key={r} className="flex items-center gap-2.5 text-sm text-ink-700">
              <CircleCheck size={18} className="text-emerald-600" aria-hidden="true" /> {r}
            </li>
          ))}
        </ul>
      </div>
      <div className="absolute -right-3 -top-5 md:-right-6 hidden sm:flex items-center gap-3 rounded-2xl bg-ink-950 px-4 py-3 text-white shadow-xl animate-float-slow">
        <TrendingUp size={20} className="text-emerald-400" aria-hidden="true" />
        <span className="text-sm font-semibold">Rules before emotions</span>
      </div>
    </div>
  );
}
