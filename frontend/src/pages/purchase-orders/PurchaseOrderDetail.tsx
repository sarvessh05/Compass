import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  AlertTriangle, ArrowRight, Building2, Calendar, Check, CheckCircle2, ChevronRight,
  Clock, Copy, Download, FileText, MessageSquare, MoreHorizontal, Package,
  PackageCheck, Phone, Pin, Plus, Printer, Receipt, Send, ShieldCheck, Sparkles,
  Truck, Upload, UserPlus, Users, Wallet, Warehouse, X,
} from "lucide-react";
import { CockpitShell } from "@/components/cockpit/CockpitShell";
import { ProcurementJourney } from "@/components/po/ProcurementJourney";
import { PURCHASE_ORDER, fmtINR, poTotals, type PurchaseOrder } from "@/lib/po-data";

type Tab = "workspace" | "timeline" | "items" | "receiving" | "documents" | "payments" | "notes" | "activity";
const TABS: { id: Tab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "workspace", label: "Workspace", icon: Package },
  { id: "timeline", label: "Timeline", icon: Clock },
  { id: "items", label: "Items", icon: FileText },
  { id: "receiving", label: "Receiving", icon: PackageCheck },
  { id: "documents", label: "Documents", icon: Receipt },
  { id: "payments", label: "Payments", icon: Wallet },
  { id: "notes", label: "Notes", icon: MessageSquare },
  { id: "activity", label: "Activity", icon: Sparkles },
];

export default function PurchaseOrderDetail() {
  const { poId } = useParams<{ poId: string }>();
  const po = poId === "PO-2026" ? PURCHASE_ORDER : null;

  useEffect(() => {
    if (poId) {
      document.title = `${poId} — Purchase Order · Compass`;
    } else {
      document.title = "Purchase Order · Compass";
    }
  }, [poId]);

  const [tab, setTab] = useState<Tab>("workspace");

  if (!po) {
    return (
      <CockpitShell activeSlug="purchase-orders">
        <div className="p-10 text-center text-muted-foreground">Purchase Order not found.</div>
      </CockpitShell>
    );
  }

  const completed = po.stage === "Completed";

  return (
    <CockpitShell activeSlug="purchase-orders">
      <div className="relative">
        <div className="pointer-events-none absolute inset-0 blueprint-grid" aria-hidden />
        <div className="relative space-y-5 p-6 lg:p-8">
          <Breadcrumbs poRef={po.ref} />
          <Header po={po} />
          <ProcurementJourney stages={po.journey} current={po.stage} completed={completed} />

          <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
            <main className="min-w-0 space-y-4">
              <SmartCards po={po} />
              <Tabs tab={tab} onChange={setTab} />
              <AnimatePresence mode="wait">
                <motion.div
                  key={tab}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
                >
                  {tab === "workspace" && <WorkspacePanel po={po} />}
                  {tab === "timeline" && <TimelinePanel po={po} />}
                  {tab === "items" && <ItemsPanel po={po} />}
                  {tab === "receiving" && <ReceivingPanel po={po} />}
                  {tab === "documents" && <DocumentsPanel po={po} />}
                  {tab === "payments" && <PaymentsPanel po={po} />}
                  {tab === "notes" && <NotesPanel po={po} />}
                  {tab === "activity" && <TimelinePanel po={po} />}
                </motion.div>
              </AnimatePresence>
            </main>
            <aside className="space-y-5">
              <ContextPanel po={po} />
              <QuickActionsPanel />
            </aside>
          </div>
        </div>
      </div>
    </CockpitShell>
  );
}

/* ── Breadcrumbs ─────────────────────────────────────────────────── */
function Breadcrumbs({ poRef }: { poRef: string }) {
  return (
    <nav className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
      <Link to="/cockpit" className="hover:text-foreground">Cockpit</Link>
      <ChevronRight className="h-3 w-3" />
      <span className="hover:text-foreground">Catalog</span>
      <ChevronRight className="h-3 w-3" />
      <span className="hover:text-foreground">Purchase Orders</span>
      <ChevronRight className="h-3 w-3" />
      <span className="text-foreground">{poRef}</span>
    </nav>
  );
}

