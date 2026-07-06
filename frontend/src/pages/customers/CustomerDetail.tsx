import { useEffect, useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link, useParams } from "react-router-dom";
import {
  Star, ShieldCheck, ChevronRight, Phone, Mail, MoreHorizontal, Plus,
  ArrowUpRight, ArrowDownRight, FileText, Package, Receipt, IndianRupee,
  Factory, CalendarClock, CircleDot, MessageSquare, Paperclip, Upload,
  Pin, ExternalLink, CheckCircle2, AlertTriangle, Activity as ActivityIcon,
  Sparkles, ClipboardList, Truck, Cake, Bell, Users,
} from "lucide-react";
import { CockpitShell } from "@/components/cockpit/CockpitShell";
import { RelationshipGauge } from "@/components/customer/RelationshipGauge";
import {
  CUSTOMERS, TIMELINE, ORDERS, QUOTATIONS, INVOICES, PAYMENTS,
  PRODUCTION_JOBS, DOCUMENT_FOLDERS, NOTES, ACTIVITY, type Customer, type TimelineKind,
} from "@/lib/customer-data";

type TabId = "workspace" | "timeline" | "orders" | "quotations" | "invoices" | "payments" | "production" | "documents" | "notes" | "activity";
const TABS: { id: TabId; label: string }[] = [
  { id: "workspace", label: "Workspace" },
  { id: "timeline", label: "Timeline" },
  { id: "orders", label: "Orders" },
  { id: "quotations", label: "Quotations" },
  { id: "invoices", label: "Invoices" },
  { id: "payments", label: "Payments" },
  { id: "production", label: "Production" },
  { id: "documents", label: "Documents" },
  { id: "notes", label: "Notes" },
  { id: "activity", label: "Activity" },
];

export default function CustomerDetail() {
  const { customerId } = useParams<{ customerId: string }>();
  const customer = customerId ? CUSTOMERS[customerId] : undefined;

  useEffect(() => {
    if (customer) {
      document.title = `${customer.name} — Workspace · Compass`;
    } else {
      document.title = "Customer — Compass";
    }
  }, [customer]);

  const [tab, setTab] = useState<TabId>("workspace");

  if (!customer) {
    return (
      <CockpitShell activeSlug="customers">
        <div className="p-10 text-center text-muted-foreground">Customer not found.</div>
      </CockpitShell>
    );
  }

  return (
    <CockpitShell activeSlug="customers">
      <div className="relative">
        <div className="pointer-events-none absolute inset-0 blueprint-grid" aria-hidden />
        <div className="relative space-y-6 p-6 lg:p-8">
          <Breadcrumbs name={customer.name} />
          <CustomerHeader customer={customer} />
          <HealthCard customer={customer} />

          <Tabs tab={tab} onChange={setTab} />

          <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
            <main className="min-w-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={tab}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
                >
                  {tab === "workspace" && <WorkspaceTab customer={customer} />}
                  {tab === "timeline" && <TimelineTab />}
                  {tab === "orders" && <OrdersTab />}
                  {tab === "quotations" && <QuotationsTab />}
                  {tab === "invoices" && <InvoicesTab />}
                  {tab === "payments" && <PaymentsTab />}
                  {tab === "production" && <ProductionTab />}
                  {tab === "documents" && <DocumentsTab />}
                  {tab === "notes" && <NotesTab />}
                  {tab === "activity" && <ActivityTab />}
                </motion.div>
              </AnimatePresence>
            </main>
            <ContextPanel customer={customer} tab={tab} />
          </div>
        </div>

        <FloatingActions />
      </div>
    </CockpitShell>
  );
}

/* ───────── Breadcrumbs ───────── */

function Breadcrumbs({ name }: { name: string }) {
  return (
    <nav className="flex items-center gap-1.5 text-[12px] text-muted-foreground" aria-label="breadcrumb">
      <Link to="/cockpit" className="hover:text-foreground">Cockpit</Link>
      <ChevronRight className="h-3.5 w-3.5 opacity-60" />
      <span className="hover:text-foreground cursor-pointer">Customers</span>
      <ChevronRight className="h-3.5 w-3.5 opacity-60" />
      <span className="font-semibold text-foreground">{name}</span>
    </nav>
  );
}

/* ───────── Header ───────── */

