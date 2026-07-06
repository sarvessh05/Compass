import { motion } from "motion/react";
import type { StockLevels } from "@/lib/product-data";
import { available } from "@/lib/product-data";

interface Props {
  stock: StockLevels;
  unit: string;
}

/**
 * Signature stock visualization for the Product Workspace.
 * Segments: available (primary) · reserved (amber) · buffer/empty (muted)
 * A subtle reorder tick sits under the bar; an "incoming" chip nudges from the right.
 */
export function StockBar({ stock, unit }: Props) {
  const total = Math.max(stock.onHand, stock.reorderLevel + 20, 1);
  const avail = available(stock);
  const availPct = (avail / total) * 100;
  const reservedPct = (stock.reserved / total) * 100;
  const reorderPct = Math.min(100, (stock.reorderLevel / total) * 100);
  const belowReorder = avail < stock.reorderLevel;

  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <div className="text-[10px] font-bold tracking-[0.22em] text-blueprint uppercase">Stock at a glance</div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-4xl font-bold tabular-nums tracking-tight text-foreground">
              {stock.onHand.toLocaleString("en-IN")}
            </span>
            <span className="text-sm font-semibold text-muted-foreground">{unit} on hand</span>
          </div>
        </div>
        {stock.incoming > 0 && (
          <motion.div
            initial={{ opacity: 0, x: 8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 }}
            className="rounded-full border border-primary/30 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary"
          >
            +{stock.incoming} incoming{stock.incomingEta ? ` · ${stock.incomingEta}` : ""}
          </motion.div>
        )}
      </div>

      {/* Bar */}
      <div className="relative mt-5">
        <div className="relative h-4 w-full overflow-hidden rounded-full bg-secondary">
          <motion.div
            className={`absolute inset-y-0 left-0 ${belowReorder ? "bg-amber-500" : "bg-primary"}`}
            initial={{ width: 0 }}
            animate={{ width: `${availPct}%` }}
            transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
          />
          <motion.div
            className="absolute inset-y-0 bg-amber-400/70"
            initial={{ width: 0, left: 0 }}
            animate={{ width: `${reservedPct}%`, left: `${availPct}%` }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.2, 0.8, 0.2, 1] }}
          />
          {/* Reorder tick */}
          <div
            className="absolute inset-y-0 w-[2px] bg-foreground/70"
            style={{ left: `calc(${reorderPct}% - 1px)` }}
            aria-hidden
          />
        </div>
        <div className="mt-1 flex justify-between text-[10px] font-bold tracking-[0.14em] text-muted-foreground uppercase">
          <span>0</span>
          <span style={{ marginLeft: `${reorderPct - 4}%` }} className="text-foreground/70">↑ reorder {stock.reorderLevel}</span>
          <span>{total.toLocaleString("en-IN")}</span>
        </div>
      </div>

      {/* Legend */}
      <div className="mt-4 grid grid-cols-3 gap-3">
        <Stat swatch={belowReorder ? "bg-amber-500" : "bg-primary"} label="Available" value={avail} unit={unit} />
        <Stat swatch="bg-amber-400/70" label="Reserved" value={stock.reserved} unit={unit} sub="on open orders" />
        <Stat swatch="bg-primary/30" label="Incoming" value={stock.incoming} unit={unit} sub={stock.incomingEta ?? "not scheduled"} />
      </div>
    </div>
  );
}

function Stat({ swatch, label, value, unit, sub }: { swatch: string; label: string; value: number; unit: string; sub?: string }) {
  return (
    <div className="rounded-xl border border-border bg-secondary/40 p-3">
      <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.16em] text-muted-foreground uppercase">
        <span className={`h-2 w-2 rounded-full ${swatch}`} /> {label}
      </div>
      <div className="mt-1 text-xl font-bold tabular-nums tracking-tight text-foreground">
        {value.toLocaleString("en-IN")} <span className="text-xs font-semibold text-muted-foreground">{unit}</span>
      </div>
      {sub && <div className="text-[11px] text-muted-foreground">{sub}</div>}
    </div>
  );
}
