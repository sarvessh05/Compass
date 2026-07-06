import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { ACTIONS } from "@/lib/cockpit-data";
import { Header } from "./AttentionPanel";

export function ActionPanel() {
  return (
    <section className="flex h-full flex-col rounded-2xl border border-border bg-card p-6">
      <Header
        eyebrow="Question 04"
        title="What should I do next?"
        subtitle="The five highest-leverage actions for the next hour."
      />

      <ul className="mt-5 flex-1 space-y-2">
        {ACTIONS.map((a, i) => (
          <motion.li
            key={a.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 + i * 0.05 }}
          >
            <button
              type="button"
              className="group relative flex w-full items-center gap-3 rounded-xl border border-border bg-secondary/40 px-3.5 py-3 text-left transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:bg-accent/40 hover:shadow-sm"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-[11px] font-bold tabular-nums text-blueprint">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-semibold text-foreground">{a.label}</div>
                <div className="truncate text-[11.5px] text-muted-foreground">{a.hint}</div>
              </div>
              <kbd className="hidden shrink-0 items-center gap-0.5 rounded border border-border bg-card px-1.5 py-0.5 font-mono text-[10px] font-semibold text-muted-foreground sm:inline-flex">
                {a.shortcut}
              </kbd>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
            </button>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
