import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  Activity, AlertTriangle, ArrowDownRight, ArrowUpRight, BarChart3,
  Barcode, Boxes, CheckCircle2, ChevronRight, Clock, Download, Factory,
  Info, MapPin, MoreHorizontal, PackageMinus, PackagePlus, Repeat,
  ShieldCheck, ShoppingCart, Sliders, Sparkles, Truck, User, Warehouse,
} from "lucide-react";
import { CockpitShell } from "@/components/cockpit/CockpitShell";
import { InventoryFlow } from "@/components/inventory/InventoryFlow";
import { HealthDial } from "@/components/compass/HealthDial";
import { INVENTORY, totalStock, type InventoryRecord } from "@/lib/inventory-data";

type Tab = "flow" | "movements" | "locations" | "reservations" | "incoming" | "outgoing" | "adjustments" | "analytics" | "activity";
const TABS: { id: Tab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "flow", label: "Flow", icon: Repeat },
  { id: "movements", label: "Movements", icon: Clock },
  { id: "locations", label: "Locations", icon: Warehouse },
  { id: "reservations", label: "Reservations", icon: ShieldCheck },
  { id: "incoming", label: "Incoming", icon: PackagePlus },
  { id: "outgoing", label: "Outgoing", icon: Truck },
  { id: "adjustments", label: "Adjustments", icon: Sliders },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "activity", label: "Activity", icon: Activity },
];

export default function InventoryDetail() {
  const { productId } = useParams<{ productId: string }>();
  const inv = productId === "a4-copier-75" ? INVENTORY : null;

  useEffect(() => {
    if (productId) {
      document.title = `${productId} — Inventory · Compass`;
    } else {
      document.title = "Inventory · Compass";
    }
  }, [productId]);

  const [tab, setTab] = useState<Tab>("flow");

  if (!inv) {
    return (
      <CockpitShell activeSlug="inventory">
        <div className="p-10 text-center text-muted-foreground">Inventory record not found.</div>
      </CockpitShell>
    );
  }

  return (
    <CockpitShell activeSlug="inventory">
      <div className="relative">
        <div className="pointer-events-none absolute inset-0 blueprint-grid" aria-hidden />
        <div className="relative space-y-5 p-6 lg:p-8">
          <Breadcrumbs inv={inv} />
          <Header inv={inv} />

          <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
            <main className="min-w-0 space-y-5">
              <InventoryFlow nodes={inv.flow} unit={inv.unit} />
              <StockHealthGrid inv={inv} />

              <Tabs tab={tab} onChange={setTab} />
              <AnimatePresence mode="wait">
                <motion.div
                  key={tab}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
                >
                  {tab === "flow" && <FlowDetailPanel inv={inv} />}
                  {tab === "movements" && <MovementsPanel inv={inv} />}
                  {tab === "locations" && <LocationsPanel inv={inv} />}
                  {tab === "reservations" && <ReservationsPanel inv={inv} />}
                  {tab === "incoming" && <IncomingPanel inv={inv} />}
                  {tab === "outgoing" && <OutgoingPanel inv={inv} />}
                  {tab === "adjustments" && <AdjustmentsPanel inv={inv} />}
                  {tab === "analytics" && <AnalyticsPanel inv={inv} />}
                  {tab === "activity" && <MovementsPanel inv={inv} />}
                </motion.div>
              </AnimatePresence>
            </main>
            <aside className="space-y-5">
              <LocationCard inv={inv} />
              <AlertsCard inv={inv} />
              <QuickActionsCard />
            </aside>
          </div>
        </div>
      </div>
    </CockpitShell>
  );
}

/* ── Breadcrumbs ─────────────────────────────────────────────────── */
function Breadcrumbs({ inv }: { inv: InventoryRecord }) {
  return (
    <nav className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
      <Link to="/cockpit" className="hover:text-foreground">Cockpit</Link>
      <ChevronRight className="h-3 w-3" />
      <span className="hover:text-foreground">Catalog</span>
      <ChevronRight className="h-3 w-3" />
      <span className="hover:text-foreground">Inventory</span>
      <ChevronRight className="h-3 w-3" />
      <span className="text-foreground">{inv.sku}</span>
    </nav>
  );
}

