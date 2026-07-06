import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { KPIS, type KPI } from "@/lib/cockpit-data";

export function KPIStrip() {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {KPIS.map((k) => (
        <KPICard key={k.id} k={k} />
      ))}
    </div>
  );
}

function KPICard({ k }: { k: KPI }) {
  const up = k.delta >= 0;
  const positive = (k.id === "receivables" || k.id === "lowstock") ? !up : up;
  return (
    <div className="group relative overflow-hidden rounded-xl border border-border bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-ring/60 hover:shadow-sm">
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-[10px] font-bold tracking-[0.18em] text-muted-foreground uppercase">
          {k.label}
        </span>
        <span
          className={[
            "inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[10px] font-bold tabular-nums",
            positive ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive",
          ].join(" ")}
        >
          {up ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
          {Math.abs(k.delta)}%
        </span>
      </div>
      <div className="mt-2 flex items-baseline gap-1.5">
        <span className="text-2xl font-bold tracking-tight tabular-nums text-foreground">{k.value}</span>
        {k.unit && <span className="text-xs text-muted-foreground">{k.unit}</span>}
      </div>
      <Sparkline data={k.sparkline} positive={positive} />
    </div>
  );
}

function Sparkline({ data, positive }: { data: number[]; positive: boolean }) {
  const w = 200, h = 36, pad = 2;
  const max = Math.max(...data), min = Math.min(...data);
  const range = max - min || 1;
  const step = (w - pad * 2) / (data.length - 1);
  const points = data.map((v, i) => {
    const x = pad + i * step;
    const y = pad + (h - pad * 2) * (1 - (v - min) / range);
    return [x, y] as const;
  });
  const d = points.map(([x, y], i) => (i === 0 ? `M ${x} ${y}` : `L ${x} ${y}`)).join(" ");
  const fill = `${d} L ${points[points.length - 1][0]} ${h} L ${points[0][0]} ${h} Z`;
  const stroke = positive ? "var(--color-success)" : "var(--color-destructive)";
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="mt-2 h-9 w-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id={`spark-${positive}`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={stroke} stopOpacity="0.22" />
          <stop offset="100%" stopColor={stroke} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={fill} fill={`url(#spark-${positive})`} />
      <path d={d} fill="none" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
