import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  ArrowRight, ChevronRight, Clock, FileText, GitBranch, MessageSquare,
  ShieldCheck, Sparkles, Copy, Send, Download, MoreHorizontal, Pin,
  CheckCircle2, CircleDot, History, Percent, Truck, Paperclip, TrendingUp,
  User, Calendar, Building2,
} from "lucide-react";
import { CockpitShell } from "@/components/cockpit/CockpitShell";
import { ConversionRibbon } from "@/components/quotation/ConversionRibbon";
import {
  QUOTE, QUOTE_STAGES, quoteTotals, itemLineTotal, fmtINR, type QuoteVersion,
} from "@/lib/quotation-data";

type Tab = "items" | "pricing" | "versions" | "messages" | "timeline" | "approval";
const TABS: { id: Tab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "items", label: "Items", icon: FileText },
  { id: "pricing", label: "Pricing", icon: Percent },
  { id: "versions", label: "Version History", icon: GitBranch },
  { id: "messages", label: "Messages", icon: MessageSquare },
  { id: "timeline", label: "Timeline", icon: Clock },
  { id: "approval", label: "Approval", icon: ShieldCheck },
];

export default function QuotationDetail() {
  const { quoteId } = useParams<{ quoteId: string }>();
  const quote = quoteId === "QT-2045" ? QUOTE : null;

  useEffect(() => {
    if (quoteId) {
      document.title = `${quoteId} — Quotation · Compass`;
    } else {
      document.title = "Quotation · Compass";
    }
  }, [quoteId]);

  const totals = quoteTotals(quote ?? QUOTE);
  const [tab, setTab] = useState<Tab>("items");

  if (!quote) {
    return (
      <CockpitShell activeSlug="quotations">
        <div className="p-10 text-center text-muted-foreground">Quotation not found.</div>
      </CockpitShell>
    );
  }

  return (
    <CockpitShell activeSlug="quotations">
      <div className="relative">
        <div className="pointer-events-none absolute inset-0 blueprint-grid" aria-hidden />
        <div className="relative space-y-5 p-6 lg:p-8">
          <Breadcrumbs quoteRef={quote.ref} />
          <Header quote={quote} value={totals.grand} />
          <ConversionRibbon stages={QUOTE_STAGES} current={quote.stage} />

          <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
            <main className="min-w-0 space-y-4">
              <Tabs tab={tab} onChange={setTab} />
              <AnimatePresence mode="wait">
                <motion.div
                  key={tab}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
                >
                  {tab === "items" && <ItemsPanel quote={quote} />}
                  {tab === "pricing" && <PricingPanel quote={quote} />}
                  {tab === "versions" && <VersionsPanel versions={quote.versions} />}
                  {tab === "messages" && <MessagesPanel quote={quote} />}
                  {tab === "timeline" && <TimelinePanel quote={quote} />}
                  {tab === "approval" && <ApprovalPanel quote={quote} />}
                </motion.div>
              </AnimatePresence>
            </main>
            <aside className="space-y-5">
              <ContextCard quote={quote} totals={totals} />
              <NextStepCard />
            </aside>
          </div>
        </div>
      </div>
    </CockpitShell>
  );
}

/* ── Breadcrumbs ─────────────────────────────────────────────────── */
function Breadcrumbs({ quoteRef }: { quoteRef: string }) {
  return (
    <nav className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
      <Link to="/cockpit" className="hover:text-foreground">Cockpit</Link>
      <ChevronRight className="h-3 w-3" />
      <span className="hover:text-foreground">Quotations</span>
      <ChevronRight className="h-3 w-3" />
      <span className="text-foreground">{quoteRef}</span>
    </nav>
  );
}

