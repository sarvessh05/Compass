import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import type { FlowNode } from "@/lib/inventory-data";

interface Props {
  nodes: FlowNode[];
  unit: string;
}

/**
 * Signature horizontal pipeline: Supplier → Receiving → Warehouse → Reserved
 * → Production → Dispatch → Customer. Each node shows a live quantity and a
 * one-line hint. Numbers animate up so the pipeline feels alive.
 */
export function InventoryFlow({ nodes, unit }: Props) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="mb-1 flex items-center justify-between">
        <div>
          <div className="text-[10px] font-bold tracking-[0.22em] text-blueprint uppercase">Inventory Flow</div>
          <p className="mt-0.5 text-sm font-semibold text-foreground">
            Where every {unit.slice(0, -1)} of this SKU sits, right now.
          </p>
        </div>
        <span className="text-[10px] font-bold tracking-[0.14em] text-muted-foreground uppercase tabular-nums">
          {nodes.length} stages
        </span>
      </div>

      <div className="mt-4 overflow-x-auto pb-2">
        <ol className="flex min-w-max items-stretch gap-2">
          {nodes.map((n, i) => (
            <li key={n.id} className="flex items-center gap-2">
              <FlowCard node={n} unit={unit} index={i} />
              {i < nodes.length - 1 && (
                <div className="flex flex-col items-center px-1 text-muted-foreground">
                  <ArrowRight className="h-4 w-4" />
                  <span className="mt-0.5 h-px w-6 bg-border" aria-hidden />
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

function FlowCard({ node, unit, index }: { node: FlowNode; unit: string; index: number }) {
  const tone = node.tone ?? "muted";
  const wrap = {
    primary: "border-primary/30 bg-primary/5",
    warn: "border-amber-500/30 bg-amber-500/5",
    success: "border-emerald-500/30 bg-emerald-500/5",
    muted: "border-border bg-secondary/40",
  }[tone];
  const num = {
    primary: "text-primary",
    warn: "text-amber-700",
    success: "text-emerald-700",
    muted: "text-foreground",
  }[tone];
  const dot = {
    primary: "bg-primary",
    warn: "bg-amber-500",
    success: "bg-emerald-500",
    muted: "bg-muted-foreground/60",
  }[tone];

  return (
    <motion.div
      className={`w-[132px] shrink-0 rounded-xl border p-3 ${wrap}`}
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
    >
      <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.16em] uppercase">
        <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
        <span className="text-muted-foreground">{node.label}</span>
      </div>
      <motion.div
        key={node.qty}
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className={`mt-1 text-2xl font-bold tabular-nums tracking-tight ${num}`}
      >
        {node.qty.toLocaleString("en-IN")}
      </motion.div>
      <div className="text-[11px] text-muted-foreground">
        <span className="text-muted-foreground/80">{unit}</span>
        {node.hint && <div className="truncate">{node.hint}</div>}
      </div>
    </motion.div>
  );
}
