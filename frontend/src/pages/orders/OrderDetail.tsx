import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  AlertTriangle, ArrowRight, Building2, Calendar, ChevronRight, Clock,
  Copy, Download, FileText, MoreHorizontal, Package, PauseCircle, Phone,
  Pin, Plus, Send, ShieldCheck, Truck, Upload, UserPlus, Users, Wallet,
  Factory, CheckCircle2, Sparkles, Receipt, MessageSquare, PlayCircle,
} from "lucide-react";
import { CockpitShell } from "@/components/cockpit/CockpitShell";
import { OrderJourney } from "@/components/order/OrderJourney";
import { ORDER, ORDER_STAGES, fmtINR, type Order } from "@/lib/order-data";

type Tab = "workspace" | "timeline" | "production" | "files" | "payments" | "documents" | "notes" | "activity";
const TABS: { id: Tab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "workspace", label: "Workspace", icon: Package },
  { id: "timeline", label: "Timeline", icon: Clock },
  { id: "production", label: "Production", icon: Factory },
  { id: "files", label: "Files", icon: FileText },
  { id: "payments", label: "Payments", icon: Wallet },
  { id: "documents", label: "Documents", icon: Receipt },
  { id: "notes", label: "Notes", icon: MessageSquare },
  { id: "activity", label: "Activity", icon: Sparkles },
];

export default function OrderDetail() {
  const { orderId } = useParams<{ orderId: string }>();
  const order = orderId === "SO-3193" ? ORDER : null;

  useEffect(() => {
    if (orderId) {
      document.title = `${orderId} — Order · Compass`;
    } else {
      document.title = "Order · Compass";
    }
  }, [orderId]);

  const [tab, setTab] = useState<Tab>("workspace");

  if (!order) {
    return (
      <CockpitShell activeSlug="orders">
        <div className="p-10 text-center text-muted-foreground">Order not found.</div>
      </CockpitShell>
    );
  }

  const delivered = order.stage === "Delivered";

  return (
    <CockpitShell activeSlug="orders">
      <div className="relative">
        <div className="pointer-events-none absolute inset-0 blueprint-grid" aria-hidden />
        <div className="relative space-y-5 p-6 lg:p-8">
          <Breadcrumbs orderRef={order.ref} />
          <Header order={order} />
          <OrderJourney stages={order.journey} current={order.stage} delivered={delivered} />

          <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
            <main className="min-w-0 space-y-4">
              <SmartCards order={order} />
              <Tabs tab={tab} onChange={setTab} />
              <AnimatePresence mode="wait">
                <motion.div
                  key={tab}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
                >
                  {tab === "workspace" && <WorkspacePanel order={order} />}
                  {tab === "timeline" && <TimelinePanel order={order} />}
                  {tab === "production" && <ProductionPanel order={order} />}
                  {tab === "files" && <FilesPanel order={order} />}
                  {tab === "payments" && <PaymentsPanel order={order} />}
                  {tab === "documents" && <DocumentsPanel />}
                  {tab === "notes" && <NotesPanel order={order} />}
                  {tab === "activity" && <TimelinePanel order={order} />}
                </motion.div>
              </AnimatePresence>
            </main>
            <aside className="space-y-5">
              <ContextPanel order={order} />
              <QuickActionsPanel />
            </aside>
          </div>
        </div>
      </div>
    </CockpitShell>
  );
}

/* ── Breadcrumbs ─────────────────────────────────────────────────── */
function Breadcrumbs({ orderRef }: { orderRef: string }) {
  return (
    <nav className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
      <Link to="/cockpit" className="hover:text-foreground">Cockpit</Link>
      <ChevronRight className="h-3 w-3" />
      <span className="hover:text-foreground">Orders</span>
      <ChevronRight className="h-3 w-3" />
      <span className="text-foreground">{orderRef}</span>
    </nav>
  );
}

