import { motion } from "motion/react";
import { AlertTriangle, AlertOctagon, Info, ArrowRight } from "lucide-react";
import { ATTENTION, type Severity } from "@/lib/cockpit-data";

const TONE: Record<Severity, { ring: string; bg: string; text: string; chip: string; Icon: typeof AlertTriangle; label: string }> = {
  critical: {
    ring: "border-destructive/40",
    bg: "bg-destructive/[0.04]",
    text: "text-destructive",
    chip: "bg-destructive/10 text-destructive border-destructive/30",
    Icon: AlertOctagon,
    label: "Critical",
  },
  warning: {
    ring: "border-amber-500/40",
    bg: "bg-amber-500/[0.04]",
    text: "text-amber-700 dark:text-amber-400",
    chip: "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/30",
    Icon: AlertTriangle,
    label: "Warning",
  },
  info: {
    ring: "border-blueprint/40",
    bg: "bg-accent/40",
    text: "text-blueprint",
    chip: "bg-accent text-blueprint border-blueprint/30",
    Icon: Info,
    label: "Heads up",
  },
};

export function AttentionPanel() {
  const counts = ATTENTION.reduce(
    (acc, a) => ({ ...acc, [a.severity]: (acc[a.severity] ?? 0) + 1 }),
    {} as Record<Severity, number>,
  );

  return (
    <section className="relative flex h-full flex-col rounded-2xl border border-border bg-card p-6">
      <Header
        eyebrow="Question 02"
        title="What needs attention?"
        subtitle="Ranked by impact on today. Clear these and the day clears with them."
        right={
          <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-wider uppercase">
            <Pill tone="critical" count={counts.critical ?? 0} label="Critical" />
            <Pill tone="warning" count={counts.warning ?? 0} label="Warning" />
            <Pill tone="info" count={counts.info ?? 0} label="Info" />
          </div>
        }
      />

      <ul className="mt-5 flex-1 space-y-2.5 overflow-y-auto">
        {ATTENTION.map((item, i) => {
          const t = TONE[item.severity];
          return (
            <motion.li
              key={item.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05 + i * 0.05, duration: 0.3 }}
            >
              <button
                type="button"
                className={`group relative flex w-full items-start gap-4 rounded-xl border ${t.ring} ${t.bg} p-4 text-left transition-all hover:-translate-y-0.5 hover:shadow-sm`}
              >
                {/* severity stripe */}
                <span className={`absolute top-3 bottom-3 left-0 w-[3px] rounded-r ${t.text.replace("text-", "bg-")}`} />
                <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${t.ring} ${t.bg} ${t.text}`}>
                  <t.Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <span className="text-[10px] font-bold tracking-[0.16em] text-muted-foreground uppercase">
                      {item.module}
                    </span>
                    {item.value && (
                      <span className="text-[11px] font-semibold tabular-nums text-foreground">
                        {item.value}
                      </span>
                    )}
                  </div>
                  <h4 className="mt-0.5 text-sm font-semibold text-foreground">{item.title}</h4>
                  <p className="mt-0.5 text-[12.5px] leading-snug text-muted-foreground">
                    {item.detail}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-1.5 self-center rounded-lg border border-border bg-card px-2.5 py-1.5 text-xs font-semibold text-foreground opacity-0 transition-opacity group-hover:opacity-100">
                  {item.cta}
                  <ArrowRight className="h-3 w-3" />
                </div>
              </button>
            </motion.li>
          );
        })}
      </ul>
    </section>
  );
}

function Pill({ tone, count, label }: { tone: Severity; count: number; label: string }) {
  const t = TONE[tone];
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border ${t.chip} px-2 py-0.5`}>
      <span className="tabular-nums">{count}</span>
      <span className="hidden sm:inline">{label}</span>
    </span>
  );
}

export function Header({
  eyebrow,
  title,
  subtitle,
  right,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  right?: React.ReactNode;
}) {
  return (
    <header className="flex items-start justify-between gap-4">
      <div>
        <p className="text-[10px] font-bold tracking-[0.22em] text-blueprint uppercase">{eyebrow}</p>
        <h2 className="mt-1 text-xl font-bold tracking-tight text-foreground">{title}</h2>
        {subtitle && <p className="mt-1 text-[13px] text-muted-foreground">{subtitle}</p>}
      </div>
      {right}
    </header>
  );
}
