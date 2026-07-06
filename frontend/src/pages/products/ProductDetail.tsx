import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  Activity, AlertTriangle, ArrowRight, BarChart3, Boxes, CheckCircle2,
  ChevronRight, Copy, Download, FileText, Info, Layers, MoreHorizontal,
  Package, Pin, ShoppingCart, Sparkles, Star, Tag, TrendingUp, Truck,
  Upload, Warehouse,
} from "lucide-react";
import { CockpitShell } from "@/components/cockpit/CockpitShell";
import { StockBar } from "@/components/product/StockBar";
import { PRODUCT, available, fmtINR, type Product } from "@/lib/product-data";

type Tab = "workspace" | "inventory" | "suppliers" | "purchase" | "sales" | "pricing" | "documents" | "activity" | "analytics";
const TABS: { id: Tab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "workspace", label: "Workspace", icon: Package },
  { id: "inventory", label: "Inventory", icon: Warehouse },
  { id: "suppliers", label: "Suppliers", icon: Truck },
  { id: "purchase", label: "Purchase History", icon: ShoppingCart },
  { id: "sales", label: "Sales History", icon: TrendingUp },
  { id: "pricing", label: "Pricing", icon: Tag },
  { id: "documents", label: "Documents", icon: FileText },
  { id: "activity", label: "Activity", icon: Activity },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
];

export default function ProductDetail() {
  const { productId } = useParams<{ productId: string }>();
  const product = productId === "a4-copier-75" ? PRODUCT : null;

  useEffect(() => {
    if (productId) {
      document.title = `${productId} — Product · Compass`;
    } else {
      document.title = "Product · Compass";
    }
  }, [productId]);

  const [tab, setTab] = useState<Tab>("workspace");

  if (!product) {
    return (
      <CockpitShell activeSlug="products">
        <div className="p-10 text-center text-muted-foreground">Product not found.</div>
      </CockpitShell>
    );
  }

  return (
    <CockpitShell activeSlug="products">
      <div className="relative">
        <div className="pointer-events-none absolute inset-0 blueprint-grid" aria-hidden />
        <div className="relative space-y-5 p-6 lg:p-8">
          <Breadcrumbs product={product} />
          <Header product={product} />

          <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
            <main className="min-w-0 space-y-5">
              <div className="grid gap-4 lg:grid-cols-[1.15fr_1fr]">
                <StockBar stock={product.stock} unit={product.unit} />
                <HealthCard product={product} />
              </div>

              <Tabs tab={tab} onChange={setTab} />
              <AnimatePresence mode="wait">
                <motion.div
                  key={tab}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
                >
                  {tab === "workspace" && <WorkspacePanel product={product} />}
                  {tab === "inventory" && <InventoryPanel product={product} />}
                  {tab === "suppliers" && <SuppliersPanel product={product} />}
                  {tab === "purchase" && <PurchasePanel product={product} />}
                  {tab === "sales" && <SalesPanel product={product} />}
                  {tab === "pricing" && <PricingPanel product={product} />}
                  {tab === "documents" && <DocsPanel product={product} />}
                  {tab === "activity" && <ActivityPanel product={product} />}
                  {tab === "analytics" && <AnalyticsPanel product={product} />}
                </motion.div>
              </AnimatePresence>
            </main>
            <aside className="space-y-5">
              <IdentityCard product={product} />
              <InsightsCard product={product} />
              <NextStepCard product={product} />
            </aside>
          </div>
        </div>
      </div>
    </CockpitShell>
  );
}

/* ── Breadcrumbs ─────────────────────────────────────────────────── */
function Breadcrumbs({ product }: { product: Product }) {
  return (
    <nav className="flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">
      <Link to="/cockpit" className="hover:text-foreground">Cockpit</Link>
      <ChevronRight className="h-3 w-3" />
      <span className="hover:text-foreground">Catalog</span>
      <ChevronRight className="h-3 w-3" />
      <span className="hover:text-foreground">Products</span>
      <ChevronRight className="h-3 w-3" />
      <span className="text-foreground">{product.sku}</span>
    </nav>
  );
}

