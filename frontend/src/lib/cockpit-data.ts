// Rich mock data for the Business Command Center.
// Designed to feel like a real mid-sized business at 9:42 AM on a Tuesday.

export type Severity = "critical" | "warning" | "info";

export interface AttentionItem {
  id: string;
  severity: Severity;
  module: string;
  title: string;
  detail: string;
  value?: string;
  cta: string;
}

export interface LiveEvent {
  id: string;
  timeAgo: string;
  module: string;
  actor: string;
  action: string;
  target: string;
  amount?: string;
}

export interface QuickAction {
  id: string;
  label: string;
  hint: string;
  shortcut: string;
  module: string;
}

export interface ScheduleItem {
  id: string;
  time: string;
  title: string;
  meta: string;
  kind: "delivery" | "meeting" | "payment" | "production";
}

export interface KPI {
  id: string;
  label: string;
  value: string;
  delta: number; // percent vs yesterday
  unit?: string;
  sparkline: number[];
}

// ── The Compass Score ────────────────────────────────────────────────
// Composite health: Cash 30 / Operations 30 / Inventory 20 / Customer 20
export const COMPASS_SCORE = {
  total: 94,
  status: "Strong" as const,
  delta: +2, // vs last week
  subscores: [
    { id: "cash", label: "Cash", value: 96, weight: 30, hint: "Receivables on track. Runway 8.4 months." },
    { id: "ops", label: "Operations", value: 91, weight: 30, hint: "5 jobs awaiting dispatch. 2 production lines at capacity." },
    { id: "inventory", label: "Inventory", value: 88, weight: 20, hint: "12 SKUs below reorder. No dead stock flagged." },
    { id: "customer", label: "Customer", value: 99, weight: 20, hint: "1 overdue account. 0 escalations this week." },
  ],
};

export const KPIS: KPI[] = [
  {
    id: "revenue",
    label: "Revenue today",
    value: "₹2.42L",
    delta: +12,
    sparkline: [18, 22, 19, 24, 28, 26, 31, 29, 34, 32, 38, 42],
  },
  {
    id: "orders",
    label: "Orders",
    value: "24",
    delta: +4,
    sparkline: [12, 14, 11, 16, 18, 15, 19, 22, 20, 23, 21, 24],
  },
  {
    id: "receivables",
    label: "Receivables due",
    value: "₹1.12L",
    delta: -8,
    sparkline: [22, 21, 23, 22, 20, 19, 18, 17, 16, 15, 14, 11],
  },
  {
    id: "lowstock",
    label: "Low stock",
    value: "12",
    unit: "SKUs",
    delta: +3,
    sparkline: [6, 7, 7, 8, 9, 9, 10, 10, 11, 11, 12, 12],
  },
];

export const ATTENTION: AttentionItem[] = [
  {
    id: "a1",
    severity: "critical",
    module: "Payments",
    title: "ABC Industries payment overdue",
    detail: "Invoice INV-2041 · 14 days past due",
    value: "₹84,200",
    cta: "Send reminder",
  },
  {
    id: "a2",
    severity: "critical",
    module: "Quotations",
    title: "3 quotations expire today",
    detail: "Sharma Tools, Vega Auto, Coastal Pack — combined value ₹3.8L",
    cta: "Review & extend",
  },
  {
    id: "a3",
    severity: "warning",
    module: "Inventory",
    title: "2 products below reorder level",
    detail: "M8 Hex Bolt (47 left · reorder 200), HDPE Roll 1.2m (12 left · reorder 50)",
    cta: "Create PO",
  },
  {
    id: "a4",
    severity: "warning",
    module: "Production",
    title: "5 jobs awaiting dispatch",
    detail: "Ready since yesterday — courier slot unbooked",
    cta: "Book courier",
  },
  {
    id: "a5",
    severity: "info",
    module: "Compliance",
    title: "GSTR-1 filing window opens Friday",
    detail: "Last month: 142 invoices · ₹38.4L taxable",
    cta: "Prepare filing",
  },
];