/* ── Header ──────────────────────────────────────────────────────── */
function Header({ quote, value }: { quote: typeof QUOTE; value: number }) {
  return (
    <header className="relative overflow-hidden rounded-2xl border border-border bg-card p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <p className="text-[10px] font-bold tracking-[0.22em] text-blueprint uppercase">Quotation</p>
            <span className="rounded-full bg-primary/10 px-2 py-0.5 font-mono text-[10px] font-bold text-primary">
              {quote.ref}
            </span>
            <StageChip stage={quote.stage} />
          </div>
          <h1 className="mt-2 truncate text-[26px] font-bold leading-tight tracking-tight text-foreground">
            {quote.title}
          </h1>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
            <Link
              to="/customers/$customerId"
              params={{ customerId: quote.customerId }}
              className="inline-flex items-center gap-1.5 font-semibold text-foreground hover:text-primary"
            >
              <Building2 className="h-3.5 w-3.5" />
              {quote.customerName}
            </Link>
            <span className="inline-flex items-center gap-1.5"><User className="h-3.5 w-3.5" /> {quote.owner}</span>
            <span className="inline-flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" /> Created {quote.createdOn}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <IconBtn label="Duplicate"><Copy className="h-4 w-4" /></IconBtn>
          <IconBtn label="Download PDF"><Download className="h-4 w-4" /></IconBtn>
          <IconBtn label="Pin"><Pin className="h-4 w-4" /></IconBtn>
          <IconBtn label="More"><MoreHorizontal className="h-4 w-4" /></IconBtn>
          <button className="btn-physical inline-flex h-10 items-center gap-1.5 rounded-lg bg-primary px-3.5 text-sm font-semibold text-primary-foreground">
            <Send className="h-4 w-4" /> Send revision
          </button>
        </div>
      </div>

      {/* Vital stats */}
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <VitalStat label="Value" value={fmtINR(value)} accent />
        <VitalStat label="Probability" value={`${quote.probability}%`} sub="Weighted forecast" />
        <VitalStat label="Validity" value={`${quote.validityDays} days`} sub="Expires 04 Jul" warn={quote.validityDays <= 5} />
        <VitalStat label="Version" value={`v${quote.versions.length}`} sub={`${quote.versions.length - 1} revision${quote.versions.length > 2 ? "s" : ""}`} />
      </div>
    </header>
  );
}

function StageChip({ stage }: { stage: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] font-bold tracking-[0.14em] text-amber-700 uppercase">
      <CircleDot className="h-3 w-3" /> {stage}
    </span>
  );
}

function VitalStat({ label, value, sub, accent, warn }: { label: string; value: string; sub?: string; accent?: boolean; warn?: boolean }) {
  return (
    <div className={`rounded-xl border p-3 ${accent ? "border-primary/30 bg-primary/5" : warn ? "border-amber-500/30 bg-amber-500/5" : "border-border bg-secondary/40"}`}>
      <div className="text-[10px] font-bold tracking-[0.2em] text-muted-foreground uppercase">{label}</div>
      <div className={`mt-1 text-xl font-bold tabular-nums tracking-tight ${accent ? "text-primary" : warn ? "text-amber-700" : "text-foreground"}`}>
        {value}
      </div>
      {sub && <div className="text-[11px] text-muted-foreground">{sub}</div>}
    </div>
  );
}