/* ── Header ──────────────────────────────────────────────────────── */
function Header({ product }: { product: Product }) {
  return (
    <header className="relative overflow-hidden rounded-2xl border border-border bg-card p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex min-w-0 flex-1 gap-4">
          <div className={`flex h-20 w-20 shrink-0 items-center justify-center rounded-xl border border-border font-bold tracking-tight ${product.imageColor}`}>
            <span className="text-2xl">{product.imageMonogram}</span>
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <p className="text-[10px] font-bold tracking-[0.22em] text-blueprint uppercase">Product</p>
              <span className="rounded-full bg-primary/10 px-2 py-0.5 font-mono text-[10px] font-bold text-primary">{product.sku}</span>
              <StockChip product={product} />
              <span className="rounded-full border border-border px-2 py-0.5 text-[10px] font-bold tracking-[0.14em] text-muted-foreground uppercase">
                {product.category}
              </span>
            </div>
            <h1 className="mt-2 truncate text-[26px] font-bold leading-tight tracking-tight text-foreground">
              {product.name}
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-muted-foreground line-clamp-2">{product.description}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <IconBtn label="Duplicate"><Copy className="h-4 w-4" /></IconBtn>
          <IconBtn label="Download"><Download className="h-4 w-4" /></IconBtn>
          <IconBtn label="Pin"><Pin className="h-4 w-4" /></IconBtn>
          <IconBtn label="More"><MoreHorizontal className="h-4 w-4" /></IconBtn>
          <button className="btn-physical inline-flex h-10 items-center gap-1.5 rounded-lg bg-primary px-3.5 text-sm font-semibold text-primary-foreground">
            <ShoppingCart className="h-4 w-4" /> Create PO
          </button>
        </div>
      </div>
    </header>
  );
}