export const LIVE_EVENTS: LiveEvent[] = [
  { id: "e1", timeAgo: "2m", module: "Orders", actor: "Priya", action: "confirmed order", target: "#SO-3192 · Vega Auto", amount: "₹46,800" },
  { id: "e2", timeAgo: "8m", module: "Payments", actor: "—", action: "received payment", target: "Sharma Tools · UPI", amount: "₹22,400" },
  { id: "e3", timeAgo: "14m", module: "Production", actor: "Floor 2", action: "completed job", target: "JOB-882 · 240 units" },
  { id: "e4", timeAgo: "21m", module: "Inventory", actor: "Rakesh", action: "received stock", target: "GRN-1102 · 18 SKUs" },
  { id: "e5", timeAgo: "37m", module: "Quotations", actor: "Amit", action: "sent quote", target: "QT-2207 · Coastal Pack", amount: "₹1.28L" },
  { id: "e6", timeAgo: "52m", module: "Customers", actor: "System", action: "added customer", target: "Nilkanth Engineering" },
];

export const ACTIONS: QuickAction[] = [
  { id: "q1", label: "New invoice", hint: "From a confirmed order or fresh", shortcut: "N I", module: "Invoices" },
  { id: "q2", label: "New quotation", hint: "Draft and send in under a minute", shortcut: "N Q", module: "Quotations" },
  { id: "q3", label: "Record payment", hint: "Mark a receivable as paid", shortcut: "N P", module: "Payments" },
  { id: "q4", label: "Start production job", hint: "Pull from confirmed orders", shortcut: "N J", module: "Production" },
  { id: "q5", label: "Add product", hint: "Catalog a new SKU", shortcut: "N S", module: "Products" },
];

export const SCHEDULE: ScheduleItem[] = [
  { id: "s1", time: "10:30", title: "Dispatch — Vega Auto", meta: "5 cartons · BlueDart", kind: "delivery" },
  { id: "s2", time: "12:00", title: "Call — Coastal Pack", meta: "Negotiate QT-2207", kind: "meeting" },
  { id: "s3", time: "15:00", title: "Production review", meta: "Floor 1 + Floor 2 leads", kind: "production" },
  { id: "s4", time: "17:30", title: "Payment follow-up", meta: "ABC Industries · ₹84,200", kind: "payment" },
];

// ── Hub architecture ─────────────────────────────────────────────────
// The sidebar shows Hubs, not raw modules. Each hub is a focused workspace
// for one part of the business. Modules live inside their hub.
export const HUBS = [
  { id: "command", label: "Command", hint: "Your morning cockpit" },
  { id: "sales", label: "Sales Hub", hint: "Customers, quotations, orders" },
  { id: "catalog", label: "Catalog Hub", hint: "Products, inventory, suppliers" },
  { id: "operations", label: "Operations Hub", hint: "Production, dispatch" },
  { id: "finance", label: "Finance Hub", hint: "Invoices, payments, expenses" },
  { id: "people", label: "People Hub", hint: "Team, attendance, payroll" },
  { id: "intelligence", label: "Intelligence", hint: "Reports & analytics" },
  { id: "system", label: "System", hint: "Settings" },
] as const;

export type HubId = typeof HUBS[number]["id"];

export const MODULES: readonly {
  slug: string;
  label: string;
  hub: HubId;
}[] = [
  { slug: "cockpit", label: "Cockpit", hub: "command" },
  { slug: "customers", label: "Customers", hub: "sales" },
  { slug: "quotations", label: "Quotations", hub: "sales" },
  { slug: "orders", label: "Orders", hub: "sales" },
  { slug: "products", label: "Products", hub: "catalog" },
  { slug: "inventory", label: "Inventory", hub: "catalog" },
  { slug: "suppliers", label: "Suppliers", hub: "catalog" },
  { slug: "purchase-orders", label: "Purchase Orders", hub: "catalog" },
  { slug: "production", label: "Production", hub: "operations" },
  { slug: "dispatch", label: "Dispatch", hub: "operations" },
  { slug: "invoices", label: "Invoices", hub: "finance" },
  { slug: "payments", label: "Payments", hub: "finance" },
  { slug: "expenses", label: "Expenses", hub: "finance" },
  { slug: "employees", label: "Employees", hub: "people" },
  { slug: "attendance", label: "Attendance", hub: "people" },
  { slug: "payroll", label: "Payroll", hub: "people" },
  { slug: "reports", label: "Reports", hub: "intelligence" },
  { slug: "analytics", label: "Analytics", hub: "intelligence" },
  { slug: "settings", label: "Settings", hub: "system" },
] as const;

