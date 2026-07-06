import { motion } from "motion/react";

interface Props {
  score: number;
  status: string;
  size?: number;
}

/**
 * Compact circular health indicator — the calm 0–100 dial that lives in the
 * top-right of every workspace header (Inventory · Product · Customer · …).
 */
export function HealthDial({ score, status, size = 96 }: Props) {
  const clamped = Math.max(0, Math.min(100, score));
  const r = size / 2 - 8;
  const c = 2 * Math.PI * r;
  const dash = (clamped / 100) * c;

  const tone =
    clamped >= 90 ? "text-emerald-600" :
    clamped >= 75 ? "text-primary" :
    clamped >= 60 ? "text-amber-600" :
    "text-red-600";
  const stroke =
    clamped >= 90 ? "#10b981" :
    clamped >= 75 ? "#3b82f6" :
    clamped >= 60 ? "#f59e0b" :
    "#ef4444";

  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--color-border)" strokeWidth={6} />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={stroke}
          strokeWidth={6}
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: c - dash }}
          transition={{ duration: 1.0, ease: [0.2, 0.8, 0.2, 1] }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className={`text-2xl font-bold tabular-nums leading-none ${tone}`}>{clamped}</div>
        <div className="mt-1 text-[9px] font-bold tracking-[0.2em] text-muted-foreground uppercase">{status}</div>
      </div>
    </div>
  );
}