/* ── Header (with health dial) ───────────────────────────────────── */
function Header({ inv }: { inv: InventoryRecord }) {
  return (
    <header className="relative overflow-hidden rounded-2xl border border-border bg-card p-6">
      <div className="flex flex-wrap items-start justify-between gap-5">
        <div className="flex min-w-0 flex-1 gap-4">
          <Link
            to="/products/$productId"
            params={{ productId: inv.productId }}
            className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border border-border font-bold tracking-tight transition-transform hover:scale-[1.03] ${inv.imageColor}`}
            aria-label="Open product workspace"
          >
            <span className="text-2xl">{inv.imageMonogram}</span>
          </Link>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-[10px] font-bold tracking-[0.22em] text-blueprint uppercase">Inventory</p>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 font-mono text-[10px] font-bold text-primary">{inv.sku}</span>
              <StatusChip status={inv.status} />
              <span className="inline-flex items-center gap-1 rounded-full border border-border px-2 py-0.5 text-[10px] font-bold tracking-[0.14em] text-muted-foreground uppercase">
                <Warehouse className="h-3 w-3" /> {inv.warehouseLabel}
              </span>
            </div>
            <h1 className="mt-2 truncate text-[26px] font-bold leading-tight tracking-tight text-foreground">
              {inv.productName}
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">{inv.category} · tracked in {inv.unit}</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:block">
            <HealthDial score={inv.health.overall} status={inv.status} />
          </div>
          <div className="flex items-center gap-2">
            <IconBtn label="Export"><Download className="h-4 w-4" /></IconBtn>
            <IconBtn label="More"><MoreHorizontal className="h-4 w-4" /></IconBtn>
            <button className="btn-physical inline-flex h-10 items-center gap-1.5 rounded-lg border border-border bg-card px-3.5 text-sm font-semibold text-foreground">
              <Repeat className="h-4 w-4" /> Transfer
            </button>
            <button className="btn-physical inline-flex h-10 items-center gap-1.5 rounded-lg bg-primary px-3.5 text-sm font-semibold text-primary-foreground">
              <Sliders className="h-4 w-4" /> Adjust stock
            </button>
          </div>
        </div>
      </div>

      {/* Health summary caption */}
      <div className="mt-4 flex items-center gap-2 rounded-lg border border-dashed border-border bg-secondary/40 p-3 sm:hidden">
        <HealthDial score={inv.health.overall} status={inv.status} size={72} />
        <p className="text-xs text-muted-foreground">{inv.health.summary}</p>
      </div>
      <p className="mt-3 hidden text-sm text-muted-foreground sm:block">
        <span className="font-semibold text-foreground">Inventory Health {inv.health.overall}</span> — {inv.health.summary}
      </p>
    </header>
  );
}

function StatusChip({ status }: { status: string }) {
  const map: Record<string, string> = {
    Healthy: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700",
    Watch: "border-amber-500/30 bg-amber-500/10 text-amber-700",
    "At risk": "border-red-500/40 bg-red-500/10 text-red-700",
  };
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-bold tracking-[0.14em] uppercase ${map[status]}`}>
      <CheckCircle2 className="h-3 w-3" /> {status}
    </span>
  );
}

function IconBtn({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <button aria-label={label} className="btn-physical inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-foreground/75 hover:text-foreground">
      {children}
    </button>
  );
}

