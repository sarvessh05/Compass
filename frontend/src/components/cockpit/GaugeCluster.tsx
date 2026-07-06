import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { COMPASS_SCORE } from "@/lib/cockpit-data";

/**
 * Analog gauge cluster — the signature element of the Cockpit.
 * One precision main dial (Compass Score) flanked by 4 satellite sub-score dials.
 * Needles settle on mount with spring physics; minor jitter every 4s suggests live data.
 */
export function GaugeCluster() {
  const [settled, setSettled] = useState(false);
  const [jitter, setJitter] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setSettled(true), 250);
    const i = setInterval(() => setJitter((j) => (j + 1) % 1000), 4200);
    return () => {
      clearTimeout(t);
      clearInterval(i);
    };
  }, []);

  const target = settled ? COMPASS_SCORE.total : 0;

  return (
    <div className="relative">
      {/* corner markers — engineering plate */}
      <CornerTicks />

      <div className="grid items-center gap-8 lg:grid-cols-[340px_minmax(0,1fr)]">
        {/* MAIN DIAL */}
        <div className="relative flex flex-col items-center justify-center px-1 lg:items-start">
          <MainDial value={target} jitter={jitter} />
          <div className="mt-3 w-full max-w-[320px] text-center">
            <div className="text-[10px] font-bold tracking-[0.24em] text-blueprint uppercase">
              Compass Score
            </div>
            <div className="mt-1 flex items-baseline justify-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-success/40 bg-success/10 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-success uppercase">
                {COMPASS_SCORE.status}
              </span>
              <span className="text-[11px] text-muted-foreground tabular-nums">
                {COMPASS_SCORE.delta >= 0 ? "+" : ""}
                {COMPASS_SCORE.delta} vs last week
              </span>
            </div>
          </div>
        </div>

        {/* SATELLITES — 2x2 grid of sub-scores */}
        <div className="grid min-w-0 grid-cols-1 gap-3 self-center md:grid-cols-2">
          {COMPASS_SCORE.subscores.map((s, idx) => (
            <SatelliteDial
              key={s.id}
              label={s.label}
              value={s.value}
              hint={s.hint}
              delay={idx * 0.12}
              settled={settled}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function MainDial({ value, jitter }: { value: number; jitter: number }) {
  // Arc spans from -135° to +135° (270° total)
  const startAngle = -135;
  const endAngle = 135;
  const sweep = endAngle - startAngle;
  const valueAngle = startAngle + (value / 100) * sweep;
  const wobble = (Math.sin(jitter * 1.7) * 0.6);

  // Tick marks
  const majorTicks = Array.from({ length: 11 }, (_, i) => i * 10); // 0,10,..100
  const minorTicks = Array.from({ length: 51 }, (_, i) => i * 2).filter((v) => v % 10 !== 0);

  const cx = 140;
  const cy = 140;
  const rOuter = 128;
  const rInner = 108;

  return (
    <div className="relative aspect-square w-[min(320px,100%)]">
      <svg viewBox="0 0 280 280" className="h-full w-full">
        <defs>
          <linearGradient id="dialBg" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" style={{ stopColor: "var(--card)" }} />
            <stop offset="52%" style={{ stopColor: "var(--card)" }} />
            <stop offset="100%" style={{ stopColor: "var(--secondary)" }} />
          </linearGradient>
          <radialGradient id="dialGloss" cx="50%" cy="35%" r="65%">
            <stop offset="0%" style={{ stopColor: "#ffffff", stopOpacity: 0.55 }} />
            <stop offset="60%" style={{ stopColor: "#ffffff", stopOpacity: 0 }} />
          </radialGradient>
          <radialGradient id="dialPlate" cx="50%" cy="38%" r="68%">
            <stop offset="0%" style={{ stopColor: "#ffffff", stopOpacity: 1 }} />
            <stop offset="58%" style={{ stopColor: "#ffffff", stopOpacity: 0.96 }} />
            <stop offset="100%" style={{ stopColor: "var(--secondary)", stopOpacity: 0.76 }} />
          </radialGradient>
          <filter id="needleShadow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2" />
            <feOffset dy="1" />
            <feComponentTransfer><feFuncA type="linear" slope="0.35" /></feComponentTransfer>
            <feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* bezel */}
        <circle cx={cx} cy={cy} r={136} fill="var(--card)" stroke="var(--border)" strokeWidth="1" />
        <circle cx={cx} cy={cy} r={130} fill="url(#dialBg)" stroke="var(--border)" strokeWidth="1" />
        <circle cx={cx} cy={cy} r={121} fill="url(#dialPlate)" stroke="var(--border)" strokeWidth="0.8" />

        {/* colored arc zones (subtle) */}
        <ArcZone cx={cx} cy={cy} r={116} from={startAngle} to={polarFromValue(60, startAngle, sweep)} color="var(--destructive)" opacity={0.22} />
        <ArcZone cx={cx} cy={cy} r={116} from={polarFromValue(60, startAngle, sweep)} to={polarFromValue(85, startAngle, sweep)} color="var(--blueprint)" opacity={0.18} />
        <ArcZone cx={cx} cy={cy} r={116} from={polarFromValue(85, startAngle, sweep)} to={endAngle} color="var(--success)" opacity={0.3} />

        {/* minor ticks */}
        {minorTicks.map((v) => {
          const a = startAngle + (v / 100) * sweep;
          const p1 = polar(cx, cy, rOuter - 2, a);
          const p2 = polar(cx, cy, rOuter - 8, a);
          return <line key={v} x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke="var(--steel)" strokeWidth="0.6" opacity="0.5" />;
        })}

        {/* major ticks + labels */}
        {majorTicks.map((v) => {
          const a = startAngle + (v / 100) * sweep;
          const p1 = polar(cx, cy, rOuter, a);
          const p2 = polar(cx, cy, rOuter - 14, a);
          const lp = polar(cx, cy, rOuter - 26, a);
          return (
            <g key={v}>
              <line x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} stroke="var(--foreground)" strokeWidth="1.5" opacity="0.72" />
              <text x={lp.x} y={lp.y} fill="var(--muted-foreground)" fontSize="9" fontWeight="700" textAnchor="middle" dominantBaseline="middle" style={{ fontFeatureSettings: '"tnum"' }}>
                {v}
              </text>
            </g>
          );
        })}

        {/* inner hairline */}
        <circle cx={cx} cy={cy} r={rInner - 6} fill="none" stroke="var(--border)" strokeWidth="0.8" />

        {/* current-score sector */}
        <ArcZone cx={cx} cy={cy} r={104} from={startAngle} to={valueAngle} color="var(--primary)" opacity={0.24} />

        {/* needle */}
        <g transform={`rotate(${fmt(valueAngle - 90 + wobble)} ${cx} ${cy})`} filter="url(#needleShadow)">
          <path d={`M ${cx - 14} ${cy - 2.2} L ${cx + rInner + 4} ${cy - 1.1} L ${cx + rInner + 11} ${cy} L ${cx + rInner + 4} ${cy + 1.1} L ${cx - 14} ${cy + 2.2} Z`} fill="var(--primary)" opacity="0.96" />
          <circle cx={cx + rInner + 8} cy={cy} r="5" fill="var(--primary)" />
          <line x1={cx - 28} y1={cy} x2={cx - 8} y2={cy} stroke="var(--primary)" strokeWidth="2" strokeLinecap="round" opacity="0.35" />
        </g>

        <circle cx={cx} cy={cy} r="13" fill="var(--foreground)" />
        <circle cx={cx} cy={cy} r="6" fill="var(--card)" stroke="var(--border)" strokeWidth="1" />

        {/* score numeric */}
        <text x={cx} y={cy - 28} textAnchor="middle" fill="var(--foreground)" fontSize="44" fontWeight="800" style={{ fontFeatureSettings: '"tnum"', letterSpacing: 0 }}>
          {Math.round(value)}
        </text>
        <text x={cx} y={cy - 7} textAnchor="middle" fill="var(--muted-foreground)" fontSize="9" fontWeight="700" letterSpacing="2">
          OF 100
        </text>

        {/* glass gloss */}
        <circle cx={cx} cy={cy} r={130} fill="url(#dialGloss)" pointerEvents="none" />
      </svg>
    </div>
  );
}

function ArcZone({ cx, cy, r, from, to, color, opacity }: { cx: number; cy: number; r: number; from: number; to: number; color: string; opacity: number }) {
  const p1 = polar(cx, cy, r, from);
  const p2 = polar(cx, cy, r, to);
  const large = to - from > 180 ? 1 : 0;
  const d = `M ${fmt(p1.x)} ${fmt(p1.y)} A ${r} ${r} 0 ${large} 1 ${fmt(p2.x)} ${fmt(p2.y)}`;
  return <path d={d} stroke={color} strokeWidth="6" fill="none" strokeLinecap="butt" opacity={opacity} />;
}

function SatelliteDial({ label, value, hint, delay, settled }: { label: string; value: number; hint: string; delay: number; settled: boolean }) {
  const startAngle = -120;
  const endAngle = 120;
  const sweep = endAngle - startAngle;
  const valueAngle = startAngle + (value / 100) * sweep;
  const cx = 60, cy = 60, r = 48;

  const trackPath = describeArc(cx, cy, r, startAngle, endAngle);
  const valuePath = describeArc(cx, cy, r, startAngle, valueAngle);
  const tone = value >= 90 ? "var(--success)" : value >= 75 ? "var(--blueprint)" : "var(--destructive)";

  return (
    <div className="group relative flex items-center gap-3 rounded-xl border border-border bg-card p-3 transition-all hover:-translate-y-0.5 hover:border-ring/60 hover:shadow-sm">
      <div className="relative h-[60px] w-[60px] shrink-0">
        <svg viewBox="0 0 120 120" className="h-full w-full">
          {/* track */}
          <path d={trackPath} stroke="var(--border)" strokeWidth="8" fill="none" strokeLinecap="round" />
          {/* value arc */}
          <motion.path
            d={valuePath}
            stroke={tone}
            strokeWidth="8"
            fill="none"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: settled ? 1 : 0, opacity: settled ? 1 : 0 }}
            transition={{ duration: 0.9, delay, ease: [0.2, 0.8, 0.2, 1] }}
          />
          {/* tick at value */}
          <Tick cx={cx} cy={cy} r={r} angle={valueAngle} color={tone} />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-bold tabular-nums text-foreground">{value}</span>
        </div>
      </div>
      <div className="min-w-0">
        <div className="text-[10px] font-bold tracking-[0.18em] text-blueprint uppercase">{label}</div>
        <div className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-muted-foreground">{hint}</div>
      </div>
    </div>
  );
}