function CustomerHeader({ customer }: { customer: Customer }) {
  return (
    <section className="rounded-2xl border border-border bg-card p-5 lg:p-6">
      <div className="flex flex-wrap items-start justify-between gap-5">
        <div className="flex min-w-0 items-start gap-4">
          {/* Logo with hover compass-pin delight */}
          <div className="group relative h-16 w-16 shrink-0">
            <div className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${customer.logoColor} text-xl font-bold text-white shadow-md transition-all duration-300 group-hover:opacity-0`}>
              {customer.shortName}
            </div>
            <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-all duration-300 group-hover:opacity-100">
              <CompassPin />
            </div>
          </div>

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="truncate text-2xl font-bold tracking-tight text-foreground">{customer.name}</h1>
              {customer.favorite && <Star className="h-4 w-4 fill-amber-400 text-amber-500" />}
              {customer.gstVerified && (
                <span className="inline-flex items-center gap-1 rounded-full bg-success/10 px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase" style={{ color: "var(--color-success)" }}>
                  <ShieldCheck className="h-3 w-3" /> GST Verified
                </span>
              )}
            </div>
            <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12.5px] text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-blueprint" />{customer.industry}
              </span>
              <StatusChip status={customer.status} />
              <span>Active since {customer.since}</span>
              <span>·</span>
              <span>Account Manager · <span className="font-semibold text-foreground">{customer.manager}</span></span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button className="btn-physical inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-sm font-semibold text-primary-foreground">
            <Plus className="h-4 w-4" /> Create Quotation
          </button>
          <IconBtn label="Invoice"><Receipt className="h-4 w-4" /></IconBtn>
          <IconBtn label="Payment"><IndianRupee className="h-4 w-4" /></IconBtn>
          <IconBtn label="Call"><Phone className="h-4 w-4" /></IconBtn>
          <IconBtn label="Email"><Mail className="h-4 w-4" /></IconBtn>
          <IconBtn label="More"><MoreHorizontal className="h-4 w-4" /></IconBtn>
        </div>
      </div>
    </section>
  );
}

function StatusChip({ status }: { status: Customer["status"] }) {
  const map = {
    active: { label: "Active", cls: "bg-success/10 text-[color:var(--color-success)] border-success/30" },
    watch: { label: "Watch", cls: "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/30" },
    dormant: { label: "Dormant", cls: "bg-muted text-muted-foreground border-border" },
  } as const;
  const t = map[status];
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase ${t.cls}`}>
      <CircleDot className="h-2.5 w-2.5" />{t.label}
    </span>
  );
}

function IconBtn({ children, label }: { children: ReactNode; label: string }) {
  return (
    <button title={label} aria-label={label} className="btn-physical inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card text-foreground/80 hover:text-foreground">
      {children}
    </button>
  );
}

function CompassPin() {
  return (
    <svg viewBox="0 0 48 48" className="h-12 w-12 text-primary drop-shadow-sm">
      <circle cx="24" cy="20" r="12" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M24 8 L27 20 L24 32 L21 20 Z" fill="currentColor" />
      <path d="M24 32 L24 44" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="24" cy="20" r="2" fill="white" />
    </svg>
  );
}

/* ───────── Health card ───────── */