/* ── Stock Health Grid (breakdown, not just quantity) ────────────── */
function StockHealthGrid({ inv }: { inv: InventoryRecord }) {
  const b = inv.breakdown;
  const total = totalStock(b);
  const availPct = Math.round((b.available / total) * 100);
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <div className="text-[10px] font-bold tracking-[0.22em] text-blueprint uppercase">Stock Health</div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-3xl font-bold tabular-nums tracking-tight text-foreground">{total.toLocaleString("en-IN")}</span>
            <span className="text-sm font-semibold text-muted-foreground">{inv.unit} on the books</span>
          </div>
        </div>
        <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold tracking-[0.14em] text-primary uppercase tabular-nums">
          {availPct}% sellable
        </span>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <Cell label="Available" value={b.available} unit={inv.unit} tone="good" />
        <Cell label="Reserved" value={b.reserved} unit={inv.unit} tone="warn" />
        <Cell label="Incoming" value={b.incoming} unit={inv.unit} tone="primary" prefix="+" />
        <Cell label="Damaged" value={b.damaged} unit={inv.unit} tone="danger" />
        <Cell label="Reorder level" value={b.reorderLevel} unit={inv.unit} tone="muted" />
        <Cell label="Safety stock" value={b.safetyStock} unit={inv.unit} tone="muted" />
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-4">
        {inv.health.parts.map((p) => (
          <div key={p.id} className="rounded-xl border border-border bg-secondary/40 p-3">
            <div className="flex items-center justify-between text-[10px] font-bold tracking-[0.16em] uppercase">
              <span className="text-muted-foreground">{p.label}</span>
              <span className="tabular-nums text-foreground">{p.value}</span>
            </div>
            <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-secondary">
              <motion.div className="h-full bg-primary" initial={{ width: 0 }} animate={{ width: `${p.value}%` }} transition={{ duration: 0.8 }} />
            </div>
            <div className="mt-1 text-[11px] leading-snug text-muted-foreground">{p.hint}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Cell({ label, value, unit, tone, prefix }: { label: string; value: number; unit: string; tone: "good" | "warn" | "primary" | "danger" | "muted"; prefix?: string }) {
  const cls = {
    good: "text-emerald-700",
    warn: "text-amber-700",
    primary: "text-primary",
    danger: "text-red-700",
    muted: "text-foreground",
  }[tone];
  return (
    <div className="rounded-xl border border-border bg-card p-3">
      <div className="text-[10px] font-bold tracking-[0.2em] text-muted-foreground uppercase">{label}</div>
      <motion.div
        key={value}
        initial={{ opacity: 0, y: 3 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className={`mt-1 text-xl font-bold tabular-nums tracking-tight ${cls}`}
      >
        {prefix ?? ""}{value.toLocaleString("en-IN")}
      </motion.div>
      <div className="text-[11px] text-muted-foreground">{unit}</div>
    </div>
  );
}

/* ── Tabs ────────────────────────────────────────────────────────── */
function Tabs({ tab, onChange }: { tab: Tab; onChange: (t: Tab) => void }) {
  return (
    <div className="flex flex-wrap items-center gap-1 rounded-xl border border-border bg-card p-1">
      {TABS.map((t) => {
        const Icon = t.icon;
        const active = tab === t.id;
        return (
          <button
            key={t.id}
            onClick={() => onChange(t.id)}
            className={[
              "relative inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[13px] font-semibold transition-colors",
              active ? "bg-primary text-primary-foreground" : "text-foreground/75 hover:bg-secondary hover:text-foreground",
            ].join(" ")}
          >
            <Icon className="h-3.5 w-3.5" /> {t.label}
          </button>
        );
      })}
    </div>
  );
}

/* ── Flow detail (per-node captions) ─────────────────────────────── */
function FlowDetailPanel({ inv }: { inv: InventoryRecord }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {inv.flow.map((n) => (
        <div key={n.id} className="rounded-xl border border-border bg-card p-4">
          <div className="text-[10px] font-bold tracking-[0.2em] text-muted-foreground uppercase">{n.label}</div>
          <div className="mt-1 text-2xl font-bold tabular-nums text-foreground">
            {n.qty.toLocaleString("en-IN")} <span className="text-xs font-normal text-muted-foreground">{inv.unit}</span>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">{n.hint}</p>
        </div>
      ))}
    </div>
  );
}

/* ── Movements (timeline as story) ───────────────────────────────── */
function MovementsPanel({ inv }: { inv: InventoryRecord }) {
  const buckets = inv.movements.reduce<Record<string, typeof inv.movements>>((acc, m) => {
    (acc[m.bucket] ??= []).push(m);
    return acc;
  }, {});
  const iconFor = {
    purchase: PackagePlus,
    sale: ShoppingCart,
    production: Factory,
    adjust: Sliders,
    transfer: Repeat,
    damage: AlertTriangle,
  } as const;
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">Movement Timeline</div>
      <div className="mt-4 space-y-6">
        {Object.entries(buckets).map(([bucket, events]) => (
          <div key={bucket}>
            <div className="mb-2 text-[11px] font-bold tracking-[0.18em] text-muted-foreground uppercase">{bucket}</div>
            <ol className="relative space-y-4 border-l border-dashed border-border pl-6">
              {events.map((e) => {
                const Icon = iconFor[e.kind];
                const positive = e.delta > 0;
                return (
                  <li key={e.id} className="relative">
                    <span className={`absolute -left-[30px] top-0.5 flex h-5 w-5 items-center justify-center rounded-full border border-border ${positive ? "bg-emerald-500/10 text-emerald-700" : "bg-amber-500/10 text-amber-700"}`}>
                      <Icon className="h-3 w-3" />
                    </span>
                    <div className="flex items-baseline justify-between gap-2">
                      <div className="min-w-0">
                        <div className="text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">{e.when}</div>
                        <div className="truncate text-sm font-semibold text-foreground">{e.title}</div>
                        {e.ref && <div className="text-xs text-muted-foreground font-mono">{e.ref}</div>}
                      </div>
                      <div className={`inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-[11px] font-bold tabular-nums ${positive ? "bg-emerald-500/10 text-emerald-700" : "bg-amber-500/10 text-amber-700"}`}>
                        {positive ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                        {positive ? "+" : ""}{e.delta} {inv.unit}
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Locations ───────────────────────────────────────────────────── */
function LocationsPanel({ inv }: { inv: InventoryRecord }) {
  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="border-b border-border px-4 py-3">
        <div className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">Stock Locations</div>
        <div className="text-sm font-semibold text-foreground">Bin-level view · last counts and owners.</div>
      </div>
      <ul className="divide-y divide-border">
        {inv.locations.map((l) => (
          <li key={l.shelf} className="grid gap-3 px-4 py-3 sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)_minmax(0,0.8fr)_auto] sm:items-center">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary"><Boxes className="h-4 w-4" /></div>
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold text-foreground">{l.warehouse}</div>
                <div className="text-xs text-muted-foreground">Bin <span className="font-mono">{l.shelf}</span></div>
              </div>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Barcode className="h-3.5 w-3.5" /> <span className="font-mono">{l.barcode}</span>
            </div>
            <div className="text-xs text-muted-foreground">
              <div>Last count · {l.lastCount}</div>
              <div className="inline-flex items-center gap-1"><User className="h-3 w-3" /> {l.responsible}</div>
            </div>
            <div className="text-right tabular-nums text-sm font-semibold text-foreground">
              {l.qty.toLocaleString("en-IN")} <span className="text-xs font-normal text-muted-foreground">{inv.unit}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ── Reservations ────────────────────────────────────────────────── */
function ReservationsPanel({ inv }: { inv: InventoryRecord }) {
  const total = inv.reservations.reduce((s, r) => s + r.qty, 0);
  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div>
          <div className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">Reservations</div>
          <div className="text-sm font-semibold text-foreground">{total.toLocaleString("en-IN")} {inv.unit} committed — cannot be sold to anyone else.</div>
        </div>
        <span className="rounded-full bg-amber-500/10 px-2 py-0.5 text-[10px] font-bold tracking-[0.14em] text-amber-700 uppercase">
          {inv.reservations.length} open
        </span>
      </div>
      <ul className="divide-y divide-border">
        {inv.reservations.map((r) => (
          <li key={r.id} className="grid gap-2 px-4 py-3 sm:grid-cols-[minmax(0,1fr)_auto_auto_auto] sm:items-center">
            <div className="min-w-0">
              <Link
                to={r.orderRef.startsWith("SO") ? "/orders/$orderId" : "/quotations/$quoteId"}
                params={r.orderRef.startsWith("SO") ? { orderId: "SO-3193" } : { quoteId: "QT-2045" }}
                className="text-sm font-semibold text-foreground hover:text-primary"
              >
                {r.orderRef}
              </Link>
              <div className="text-xs text-muted-foreground">{r.customer}</div>
            </div>
            <div className="text-xs text-muted-foreground"><span className="text-foreground/70">Due</span> {r.due}</div>
            <div className="text-xs text-muted-foreground"><span className="text-foreground/70">By</span> {r.by}</div>
            <div className="text-right tabular-nums text-sm font-semibold text-amber-700">{r.qty} {inv.unit}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ── Incoming ────────────────────────────────────────────────────── */
function IncomingPanel({ inv }: { inv: InventoryRecord }) {
  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="border-b border-border px-4 py-3">
        <div className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">Incoming Stock</div>
        <div className="text-sm font-semibold text-foreground">Open POs and their ETAs.</div>
      </div>
      <ul className="divide-y divide-border">
        {inv.incoming.map((p) => {
          const cls = p.status === "on-track"
            ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700"
            : p.status === "delayed"
            ? "border-amber-500/30 bg-amber-500/10 text-amber-700"
            : "border-primary/30 bg-primary/10 text-primary";
          return (
            <li key={p.id} className="flex items-center gap-3 px-4 py-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary"><PackagePlus className="h-4 w-4" /></div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm font-semibold text-foreground">{p.ref}</span>
                  <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold tracking-[0.14em] uppercase ${cls}`}>
                    {p.status === "delayed" ? `Delayed ${p.delayDays}d` : p.status.replace("-", " ")}
                  </span>
                </div>
                <div className="text-xs text-muted-foreground">{p.supplier} · ETA {p.eta}</div>
              </div>
              <div className="text-right tabular-nums text-sm font-semibold text-primary">+{p.qty} {inv.unit}</div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ── Outgoing ────────────────────────────────────────────────────── */
function OutgoingPanel({ inv }: { inv: InventoryRecord }) {
  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="border-b border-border px-4 py-3">
        <div className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">Outgoing Stock</div>
        <div className="text-sm font-semibold text-foreground">Orders shipping this SKU soon.</div>
      </div>
      <ul className="divide-y divide-border">
        {inv.outgoing.map((s) => {
          const cls = s.status === "shipped" ? "bg-emerald-500/10 text-emerald-700"
            : s.status === "packed" ? "bg-primary/10 text-primary"
            : s.status === "picking" ? "bg-amber-500/10 text-amber-700"
            : "bg-secondary text-muted-foreground";
          return (
            <li key={s.id} className="flex items-center gap-3 px-4 py-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary"><Truck className="h-4 w-4" /></div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm font-semibold text-foreground">{s.orderRef}</span>
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold tracking-[0.14em] uppercase ${cls}`}>{s.status}</span>
                </div>
                <div className="text-xs text-muted-foreground">{s.customer} · ships {s.shipOn}</div>
              </div>
              <div className="text-right tabular-nums text-sm font-semibold text-amber-700">−{s.qty} {inv.unit}</div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ── Adjustments ─────────────────────────────────────────────────── */
function AdjustmentsPanel({ inv }: { inv: InventoryRecord }) {
  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="border-b border-border px-4 py-3">
        <div className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">Adjustments</div>
        <div className="text-sm font-semibold text-foreground">Manual corrections — full audit trail.</div>
      </div>
      <ul className="divide-y divide-border">
        {inv.adjustments.map((a) => {
          const positive = a.delta > 0;
          return (
            <li key={a.id} className="flex items-center gap-3 px-4 py-3">
              <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${positive ? "bg-emerald-500/10 text-emerald-700" : "bg-amber-500/10 text-amber-700"}`}>
                {positive ? <PackagePlus className="h-4 w-4" /> : <PackageMinus className="h-4 w-4" />}
              </div>
              <div className="min-w-0 flex-1">
                <div className="truncate text-sm font-semibold text-foreground">{a.reason}</div>
                <div className="text-xs text-muted-foreground">{a.when} · {a.by}</div>
              </div>
              <div className={`text-right tabular-nums text-sm font-semibold ${positive ? "text-emerald-700" : "text-amber-700"}`}>
                {positive ? "+" : ""}{a.delta} {inv.unit}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ── Analytics (tiny bar chart) ──────────────────────────────────── */
function AnalyticsPanel({ inv }: { inv: InventoryRecord }) {
  const a = inv.analytics;
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-4">
        <MiniStat label="Consumption 30d" value={`${a.consumption30d.reduce((s, x) => s + x, 0)} ${inv.unit}`} />
        <MiniStat label="Purchases 30d" value={`${a.purchases30d.reduce((s, x) => s + x, 0)} ${inv.unit}`} />
        <MiniStat label="Reorder in" value={`${a.forecastDays} days`} tone="warn" />
        <MiniStat label="Velocity" value={a.velocity} tone="good" />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <BarChart title="Consumption · last 30 days" data={a.consumption30d} tone="primary" />
        <BarChart title="Purchases · last 30 days" data={a.purchases30d} tone="warn" />
      </div>
    </div>
  );
}

function BarChart({ title, data, tone }: { title: string; data: number[]; tone: "primary" | "warn" }) {
  const max = Math.max(...data, 1);
  const cls = tone === "primary" ? "bg-primary/70" : "bg-amber-500/70";
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">{title}</div>
      <div className="mt-3 flex h-24 items-end gap-[3px]">
        {data.map((v, i) => (
          <div key={i} className="relative flex flex-1 items-end">
            <motion.div
              className={`w-full rounded-t ${cls}`}
              initial={{ height: 0 }}
              animate={{ height: `${(v / max) * 100}%` }}
              transition={{ duration: 0.6, delay: i * 0.008 }}
              style={{ minHeight: v > 0 ? 2 : 0 }}
            />
          </div>
        ))}
      </div>
      <div className="mt-1 flex justify-between text-[10px] font-bold tracking-[0.14em] text-muted-foreground uppercase">
        <span>30d ago</span><span>Today</span>
      </div>
    </div>
  );
}

function MiniStat({ label, value, tone }: { label: string; value: string; tone?: "warn" | "good" }) {
  const cls = tone === "warn" ? "text-amber-700" : tone === "good" ? "text-emerald-700" : "text-foreground";
  return (
    <div className="rounded-xl border border-border bg-card p-3">
      <div className="text-[10px] font-bold tracking-[0.2em] text-muted-foreground uppercase">{label}</div>
      <div className={`mt-1 text-lg font-bold tabular-nums ${cls}`}>{value}</div>
    </div>
  );
}

/* ── Right sidebar cards ─────────────────────────────────────────── */
function LocationCard({ inv }: { inv: InventoryRecord }) {
  const primary = inv.locations[0];
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">Primary location</div>
      <div className="mt-2 flex items-center gap-2 text-sm font-semibold text-foreground">
        <MapPin className="h-3.5 w-3.5 text-primary" /> {primary.warehouse}
      </div>
      <div className="mt-3 space-y-2 text-sm">
        <Row label="Shelf" value={<span className="font-mono font-semibold text-foreground">{primary.shelf}</span>} />
        <Row label="Barcode" value={<span className="font-mono font-semibold text-foreground">{primary.barcode}</span>} />
        <Row label="Last count" value={<span className="font-semibold text-foreground">{primary.lastCount}</span>} />
        <Row label="Responsible" value={<span className="font-semibold text-foreground">{primary.responsible}</span>} />
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">{label}</span>
      {value}
    </div>
  );
}

function AlertsCard({ inv }: { inv: InventoryRecord }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">
        <Sparkles className="h-3 w-3" /> Alerts
      </div>
      <ul className="mt-3 space-y-2">
        {inv.alerts.map((a) => {
          const cls = a.tone === "warn"
            ? "border-amber-500/30 bg-amber-500/5 text-amber-800"
            : a.tone === "good"
            ? "border-emerald-500/30 bg-emerald-500/5 text-emerald-800"
            : "border-border bg-secondary/40 text-foreground";
          const Icon = a.tone === "warn" ? AlertTriangle : a.tone === "good" ? CheckCircle2 : Info;
          return (
            <li key={a.id} className={`flex items-start gap-2 rounded-lg border p-2.5 text-xs ${cls}`}>
              <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span className="leading-snug">{a.message}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function QuickActionsCard() {
  const actions = [
    { icon: Sliders, label: "Adjust stock" },
    { icon: Repeat, label: "Transfer" },
    { icon: ShieldCheck, label: "Reserve" },
    { icon: ShoppingCart, label: "Purchase" },
    { icon: Download, label: "Export" },
  ];
  return (
    <div className="rounded-2xl border border-primary/30 bg-primary/5 p-5">
      <div className="text-[10px] font-bold tracking-[0.22em] text-primary uppercase">Quick Actions</div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {actions.map((a) => (
          <button
            key={a.label}
            className="btn-physical inline-flex flex-col items-start gap-1.5 rounded-lg border border-border bg-card p-3 text-left transition-colors hover:border-primary/40 hover:bg-primary/5"
          >
            <a.icon className="h-4 w-4 text-primary" />
            <span className="text-[12px] font-semibold leading-tight text-foreground">{a.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