/* ── Header ──────────────────────────────────────────────────────── */
function Header({ order }: { order: Order }) {
  return (
    <header className="relative overflow-hidden rounded-2xl border border-border bg-card p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <p className="text-[10px] font-bold tracking-[0.22em] text-blueprint uppercase">Order</p>
            <span className="rounded-full bg-primary/10 px-2 py-0.5 font-mono text-[10px] font-bold text-primary">
              {order.ref}
            </span>
            <StageChip stage={order.stage} />
            <Link
              to="/quotations/$quoteId"
              params={{ quoteId: order.fromQuoteId }}
              className="rounded-full border border-border px-2 py-0.5 font-mono text-[10px] font-semibold text-muted-foreground hover:text-primary"
            >
              ← from {order.fromQuoteId}
            </Link>
          </div>
          <h1 className="mt-2 truncate text-[26px] font-bold leading-tight tracking-tight text-foreground">
            {order.title}
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
            <Link
              to="/customers/$customerId"
              params={{ customerId: order.customerId }}
              className="inline-flex items-center gap-1.5 font-semibold text-foreground hover:text-primary"
            >
              <Building2 className="h-3.5 w-3.5" />
              {order.customerName}
            </Link>
            <span className="inline-flex items-center gap-1.5"><Users className="h-3.5 w-3.5" /> {order.owner} · {order.productionManager}</span>
            <span className="inline-flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> Created {order.createdOn}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <IconBtn label="Duplicate"><Copy className="h-4 w-4" /></IconBtn>
          <IconBtn label="Download"><Download className="h-4 w-4" /></IconBtn>
          <IconBtn label="Pin"><Pin className="h-4 w-4" /></IconBtn>
          <IconBtn label="More"><MoreHorizontal className="h-4 w-4" /></IconBtn>
          <button className="btn-physical inline-flex h-10 items-center gap-1.5 rounded-lg bg-primary px-3.5 text-sm font-semibold text-primary-foreground">
            <Truck className="h-4 w-4" /> Update stage
          </button>
        </div>
      </div>
    </header>
  );
}