/* ── Header ──────────────────────────────────────────────────────── */
function Header({ po }: { po: PurchaseOrder }) {
  const priorityCls = {
    normal: "border-border text-muted-foreground",
    high: "border-amber-500/40 bg-amber-500/10 text-amber-700",
    urgent: "border-red-500/40 bg-red-500/10 text-red-700",
  }[po.priority];
  return (
    <header className="relative overflow-hidden rounded-2xl border border-border bg-card p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-[10px] font-bold tracking-[0.22em] text-blueprint uppercase">Purchase Order</p>
            <span className="rounded-full bg-primary/10 px-2 py-0.5 font-mono text-[10px] font-bold text-primary">
              {po.ref}
            </span>
            <StageChip stage={po.stage} />
            <span className={`rounded-full border px-2 py-0.5 text-[10px] font-bold tracking-[0.14em] uppercase ${priorityCls}`}>
              {po.priority} priority
            </span>
          </div>
          <h1 className="mt-2 truncate text-[26px] font-bold leading-tight tracking-tight text-foreground">
            {po.title}
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5 font-semibold text-foreground">
              <Building2 className="h-3.5 w-3.5" /> {po.supplierName}
            </span>
            <span className="inline-flex items-center gap-1.5"><Users className="h-3.5 w-3.5" /> {po.createdBy} · Approved by {po.approvedBy}</span>
            <span className="inline-flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> Created {po.createdOn}</span>
            <span className="inline-flex items-center gap-1.5"><Warehouse className="h-3.5 w-3.5" /> {po.warehouse}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <IconBtn label="Duplicate"><Copy className="h-4 w-4" /></IconBtn>
          <IconBtn label="Print"><Printer className="h-4 w-4" /></IconBtn>
          <IconBtn label="Download"><Download className="h-4 w-4" /></IconBtn>
          <IconBtn label="Pin"><Pin className="h-4 w-4" /></IconBtn>
          <IconBtn label="More"><MoreHorizontal className="h-4 w-4" /></IconBtn>
          <button className="btn-physical inline-flex h-10 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-sm font-semibold text-foreground/80">
            <Send className="h-4 w-4" /> Resend
          </button>
          <button className="btn-physical inline-flex h-10 items-center gap-1.5 rounded-lg bg-primary px-3.5 text-sm font-semibold text-primary-foreground">
            <PackageCheck className="h-4 w-4" /> Receive goods
          </button>
        </div>
      </div>
    </header>
  );
}