function IconBtn({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <button aria-label={label} className="btn-physical inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-foreground/75 hover:text-foreground">
      {children}
    </button>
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

/* ── Items ───────────────────────────────────────────────────────── */
function ItemsPanel({ quote }: { quote: typeof QUOTE }) {
  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div>
          <div className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">Line Items</div>
          <div className="text-sm font-semibold text-foreground">{quote.items.length} lines · negotiate row by row</div>
        </div>
        <button className="btn-physical inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-sm font-semibold">
          + Add item
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-[10px] font-bold tracking-[0.16em] text-muted-foreground uppercase">
              <th className="px-4 py-2.5 font-bold">Item</th>
              <th className="px-3 py-2.5 text-right font-bold">Qty</th>
              <th className="px-3 py-2.5 text-right font-bold">Rate</th>
              <th className="px-3 py-2.5 text-right font-bold">Disc</th>
              <th className="px-3 py-2.5 text-right font-bold">Tax</th>
              <th className="px-4 py-2.5 text-right font-bold">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {quote.items.map((i) => {
              const line = itemLineTotal(i);
              return (
                <tr key={i.id} className="hover:bg-secondary/40">
                  <td className="px-4 py-3">
                    <div className="font-semibold text-foreground">{i.name}</div>
                    <div className="text-xs text-muted-foreground">
                      <span className="font-mono">{i.sku}</span> · {i.spec}
                    </div>
                  </td>
                  <td className="px-3 py-3 text-right tabular-nums">{i.qty.toLocaleString("en-IN")} <span className="text-xs text-muted-foreground">{i.unit}</span></td>
                  <td className="px-3 py-3 text-right tabular-nums">{fmtINR(i.rate)}</td>
                  <td className="px-3 py-3 text-right tabular-nums text-muted-foreground">{i.discountPct}%</td>
                  <td className="px-3 py-3 text-right tabular-nums text-muted-foreground">{i.taxPct}%</td>
                  <td className="px-4 py-3 text-right font-semibold tabular-nums text-foreground">{fmtINR(line.total)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ── Pricing ─────────────────────────────────────────────────────── */
function PricingPanel({ quote }: { quote: typeof QUOTE }) {
  const t = quoteTotals(quote);
  const rows: [string, string, string?][] = [
    ["Subtotal (after line discounts)", fmtINR(t.subtotal)],
    [`Additional discount (${quote.additionalDiscountPct}%)`, `− ${fmtINR(t.addlDisc)}`, "muted"],
    ["Tax", fmtINR(t.tax)],
    ["Freight", fmtINR(t.freight), quote.messages.some(m => m.body.toLowerCase().includes("freight")) ? "warn" : undefined],
    ["Round-off", fmtINR(t.roundOff), "muted"],
  ];
  return (
    <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
      <div className="rounded-xl border border-border bg-card p-5">
        <div className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">Pricing Ladder</div>
        <p className="mt-1 text-sm text-muted-foreground">How the grand total is built. Adjust any lever and re-quote.</p>
        <div className="mt-4 divide-y divide-border">
          {rows.map(([label, val, hint]) => (
            <div key={label} className="flex items-center justify-between py-3 text-sm">
              <div className={`text-foreground ${hint === "muted" ? "text-muted-foreground" : ""} ${hint === "warn" ? "text-amber-700" : ""}`}>{label}</div>
              <div className="font-semibold tabular-nums text-foreground">{val}</div>
            </div>
          ))}
          <div className="flex items-center justify-between py-4">
            <div className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">Grand Total</div>
            <div className="text-2xl font-bold tabular-nums tracking-tight text-primary">{fmtINR(t.grand)}</div>
          </div>
        </div>
      </div>
      <div className="rounded-xl border border-dashed border-border bg-card/60 p-5">
        <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">
          <Sparkles className="h-3.5 w-3.5" /> Compass suggests
        </div>
        <ul className="mt-3 space-y-3 text-sm">
          <li className="rounded-lg bg-secondary/50 p-3">
            <div className="font-semibold text-foreground">Drop freight → close the deal</div>
            <p className="text-muted-foreground">Sunita explicitly asked. Cost impact: {fmtINR(quote.freight)}. Historic close rate lifts by 12%.</p>
          </li>
          <li className="rounded-lg bg-secondary/50 p-3">
            <div className="font-semibold text-foreground">Lock rate for 30 days</div>
            <p className="text-muted-foreground">ABC's re-orders every 6 weeks. Extending validity locks predictable revenue.</p>
          </li>
        </ul>
      </div>
    </div>
  );
}

/* ── Versions (signature) ────────────────────────────────────────── */
function VersionsPanel({ versions }: { versions: QuoteVersion[] }) {
  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div>
          <div className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">Version History</div>
          <div className="text-sm font-semibold text-foreground">Every revision preserved. Compare or restore in a click.</div>
        </div>
        <div className="flex gap-2">
          <button className="btn-physical inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-card px-3 text-sm font-semibold">
            <History className="h-3.5 w-3.5" /> Compare v2 ↔ v3
          </button>
        </div>
      </div>
      <ol className="relative divide-y divide-border">
        {[...versions].reverse().map((v) => (
          <li key={v.id} className="relative flex gap-4 p-4">
            <div className="flex flex-col items-center">
              <div className={[
                "flex h-9 w-9 items-center justify-center rounded-full text-[11px] font-bold",
                v.current ? "bg-primary text-primary-foreground" : "border border-border bg-secondary text-foreground",
              ].join(" ")}>
                {v.id.toUpperCase()}
              </div>
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-semibold text-foreground">{v.label}</span>
                {v.current && (
                  <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-bold tracking-[0.14em] text-primary uppercase">Current</span>
                )}
                <span className="text-xs text-muted-foreground">{v.when} · {v.author}</span>
              </div>
              <p className="mt-0.5 text-sm text-foreground">{v.summary}</p>
              <ul className="mt-2 space-y-0.5">
                {v.changes.map((c, i) => (
                  <li key={i} className="text-xs text-muted-foreground">– {c}</li>
                ))}
              </ul>
              <div className="mt-2 flex items-center gap-4 text-xs">
                <span className="tabular-nums font-semibold text-foreground">{fmtINR(v.value)}</span>
                <span className="text-muted-foreground">{v.itemCount} items</span>
                <button className="ml-auto text-primary hover:underline">View</button>
                {!v.current && <button className="text-primary hover:underline">Restore</button>}
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ── Messages ────────────────────────────────────────────────────── */
function MessagesPanel({ quote }: { quote: typeof QUOTE }) {
  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="border-b border-border px-4 py-3">
        <div className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">Negotiation Thread</div>
        <div className="text-sm font-semibold text-foreground">Every conversation attached to the deal.</div>
      </div>
      <div className="space-y-4 p-4">
        {quote.messages.map((m) => (
          <div key={m.id} className={`flex ${m.from === "us" ? "justify-end" : "justify-start"}`}>
            <div className={[
              "max-w-[78%] rounded-2xl px-4 py-2.5 text-sm",
              m.from === "us"
                ? "rounded-br-md bg-primary text-primary-foreground"
                : "rounded-bl-md border border-border bg-secondary text-foreground",
            ].join(" ")}>
              <div className={`text-[10px] font-bold tracking-[0.14em] uppercase ${m.from === "us" ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
                {m.who} · {m.when}
              </div>
              <div className="mt-1 leading-relaxed">{m.body}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="border-t border-border p-3">
        <div className="flex items-end gap-2">
          <textarea
            rows={2}
            placeholder="Reply to Sunita…"
            className="min-h-[44px] flex-1 resize-none rounded-lg border border-border bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/30 focus:outline-none"
          />
          <button className="btn-physical inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card">
            <Paperclip className="h-4 w-4" />
          </button>
          <button className="btn-physical inline-flex h-10 items-center gap-1.5 rounded-lg bg-primary px-3.5 text-sm font-semibold text-primary-foreground">
            <Send className="h-4 w-4" /> Send
          </button>
        </div>
      </div>
    </div>
  );
}

/* ── Timeline ────────────────────────────────────────────────────── */
function TimelinePanel({ quote }: { quote: typeof QUOTE }) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">Timeline</div>
      <ol className="relative mt-4 space-y-4 border-l border-dashed border-border pl-6">
        {quote.timeline.map((e) => (
          <li key={e.id} className="relative">
            <span className="absolute -left-[27px] top-1 flex h-3 w-3 items-center justify-center rounded-full border border-border bg-card">
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            </span>
            <div className="text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">{e.when}</div>
            <div className="text-sm font-semibold text-foreground">{e.title}</div>
            {e.detail && <div className="text-xs text-muted-foreground">{e.detail}</div>}
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ── Approval ────────────────────────────────────────────────────── */
function ApprovalPanel({ quote }: { quote: typeof QUOTE }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">Approval Chain</div>
      <div className="mt-1 text-sm text-muted-foreground">All approvers see the same version. No email chains.</div>
      <ol className="mt-4 space-y-2">
        {quote.approvers.map((a, i) => {
          const map = {
            approved: { cls: "border-emerald-500/30 bg-emerald-500/10 text-emerald-700", label: "Approved" },
            pending: { cls: "border-amber-500/30 bg-amber-500/10 text-amber-700", label: "Pending" },
            waiting: { cls: "border-border bg-secondary text-muted-foreground", label: "Waiting" },
          }[a.status];
          return (
            <li key={i} className="flex items-center justify-between rounded-lg border border-border p-3">
              <div className="flex items-center gap-3">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-xs font-bold">
                  {a.name.split(" ").map(n => n[0]).join("").slice(0,2)}
                </span>
                <div>
                  <div className="text-sm font-semibold text-foreground">{a.name}</div>
                  <div className="text-[10px] font-bold tracking-[0.16em] text-muted-foreground uppercase">{a.role}</div>
                </div>
              </div>
              <span className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-bold tracking-[0.14em] uppercase ${map.cls}`}>
                {a.status === "approved" && <CheckCircle2 className="h-3 w-3" />}
                {map.label}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* ── Sidebar cards ───────────────────────────────────────────────── */
function ContextCard({ quote, totals }: { quote: typeof QUOTE; totals: ReturnType<typeof quoteTotals> }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">Deal Context</div>
      <div className="mt-3 space-y-3 text-sm">
        <Row label="Customer" value={
          <Link to="/customers/$customerId" params={{ customerId: quote.customerId }} className="font-semibold text-foreground hover:text-primary">
            {quote.customerName}
          </Link>
        } />
        <Row label="Owner" value={<span className="font-semibold text-foreground">{quote.owner}</span>} />
        <Row label="Value" value={<span className="font-bold tabular-nums text-primary">{fmtINR(totals.grand)}</span>} />
        <Row label="Probability" value={
          <div className="flex items-center gap-1.5"><TrendingUp className="h-3 w-3 text-emerald-600" /><span className="font-semibold tabular-nums text-foreground">{quote.probability}%</span></div>
        } />
        <Row label="Validity" value={<span className="font-semibold text-amber-700">{quote.validityDays} days left</span>} />
      </div>
      <div className="mt-4 rounded-lg border border-dashed border-border bg-secondary/40 p-3">
        <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.16em] text-muted-foreground uppercase">
          <Sparkles className="h-3 w-3 text-blueprint" /> Internal note
        </div>
        <p className="mt-1 text-xs leading-relaxed text-foreground">{quote.notes}</p>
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

function NextStepCard() {
  return (
    <div className="rounded-2xl border border-primary/30 bg-primary/5 p-5">
      <div className="text-[10px] font-bold tracking-[0.22em] text-primary uppercase">Next logical step</div>
      <div className="mt-1.5 text-lg font-bold leading-tight text-foreground">Convert to Order</div>
      <p className="mt-1 text-sm text-muted-foreground">
        Once Rakesh signs off, one click generates SO-3193, opens a production plan, and locks pricing.
      </p>
      <Link
        to="/orders/$orderId"
        params={{ orderId: "SO-3193" }}
        className="btn-physical mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-primary text-sm font-semibold text-primary-foreground"
      >
        <Truck className="h-4 w-4" /> Convert to Order <ArrowRight className="h-4 w-4" />
      </Link>
      <div className="mt-3 flex items-center justify-center gap-1.5 text-[10px] font-bold tracking-[0.16em] text-muted-foreground uppercase">
        <ShieldCheck className="h-3 w-3" /> Waiting on 1 approver
      </div>
    </div>
  );
}
