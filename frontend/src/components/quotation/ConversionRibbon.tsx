import { Check } from "lucide-react";
import { motion } from "motion/react";

interface Props {
  stages: readonly string[];
  current: string;
}

export function ConversionRibbon({ stages, current }: Props) {
  const idx = Math.max(0, stages.indexOf(current));

  return (
    <div className="relative overflow-hidden rounded-xl border border-border bg-card p-3 sm:p-4">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blueprint/40 to-transparent" />
      <div className="mb-2 flex items-center justify-between">
        <p className="text-[10px] font-bold tracking-[0.22em] text-blueprint uppercase">
          Conversion Ribbon
        </p>
        <p className="text-[10px] font-bold tracking-[0.18em] text-muted-foreground uppercase tabular-nums">
          Stage {idx + 1} of {stages.length}
        </p>
      </div>

      <ol className="flex items-stretch gap-1.5 overflow-x-auto">
        {stages.map((s, i) => {
          const state = i < idx ? "done" : i === idx ? "current" : "future";
          const base = "group relative flex min-w-[112px] flex-1 items-center gap-2 rounded-lg border px-3 py-2.5 text-left transition-colors";
          const cls = {
            done: "border-transparent bg-primary/8 text-primary",
            current: "border-primary bg-primary text-primary-foreground shadow-sm",
            future: "border-dashed border-border bg-transparent text-muted-foreground",
          }[state];
          return (
            <li key={s} className="flex-1">
              <div className={`${base} ${cls}`}>
                <span
                  className={[
                    "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold tabular-nums",
                    state === "done" ? "bg-primary text-primary-foreground" :
                    state === "current" ? "bg-primary-foreground/20 text-primary-foreground" :
                    "border border-dashed border-border text-muted-foreground",
                  ].join(" ")}
                >
                  {state === "done" ? <Check className="h-3.5 w-3.5" /> : i + 1}
                </span>
                <div className="min-w-0">
                  <div className="truncate text-[13px] font-semibold leading-tight">{s}</div>
                  <div className={`truncate text-[10px] font-bold tracking-[0.14em] uppercase ${
                    state === "current" ? "text-primary-foreground/80" : state === "done" ? "text-primary/70" : "text-muted-foreground/70"
                  }`}>
                    {state === "done" ? "Complete" : state === "current" ? "In progress" : "Upcoming"}
                  </div>
                </div>
                {state === "current" && (
                  <motion.span
                    layoutId="ribbon-pulse"
                    className="absolute right-2 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-primary-foreground"
                    animate={{ opacity: [0.4, 1, 0.4] }}
                    transition={{ repeat: Infinity, duration: 1.6 }}
                  />
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