function Tick({ cx, cy, r, angle, color }: { cx: number; cy: number; r: number; angle: number; color: string }) {
  const a = polar(cx, cy, r, angle);
  return <circle cx={a.x} cy={a.y} r="3.5" fill={color} stroke="var(--card)" strokeWidth="1.5" />;
}

function CornerTicks() {
  return (
    <>
      <span className="absolute -top-1 -left-1 h-3 w-3 border-t border-l border-blueprint/50" />
      <span className="absolute -top-1 -right-1 h-3 w-3 border-t border-r border-blueprint/50" />
      <span className="absolute -bottom-1 -left-1 h-3 w-3 border-b border-l border-blueprint/50" />
      <span className="absolute -bottom-1 -right-1 h-3 w-3 border-b border-r border-blueprint/50" />
    </>
  );
}

// helpers
function polar(cx: number, cy: number, r: number, angleDeg: number) {
  const a = ((angleDeg - 90) * Math.PI) / 180;
  return { x: fmt(cx + r * Math.cos(a)), y: fmt(cy + r * Math.sin(a)) };
}
function fmt(n: number) {
  return Number(n.toFixed(3));
}
function polarFromValue(v: number, start: number, sweep: number) {
  return start + (v / 100) * sweep;
}
function describeArc(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const start = polar(cx, cy, r, startAngle);
  const end = polar(cx, cy, r, endAngle);
  const large = endAngle - startAngle > 180 ? 1 : 0;
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${large} 1 ${end.x} ${end.y}`;
}
