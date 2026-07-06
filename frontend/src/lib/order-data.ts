// Rich mock for the Order Workspace — SO-3193 with ABC Industries.
// An order is a *living* object: assignment, machines, timings, risk.

export type OrderStage =
  | "Quotation"
  | "Approved"
  | "Production"
  | "Quality Check"
  | "Packed"
  | "Dispatch"
  | "Delivered";

export const ORDER_STAGES: OrderStage[] = [
  "Quotation",
  "Approved",
  "Production",
  "Quality Check",
  "Packed",
  "Dispatch",
  "Delivered",
];

export interface OrderItem {
  id: string;
  sku: string;
  name: string;
  spec: string;
  qty: number;
  unit: string;
  rate: number;
  produced: number; // units already produced
}

export interface JourneyStage {
  id: OrderStage;
  owner: string;
  started?: string;
  completed?: string;
  timeTaken?: string;
  comment?: string;
  files?: number;
}

export interface OrderTimelineEvent {
  id: string;
  when: string;             // display time e.g. "9:15 AM"
  bucket: "Today" | "Yesterday" | "Earlier";
  kind: "stage" | "assign" | "production" | "file" | "message" | "system";
  title: string;
  detail?: string;
  actor?: string;
}

export interface ProductionJob {
  id: string;
  itemSku: string;
  machine: string;
  floor: string;
  operator: string;
  progress: number;     // 0..100
  deadline: string;
  status: "queued" | "running" | "paused" | "done";
}

export interface OrderFile {
  id: string;
  name: string;
  kind: "design" | "cad" | "image" | "approval" | "invoice" | "other";
  size: string;
  when: string;
  by: string;
}

export interface PaymentRecord {
  id: string;
  when: string;
  kind: "advance" | "milestone" | "final";
  status: "received" | "due" | "overdue";
  amount: number;
  method?: string;
}

export interface OrderTask {
  id: string;
  title: string;
  when: string;
  who: string;
  done?: boolean;
}

export interface Order {
  id: string;
  ref: string;                 // SO-3193
  fromQuoteId: string;         // QT-2045
  customerId: string;
  customerName: string;
  title: string;
  stage: OrderStage;
  createdOn: string;           // "28 Jun 2026 · 9:20 AM"
  dueOn: string;               // "3 Jul 2026"
  dispatchOn: string;
  deliveryOn: string;
  owner: string;               // Sales owner
  productionManager: string;
  assigned: { name: string; role: string }[];
  currency: string;
  value: number;
  marginPct: number;
  riskLevel: "low" | "medium" | "high";
  riskReason: string;
  items: OrderItem[];
  journey: JourneyStage[];
  timeline: OrderTimelineEvent[];
  production: ProductionJob[];
  files: OrderFile[];
  payments: PaymentRecord[];
  tasks: OrderTask[];
  courier: { partner: string; slot: string; awb?: string };
  notes: string;
}

