// Rich mock for the Purchase Order Workspace — PO-2026 to Rajkot Fasteners.
// A PO is a *commitment made by you*. Everything below models the
// procurement lifecycle: send → accept → transit → receive → pay.

export type POStage =
  | "Draft"
  | "Approved"
  | "Sent"
  | "Supplier Accepted"
  | "In Transit"
  | "Partially Received"
  | "Completed";

export const PO_STAGES: POStage[] = [
  "Draft",
  "Approved",
  "Sent",
  "Supplier Accepted",
  "In Transit",
  "Partially Received",
  "Completed",
];

export interface POItem {
  id: string;
  sku: string;
  name: string;
  spec: string;
  qty: number;
  received: number;
  damaged: number;
  unit: string;
  rate: number;
  tax: number; // percent
}

export interface POJourneyStage {
  id: POStage;
  owner: string;
  started?: string;
  completed?: string;
  timeTaken?: string;
  comment?: string;
  files?: number;
}

export interface POTimelineEvent {
  id: string;
  when: string;
  bucket: "Today" | "Yesterday" | "Earlier";
  kind: "stage" | "shipment" | "receipt" | "file" | "message" | "payment" | "system";
  title: string;
  detail?: string;
  actor?: string;
}

export interface PODocument {
  id: string;
  name: string;
  kind: "po" | "invoice" | "challan" | "transport" | "photo" | "quality" | "other";
  size: string;
  when: string;
  by: string;
}

export interface POPayment {
  id: string;
  when: string;
  kind: "advance" | "milestone" | "final";
  status: "paid" | "due" | "overdue";
  amount: number;
  method?: string;
}

export interface PurchaseOrder {
  id: string;
  ref: string;                  // PO-2026
  supplierId: string;
  supplierName: string;
  supplierContact: string;
  supplierReliability: number;  // 0..100
  lastPurchase: string;
  outstandingBalance: number;
  title: string;
  stage: POStage;
  priority: "normal" | "high" | "urgent";
  createdOn: string;
  createdBy: string;
  approvedBy?: string;
  eta: string;
  warehouse: string;
  dock: string;
  receiver: string;
  transporter: string;
  awb: string;
  currency: string;
  value: number;
  tax: number;
  freight: number;
  discount: number;
  items: POItem[];
  journey: POJourneyStage[];
  timeline: POTimelineEvent[];
  documents: PODocument[];
  payments: POPayment[];
  insights: { tone: "good" | "warn"; text: string }[];
  notes: string;
}