function StockChip({ product }: { product: Product }) {
  const avail = available(product.stock);
  const low = avail < product.stock.reorderLevel;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[10px] font-bold tracking-[0.14em] uppercase ${
      low ? "border-amber-500/30 bg-amber-500/10 text-amber-700" : "border-emerald-500/30 bg-emerald-500/10 text-emerald-700"
    }`}>
      {low ? <AlertTriangle className="h-3 w-3" /> : <CheckCircle2 className="h-3 w-3" />}
      {low ? "Below reorder" : "Healthy stock"}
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

/* ── Health ──────────────────────────────────────────────────────── */
function HealthCard({ product }: { product: Product }) {
  const h = product.health;
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="flex items-baseline justify-between">
        <div>
          <div className="text-[10px] font-bold tracking-[0.22em] text-blueprint uppercase">Product Health</div>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-4xl font-bold tabular-nums tracking-tight text-foreground">{h.overall}</span>
            <span className="text-sm font-semibold text-emerald-700">Strong</span>
          </div>
        </div>
        <Sparkles className="h-4 w-4 text-blueprint" />
      </div>
      <ul className="mt-4 space-y-3">
        {h.parts.map((p) => (
          <li key={p.id}>
            <div className="flex items-center justify-between text-[11px] font-semibold">
              <span className="text-foreground">{p.label}</span>
              <span className="tabular-nums text-muted-foreground">{p.value}</span>
            </div>
            <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-secondary">
              <motion.div
                className="h-full bg-primary"
                initial={{ width: 0 }}
                animate={{ width: `${p.value}%` }}
                transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
              />
            </div>
            <div className="mt-0.5 text-[11px] text-muted-foreground">{p.hint}</div>
          </li>
        ))}
      </ul>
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

/* ── Workspace (Sales intel + specs + timeline snippet) ──────────── */
function WorkspacePanel({ product }: { product: Product }) {
  const s = product.sales;
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-4">
        <MiniStat label="Units sold" value={`↑ ${s.unitsSold}`} sub="this month" accent />
        <MiniStat label="Revenue" value={fmtINR(s.revenue)} sub="MTD" />
        <MiniStat label="Margin" value={`${s.marginPct}%`} sub="net after cost" />
        <div className="rounded-xl border border-border bg-card p-3">
          <div className="text-[10px] font-bold tracking-[0.2em] text-muted-foreground uppercase">Velocity</div>
          <div className="mt-1 flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className={`h-4 w-4 ${i < s.velocity ? "fill-amber-400 text-amber-400" : "text-muted-foreground/30"}`} />
            ))}
          </div>
          <div className="text-[11px] text-muted-foreground">Fast moving</div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.15fr_1fr]">
        <div className="rounded-xl border border-border bg-card p-5">
          <div className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">Specifications</div>
          <dl className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
            <Spec k="Brand" v={product.brand} />
            <Spec k="Category" v={product.category} />
            <Spec k="Unit" v={product.unit} />
            <Spec k="HSN" v={product.hsn} />
            <Spec k="GST" v={`${product.gstPct}%`} />
            <Spec k="Reorder level" v={`${product.stock.reorderLevel} ${product.unit}`} />
            <Spec k="Days of cover" v={`${product.daysCover} days`} />
            <Spec k="Added on" v={product.createdOn} />
          </dl>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center justify-between">
            <div className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">Recent movement</div>
            <button className="text-[11px] font-semibold text-primary hover:underline">See all</button>
          </div>
          <ol className="mt-3 space-y-3">
            {product.timeline.slice(0, 4).map((e) => (
              <li key={e.id} className="flex items-start gap-3">
                <TimelineDot kind={e.kind} />
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">{e.when}</div>
                  <div className="text-sm font-semibold text-foreground">{e.title}</div>
                  {e.detail && <div className="text-xs text-muted-foreground">{e.detail}</div>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}

function Spec({ k, v }: { k: string; v: string }) {
  return (
    <>
      <dt className="text-[11px] font-semibold tracking-[0.14em] text-muted-foreground uppercase">{k}</dt>
      <dd className="font-semibold text-foreground">{v}</dd>
    </>
  );
}

function MiniStat({ label, value, sub, accent }: { label: string; value: string; sub?: string; accent?: boolean }) {
  return (
    <div className={`rounded-xl border p-3 ${accent ? "border-primary/30 bg-primary/5" : "border-border bg-card"}`}>
      <div className="text-[10px] font-bold tracking-[0.2em] text-muted-foreground uppercase">{label}</div>
      <div className={`mt-1 text-lg font-bold tabular-nums tracking-tight ${accent ? "text-primary" : "text-foreground"}`}>{value}</div>
      {sub && <div className="text-[11px] text-muted-foreground">{sub}</div>}
    </div>
  );
}

/* ── Inventory ───────────────────────────────────────────────────── */
function InventoryPanel({ product }: { product: Product }) {
  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="border-b border-border px-4 py-3">
        <div className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">Warehouse locations</div>
        <div className="text-sm font-semibold text-foreground">Where every {product.unit.slice(0, -1)} lives right now.</div>
      </div>
      <ul className="divide-y divide-border">
        {product.bins.map((b, i) => (
          <li key={i} className="flex items-center gap-3 px-4 py-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary"><Boxes className="h-4 w-4 text-foreground" /></div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-semibold text-foreground">{b.warehouse}</div>
              <div className="text-xs text-muted-foreground">Bin {b.location}</div>
            </div>
            <div className="tabular-nums text-sm font-semibold text-foreground">
              {b.qty.toLocaleString("en-IN")} <span className="text-xs font-normal text-muted-foreground">{product.unit}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ── Suppliers ───────────────────────────────────────────────────── */
function SuppliersPanel({ product }: { product: Product }) {
  return (
    <div className="space-y-3">
      {product.suppliers.map((s) => (
        <div key={s.id} className="rounded-xl border border-border bg-card p-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-foreground">{s.name}</span>
                <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold tracking-[0.14em] uppercase ${
                  s.tier === "primary" ? "bg-primary/10 text-primary" : "bg-secondary text-muted-foreground"
                }`}>{s.tier}</span>
              </div>
              <div className="mt-2 grid gap-2 text-sm sm:grid-cols-4">
                <Field label="Lead time" value={`${s.leadTimeDays} days`} />
                <Field label="Avg price" value={fmtINR(s.avgPurchasePrice)} />
                <Field label="Last purchase" value={s.lastPurchase} />
                <Field label="Reliability" value={`${s.reliabilityScore}/100`} />
              </div>
            </div>
            <div className="w-full sm:w-40">
              <div className="text-[10px] font-bold tracking-[0.16em] text-muted-foreground uppercase">Reliability</div>
              <div className="mt-1 h-2 overflow-hidden rounded-full bg-secondary">
                <div className="h-full bg-emerald-500" style={{ width: `${s.reliabilityScore}%` }} />
              </div>
            </div>
          </div>
        </div>
      ))}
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

/* ── Purchase / Sales ────────────────────────────────────────────── */
function PurchasePanel({ product }: { product: Product }) {
  return (
    <RowsTable
      title="Purchase History"
      subtitle="What we've paid, over time."
      cols={["When", "Supplier", "Qty", "Rate", "Total"]}
      rows={product.purchases.map((p) => [
        p.when, p.supplier, `${p.qty} ${product.unit}`, fmtINR(p.rate), fmtINR(p.qty * p.rate),
      ])}
    />
  );
}

