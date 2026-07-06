import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Check, ChevronDown, Clock, FileText, User } from "lucide-react";
import type { JourneyStage, OrderStage } from "@/lib/order-data";
import { ORDER_STAGES } from "@/lib/order-data";

interface Props {
  stages: JourneyStage[];
  current: OrderStage;
  delivered?: boolean;
}

export function OrderJourney({ stages, current, delivered }: Props) {
  const currentIdx = ORDER_STAGES.indexOf(current);
  const [open, setOpen] = useState<OrderStage | null>(current);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-4 sm:p-5">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blueprint/40 to-transparent" />

      <div className="mb-3 flex items-center justify-between">
        <div>
          <p className="text-[10px] font-bold tracking-[0.22em] text-blueprint uppercase">Order Journey</p>
          <p className="mt-0.5 text-sm font-semibold text-foreground">
            {delivered ? "Delivered — full loop closed" : `Currently at ${current} · ${currentIdx + 1} of ${ORDER_STAGES.length}`}
          </p>
        </div>
      </div>

      {/* Connector rail */}
      <div className="relative">
        <div className="absolute inset-x-4 top-5 h-[2px] bg-border" aria-hidden />
        <motion.div
          className={`absolute left-4 top-5 h-[2px] ${delivered ? "bg-emerald-500" : "bg-primary"}`}
          initial={{ width: 0 }}
          animate={{ width: `calc((100% - 2rem) * ${currentIdx / (ORDER_STAGES.length - 1)})` }}
          transition={{ duration: 1.0, ease: [0.2, 0.8, 0.2, 1] }}
          aria-hidden
        />

        <ol className="relative flex items-start justify-between gap-1">
          {stages.map((s, i) => {
            const state = i < currentIdx ? "done" : i === currentIdx ? "current" : "future";
            const nodeCls =
              delivered
                ? "border-emerald-500 bg-emerald-500 text-white"
                : state === "done"
                ? "border-primary bg-primary text-primary-foreground"
                : state === "current"
                ? "border-primary bg-primary-foreground text-primary ring-4 ring-primary/20"
                : "border-border bg-card text-muted-foreground";
            const isOpen = open === s.id;
            return (
              <li key={s.id} className="flex min-w-0 flex-1 flex-col items-center">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : s.id)}
                  className={[
                    "relative z-[1] flex h-10 w-10 items-center justify-center rounded-full border-2 text-[11px] font-bold transition-colors",
                    nodeCls,
                  ].join(" ")}
                  aria-expanded={isOpen}
                  aria-label={`${s.id} — ${state}`}
                >
                  {state === "done" || delivered ? <Check className="h-4 w-4" /> : i + 1}
                  {state === "current" && !delivered && (
                    <motion.span
                      className="absolute inset-0 rounded-full border-2 border-primary"
                      animate={{ opacity: [0.6, 0.1, 0.6], scale: [1, 1.35, 1] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                    />
                  )}
                </button>
                <div className="mt-2 min-w-0 max-w-[112px] text-center">
                  <div className={[
                    "truncate text-[12px] font-semibold",
                    state === "future" ? "text-muted-foreground" : "text-foreground",
                  ].join(" ")}>
                    {s.id}
                  </div>
                  <div className="mt-0.5 flex items-center justify-center gap-1 text-[10px] text-muted-foreground">
                    <ChevronDown className={`h-3 w-3 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                    <span className="truncate">{s.owner}</span>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Expandable stage details */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key={open}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.2, 0.8, 0.2, 1] }}
            className="overflow-hidden"
          >
            <StageDetail stage={stages.find(s => s.id === open)!} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function StageDetail({ stage }: { stage: JourneyStage }) {
  return (
    <div className="mt-4 grid gap-3 rounded-xl border border-dashed border-border bg-secondary/40 p-4 sm:grid-cols-4">
      <Field icon={<User className="h-3 w-3" />} label="Owner" value={stage.owner} />
      <Field icon={<Clock className="h-3 w-3" />} label="Started" value={stage.started ?? "—"} />
      <Field icon={<Check className="h-3 w-3" />} label="Completed" value={stage.completed ?? "—"} />
      <Field icon={<Clock className="h-3 w-3" />} label="Time taken" value={stage.timeTaken ?? "—"} />
      {stage.comment && (
        <div className="sm:col-span-4">
          <div className="text-[10px] font-bold tracking-[0.16em] text-muted-foreground uppercase">Comment</div>
          <p className="mt-0.5 text-sm text-foreground">{stage.comment}</p>
        </div>
      )}
      {typeof stage.files === "number" && stage.files > 0 && (
        <div className="sm:col-span-4 flex items-center gap-1.5 text-xs text-muted-foreground">
          <FileText className="h-3 w-3" /> {stage.files} file{stage.files > 1 ? "s" : ""} attached
        </div>
      )}
    </div>
  );
}

function Field({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div>
      <div className="flex items-center gap-1 text-[10px] font-bold tracking-[0.16em] text-muted-foreground uppercase">
        {icon} {label}
      </div>
      <div className="mt-0.5 truncate text-sm font-semibold text-foreground">{value}</div>
    </div>
  );
}
