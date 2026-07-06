import { motion } from "motion/react";

interface Props { score: number; size?: number }

export function RelationshipGauge({ score, size = 168 }: Props) {
  const clamped = Math.max(0, Math.min(100, score));
  const r = size / 2 - 12;
  const c = 2 * Math.PI * r;
  const dash = (clamped / 100) * c;
  const label = clamped >= 90 ? "Excellent" : clamped >= 75 ? "Strong" : clamped >= 60 ? "Steady" : "At risk";

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--color-border)" strokeWidth={10} />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="url(#relGrad)"
          strokeWidth={10}
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: c - dash }}
          transition={{ duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}
        />
        <defs>
          <linearGradient id="relGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#1e3a8a" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="text-4xl font-bold tabular-nums tracking-tight text-foreground">{clamped}</div>
        <div className="mt-1 text-[10px] font-bold tracking-[0.22em] text-blueprint uppercase">{label}</div>
      </div>
    </div>
  );
}
