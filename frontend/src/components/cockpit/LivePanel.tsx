import { motion } from "motion/react";
import { LIVE_EVENTS, SCHEDULE, type ScheduleItem } from "@/lib/cockpit-data";
import { Header } from "./AttentionPanel";
import { Truck, Phone, Wallet, Factory, Circle } from "lucide-react";

const KIND_ICON: Record<ScheduleItem["kind"], typeof Truck> = {
  delivery: Truck,
  meeting: Phone,
  payment: Wallet,
  production: Factory,
};

export function LivePanel() {
  return (
    <section className="flex h-full flex-col rounded-2xl border border-border bg-card p-6">
      <Header
        eyebrow="Question 03"
        title="What's happening now?"
        subtitle="Live from your floor, your team, and your customers."
        right={
          <span className="inline-flex items-center gap-1.5 rounded-full border border-success/40 bg-success/10 px-2.5 py-0.5 text-[10px] font-bold tracking-wider text-success uppercase">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-success" />
            </span>
            Live
          </span>
        }
      />

      <div className="mt-5 grid flex-1 grid-cols-1 gap-5 xl:grid-cols-2">
        {/* Activity feed */}
        <div className="min-h-0">
          <div className="mb-2 text-[10px] font-bold tracking-[0.18em] text-muted-foreground uppercase">
            Activity feed
          </div>
          <ol className="relative space-y-3 border-l border-dashed border-border pl-4">
            {LIVE_EVENTS.map((e, i) => (
              <motion.li
                key={e.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                className="relative"
              >
                <span className="absolute top-1.5 -left-[21px] flex h-3 w-3 items-center justify-center">
                  <Circle className="h-2.5 w-2.5 fill-card text-blueprint" strokeWidth={2.5} />
                </span>
                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-[13px] leading-snug text-foreground">
                    <span className="font-semibold">{e.actor}</span>{" "}
                    <span className="text-muted-foreground">{e.action}</span>{" "}
                    <span className="font-medium">{e.target}</span>
                    {e.amount && (
                      <span className="ml-1.5 rounded bg-secondary px-1.5 py-0.5 text-[11px] font-semibold tabular-nums text-foreground">
                        {e.amount}
                      </span>
                    )}
                  </p>
                  <span className="shrink-0 text-[10px] font-bold tracking-wider text-muted-foreground uppercase tabular-nums">
                    {e.timeAgo}
                  </span>
                </div>
                <div className="mt-0.5 text-[10px] font-bold tracking-[0.16em] text-blueprint uppercase">
                  {e.module}
                </div>
              </motion.li>
            ))}
          </ol>
        </div>

        {/* Schedule */}
        <div className="min-h-0">
          <div className="mb-2 text-[10px] font-bold tracking-[0.18em] text-muted-foreground uppercase">
            Today's schedule
          </div>
          <ul className="space-y-2">
            {SCHEDULE.map((s) => {
              const Icon = KIND_ICON[s.kind];
              return (
                <li
                  key={s.id}
                  className="flex items-center gap-3 rounded-xl border border-border bg-secondary/40 p-3"
                >
                  <div className="flex w-12 shrink-0 flex-col items-center rounded-lg border border-border bg-card py-1.5">
                    <span className="text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
                      {s.time.split(":")[0]}
                    </span>
                    <span className="text-[10px] font-semibold text-foreground tabular-nums">
                      :{s.time.split(":")[1]}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <Icon className="h-3.5 w-3.5 text-blueprint" />
                      <span className="truncate text-sm font-semibold text-foreground">{s.title}</span>
                    </div>
                    <p className="mt-0.5 truncate text-[12px] text-muted-foreground">{s.meta}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