export const ORDER: Order = {
  id: "SO-3193",
  ref: "SO-3193",
  fromQuoteId: "QT-2045",
  customerId: "abc-industries",
  customerName: "ABC Industries",
  title: "Q2 replenishment — 5,000 brochures + fastener refill",
  stage: "Production",
  createdOn: "28 Jun 2026 · 9:20 AM",
  dueOn: "3 Jul 2026",
  dispatchOn: "3 Jul 2026 · 2:00 PM",
  deliveryOn: "4 Jul 2026",
  owner: "Priya Sharma",
  productionManager: "Rakesh Iyer",
  assigned: [
    { name: "Priya Sharma", role: "Sales Owner" },
    { name: "Rakesh Iyer", role: "Production Manager" },
    { name: "Mahesh K.", role: "Floor 2 Lead" },
    { name: "Ayesha N.", role: "QC" },
  ],
  currency: "₹",
  value: 128000,
  marginPct: 22.4,
  riskLevel: "high",
  riskReason: "Deadline in 6 hours. Printing job is only 42% complete.",
  items: [
    { id: "i1", sku: "BR-A4-FC", name: "A4 Full-Color Brochure", spec: "170 GSM · matte lamination", qty: 5000, unit: "pcs", rate: 14, produced: 2100 },
    { id: "i2", sku: "M8-HXB", name: "M8 Hex Bolt", spec: "Stainless 304 · 40mm", qty: 240, unit: "pcs", rate: 22, produced: 240 },
    { id: "i3", sku: "PKG-HDPE", name: "HDPE Roll", spec: "Industrial · 50m", qty: 50, unit: "rolls", rate: 640, produced: 50 },
    { id: "i4", sku: "SRV-DSGN", name: "Design revision", spec: "Second-pass artwork", qty: 1, unit: "lot", rate: 4500, produced: 1 },
  ],
  journey: [
    { id: "Quotation", owner: "Priya Sharma", started: "22 Jun · 11:04 AM", completed: "27 Jun · 10:11 AM", timeTaken: "5 days", comment: "3 versions negotiated. Freight waived.", files: 3 },
    { id: "Approved", owner: "Sunita Rao", started: "28 Jun · 9:15 AM", completed: "28 Jun · 9:20 AM", timeTaken: "5 min", comment: "Approved on WhatsApp with PO #ABC-4421.", files: 1 },
    { id: "Production", owner: "Rakesh Iyer", started: "28 Jun · 9:40 AM", comment: "Assigned to Floor 2 · Heidelberg Press 3.", files: 4 },
    { id: "Quality Check", owner: "Ayesha N." },
    { id: "Packed", owner: "Warehouse" },
    { id: "Dispatch", owner: "BlueDart" },
    { id: "Delivered", owner: "Customer" },
  ],
  timeline: [
    { id: "t1", when: "9:15 AM", bucket: "Today", kind: "stage", title: "Customer Approved", detail: "Sunita Rao · WhatsApp + PO", actor: "Sunita Rao" },
    { id: "t2", when: "9:20 AM", bucket: "Today", kind: "stage", title: "Order Created", detail: "Auto — converted from QT-2045", actor: "System" },
    { id: "t3", when: "9:40 AM", bucket: "Today", kind: "assign", title: "Assigned to Floor 2", detail: "Rakesh Iyer → Mahesh K.", actor: "Rakesh Iyer" },
    { id: "t4", when: "10:15 AM", bucket: "Today", kind: "production", title: "Printing Started", detail: "Heidelberg Press 3 · Job JOB-901", actor: "Mahesh K." },
    { id: "t5", when: "12:40 PM", bucket: "Today", kind: "production", title: "Packing Completed for HDPE roll", detail: "50 rolls · shrink-wrapped", actor: "Warehouse" },
    { id: "t6", when: "1:10 PM", bucket: "Today", kind: "file", title: "Design proof re-uploaded", detail: "brochure-final-v3.pdf · 2.4 MB", actor: "Priya Sharma" },
    { id: "t7", when: "1:32 PM", bucket: "Today", kind: "message", title: "Customer nudge", detail: "\"Any chance we get it a day early?\"", actor: "Sunita Rao" },
    { id: "t8", when: "5:42 PM", bucket: "Yesterday", kind: "system", title: "Advance received", detail: "₹40,000 · UPI · Ref UP7742", actor: "Bank" },
  ],
  production: [
    { id: "p1", itemSku: "BR-A4-FC", machine: "Heidelberg Press 3", floor: "Floor 2", operator: "Mahesh K.", progress: 42, deadline: "3 Jul · 10 AM", status: "running" },
    { id: "p2", itemSku: "M8-HXB", machine: "—", floor: "Warehouse", operator: "Suresh P.", progress: 100, deadline: "Ready", status: "done" },
    { id: "p3", itemSku: "PKG-HDPE", machine: "Roll cutter A", floor: "Floor 1", operator: "Anita G.", progress: 100, deadline: "Ready", status: "done" },
  ],
  files: [
    { id: "f1", name: "brochure-final-v3.pdf", kind: "design", size: "2.4 MB", when: "Today · 1:10 PM", by: "Priya Sharma" },
    { id: "f2", name: "artwork-cutlines.ai", kind: "cad", size: "8.1 MB", when: "27 Jun", by: "Priya Sharma" },
    { id: "f3", name: "customer-approval.png", kind: "approval", size: "310 KB", when: "Today · 9:15 AM", by: "Sunita Rao" },
    { id: "f4", name: "press-proof-01.jpg", kind: "image", size: "1.1 MB", when: "Today · 11:02 AM", by: "Mahesh K." },
    { id: "f5", name: "INV-2118-draft.pdf", kind: "invoice", size: "180 KB", when: "Today · 9:22 AM", by: "System" },
  ],
  payments: [
    { id: "pay1", when: "Yesterday · 5:42 PM", kind: "advance", status: "received", amount: 40000, method: "UPI" },
    { id: "pay2", when: "On dispatch", kind: "milestone", status: "due", amount: 44000 },
    { id: "pay3", when: "Net 15 after delivery", kind: "final", status: "due", amount: 44000 },
  ],
  tasks: [
    { id: "task1", title: "Confirm ink batch for brochure", when: "By 3 PM", who: "Mahesh K." },
    { id: "task2", title: "Book BlueDart pickup slot", when: "Before 5 PM", who: "Priya Sharma" },
    { id: "task3", title: "Call Sunita — early delivery ask", when: "Today", who: "Priya Sharma" },
    { id: "task4", title: "Advance receipt sent", when: "Yesterday", who: "System", done: true },
  ],
  courier: { partner: "BlueDart", slot: "3 Jul · 3:30 PM pickup", awb: undefined },
  notes: "Customer wants early delivery. Rakesh: push brochure job to overnight shift if press frees up by 8 PM.",
};

export function orderProgress(o: Order): number {
  const idx = ORDER_STAGES.indexOf(o.stage);
  return Math.round(((idx + 1) / ORDER_STAGES.length) * 100);
}

export function fmtINR(n: number) {
  const abs = Math.abs(n);
  const s = abs.toLocaleString("en-IN", { maximumFractionDigits: 0 });
  return `${n < 0 ? "-" : ""}₹${s}`;
}