function StageChip({ stage }: { stage: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-[10px] font-bold tracking-[0.14em] text-primary uppercase">
      <PlayCircle className="h-3 w-3" /> {stage}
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

/* ── Smart Cards ─────────────────────────────────────────────────── */
function SmartCards({ order }: { order: Order }) {
  const riskCls = {
    low: "border-emerald-500/30 bg-emerald-500/5 text-emerald-700",
    medium: "border-amber-500/30 bg-amber-500/5 text-amber-700",
    high: "border-red-500/40 bg-red-500/5 text-red-700",
  }[order.riskLevel];
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      <SmartCard label="Order value" value={fmtINR(order.value)} sub={`${order.marginPct}% margin`} accent />
      <SmartCard label="Expected delivery" value={order.deliveryOn} sub={`Dispatch ${order.dispatchOn}`} />
      <SmartCard label="Current stage" value={order.stage} sub={`${order.assigned.length} people on job`} />
      <SmartCard label="Assigned team" value={order.assigned.slice(0, 2).map(a => a.name.split(" ")[0]).join(", ")} sub={`+${order.assigned.length - 2} more`} />
      <div className={`rounded-xl border p-3 sm:col-span-2 ${riskCls}`}>
        <div className="flex items-start gap-2.5">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <div className="min-w-0">
            <div className="text-[10px] font-bold tracking-[0.2em] uppercase">Risk · {order.riskLevel}</div>
            <div className="mt-0.5 text-sm font-semibold">{order.riskReason}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SmartCard({ label, value, sub, accent }: { label: string; value: string; sub?: string; accent?: boolean }) {
  return (
    <div className={`rounded-xl border p-3 ${accent ? "border-primary/30 bg-primary/5" : "border-border bg-card"}`}>
      <div className="text-[10px] font-bold tracking-[0.2em] text-muted-foreground uppercase">{label}</div>
      <div className={`mt-1 truncate text-lg font-bold tabular-nums tracking-tight ${accent ? "text-primary" : "text-foreground"}`}>
        {value}
      </div>
      {sub && <div className="text-[11px] text-muted-foreground">{sub}</div>}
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

/* ── Workspace (items + summary) ─────────────────────────────────── */
function WorkspacePanel({ order }: { order: Order }) {
  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-border bg-card">
        <div className="flex items-center justify-between border-b border-border px-4 py-3">
          <div>
            <div className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">Line Items</div>
            <div className="text-sm font-semibold text-foreground">{order.items.length} lines · live production progress</div>
          </div>
          <button className="btn-physical inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-sm font-semibold">
            <Plus className="h-3.5 w-3.5" /> Add item
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-[10px] font-bold tracking-[0.16em] text-muted-foreground uppercase">
                <th className="px-4 py-2.5 font-bold">Item</th>
                <th className="px-3 py-2.5 text-right font-bold">Ordered</th>
                <th className="px-3 py-2.5 text-right font-bold">Produced</th>
                <th className="px-4 py-2.5 font-bold">Progress</th>
                <th className="px-4 py-2.5 text-right font-bold">Line total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {order.items.map((i) => {
                const pct = Math.min(100, Math.round((i.produced / i.qty) * 100));
                const done = pct === 100;
                return (
                  <tr key={i.id} className="hover:bg-secondary/40">
                    <td className="px-4 py-3">
                      <div className="font-semibold text-foreground">{i.name}</div>
                      <div className="text-xs text-muted-foreground">
                        <span className="font-mono">{i.sku}</span> · {i.spec}
                      </div>
                    </td>
                    <td className="px-3 py-3 text-right tabular-nums">{i.qty.toLocaleString("en-IN")} <span className="text-xs text-muted-foreground">{i.unit}</span></td>
                    <td className="px-3 py-3 text-right tabular-nums">{i.produced.toLocaleString("en-IN")}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary">
                          <div className={`h-full ${done ? "bg-emerald-500" : "bg-primary"}`} style={{ width: `${pct}%` }} />
                        </div>
                        <span className="w-10 text-right text-xs font-semibold tabular-nums text-muted-foreground">{pct}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right font-semibold tabular-nums text-foreground">{fmtINR(i.qty * i.rate)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <MiniStat label="Ordered value" value={fmtINR(order.value)} />
        <MiniStat label="Advance received" value={fmtINR(order.payments.filter(p => p.status === "received").reduce((s, p) => s + p.amount, 0))} tone="good" />
        <MiniStat label="Outstanding" value={fmtINR(order.payments.filter(p => p.status !== "received").reduce((s, p) => s + p.amount, 0))} tone="warn" />
      </div>
    </div>
  );
}

function MiniStat({ label, value, tone }: { label: string; value: string; tone?: "good" | "warn" }) {
  const cls = tone === "good" ? "text-emerald-700" : tone === "warn" ? "text-amber-700" : "text-foreground";
  return (
    <div className="rounded-xl border border-border bg-card p-3">
      <div className="text-[10px] font-bold tracking-[0.2em] text-muted-foreground uppercase">{label}</div>
      <div className={`mt-1 text-lg font-bold tabular-nums tracking-tight ${cls}`}>{value}</div>
    </div>
  );
}

/* ── Timeline ────────────────────────────────────────────────────── */
function TimelinePanel({ order }: { order: Order }) {
  const buckets = order.timeline.reduce<Record<string, typeof order.timeline>>((acc, e) => {
    (acc[e.bucket] ??= []).push(e);
    return acc;
  }, {});
  const iconFor = {
    stage: CheckCircle2,
    assign: UserPlus,
    production: Factory,
    file: FileText,
    message: MessageSquare,
    system: Sparkles,
  } as const;
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">Timeline</div>
      <div className="mt-4 space-y-6">
        {Object.entries(buckets).map(([bucket, events]) => (
          <div key={bucket}>
            <div className="mb-2 text-[11px] font-bold tracking-[0.18em] text-muted-foreground uppercase">{bucket}</div>
            <ol className="relative space-y-4 border-l border-dashed border-border pl-6">
              {events.map((e) => {
                const Icon = iconFor[e.kind];
                return (
                  <li key={e.id} className="relative">
                    <span className="absolute -left-[30px] top-0.5 flex h-5 w-5 items-center justify-center rounded-full border border-border bg-card text-primary">
                      <Icon className="h-3 w-3" />
                    </span>
                    <div className="text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">{e.when}</div>
                    <div className="text-sm font-semibold text-foreground">{e.title}</div>
                    {e.detail && <div className="text-xs text-muted-foreground">{e.detail}</div>}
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

/* ── Production ──────────────────────────────────────────────────── */
function ProductionPanel({ order }: { order: Order }) {
  return (
    <div className="space-y-3">
      <div className="rounded-xl border border-dashed border-primary/30 bg-primary/5 p-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-[10px] font-bold tracking-[0.2em] text-primary uppercase">Bridge</div>
            <div className="mt-0.5 text-sm font-semibold text-foreground">Open the full Production Workspace for this order.</div>
          </div>
          <button className="btn-physical inline-flex h-10 items-center gap-1.5 rounded-lg bg-primary px-3.5 text-sm font-semibold text-primary-foreground">
            <Factory className="h-4 w-4" /> Open Production <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {order.production.map((p) => {
        const done = p.status === "done";
        return (
          <div key={p.id} className="rounded-xl border border-border bg-card p-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-secondary px-2 py-0.5 font-mono text-[10px] font-bold text-foreground">{p.itemSku}</span>
                  <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold tracking-[0.14em] uppercase ${
                    done ? "bg-emerald-500/10 text-emerald-700" :
                    p.status === "running" ? "bg-primary/10 text-primary" :
                    p.status === "paused" ? "bg-amber-500/10 text-amber-700" :
                    "bg-secondary text-muted-foreground"
                  }`}>{p.status}</span>
                </div>
                <div className="mt-2 grid gap-2 text-sm sm:grid-cols-4">
                  <Field label="Machine" value={p.machine} />
                  <Field label="Floor" value={p.floor} />
                  <Field label="Operator" value={p.operator} />
                  <Field label="Deadline" value={p.deadline} />
                </div>
              </div>
              <div className="w-full sm:w-56">
                <div className="flex items-center justify-between text-[10px] font-bold tracking-[0.16em] text-muted-foreground uppercase">
                  <span>Progress</span><span className="tabular-nums text-foreground">{p.progress}%</span>
                </div>
                <div className="mt-1 h-2 overflow-hidden rounded-full bg-secondary">
                  <div className={`h-full ${done ? "bg-emerald-500" : "bg-primary"}`} style={{ width: `${p.progress}%` }} />
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0">
      <div className="text-[10px] font-bold tracking-[0.16em] text-muted-foreground uppercase">{label}</div>
      <div className="mt-0.5 truncate font-semibold text-foreground">{value}</div>
    </div>
  );
}

/* ── Files ───────────────────────────────────────────────────────── */
function FilesPanel({ order }: { order: Order }) {
  const kindCls: Record<string, string> = {
    design: "bg-blue-500/10 text-blue-700",
    cad: "bg-purple-500/10 text-purple-700",
    image: "bg-emerald-500/10 text-emerald-700",
    approval: "bg-amber-500/10 text-amber-700",
    invoice: "bg-primary/10 text-primary",
    other: "bg-secondary text-muted-foreground",
  };
  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div>
          <div className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">Files</div>
          <div className="text-sm font-semibold text-foreground">{order.files.length} attached · design, CAD, approvals, invoices</div>
        </div>
        <button className="btn-physical inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-3 text-sm font-semibold text-primary-foreground">
          <Upload className="h-3.5 w-3.5" /> Upload
        </button>
      </div>
      <ul className="divide-y divide-border">
        {order.files.map((f) => (
          <li key={f.id} className="flex items-center gap-3 px-4 py-3 hover:bg-secondary/40">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary text-foreground">
              <FileText className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="truncate text-sm font-semibold text-foreground">{f.name}</span>
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold tracking-[0.14em] uppercase ${kindCls[f.kind]}`}>{f.kind}</span>
              </div>
              <div className="text-xs text-muted-foreground">{f.size} · {f.when} · {f.by}</div>
            </div>
            <button className="btn-physical inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border">
              <Download className="h-3.5 w-3.5" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ── Payments ────────────────────────────────────────────────────── */
function PaymentsPanel({ order }: { order: Order }) {
  const received = order.payments.filter(p => p.status === "received").reduce((s, p) => s + p.amount, 0);
  const outstanding = order.payments.filter(p => p.status !== "received").reduce((s, p) => s + p.amount, 0);
  const total = received + outstanding;
  const receivedPct = total ? Math.round((received / total) * 100) : 0;

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-border bg-card p-5">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">Cashflow on this order</div>
            <div className="mt-1 text-sm text-muted-foreground">{receivedPct}% collected — {fmtINR(outstanding)} outstanding</div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold tabular-nums text-emerald-700">{fmtINR(received)}</div>
            <div className="text-[10px] font-bold tracking-[0.16em] text-muted-foreground uppercase">Received</div>
          </div>
        </div>
        <div className="mt-3 flex h-2 overflow-hidden rounded-full bg-secondary">
          <div className="h-full bg-emerald-500" style={{ width: `${receivedPct}%` }} />
          <div className="h-full bg-amber-500/70" style={{ width: `${100 - receivedPct}%` }} />
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card">
        <ul className="divide-y divide-border">
          {order.payments.map((p) => {
            const cls = p.status === "received"
              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-700"
              : p.status === "overdue"
              ? "border-red-500/40 bg-red-500/10 text-red-700"
              : "border-amber-500/30 bg-amber-500/10 text-amber-700";
            return (
              <li key={p.id} className="flex items-center gap-3 px-4 py-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary">
                  <Wallet className="h-4 w-4 text-foreground" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-foreground capitalize">{p.kind} payment</span>
                    <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold tracking-[0.14em] uppercase ${cls}`}>{p.status}</span>
                  </div>
                  <div className="text-xs text-muted-foreground">{p.when}{p.method ? ` · ${p.method}` : ""}</div>
                </div>
                <div className="text-right">
                  <div className="font-semibold tabular-nums text-foreground">{fmtINR(p.amount)}</div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

/* ── Documents (placeholder) ─────────────────────────────────────── */
function DocumentsPanel() {
  const docs = [
    { name: "Sales Order — SO-3193.pdf", when: "Today · 9:20 AM" },
    { name: "Proforma Invoice — PI-2118.pdf", when: "Today · 9:22 AM" },
    { name: "Delivery Challan (draft)", when: "Not generated" },
    { name: "Tax Invoice (on dispatch)", when: "Not generated" },
  ];
  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="border-b border-border px-4 py-3">
        <div className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">Documents</div>
        <div className="text-sm font-semibold text-foreground">Auto-generated paperwork for this order.</div>
      </div>
      <ul className="divide-y divide-border">
        {docs.map((d) => (
          <li key={d.name} className="flex items-center gap-3 px-4 py-3">
            <Receipt className="h-4 w-4 text-primary" />
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-semibold text-foreground">{d.name}</div>
              <div className="text-xs text-muted-foreground">{d.when}</div>
            </div>
            <button className="btn-physical inline-flex h-8 items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 text-xs font-semibold">
              <Download className="h-3 w-3" /> PDF
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ── Notes ───────────────────────────────────────────────────────── */
function NotesPanel({ order }: { order: Order }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">Internal Note</div>
      <p className="mt-2 text-sm leading-relaxed text-foreground">{order.notes}</p>
      <div className="mt-4">
        <textarea
          rows={3}
          placeholder="Add a note visible to Priya, Rakesh, and Mahesh…"
          className="w-full resize-none rounded-lg border border-border bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/30 focus:outline-none"
        />
        <div className="mt-2 flex justify-end">
          <button className="btn-physical inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-3 text-sm font-semibold text-primary-foreground">
            <Send className="h-3.5 w-3.5" /> Post note
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── Right Context Panel ─────────────────────────────────────────── */
function ContextPanel({ order }: { order: Order }) {
  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-border bg-card p-5">
        <div className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">Today's Tasks</div>
        <ul className="mt-3 space-y-2">
          {order.tasks.map((t) => (
            <li key={t.id} className="flex items-start gap-2.5 rounded-lg border border-border p-2.5">
              <span className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border ${t.done ? "border-emerald-500 bg-emerald-500 text-white" : "border-border"}`}>
                {t.done && <CheckCircle2 className="h-3 w-3" />}
              </span>
              <div className="min-w-0 flex-1">
                <div className={`text-sm font-semibold ${t.done ? "text-muted-foreground line-through" : "text-foreground"}`}>{t.title}</div>
                <div className="text-[11px] text-muted-foreground">{t.when} · {t.who}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-2xl border border-border bg-card p-5">
        <div className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">Courier</div>
        <div className="mt-2 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary"><Truck className="h-4 w-4" /></div>
          <div className="min-w-0">
            <div className="text-sm font-semibold text-foreground">{order.courier.partner}</div>
            <div className="text-xs text-muted-foreground">{order.courier.slot}</div>
          </div>
        </div>
        {!order.courier.awb && (
          <button className="btn-physical mt-3 inline-flex h-9 w-full items-center justify-center gap-1.5 rounded-lg border border-dashed border-border bg-secondary/40 text-xs font-semibold">
            Book pickup slot
          </button>
        )}
      </div>

      <div className="rounded-2xl border border-border bg-card p-5">
        <div className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">Customer Contact</div>
        <div className="mt-2 text-sm font-semibold text-foreground">Sunita Rao</div>
        <div className="text-xs text-muted-foreground">Purchase Lead · ABC Industries</div>
        <div className="mt-3 flex gap-2">
          <button className="btn-physical inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-border text-xs font-semibold"><Phone className="h-3 w-3" /> Call</button>
          <button className="btn-physical inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-lg border border-border text-xs font-semibold"><MessageSquare className="h-3 w-3" /> Message</button>
        </div>
        <div className="mt-3 text-[11px] text-muted-foreground">Last called: Yesterday · 4:20 PM</div>
      </div>

      <div className="rounded-2xl border border-border bg-card p-5">
        <div className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">Payment Status</div>
        <div className="mt-2 flex items-baseline justify-between">
          <div className="text-2xl font-bold tabular-nums text-amber-700">{fmtINR(order.payments.filter(p => p.status !== "received").reduce((s, p) => s + p.amount, 0))}</div>
          <div className="text-[10px] font-bold tracking-[0.14em] text-muted-foreground uppercase">Outstanding</div>
        </div>
        <div className="mt-1 text-xs text-muted-foreground">
          Advance {fmtINR(order.payments.filter(p => p.status === "received").reduce((s, p) => s + p.amount, 0))} received.
        </div>
      </div>
    </div>
  );
}

/* ── Quick Actions ───────────────────────────────────────────────── */
function QuickActionsPanel() {
  const actions = [
    { icon: PauseCircle, label: "Pause order" },
    { icon: UserPlus, label: "Assign staff" },
    { icon: Receipt, label: "Generate invoice" },
    { icon: ShieldCheck, label: "Update stage" },
    { icon: Upload, label: "Upload files" },
    { icon: Truck, label: "Dispatch" },
    { icon: Copy, label: "Duplicate order" },
  ];
  return (
    <div className="rounded-2xl border border-primary/30 bg-primary/5 p-5">
      <div className="text-[10px] font-bold tracking-[0.22em] text-primary uppercase">Quick Actions</div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {actions.map((a) => (
          <button
            key={a.label}
            className="btn-physical group inline-flex flex-col items-start gap-1.5 rounded-lg border border-border bg-card p-3 text-left transition-colors hover:border-primary/40 hover:bg-primary/5"
          >
            <a.icon className="h-4 w-4 text-primary" />
            <span className="text-[12px] font-semibold leading-tight text-foreground">{a.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

// Suppress unused ORDER_STAGES import warning by referencing it in a type-only way.
// (Kept for future stage validation UI.)
void ORDER_STAGES;
