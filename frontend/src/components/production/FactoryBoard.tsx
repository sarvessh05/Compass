import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Clock, FileText, User, Zap } from "lucide-react";
import { STAGES, JOBS, jobsByStage, type Job, type Stage } from "@/lib/production-data";

interface Props {
  onSelect?: (job: Job) => void;
  selectedId?: string;
}

const STAGE_TINT: Record<Stage, string> = {
  Design: "from-slate-500/10 to-transparent border-slate-500/30",
  Approved: "from-indigo-500/10 to-transparent border-indigo-500/30",
  Printing: "from-blue-500/15 to-transparent border-blue-500/40",
  Cutting: "from-amber-500/10 to-transparent border-amber-500/30",
  Lamination: "from-purple-500/10 to-transparent border-purple-500/30",
  Packing: "from-teal-500/10 to-transparent border-teal-500/30",
  Dispatch: "from-orange-500/10 to-transparent border-orange-500/30",
  Completed: "from-emerald-500/10 to-transparent border-emerald-500/30",
};

const PRIORITY_TONE: Record<Job["priority"], string> = {
  Low: "bg-secondary text-muted-foreground",
  Normal: "bg-blueprint/10 text-blueprint",
  High: "bg-amber-500/15 text-amber-700 dark:text-amber-400",
  Urgent: "bg-red-500/15 text-red-700 dark:text-red-400",
};

export function FactoryBoard({ onSelect, selectedId }: Props) {
  const [stages] = useState(() => STAGES);
  const [dragged, setDragged] = useState<string | null>(null);
  const [overStage, setOverStage] = useState<Stage | null>(null);
  // local override map for drag placement (visual only — no persistence)
  const [override, setOverride] = useState<Record<string, Stage>>({});

  const grouped = useMemo(() => {
    const map: Record<Stage, Job[]> = {} as Record<Stage, Job[]>;
    for (const s of stages) map[s] = [];
    for (const j of JOBS) {
      const stage = override[j.id] ?? j.stage;
      map[stage].push({ ...j, stage });
    }
    return map;
  }, [override, stages]);

  return (
    <div className="overflow-x-auto">
      <div className="flex min-w-max gap-3 pb-2">
        {stages.map((stage) => {
          const items = grouped[stage] ?? [];
          const isHot = overStage === stage;
          return (
            <div
              key={stage}
              onDragOver={(e) => { e.preventDefault(); setOverStage(stage); }}
              onDragLeave={() => setOverStage((s) => (s === stage ? null : s))}
              onDrop={() => {
                if (dragged) setOverride((o) => ({ ...o, [dragged]: stage }));
                setDragged(null); setOverStage(null);
              }}
              className={[
                "w-[260px] shrink-0 rounded-xl border bg-gradient-to-b p-3 transition-colors",
                STAGE_TINT[stage],
                isHot ? "ring-2 ring-primary/50" : "",
              ].join(" ")}
            >
              <div className="mb-2 flex items-center justify-between px-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold tracking-[0.18em] uppercase text-foreground">{stage}</span>
                  <span className="text-[10px] text-muted-foreground tabular-nums">· {items.length}</span>
                </div>
                <span className="flex gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} className={`h-1 w-1 rounded-full ${i < Math.min(5, items.length) ? "bg-foreground/70" : "bg-border"}`} />
                  ))}
                </span>
              </div>

              <div className="space-y-2">
                <AnimatePresence initial={false}>
                  {items.map((job) => (
                    <JobCard
                      key={job.id}
                      job={job}
                      selected={selectedId === job.id}
                      onDragStart={() => setDragged(job.id)}
                      onDragEnd={() => setDragged(null)}
                      onClick={() => onSelect?.(job)}
                    />
                  ))}
                </AnimatePresence>
                {items.length === 0 && (
                  <div className="rounded-lg border border-dashed border-border/70 py-6 text-center text-[11px] text-muted-foreground">
                    Drop a job here
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function JobCard({
  job, selected, onClick, onDragStart, onDragEnd,
}: {
  job: Job;
  selected: boolean;
  onClick: () => void;
  onDragStart: () => void;
  onDragEnd: () => void;
}) {
  const [hover, setHover] = useState(false);
  const finished = job.stage === "Completed";
  return (
    <motion.div
      layout
      layoutId={job.id}
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      draggable
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      className={[
        "group relative cursor-grab rounded-lg border bg-card p-2.5 shadow-sm transition active:cursor-grabbing",
        selected ? "border-primary ring-2 ring-primary/30" : "border-border hover:border-foreground/30",
        finished ? "ring-1 ring-emerald-500/40" : "",
      ].join(" ")}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-bold tabular-nums text-foreground">{job.id}</span>
            {job.delayed && (
              <span className="rounded bg-red-500/15 px-1 py-px text-[9px] font-bold text-red-600 dark:text-red-400">DELAYED</span>
            )}
          </div>
          <div className="truncate text-[11px] text-muted-foreground">{job.customer}</div>
        </div>
        <span className={`shrink-0 rounded px-1.5 py-px text-[9px] font-bold tracking-wide ${PRIORITY_TONE[job.priority]}`}>
          {job.priority.toUpperCase()}
        </span>
      </div>

      <div className="mt-1.5 truncate text-[12px] font-semibold text-foreground">{job.product}</div>

      {/* Progress */}
      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-border/60">
        <motion.div
          className={`h-full ${finished ? "bg-emerald-500" : "bg-primary"}`}
          initial={{ width: 0 }}
          animate={{ width: `${job.progress}%` }}
          transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
        />
      </div>
      <div className="mt-1 flex items-center justify-between text-[10px] text-muted-foreground tabular-nums">
        <span>{job.progress}%</span>
        <span>ETA {job.eta}</span>
      </div>

      <div className="mt-2 flex items-center justify-between text-[10px] text-muted-foreground">
        <span className="inline-flex items-center gap-1"><User className="h-3 w-3" />{job.operator}</span>
        <span className="inline-flex items-center gap-1"><Zap className="h-3 w-3" />{job.machine}</span>
      </div>
      <div className="mt-1 flex items-center justify-between text-[10px] text-muted-foreground">
        <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" />{job.deadline}</span>
        <span className="inline-flex items-center gap-1"><FileText className="h-3 w-3" />{job.files}</span>
      </div>

      {/* Completed flourish */}
      {finished && (
        <motion.div
          className="pointer-events-none absolute inset-0 rounded-lg ring-2 ring-emerald-500/50"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0.4] }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        />
      )}

      {/* Hover peek */}
      {hover && (job.notes || job.paper) && (
        <div className="absolute left-full top-0 z-20 ml-2 hidden w-56 rounded-lg border border-border bg-popover p-2.5 text-[11px] text-popover-foreground shadow-lg group-hover:block">
          <div className="font-semibold">{job.product}</div>
          <div className="mt-1 text-muted-foreground">Qty: <span className="tabular-nums text-foreground">{job.quantity.toLocaleString("en-IN")}</span></div>
          {job.paper && <div className="text-muted-foreground">Paper: <span className="text-foreground">{job.paper}</span></div>}
          {job.notes && <div className="mt-1 text-muted-foreground">{job.notes}</div>}
          <div className="mt-1 text-muted-foreground">Order: <span className="text-foreground">{job.orderRef}</span></div>
        </div>
      )}
    </motion.div>
  );
}