function HealthCard({ customer }: { customer: Customer }) {
  const stats: { label: string; value: string; sub?: string }[] = [
    { label: "Revenue", value: customer.lifetimeRevenue, sub: "Lifetime" },
    { label: "Outstanding", value: customer.outstanding, sub: "Due in 3 days" },
    { label: "Open Orders", value: String(customer.openOrders) },
    { label: "Avg Payment", value: `${customer.avgPaymentDays} Days` },
    { label: "Customer Since", value: customer.since },
  ];
  return (
    <section className="rounded-2xl border border-border bg-card p-6">
      <div className="grid gap-6 lg:grid-cols-[200px_minmax(0,1fr)_minmax(0,1.1fr)]">
        <div className="flex flex-col items-center justify-center">
          <p className="text-[10px] font-bold tracking-[0.22em] text-blueprint uppercase">Relationship</p>
          <div className="mt-2"><RelationshipGauge score={customer.relationshipScore} /></div>
        </div>

        <div>
          <p className="text-[10px] font-bold tracking-[0.22em] text-muted-foreground uppercase">How valuable is this customer?</p>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {stats.map((s) => (
              <div key={s.label} className="rounded-xl border border-border bg-secondary/40 p-3">
                <div className="text-[10px] font-bold tracking-wider text-muted-foreground uppercase">{s.label}</div>
                <div className="mt-1 text-lg font-bold tabular-nums tracking-tight text-foreground">{s.value}</div>
                {s.sub && <div className="text-[11px] text-muted-foreground">{s.sub}</div>}
              </div>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[10px] font-bold tracking-[0.22em] text-muted-foreground uppercase inline-flex items-center gap-1.5">
            <Sparkles className="h-3 w-3" /> Quick Insights
          </p>
          <ul className="mt-3 space-y-1.5">
            {customer.insights.map((i, idx) => (
              <li key={idx} className="flex items-start gap-2 text-[13px]">
                {i.tone === "good"
                  ? <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" style={{ color: "var(--color-success)" }} />
                  : <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />}
                <span className="text-foreground/90">{i.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ───────── Tabs ───────── */

function Tabs({ tab, onChange }: { tab: TabId; onChange: (t: TabId) => void }) {
  return (
    <div className="relative">
      <div className="flex gap-1 overflow-x-auto border-b border-border">
        {TABS.map((t) => {
          const active = t.id === tab;
          return (
            <button
              key={t.id}
              onClick={() => onChange(t.id)}
              className={`relative shrink-0 px-3.5 py-2.5 text-sm font-semibold transition-colors ${active ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
            >
              {t.label}
              {active && (
                <motion.span layoutId="tab-underline" className="absolute right-2 bottom-[-1px] left-2 h-[2px] bg-primary" transition={{ type: "spring", stiffness: 380, damping: 30 }} />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ───────── Workspace tab ───────── */

function Card({ title, eyebrow, children, className = "" }: { title: string; eyebrow?: string; children: ReactNode; className?: string }) {
  return (
    <section className={`rounded-2xl border border-border bg-card p-5 transition-transform hover:-translate-y-0.5 ${className}`}>
      {eyebrow && <p className="text-[10px] font-bold tracking-[0.18em] text-blueprint uppercase">{eyebrow}</p>}
      <h3 className="mt-1 text-sm font-bold text-foreground">{title}</h3>
      <div className="mt-3">{children}</div>
    </section>
  );
}

function KV({ k, v }: { k: string; v: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-3 py-1.5">
      <span className="text-[12px] text-muted-foreground">{k}</span>
      <span className="text-[13px] font-medium text-foreground text-right">{v}</span>
    </div>
  );
}

function WorkspaceTab({ customer }: { customer: Customer }) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <Card title="Customer summary" eyebrow="Identity">
        <KV k="Company" v={customer.name} />
        <KV k="GSTIN" v={<span className="font-mono text-xs">{customer.gstin}</span>} />
        <KV k="Phone" v={customer.phone} />
        <KV k="Email" v={customer.email} />
        <KV k="Website" v={customer.website} />
        <KV k="Billing" v={<span className="text-right">{customer.billingAddress}</span>} />
        <KV k="Shipping" v={<span className="text-right">{customer.shippingAddress}</span>} />
      </Card>

      <Card title="Financial snapshot" eyebrow="Money">
        <KV k="Lifetime revenue" v={customer.lifetimeRevenue} />
        <KV k="Outstanding" v={<span className="text-amber-700 dark:text-amber-400">{customer.outstanding}</span>} />
        <KV k="Credit limit" v={customer.creditLimit} />
        <KV k="Avg order value" v={customer.avgOrderValue} />
        <KV k="Payment behaviour" v={`${customer.avgPaymentDays} days avg`} />
        <KV k="Last payment" v={`${customer.lastPayment.amount} · ${customer.lastPayment.date}`} />
      </Card>

      <Card title="Current business" eyebrow="In flight">
        <div className="grid grid-cols-2 gap-3">
          <Stat icon={<FileText className="h-4 w-4" />} label="Open quotations" value={customer.openQuotations} />
          <Stat icon={<Package className="h-4 w-4" />} label="Open orders" value={customer.openOrders} />
          <Stat icon={<Factory className="h-4 w-4" />} label="Production jobs" value={customer.productionJobs} />
          <Stat icon={<Receipt className="h-4 w-4" />} label="Pending invoices" value={customer.pendingInvoices} />
          <Stat icon={<Truck className="h-4 w-4" />} label="Deliveries" value={customer.upcomingDeliveries} />
        </div>
      </Card>

      <Card title="Recent activity" eyebrow="Last five">
        <ul className="space-y-2">
          {ACTIVITY.slice(0, 5).map((a) => (
            <li key={a.id} className="flex items-start gap-2.5 text-[13px]">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
              <div className="min-w-0">
                <p className="text-foreground"><span className="font-semibold">{a.who}</span> {a.what}</p>
                <p className="text-[11px] text-muted-foreground">{a.when}</p>
              </div>
            </li>
          ))}
        </ul>
      </Card>

      <Card title="Assigned team" eyebrow="People">
        <ul className="space-y-2.5">
          {customer.team.map((m) => (
            <li key={m.role} className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-xs font-bold text-primary">
                {m.name.split(" ").map((p) => p[0]).slice(0, 2).join("")}
              </div>
              <div className="min-w-0">
                <div className="text-[13px] font-semibold text-foreground">{m.name}</div>
                <div className="text-[11px] text-muted-foreground">{m.role}</div>
              </div>
            </li>
          ))}
        </ul>
      </Card>

      <Card title="Tags" eyebrow="Segments">
        <div className="flex flex-wrap gap-1.5">
          {customer.tags.map((t) => (
            <span key={t} className="inline-flex items-center rounded-full border border-blueprint/30 bg-accent px-2.5 py-1 text-[11px] font-semibold text-blueprint">{t}</span>
          ))}
        </div>
      </Card>
    </div>
  );
}

function Stat({ icon, label, value }: { icon: ReactNode; label: string; value: number | string }) {
  return (
    <div className="rounded-xl border border-border bg-secondary/40 p-3">
      <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
        {icon}{label}
      </div>
      <div className="mt-1 text-2xl font-bold tabular-nums tracking-tight text-foreground">{value}</div>
    </div>
  );
}

/* ───────── Timeline ───────── */

const KIND_META: Record<TimelineKind, { Icon: typeof FileText; color: string; bg: string }> = {
  payment: { Icon: IndianRupee, color: "text-[color:var(--color-success)]", bg: "bg-success/10" },
  invoice: { Icon: Receipt, color: "text-blueprint", bg: "bg-accent" },
  production: { Icon: Factory, color: "text-amber-600 dark:text-amber-400", bg: "bg-amber-500/10" },
  quotation: { Icon: FileText, color: "text-primary", bg: "bg-primary/10" },
  contact: { Icon: Users, color: "text-foreground", bg: "bg-muted" },
  order: { Icon: Package, color: "text-primary", bg: "bg-primary/10" },
  note: { Icon: MessageSquare, color: "text-muted-foreground", bg: "bg-muted" },
};

function TimelineTab() {
  let lastBucket = "";
  return (
    <section className="rounded-2xl border border-border bg-card p-6">
      <h3 className="text-sm font-bold text-foreground">Relationship timeline</h3>
      <p className="text-[12.5px] text-muted-foreground">Everything that has happened with this customer, newest first.</p>
      <ol className="relative mt-6 ml-3 border-l-2 border-dashed border-border">
        {TIMELINE.map((e, i) => {
          const showBucket = e.bucket !== lastBucket; lastBucket = e.bucket;
          const m = KIND_META[e.kind];
          return (
            <motion.li
              key={e.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
              className="relative pb-7 pl-7"
            >
              {showBucket && (
                <div className="absolute -left-[14px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-border bg-background px-2 py-0.5 text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
                  {e.bucket}
                </div>
              )}
              <span className={`absolute -left-[14px] flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full border border-border ${m.bg} ${m.color}`}>
                <m.Icon className="h-3.5 w-3.5" />
              </span>
              <div className="rounded-xl border border-border bg-secondary/30 p-3.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="text-[14px] font-semibold text-foreground">{e.title}</h4>
                  {e.value && <span className="text-sm font-bold tabular-nums text-foreground">{e.value}</span>}
                </div>
                {e.detail && <p className="mt-0.5 text-[12.5px] text-muted-foreground">{e.detail}</p>}
                <div className="mt-2 flex items-center gap-3 text-[11px] text-muted-foreground">
                  <span>{e.when}</span>
                  {e.user && <><span>·</span><span>{e.user}</span></>}
                </div>
              </div>
            </motion.li>
          );
        })}
      </ol>
    </section>
  );
}

/* ───────── Orders ───────── */

function OrdersTab() {
  return (
    <section className="overflow-hidden rounded-2xl border border-border bg-card">
      <div className="flex items-center justify-between p-5">
        <div>
          <h3 className="text-sm font-bold text-foreground">Orders</h3>
          <p className="text-[12.5px] text-muted-foreground">{ORDERS.length} orders · click any row to open its workspace.</p>
        </div>
        <button className="btn-physical inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground">
          <Plus className="h-3.5 w-3.5" /> New order
        </button>
      </div>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-y border-border bg-secondary/40 text-left text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
            <th className="px-5 py-2.5">Order</th><th className="px-3 py-2.5">Status</th><th className="px-3 py-2.5 text-right">Value</th><th className="px-3 py-2.5">Due</th><th className="px-3 py-2.5">Progress</th><th className="px-3 py-2.5">Owner</th><th className="px-5 py-2.5"></th>
          </tr>
        </thead>
        <tbody>
          {ORDERS.map((o, i) => (
            <motion.tr key={o.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }} className="border-b border-border last:border-0 hover:bg-secondary/40">
              <td className="px-5 py-3 font-mono text-[12.5px] font-semibold text-foreground">{o.id}</td>
              <td className="px-3 py-3"><OrderStatusChip status={o.status} /></td>
              <td className="px-3 py-3 text-right tabular-nums">{o.value}</td>
              <td className="px-3 py-3 text-muted-foreground">{o.due}</td>
              <td className="px-3 py-3 w-40">
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
                  <div className="h-full rounded-full bg-primary" style={{ width: `${o.progress}%` }} />
                </div>
                <div className="mt-0.5 text-[10px] text-muted-foreground tabular-nums">{o.progress}%</div>
              </td>
              <td className="px-3 py-3 text-muted-foreground">{o.owner}</td>
              <td className="px-5 py-3 text-right"><ChevronRight className="inline h-4 w-4 text-muted-foreground" /></td>
            </motion.tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

function OrderStatusChip({ status }: { status: string }) {
  const tone =
    status === "Delivered" ? "bg-success/10 text-[color:var(--color-success)] border-success/30" :
    status === "In production" ? "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/30" :
    status === "Awaiting dispatch" ? "bg-destructive/10 text-destructive border-destructive/30" :
    "bg-accent text-blueprint border-blueprint/30";
  return <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase ${tone}`}>{status}</span>;
}

/* ───────── Quotations pipeline ───────── */

const STAGES = ["Draft", "Sent", "Viewed", "Negotiating", "Approved", "Rejected"] as const;

function QuotationsTab() {
  const byStage = STAGES.map((s) => ({ stage: s, items: QUOTATIONS.filter((q) => q.stage === s) }));
  return (
    <section className="rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-foreground">Quotations pipeline</h3>
          <p className="text-[12.5px] text-muted-foreground">{QUOTATIONS.length} quotations across six stages.</p>
        </div>
        <button className="btn-physical inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground">
          <Plus className="h-3.5 w-3.5" /> New quotation
        </button>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {byStage.map((col) => (
          <div key={col.stage} className="rounded-xl border border-dashed border-border bg-secondary/30 p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-[10px] font-bold tracking-wider text-blueprint uppercase">{col.stage}</span>
              <span className="text-[10px] font-bold text-muted-foreground tabular-nums">{col.items.length}</span>
            </div>
            <div className="space-y-2">
              {col.items.length === 0 && <div className="rounded-lg border border-dashed border-border p-3 text-center text-[11px] text-muted-foreground">Empty</div>}
              {col.items.map((q) => (
                <Link
                  key={q.id}
                  to="/quotations/$quoteId"
                  params={{ quoteId: "QT-2045" }}
                  className="block rounded-lg border border-border bg-card p-3 transition-transform hover:-translate-y-0.5 hover:border-primary/40"
                >
                  <div className="flex items-baseline justify-between">
                    <span className="font-mono text-[12px] font-semibold">{q.id}</span>
                    <span className="text-sm font-bold tabular-nums">{q.value}</span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-[12.5px] text-foreground/90">{q.title}</p>
                  <p className="mt-1.5 text-[11px] text-muted-foreground">{q.when}</p>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ───────── Invoices ───────── */

function InvoicesTab() {
  return (
    <section className="overflow-hidden rounded-2xl border border-border bg-card">
      <div className="flex items-center justify-between p-5">
        <h3 className="text-sm font-bold text-foreground">Invoices</h3>
        <button className="btn-physical inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground">
          <Plus className="h-3.5 w-3.5" /> New invoice
        </button>
      </div>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-y border-border bg-secondary/40 text-left text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
            <th className="px-5 py-2.5">Invoice</th><th className="px-3 py-2.5">Status</th><th className="px-3 py-2.5 text-right">Amount</th><th className="px-3 py-2.5">Issued</th><th className="px-3 py-2.5">Due</th><th className="px-5 py-2.5 text-right">Actions</th>
          </tr>
        </thead>
        <tbody>
          {INVOICES.map((inv) => (
            <tr key={inv.id} className="border-b border-border last:border-0 hover:bg-secondary/40">
              <td className="px-5 py-3 font-mono text-[12.5px] font-semibold">{inv.id}</td>
              <td className="px-3 py-3"><InvoiceStatusChip status={inv.status} /></td>
              <td className="px-3 py-3 text-right font-semibold tabular-nums">{inv.amount}</td>
              <td className="px-3 py-3 text-muted-foreground">{inv.date}</td>
              <td className="px-3 py-3 text-muted-foreground">{inv.due}</td>
              <td className="px-5 py-3 text-right">
                <div className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                  <button className="rounded border border-border px-2 py-0.5 hover:bg-secondary">Preview</button>
                  <button className="rounded border border-border px-2 py-0.5 hover:bg-secondary">PDF</button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

function InvoiceStatusChip({ status }: { status: string }) {
  const tone =
    status === "Paid" ? "bg-success/10 text-[color:var(--color-success)] border-success/30" :
    status === "Overdue" ? "bg-destructive/10 text-destructive border-destructive/30" :
    status === "Partial" ? "bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/30" :
    "bg-accent text-blueprint border-blueprint/30";
  return <span className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-bold tracking-wider uppercase ${tone}`}>{status}</span>;
}

/* ───────── Payments ───────── */

function PaymentsTab() {
  const sparkData = [38, 42, 35, 48, 52, 44, 60, 56, 64, 58, 72, 84];
  const max = Math.max(...sparkData);
  return (
    <div className="space-y-5">
      <section className="rounded-2xl border border-border bg-card p-5">
        <h3 className="text-sm font-bold text-foreground">Payment history</h3>
        <p className="text-[12.5px] text-muted-foreground">Twelve months of inflow from this customer.</p>
        <svg viewBox="0 0 360 90" className="mt-4 h-24 w-full" preserveAspectRatio="none">
          <defs>
            <linearGradient id="pmtFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
            </linearGradient>
          </defs>
          {(() => {
            const pts = sparkData.map((v, i) => [i * (360 / (sparkData.length - 1)), 90 - (v / max) * 80]);
            const line = pts.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`).join(" ");
            const area = `${line} L360 90 L0 90 Z`;
            return <>
              <path d={area} fill="url(#pmtFill)" />
              <path d={line} fill="none" stroke="#1e3a8a" strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
            </>;
          })()}
        </svg>
      </section>
      <section className="overflow-hidden rounded-2xl border border-border bg-card">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-y border-border bg-secondary/40 text-left text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
              <th className="px-5 py-2.5">Date</th><th className="px-3 py-2.5">Mode</th><th className="px-3 py-2.5">Reference</th><th className="px-3 py-2.5 text-right">Amount</th><th className="px-3 py-2.5">Invoice</th><th className="px-5 py-2.5 text-right">Balance</th>
            </tr>
          </thead>
          <tbody>
            {PAYMENTS.map((p) => (
              <tr key={p.id} className="border-b border-border last:border-0 hover:bg-secondary/40">
                <td className="px-5 py-3">{p.date}</td>
                <td className="px-3 py-3"><span className="rounded border border-border bg-secondary px-2 py-0.5 text-[10px] font-semibold uppercase">{p.mode}</span></td>
                <td className="px-3 py-3 font-mono text-[12px] text-muted-foreground">{p.ref}</td>
                <td className="px-3 py-3 text-right font-semibold tabular-nums">{p.amount}</td>
                <td className="px-3 py-3 font-mono text-[12px]">{p.invoice}</td>
                <td className="px-5 py-3 text-right tabular-nums text-muted-foreground">{p.balance}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

/* ───────── Production ───────── */

const PROD_STAGES = ["Printing", "Cutting", "Packing", "Dispatch"];

function ProductionTab() {
  return (
    <section className="space-y-4">
      {PRODUCTION_JOBS.map((j) => {
        const stageIdx = PROD_STAGES.indexOf(j.stage);
        return (
          <div key={j.id} className="rounded-2xl border border-border bg-card p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm font-semibold">{j.id}</span>
                  <span className="rounded-full border border-blueprint/30 bg-accent px-2 py-0.5 text-[10px] font-bold tracking-wider text-blueprint uppercase">{j.stage}</span>
                </div>
                <p className="mt-1 text-[12.5px] text-muted-foreground">For order <span className="font-mono text-foreground">{j.order}</span> · {j.assigned} · Deadline {j.deadline}</p>
              </div>
              <button className="text-xs font-semibold text-primary hover:underline">View files <ExternalLink className="inline h-3 w-3" /></button>
            </div>
            <div className="mt-4 flex items-center gap-1">
              {PROD_STAGES.map((s, i) => {
                const done = i < stageIdx; const current = i === stageIdx;
                return (
                  <div key={s} className="flex flex-1 items-center gap-2">
                    <div className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-[10px] font-bold ${done ? "bg-success/10 border-success/40 text-[color:var(--color-success)]" : current ? "bg-primary text-primary-foreground border-primary" : "bg-secondary text-muted-foreground border-border"}`}>
                      {done ? "✓" : i + 1}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className={`text-[11px] font-bold tracking-wider uppercase ${current ? "text-foreground" : "text-muted-foreground"}`}>{s}</div>
                      {i < PROD_STAGES.length - 1 && <div className={`mt-1 h-[2px] w-full ${done ? "bg-success/40" : "bg-border"}`} />}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-secondary">
              <div className="h-full rounded-full bg-primary" style={{ width: `${j.progress}%` }} />
            </div>
          </div>
        );
      })}
    </section>
  );
}

/* ───────── Documents ───────── */

function DocumentsTab() {
  return (
    <section className="rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-foreground">Documents</h3>
          <p className="text-[12.5px] text-muted-foreground">Everything shared with or generated for this customer.</p>
        </div>
        <button className="btn-physical inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground">
          <Upload className="h-3.5 w-3.5" /> Upload
        </button>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {DOCUMENT_FOLDERS.map((f) => (
          <div key={f.id} className="group rounded-xl border border-border bg-secondary/30 p-4 transition-all hover:-translate-y-0.5 hover:border-blueprint/40 hover:bg-accent/40">
            <div className="flex items-center justify-between">
              <Paperclip className="h-5 w-5 text-blueprint" />
              <span className="text-[10px] font-bold tracking-wider text-muted-foreground tabular-nums">{f.count}</span>
            </div>
            <div className="mt-3 text-sm font-semibold text-foreground">{f.label}</div>
            <div className="text-[11px] text-muted-foreground">{f.count} files</div>
          </div>
        ))}
      </div>
      <div className="mt-5 rounded-xl border-2 border-dashed border-border p-8 text-center">
        <Upload className="mx-auto h-6 w-6 text-muted-foreground" />
        <p className="mt-2 text-sm font-semibold text-foreground">Drag &amp; drop files here</p>
        <p className="text-[12px] text-muted-foreground">PDF, PNG, JPG, DWG, DXF · up to 25 MB each</p>
      </div>
    </section>
  );
}

/* ───────── Notes ───────── */

function NotesTab() {
  const sorted = [...NOTES].sort((a, b) => Number(b.pinned) - Number(a.pinned));
  return (
    <section className="rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold text-foreground">Notes</h3>
        <button className="btn-physical inline-flex items-center gap-1.5 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground">
          <Plus className="h-3.5 w-3.5" /> Add note
        </button>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {sorted.map((n) => (
          <div key={n.id} className={`relative rounded-xl border p-4 ${n.pinned ? "border-amber-500/40 bg-amber-50 dark:bg-amber-500/10" : "border-border bg-secondary/30"}`}>
            {n.pinned && <Pin className="absolute top-3 right-3 h-3.5 w-3.5 fill-amber-500 text-amber-600" />}
            <p className="text-[13.5px] leading-relaxed text-foreground/90">{n.body}</p>
            <div className="mt-3 flex items-center gap-2 text-[11px] text-muted-foreground">
              <span className="font-semibold text-foreground">{n.author}</span><span>·</span><span>{n.when}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ───────── Activity ───────── */

function ActivityTab() {
  return (
    <section className="rounded-2xl border border-border bg-card p-5">
      <h3 className="text-sm font-bold text-foreground">Activity log</h3>
      <p className="text-[12.5px] text-muted-foreground">Immutable record of every action on this customer.</p>
      <ul className="mt-4 divide-y divide-border">
        {ACTIVITY.map((a) => (
          <li key={a.id} className="flex items-start gap-3 py-3">
            <ActivityIcon className="mt-1 h-3.5 w-3.5 shrink-0 text-blueprint" />
            <div className="min-w-0 flex-1">
              <p className="text-[13.5px] text-foreground"><span className="font-semibold">{a.who}</span> {a.what}</p>
              <p className="text-[11px] text-muted-foreground">{a.when}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

/* ───────── Right context panel ───────── */

function ContextPanel({ customer, tab }: { customer: Customer; tab: TabId }) {
  return (
    <aside className="hidden xl:block">
      <div className="sticky top-20 space-y-4">
        <section className="rounded-2xl border border-border bg-card p-4">
          <p className="text-[10px] font-bold tracking-[0.22em] text-blueprint uppercase">Today</p>
          <ul className="mt-3 space-y-2.5 text-[13px]">
            <ContextItem icon={<Bell className="h-3.5 w-3.5 text-amber-600" />} title="Reminder" detail="Call Sunita re: QT-2207" />
            <ContextItem icon={<Cake className="h-3.5 w-3.5 text-pink-500" />} title="Customer birthday" detail="Founder · 14 Aug" />
            <ContextItem icon={<IndianRupee className="h-3.5 w-3.5 text-destructive" />} title="Pending payment" detail={`${customer.outstanding} · INV-2041`} />
            <ContextItem icon={<Truck className="h-3.5 w-3.5 text-primary" />} title="Upcoming delivery" detail="SO-3174 · 01 Jul · BlueDart" />
          </ul>
        </section>

        <section className="rounded-2xl border border-border bg-card p-4">
          <p className="text-[10px] font-bold tracking-[0.22em] text-blueprint uppercase">Assigned staff</p>
          <ul className="mt-3 space-y-2">
            {customer.team.map((m) => (
              <li key={m.role} className="flex items-center gap-2.5">
                <div className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-primary">
                  {m.name.split(" ").map((p) => p[0]).slice(0, 2).join("")}
                </div>
                <div className="min-w-0">
                  <div className="truncate text-[12.5px] font-semibold text-foreground">{m.name}</div>
                  <div className="truncate text-[10.5px] text-muted-foreground">{m.role}</div>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-border bg-card p-4">
          <p className="text-[10px] font-bold tracking-[0.22em] text-blueprint uppercase">Quick links</p>
          <ul className="mt-3 space-y-1.5 text-[12.5px]">
            <QuickLink label="View on Google Maps" />
            <QuickLink label="Check GSTIN status" />
            <QuickLink label={`Open ${tab === "workspace" ? "all reports" : `${tab} export`}`} />
            <QuickLink label="Customer statement PDF" />
          </ul>
        </section>
      </div>
    </aside>
  );
}

function ContextItem({ icon, title, detail }: { icon: ReactNode; title: string; detail: string }) {
  return (
    <li className="flex items-start gap-2.5">
      <span className="mt-0.5">{icon}</span>
      <div className="min-w-0">
        <div className="text-[12.5px] font-semibold text-foreground">{title}</div>
        <div className="text-[11px] text-muted-foreground">{detail}</div>
      </div>
    </li>
  );
}

function QuickLink({ label }: { label: string }) {
  return (
    <li>
      <button className="group flex w-full items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left text-foreground/80 hover:bg-secondary hover:text-foreground">
        <span>{label}</span>
        <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
      </button>
    </li>
  );
}

/* ───────── Floating quick actions ───────── */

function FloatingActions() {
  const [open, setOpen] = useState(false);
  const items = [
    { icon: <FileText className="h-4 w-4" />, label: "Quotation" },
    { icon: <Receipt className="h-4 w-4" />, label: "Invoice" },
    { icon: <IndianRupee className="h-4 w-4" />, label: "Payment" },
    { icon: <Package className="h-4 w-4" />, label: "Order" },
    { icon: <ClipboardList className="h-4 w-4" />, label: "Task" },
  ];
  return (
    <div className="fixed right-6 bottom-6 z-30 flex flex-col items-end gap-2">
      <AnimatePresence>
        {open && items.map((it, i) => (
          <motion.button
            key={it.label}
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.9 }}
            transition={{ delay: i * 0.03 }}
            className="btn-physical inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-2 text-xs font-semibold text-foreground shadow-md"
          >
            {it.icon} {it.label}
          </motion.button>
        ))}
      </AnimatePresence>
      <button
        onClick={() => setOpen((o) => !o)}
        className="btn-physical inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg"
        aria-label="Create"
      >
        <Plus className={`h-6 w-6 transition-transform ${open ? "rotate-45" : ""}`} />
      </button>
    </div>
  );
}