export const PURCHASE_ORDER: PurchaseOrder = {
  id: "PO-2026",
  ref: "PO-2026",
  supplierId: "rajkot-fasteners",
  supplierName: "Rajkot Fasteners Pvt Ltd",
  supplierContact: "Kishan Patel · +91 98240 11223",
  supplierReliability: 92,
  lastPurchase: "12 Jun 2026 · ₹1.18L",
  outstandingBalance: 42000,
  title: "Monthly fastener replenishment — hex bolts, washers, HDPE roll",
  stage: "Partially Received",
  priority: "high",
  createdOn: "26 Jun 2026 · 11:12 AM",
  createdBy: "Rakesh Iyer",
  approvedBy: "Anil Mehta",
  eta: "5 Jul 2026",
  warehouse: "Andheri Warehouse · Bay B",
  dock: "Dock 3",
  receiver: "Suresh P.",
  transporter: "VRL Logistics",
  awb: "VRL-88214-2026",
  currency: "₹",
  value: 214800,
  tax: 38664,
  freight: 4200,
  discount: 6000,
  items: [
    { id: "i1", sku: "M8-HXB", name: "M8 Hex Bolt", spec: "Stainless 304 · 40mm", qty: 500, received: 320, damaged: 4, unit: "pcs", rate: 22, tax: 18 },
    { id: "i2", sku: "M8-WSH", name: "M8 Washer", spec: "Stainless · flat", qty: 800, received: 800, damaged: 0, unit: "pcs", rate: 4, tax: 18 },
    { id: "i3", sku: "PKG-HDPE", name: "HDPE Roll", spec: "Industrial · 50m", qty: 60, received: 0, damaged: 0, unit: "rolls", rate: 640, tax: 12 },
    { id: "i4", sku: "M10-HXB", name: "M10 Hex Bolt", spec: "Stainless 304 · 60mm", qty: 300, received: 300, damaged: 2, unit: "pcs", rate: 34, tax: 18 },
  ],
  journey: [
    { id: "Draft", owner: "Rakesh Iyer", started: "26 Jun · 11:12 AM", completed: "26 Jun · 11:38 AM", timeTaken: "26 min", comment: "Drafted from reorder alerts.", files: 1 },
    { id: "Approved", owner: "Anil Mehta", started: "26 Jun · 2:04 PM", completed: "26 Jun · 2:06 PM", timeTaken: "2 min", comment: "Approved within budget.", files: 0 },
    { id: "Sent", owner: "Rakesh Iyer", started: "26 Jun · 2:15 PM", completed: "26 Jun · 2:15 PM", timeTaken: "instant", comment: "Emailed + WhatsApp confirmation.", files: 2 },
    { id: "Supplier Accepted", owner: "Kishan Patel", started: "27 Jun · 9:40 AM", completed: "27 Jun · 9:42 AM", timeTaken: "2 min", comment: "Confirmed dispatch by 3 Jul.", files: 1 },
    { id: "In Transit", owner: "VRL Logistics", started: "3 Jul · 6:20 PM", completed: "4 Jul · 8:10 AM", timeTaken: "14 hr", comment: "AWB VRL-88214-2026.", files: 1 },
    { id: "Partially Received", owner: "Suresh P.", started: "Today · 8:40 AM", comment: "M8 washers & M10 bolts fully received. M8 hex partial. HDPE pending shipment 2.", files: 3 },
    { id: "Completed", owner: "System" },
  ],
  timeline: [
    { id: "t1", when: "8:40 AM", bucket: "Today", kind: "receipt", title: "Receiving started at Dock 3", detail: "Suresh P. · GRN-1108 opened", actor: "Suresh P." },
    { id: "t2", when: "9:12 AM", bucket: "Today", kind: "receipt", title: "320 units of M8 Hex Bolt received", detail: "4 units flagged damaged (bent thread)", actor: "Suresh P." },
    { id: "t3", when: "9:45 AM", bucket: "Today", kind: "receipt", title: "Inventory updated for M8 Washer + M10 Hex Bolt", detail: "1,100 units · Andheri Warehouse Bay B", actor: "System" },
    { id: "t4", when: "10:10 AM", bucket: "Today", kind: "file", title: "Transport receipt uploaded", detail: "vrl-lr-88214.pdf · 480 KB", actor: "Suresh P." },
    { id: "t5", when: "6:20 PM", bucket: "Yesterday", kind: "shipment", title: "Shipment dispatched", detail: "VRL Logistics · AWB VRL-88214-2026", actor: "Kishan Patel" },
    { id: "t6", when: "9:42 AM", bucket: "Earlier", kind: "stage", title: "Supplier accepted PO", detail: "Confirmed dispatch by 3 Jul", actor: "Kishan Patel" },
    { id: "t7", when: "2:15 PM", bucket: "Earlier", kind: "stage", title: "PO sent to supplier", detail: "Email + WhatsApp", actor: "Rakesh Iyer" },
    { id: "t8", when: "11:38 AM", bucket: "Earlier", kind: "stage", title: "PO created", detail: "From low-stock alerts", actor: "Rakesh Iyer" },
  ],
  documents: [
    { id: "d1", name: "PO-2026.pdf", kind: "po", size: "180 KB", when: "26 Jun · 2:15 PM", by: "System" },
    { id: "d2", name: "supplier-invoice-RF-8821.pdf", kind: "invoice", size: "260 KB", when: "3 Jul · 6:24 PM", by: "Kishan Patel" },
    { id: "d3", name: "delivery-challan-4421.pdf", kind: "challan", size: "140 KB", when: "3 Jul · 6:22 PM", by: "Kishan Patel" },
    { id: "d4", name: "vrl-lr-88214.pdf", kind: "transport", size: "480 KB", when: "Today · 10:10 AM", by: "Suresh P." },
    { id: "d5", name: "receiving-dock-photo-01.jpg", kind: "photo", size: "1.8 MB", when: "Today · 9:14 AM", by: "Suresh P." },
  ],
  payments: [
    { id: "pay1", when: "26 Jun · 4:20 PM", kind: "advance", status: "paid", amount: 60000, method: "RTGS" },
    { id: "pay2", when: "On receipt", kind: "milestone", status: "due", amount: 112800 },
    { id: "pay3", when: "Net 30 after receipt", kind: "final", status: "due", amount: 42000 },
  ],
  insights: [
    { tone: "good", text: "Supplier usually delivers within 4 days. This shipment is on pace." },
    { tone: "warn", text: "HDPE Roll is still pending — expected in shipment 2 by 5 Jul." },
    { tone: "warn", text: "Unit rate for M8 Hex Bolt increased 8% compared to last PO." },
    { tone: "good", text: "No quality issues reported in the previous 10 deliveries." },
  ],
  notes: "Second shipment (HDPE Roll · 60 rolls) expected 5 Jul morning. Confirm with Kishan by EOD.",
};

export function fmtINR(n: number) {
  const abs = Math.abs(n);
  const s = abs.toLocaleString("en-IN", { maximumFractionDigits: 0 });
  return `${n < 0 ? "-" : ""}₹${s}`;
}

export function poTotals(po: PurchaseOrder) {
  const ordered = po.items.reduce((s, i) => s + i.qty, 0);
  const received = po.items.reduce((s, i) => s + i.received, 0);
  const damaged = po.items.reduce((s, i) => s + i.damaged, 0);
  const pending = ordered - received;
  return { ordered, received, damaged, pending, pct: Math.round((received / ordered) * 100) };
}