function StageChip({ stage }: { stage: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-[10px] font-bold tracking-[0.14em] text-primary uppercase">
      <Truck className="h-3 w-3" /> {stage}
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
function SmartCards({ po }: { po: PurchaseOrder }) {
  const t = poTotals(po);
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
      <SmartCard label="Purchase value" value={fmtINR(po.value)} sub={`Tax ${fmtINR(po.tax)} · Freight ${fmtINR(po.freight)}`} accent />
      <SmartCard label="Expected delivery" value={po.eta} sub={`${po.transporter} · ${po.awb}`} />
      <SmartCard label="Received" value={`${t.received.toLocaleString("en-IN")} / ${t.ordered.toLocaleString("en-IN")}`} sub={`${t.pct}% received · ${t.pending.toLocaleString("en-IN")} pending`} />
      <SmartCard label="Supplier reliability" value={`${po.supplierReliability}/100`} sub={`Last purchase ${po.lastPurchase}`} />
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

/* ── Workspace panel ─────────────────────────────────────────────── */
function WorkspacePanel({ po }: { po: PurchaseOrder }) {
  const t = poTotals(po);
  const paid = po.payments.filter(p => p.status === "paid").reduce((s, p) => s + p.amount, 0);
  const outstanding = po.payments.filter(p => p.status !== "paid").reduce((s, p) => s + p.amount, 0);
  return (
    <div className="space-y-4">
      <div className="grid gap-4 lg:grid-cols-3">
        <SummaryCard title="Supplier">
          <Row label="Name" value={po.supplierName} />
          <Row label="Contact" value={po.supplierContact} />
          <Row label="Reliability" value={`${po.supplierReliability}/100`} />
          <Row label="Last purchase" value={po.lastPurchase} />
          <Row label="Outstanding" value={fmtINR(po.outstandingBalance)} tone="warn" />
        </SummaryCard>

        <SummaryCard title="Purchase">
          <Row label="Total items" value={`${po.items.length} lines`} />
          <Row label="Ordered" value={`${t.ordered.toLocaleString("en-IN")} units`} />
          <Row label="Received" value={`${t.received.toLocaleString("en-IN")} units`} tone="good" />
          <Row label="Pending" value={`${t.pending.toLocaleString("en-IN")} units`} tone={t.pending > 0 ? "warn" : undefined} />
          <Row label="Tax / Freight / Discount" value={`${fmtINR(po.tax)} · ${fmtINR(po.freight)} · -${fmtINR(po.discount)}`} />
          <Row label="Total value" value={fmtINR(po.value)} strong />
        </SummaryCard>

        <SummaryCard title="Delivery">
          <Row label="ETA" value={po.eta} />
          <Row label="Transporter" value={po.transporter} />
          <Row label="Tracking (AWB)" value={po.awb} />
          <Row label="Warehouse" value={po.warehouse} />
          <Row label="Dock" value={po.dock} />
          <Row label="Receiver" value={po.receiver} />
        </SummaryCard>
      </div>

      <div className="rounded-xl border border-border bg-card p-5">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-primary" />
          <div className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">Smart Procurement Insights</div>
        </div>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {po.insights.map((ins, i) => (
            <li
              key={i}
              className={[
                "flex items-start gap-2 rounded-lg border p-2.5 text-sm",
                ins.tone === "good"
                  ? "border-emerald-500/30 bg-emerald-500/5 text-emerald-800"
                  : "border-amber-500/30 bg-amber-500/5 text-amber-800",
              ].join(" ")}
            >
              {ins.tone === "good" ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" /> : <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />}
              <span>{ins.text}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <MiniStat label="Order value" value={fmtINR(po.value)} />
        <MiniStat label="Paid to supplier" value={fmtINR(paid)} tone="good" />
        <MiniStat label="Outstanding" value={fmtINR(outstanding)} tone="warn" />
      </div>
    </div>
  );
}

function SummaryCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">{title}</div>
      <div className="mt-3 space-y-1.5">{children}</div>
    </div>
  );
}

function Row({ label, value, tone, strong }: { label: string; value: string; tone?: "good" | "warn"; strong?: boolean }) {
  const cls = tone === "good" ? "text-emerald-700" : tone === "warn" ? "text-amber-700" : "text-foreground";
  return (
    <div className="flex items-baseline justify-between gap-3 text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className={`truncate text-right tabular-nums ${strong ? "font-bold" : "font-semibold"} ${cls}`}>{value}</span>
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

/* ── Items panel ─────────────────────────────────────────────────── */
function ItemsPanel({ po }: { po: PurchaseOrder }) {
  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div>
          <div className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">Line Items</div>
          <div className="text-sm font-semibold text-foreground">{po.items.length} lines · receiving progress</div>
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
              <th className="px-3 py-2.5 text-right font-bold">Received</th>
              <th className="px-3 py-2.5 text-right font-bold">Pending</th>
              <th className="px-3 py-2.5 text-right font-bold">Rate</th>
              <th className="px-3 py-2.5 text-right font-bold">Tax</th>
              <th className="px-4 py-2.5 font-bold">Progress</th>
              <th className="px-4 py-2.5 text-right font-bold">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {po.items.map((i) => {
              const pending = i.qty - i.received;
              const pct = Math.min(100, Math.round((i.received / i.qty) * 100));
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
                  <td className="px-3 py-3 text-right tabular-nums text-emerald-700">{i.received.toLocaleString("en-IN")}</td>
                  <td className={`px-3 py-3 text-right tabular-nums ${pending > 0 ? "text-amber-700" : "text-muted-foreground"}`}>{pending.toLocaleString("en-IN")}</td>
                  <td className="px-3 py-3 text-right tabular-nums">{fmtINR(i.rate)}</td>
                  <td className="px-3 py-3 text-right tabular-nums text-muted-foreground">{i.tax}%</td>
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
  );
}

/* ── Receiving panel ─────────────────────────────────────────────── */
function ReceivingPanel({ po }: { po: PurchaseOrder }) {
  const t = poTotals(po);
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-3">
        <ReceivingTile label="Ordered" value={t.ordered} tone="neutral" icon={<Package className="h-4 w-4" />} />
        <ReceivingArrow />
        <ReceivingTile label="Received" value={t.received} tone="good" icon={<PackageCheck className="h-4 w-4" />} />
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <ReceivingTile label="Pending" value={t.pending} tone="warn" icon={<Clock className="h-4 w-4" />} />
        <ReceivingTile label="Damaged" value={t.damaged} tone="bad" icon={<AlertTriangle className="h-4 w-4" />} />
        <ReceivingTile label="Overall" value={`${t.pct}%`} tone="neutral" icon={<CheckCircle2 className="h-4 w-4" />} isString />
      </div>

      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
        <ActionCard label="Receive Shipment" icon={<PackageCheck className="h-4 w-4" />} primary />
        <ActionCard label="Receive Partial" icon={<Package className="h-4 w-4" />} />
        <ActionCard label="Report Damaged" icon={<AlertTriangle className="h-4 w-4" />} />
        <ActionCard label="Reject Items" icon={<X className="h-4 w-4" />} />
        <ActionCard label="Transfer to Warehouse" icon={<Warehouse className="h-4 w-4" />} />
      </div>

      <div className="rounded-xl border border-border bg-card p-5">
        <div className="mb-3 flex items-center justify-between">
          <div className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">Receiving Wizard</div>
          <span className="text-[11px] text-muted-foreground">Step-by-step goods receipt</span>
        </div>
        <ol className="grid gap-2 sm:grid-cols-5">
          {["Verify Products", "Enter Quantities", "Mark Damaged", "Confirm Warehouse", "Update Inventory"].map((s, i) => (
            <li key={s} className="flex items-start gap-2 rounded-lg border border-dashed border-border bg-secondary/40 p-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-[11px] font-bold text-primary-foreground">{i + 1}</span>
              <span className="text-sm font-semibold text-foreground">{s}</span>
            </li>
          ))}
        </ol>
      </div>

      <div className="rounded-xl border border-border bg-card">
        <div className="border-b border-border px-4 py-3 text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">
          Line receipt status
        </div>
        <ul className="divide-y divide-border">
          {po.items.map((i) => {
            const pending = i.qty - i.received;
            const pct = Math.min(100, Math.round((i.received / i.qty) * 100));
            const done = pct === 100;
            return (
              <li key={i.id} className="flex flex-wrap items-center gap-3 px-4 py-3">
                <div className="min-w-0 flex-1">
                  <div className="font-semibold text-foreground">{i.name}</div>
                  <div className="text-xs text-muted-foreground"><span className="font-mono">{i.sku}</span> · ordered {i.qty} {i.unit}</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">{i.received} received</span>
                  {pending > 0 && <span className="rounded-full bg-amber-500/10 px-2 py-0.5 text-[11px] font-semibold text-amber-700">{pending} pending</span>}
                  {i.damaged > 0 && <span className="rounded-full bg-red-500/10 px-2 py-0.5 text-[11px] font-semibold text-red-700">{i.damaged} damaged</span>}
                </div>
                <div className="w-40">
                  <div className="h-1.5 overflow-hidden rounded-full bg-secondary">
                    <div className={`h-full ${done ? "bg-emerald-500" : "bg-primary"}`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
                <button className="btn-physical inline-flex h-8 items-center gap-1 rounded-lg border border-border bg-card px-2.5 text-xs font-semibold">
                  <Check className="h-3 w-3" /> Receive
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

function ReceivingTile({
  label, value, tone, icon, isString,
}: {
  label: string; value: number | string; tone: "good" | "warn" | "bad" | "neutral"; icon: React.ReactNode; isString?: boolean;
}) {
  const toneCls = {
    good: "border-emerald-500/30 bg-emerald-500/5 text-emerald-700",
    warn: "border-amber-500/30 bg-amber-500/5 text-amber-700",
    bad: "border-red-500/30 bg-red-500/5 text-red-700",
    neutral: "border-border bg-card text-foreground",
  }[tone];
  return (
    <div className={`rounded-2xl border p-5 ${toneCls}`}>
      <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.2em] uppercase">
        {icon} {label}
      </div>
      <div className="mt-2 text-3xl font-bold tabular-nums tracking-tight">
        {isString ? value : (value as number).toLocaleString("en-IN")}
      </div>
    </div>
  );
}

function ReceivingArrow() {
  return (
    <div className="flex items-center justify-center">
      <ArrowRight className="h-6 w-6 text-primary" />
    </div>
  );
}

function ActionCard({ label, icon, primary }: { label: string; icon: React.ReactNode; primary?: boolean }) {
  return (
    <button
      className={[
        "btn-physical flex items-center justify-center gap-2 rounded-xl border p-3 text-sm font-semibold",
        primary ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-foreground/80 hover:text-foreground",
      ].join(" ")}
    >
      {icon} {label}
    </button>
  );
}

/* ── Timeline ────────────────────────────────────────────────────── */
function TimelinePanel({ po }: { po: PurchaseOrder }) {
  const buckets = po.timeline.reduce<Record<string, typeof po.timeline>>((acc, e) => {
    (acc[e.bucket] ??= []).push(e);
    return acc;
  }, {});
  const iconFor = {
    stage: CheckCircle2,
    shipment: Truck,
    receipt: PackageCheck,
    file: FileText,
    message: MessageSquare,
    payment: Wallet,
    system: Sparkles,
  } as const;
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">Timeline</div>
      <div className="mt-4 space-y-6">
        {(["Today", "Yesterday", "Earlier"] as const).map((bucket) => {
          const events = buckets[bucket];
          if (!events?.length) return null;
          return (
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
                      <div className="text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">{e.when} {e.actor && <span className="text-muted-foreground/70 normal-case tracking-normal">· {e.actor}</span>}</div>
                      <div className="text-sm font-semibold text-foreground">{e.title}</div>
                      {e.detail && <div className="text-xs text-muted-foreground">{e.detail}</div>}
                    </li>
                  );
                })}
              </ol>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ── Documents ───────────────────────────────────────────────────── */
function DocumentsPanel({ po }: { po: PurchaseOrder }) {
  const kindLabel: Record<string, string> = {
    po: "Purchase Order",
    invoice: "Supplier Invoice",
    challan: "Delivery Challan",
    transport: "Transport Receipt",
    photo: "Photo",
    quality: "Quality Report",
    other: "Other",
  };
  return (
    <div className="space-y-4">
      <div className="rounded-xl border-2 border-dashed border-border bg-card p-6 text-center">
        <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
          <Upload className="h-5 w-5" />
        </div>
        <div className="mt-2 text-sm font-semibold text-foreground">Drag & drop delivery documents</div>
        <div className="text-xs text-muted-foreground">Invoices, challans, transport receipts, dock photos, quality reports.</div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {po.documents.map((d) => (
          <div key={d.id} className="flex items-start gap-3 rounded-xl border border-border bg-card p-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <FileText className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-semibold text-foreground">{d.name}</div>
              <div className="text-[11px] text-muted-foreground">{kindLabel[d.kind]} · {d.size}</div>
              <div className="text-[11px] text-muted-foreground">{d.when} · {d.by}</div>
            </div>
            <button aria-label="Download" className="btn-physical inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-card">
              <Download className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Payments ────────────────────────────────────────────────────── */
function PaymentsPanel({ po }: { po: PurchaseOrder }) {
  const paid = po.payments.filter(p => p.status === "paid").reduce((s, p) => s + p.amount, 0);
  const outstanding = po.payments.filter(p => p.status !== "paid").reduce((s, p) => s + p.amount, 0);
  const total = paid + outstanding;
  const pct = total > 0 ? Math.round((paid / total) * 100) : 0;
  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-border bg-card p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <div>
            <div className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">Supplier payments</div>
            <div className="mt-1 text-2xl font-bold tabular-nums tracking-tight text-foreground">
              {fmtINR(paid)} <span className="text-sm font-semibold text-muted-foreground">of {fmtINR(total)} paid</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-[10px] font-bold tracking-[0.2em] text-muted-foreground uppercase">Outstanding</div>
            <div className="text-lg font-bold tabular-nums text-amber-700">{fmtINR(outstanding)}</div>
          </div>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-secondary">
          <div className="h-full bg-primary" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <ul className="divide-y divide-border rounded-xl border border-border bg-card">
        {po.payments.map((p) => {
          const tone = p.status === "paid" ? "text-emerald-700 bg-emerald-500/10"
            : p.status === "overdue" ? "text-red-700 bg-red-500/10"
            : "text-amber-700 bg-amber-500/10";
          return (
            <li key={p.id} className="flex flex-wrap items-center gap-3 px-4 py-3">
              <div className="min-w-0 flex-1">
                <div className="font-semibold capitalize text-foreground">{p.kind} payment</div>
                <div className="text-xs text-muted-foreground">{p.when}{p.method ? ` · ${p.method}` : ""}</div>
              </div>
              <span className={`rounded-full px-2 py-0.5 text-[11px] font-bold uppercase tracking-[0.12em] ${tone}`}>{p.status}</span>
              <div className="w-28 text-right font-semibold tabular-nums text-foreground">{fmtINR(p.amount)}</div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/* ── Notes ───────────────────────────────────────────────────────── */
function NotesPanel({ po }: { po: PurchaseOrder }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">Notes</div>
      <p className="mt-3 text-sm leading-relaxed text-foreground">{po.notes}</p>
    </div>
  );
}

/* ── Context Panel (right sidebar) ───────────────────────────────── */
function ContextPanel({ po }: { po: PurchaseOrder }) {
  return (
    <div className="rounded-2xl border border-border bg-card">
      <div className="border-b border-border px-4 py-3">
        <div className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">Delivery Context</div>
        <div className="text-sm font-semibold text-foreground">{po.warehouse}</div>
      </div>
      <div className="space-y-3 px-4 py-4 text-sm">
        <ContextRow icon={<Warehouse className="h-3.5 w-3.5" />} label="Dock" value={po.dock} />
        <ContextRow icon={<UserPlus className="h-3.5 w-3.5" />} label="Receiver" value={po.receiver} />
        <ContextRow icon={<Truck className="h-3.5 w-3.5" />} label="Transporter" value={po.transporter} />
        <ContextRow icon={<FileText className="h-3.5 w-3.5" />} label="AWB / Tracking" value={po.awb} mono />
        <ContextRow icon={<Calendar className="h-3.5 w-3.5" />} label="ETA" value={po.eta} />
      </div>
      <div className="border-t border-border px-4 py-4">
        <div className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">Supplier contact</div>
        <div className="mt-2 text-sm font-semibold text-foreground">{po.supplierName}</div>
        <div className="text-xs text-muted-foreground">{po.supplierContact}</div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button className="btn-physical inline-flex items-center justify-center gap-1.5 rounded-lg border border-border bg-card py-2 text-xs font-semibold">
            <Phone className="h-3.5 w-3.5" /> Call
          </button>
          <button className="btn-physical inline-flex items-center justify-center gap-1.5 rounded-lg border border-border bg-card py-2 text-xs font-semibold">
            <MessageSquare className="h-3.5 w-3.5" /> Message
          </button>
        </div>
      </div>
      <div className="border-t border-border px-4 py-4">
        <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">
          <ShieldCheck className="h-3 w-3" /> Reliability
        </div>
        <div className="mt-1 text-lg font-bold tabular-nums text-foreground">{po.supplierReliability}/100</div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-secondary">
          <div className="h-full bg-emerald-500" style={{ width: `${po.supplierReliability}%` }} />
        </div>
        <p className="mt-2 text-[11px] text-muted-foreground">10 recent deliveries · 0 quality issues.</p>
      </div>
    </div>
  );
}

function ContextRow({ icon, label, value, mono }: { icon: React.ReactNode; label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
        {icon} {label}
      </span>
      <span className={`truncate text-right text-sm font-semibold text-foreground ${mono ? "font-mono" : ""}`}>{value}</span>
    </div>
  );
}

function QuickActionsPanel() {
  const actions = [
    { label: "Call Supplier", icon: <Phone className="h-3.5 w-3.5" /> },
    { label: "Email Supplier", icon: <Send className="h-3.5 w-3.5" /> },
    { label: "Print Labels", icon: <Printer className="h-3.5 w-3.5" /> },
    { label: "Generate GRN", icon: <Receipt className="h-3.5 w-3.5" /> },
  ];
  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <div className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">Quick Actions</div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        {actions.map((a) => (
          <button
            key={a.label}
            className="btn-physical inline-flex items-center justify-center gap-1.5 rounded-lg border border-border bg-card px-2 py-2 text-xs font-semibold text-foreground/80 hover:text-foreground"
          >
            {a.icon} {a.label}
          </button>
        ))}
      </div>
    </div>
  );
}