function SalesPanel({ product }: { product: Product }) {
  return (
    <RowsTable
      title="Sales History"
      subtitle="Who bought this SKU."
      cols={["When", "Customer", "Qty", "Rate", "Total"]}
      rows={product.salesRows.map((r) => [
        r.when, r.customer, `${r.qty} ${product.unit}`, fmtINR(r.rate), fmtINR(r.qty * r.rate),
      ])}
    />
  );
}

function RowsTable({ title, subtitle, cols, rows }: { title: string; subtitle: string; cols: string[]; rows: (string | number)[][] }) {
  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="border-b border-border px-4 py-3">
        <div className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">{title}</div>
        <div className="text-sm font-semibold text-foreground">{subtitle}</div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-[10px] font-bold tracking-[0.16em] text-muted-foreground uppercase">
              {cols.map((c, i) => (
                <th key={c} className={`px-4 py-2.5 font-bold ${i >= 2 ? "text-right" : ""}`}>{c}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {rows.map((r, i) => (
              <tr key={i} className="hover:bg-secondary/40">
                {r.map((c, j) => (
                  <td key={j} className={`px-4 py-3 ${j >= 2 ? "text-right tabular-nums" : ""} ${j === 0 ? "text-muted-foreground" : "text-foreground"} ${j === r.length - 1 ? "font-semibold" : ""}`}>
                    {c}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ── Pricing (mini chart) ────────────────────────────────────────── */
function PricingPanel({ product }: { product: Product }) {
  const w = 560, h = 200, pad = 28;
  const all = product.priceHistory.flatMap((p) => [p.purchase, p.selling]);
  const min = Math.min(...all) - 5;
  const max = Math.max(...all) + 5;
  const scaleX = (i: number) => pad + (i / (product.priceHistory.length - 1)) * (w - pad * 2);
  const scaleY = (v: number) => pad + (1 - (v - min) / (max - min)) * (h - pad * 2);

  const line = (key: "purchase" | "selling") =>
    product.priceHistory.map((p, i) => `${i === 0 ? "M" : "L"}${scaleX(i).toFixed(2)},${scaleY(p[key]).toFixed(2)}`).join(" ");

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-border bg-card p-5">
        <div className="flex items-baseline justify-between">
          <div>
            <div className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">Price Timeline</div>
            <div className="mt-1 text-sm text-muted-foreground">6 months of purchase and selling movement.</div>
          </div>
          <div className="flex gap-4 text-[11px] font-semibold">
            <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-primary" /> Selling</span>
            <span className="inline-flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-amber-500" /> Purchase</span>
          </div>
        </div>
        <div className="mt-4 w-full overflow-x-auto">
          <svg viewBox={`0 0 ${w} ${h}`} className="min-w-[480px]" role="img" aria-label="Price timeline">
            {[0, 0.25, 0.5, 0.75, 1].map((t) => (
              <line key={t} x1={pad} x2={w - pad} y1={pad + t * (h - pad * 2)} y2={pad + t * (h - pad * 2)} stroke="currentColor" className="text-border" strokeWidth={1} />
            ))}
            <path d={line("purchase")} fill="none" stroke="#f59e0b" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
            <path d={line("selling")} fill="none" stroke="#3b82f6" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
            {product.priceHistory.map((p, i) => (
              <g key={i}>
                <circle cx={scaleX(i)} cy={scaleY(p.selling)} r={3} fill="#3b82f6" />
                <circle cx={scaleX(i)} cy={scaleY(p.purchase)} r={3} fill="#f59e0b" />
                <text x={scaleX(i)} y={h - 6} textAnchor="middle" fontSize={10} className="fill-muted-foreground">{p.when}</text>
              </g>
            ))}
          </svg>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <MiniStat label="Current selling" value={fmtINR(product.sellingPrice)} sub={`per ${product.unit.slice(0, -1)}`} accent />
        <MiniStat label="Current purchase" value={fmtINR(product.purchasePrice)} sub="latest cost" />
        <MiniStat label="Margin" value={`${Math.round(((product.sellingPrice - product.purchasePrice) / product.sellingPrice) * 100)}%`} sub={fmtINR(product.sellingPrice - product.purchasePrice)} />
      </div>
    </div>
  );
}

/* ── Docs / Activity / Analytics ─────────────────────────────────── */
function DocsPanel({ product }: { product: Product }) {
  return (
    <div className="rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div>
          <div className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">Documents</div>
          <div className="text-sm font-semibold text-foreground">Specs, certifications, imagery.</div>
        </div>
        <button className="btn-physical inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-3 text-sm font-semibold text-primary-foreground">
          <Upload className="h-3.5 w-3.5" /> Upload
        </button>
      </div>
      <ul className="divide-y divide-border">
        {product.docs.map((d) => (
          <li key={d.id} className="flex items-center gap-3 px-4 py-3 hover:bg-secondary/40">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary"><FileText className="h-4 w-4" /></div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-semibold text-foreground">{d.name}</div>
              <div className="text-xs text-muted-foreground">{d.size} · {d.when} · {d.kind}</div>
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

function ActivityPanel({ product }: { product: Product }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5">
      <div className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">Product Timeline</div>
      <ol className="relative mt-4 space-y-4 border-l border-dashed border-border pl-6">
        {product.timeline.map((e) => (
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

function AnalyticsPanel({ product }: { product: Product }) {
  return (
    <div className="rounded-xl border border-dashed border-border bg-card/60 p-8 text-center">
      <Layers className="mx-auto h-6 w-6 text-blueprint" />
      <div className="mt-2 text-sm font-semibold text-foreground">Analytics arriving next</div>
      <p className="mx-auto mt-1 max-w-md text-xs text-muted-foreground">
        Sales forecast, seasonality curves, customer concentration and ABC classification for {product.name}.
      </p>
    </div>
  );
}

/* ── Timeline dot helper ─────────────────────────────────────────── */
function TimelineDot({ kind }: { kind: string }) {
  const cls = {
    added: "bg-blueprint/10 text-blueprint",
    received: "bg-emerald-500/10 text-emerald-700",
    priced: "bg-primary/10 text-primary",
    sold: "bg-primary/10 text-primary",
    reorder: "bg-amber-500/10 text-amber-700",
    supplier: "bg-secondary text-foreground",
    note: "bg-secondary text-foreground",
  }[kind] ?? "bg-secondary text-foreground";
  return <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${cls}`}>
    <span className="h-1.5 w-1.5 rounded-full bg-current" />
  </span>;
}

/* ── Sidebar cards ───────────────────────────────────────────────── */
function IdentityCard({ product }: { product: Product }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">Identity</div>
      <div className="mt-3 space-y-2 text-sm">
        <Row label="SKU" value={<span className="font-mono font-semibold text-foreground">{product.sku}</span>} />
        <Row label="Brand" value={<span className="font-semibold text-foreground">{product.brand}</span>} />
        <Row label="Selling" value={<span className="font-bold tabular-nums text-primary">{fmtINR(product.sellingPrice)}</span>} />
        <Row label="Cost" value={<span className="font-semibold tabular-nums text-foreground">{fmtINR(product.purchasePrice)}</span>} />
        <Row label="Tax" value={<span className="font-semibold text-foreground">{product.gstPct}% · HSN {product.hsn}</span>} />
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

function InsightsCard({ product }: { product: Product }) {
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center gap-1.5 text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">
        <Sparkles className="h-3 w-3" /> Smart Insights
      </div>
      <ul className="mt-3 space-y-2">
        {product.insights.map((i) => {
          const cls = i.tone === "warn"
            ? "border-amber-500/30 bg-amber-500/5 text-amber-800"
            : i.tone === "good"
            ? "border-emerald-500/30 bg-emerald-500/5 text-emerald-800"
            : "border-border bg-secondary/40 text-foreground";
          const Icon = i.tone === "warn" ? AlertTriangle : i.tone === "good" ? CheckCircle2 : Info;
          return (
            <li key={i.id} className={`flex items-start gap-2 rounded-lg border p-2.5 text-xs ${cls}`}>
              <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              <span className="leading-snug">{i.message}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function NextStepCard({ product }: { product: Product }) {
  const low = available(product.stock) < product.stock.reorderLevel;
  return (
    <div className="rounded-2xl border border-primary/30 bg-primary/5 p-5">
      <div className="text-[10px] font-bold tracking-[0.22em] text-primary uppercase">Next logical step</div>
      <div className="mt-1.5 text-lg font-bold leading-tight text-foreground">
        {low ? "Raise a Purchase Order" : "Restock before the buffer breaks"}
      </div>
      <p className="mt-1 text-sm text-muted-foreground">
        At current sell-through, {product.name} runs out in {product.daysCover} days. Ganesh Paper Mart delivers in 3.
      </p>
      <button className="btn-physical mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-primary text-sm font-semibold text-primary-foreground">
        <ShoppingCart className="h-4 w-4" /> Create PO <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
}
