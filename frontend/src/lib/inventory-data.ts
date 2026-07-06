// Inventory Workspace mock — same SKU as the Product Workspace so the two feel wired.

export interface InventoryHealth {
  overall: number;
  status: "Healthy" | "Watch" | "At risk";
  summary: string;
  parts: { id: string; label: string; value: number; hint: string }[];
}

export interface StockBreakdown {
  available: number;
  reserved: number;
  incoming: number;
  damaged: number;
  reorderLevel: number;
  safetyStock: number;
}

export interface FlowNode {
  id: string;
  label: string;
  qty: number;
  hint?: string;
  tone?: "primary" | "warn" | "muted" | "success";
}

export interface MovementEvent {
  id: string;
  bucket: "Today" | "Yesterday" | "Earlier";
  when: string;
  delta: number; // +/- units
  kind: "purchase" | "sale" | "production" | "adjust" | "transfer" | "damage";
  title: string;
  ref?: string;
}

export interface Reservation {
  id: string;
  orderRef: string;
  customer: string;
  qty: number;
  due: string;
  by: string;
}

export interface IncomingPO {
  id: string;
  ref: string;
  supplier: string;
  qty: number;
  eta: string;
  status: "on-track" | "delayed" | "arriving";
  delayDays?: number;
}

export interface OutgoingShip {
  id: string;
  orderRef: string;
  customer: string;
  qty: number;
  shipOn: string;
  status: "queued" | "picking" | "packed" | "shipped";
}

export interface Adjustment {
  id: string;
  when: string;
  delta: number;
  reason: string;
  by: string;
}

export interface InventoryLocation {
  warehouse: string;
  shelf: string;
  qty: number;
  barcode: string;
  lastCount: string;
  responsible: string;
}

export interface InventoryAlert {
  id: string;
  tone: "warn" | "good" | "info";
  message: string;
}

export interface InventoryRecord {
  productId: string;
  sku: string;
  productName: string;
  category: string;
  unit: string;
  imageMonogram: string;
  imageColor: string;
  warehouseLabel: string;
  status: "Healthy" | "Watch" | "At risk";
  health: InventoryHealth;
  breakdown: StockBreakdown;
  flow: FlowNode[];
  movements: MovementEvent[];
  reservations: Reservation[];
  incoming: IncomingPO[];
  outgoing: OutgoingShip[];
  adjustments: Adjustment[];
  locations: InventoryLocation[];
  alerts: InventoryAlert[];
  analytics: {
    consumption30d: number[];
    purchases30d: number[];
    forecastDays: number;    // days until reorder threshold
    velocity: "Fast" | "Steady" | "Slow";
    variance: number;        // last cycle count %
  };
}

export const INVENTORY: InventoryRecord = {
  productId: "a4-copier-75",
  sku: "PP-A4-75G",
  productName: "A4 Copier Paper 75 GSM",
  category: "Paper & Printing",
  unit: "reams",
  imageMonogram: "A4",
  imageColor: "bg-gradient-to-br from-sky-100 to-blue-200 text-blue-800",
  warehouseLabel: "Main Warehouse · Bengaluru",
  status: "Healthy",
  health: {
    overall: 91,
    status: "Healthy",
    summary: "Healthy stock levels. One item approaching reorder threshold.",
    parts: [
      { id: "safety", label: "Stock safety", value: 94, hint: "Above safety stock across all bins" },
      { id: "reservation", label: "Reservation pressure", value: 88, hint: "42 reams committed to open orders" },
      { id: "replenish", label: "Replenishment risk", value: 90, hint: "PO in transit — arrives tomorrow" },
      { id: "quality", label: "Quality", value: 92, hint: "4 reams damaged this cycle · minor" },
    ],
  },
  breakdown: {
    available: 245,
    reserved: 38,
    incoming: 120,
    damaged: 4,
    reorderLevel: 100,
    safetyStock: 80,
  },
  flow: [
    { id: "supplier", label: "Supplier", qty: 200, hint: "Ganesh Paper Mart", tone: "muted" },
    { id: "receiving", label: "Receiving", qty: 120, hint: "In transit", tone: "primary" },
    { id: "warehouse", label: "Warehouse", qty: 245, hint: "3 bins", tone: "success" },
    { id: "reserved", label: "Reserved", qty: 38, hint: "Open orders", tone: "warn" },
    { id: "production", label: "Production", qty: 18, hint: "On Floor 2", tone: "primary" },
    { id: "dispatch", label: "Dispatch", qty: 24, hint: "Ready today", tone: "primary" },
    { id: "customer", label: "Customer", qty: 142, hint: "MTD sell-through", tone: "success" },
  ],
  movements: [
    { id: "m1", bucket: "Today", when: "10:12 AM", delta: -24, kind: "sale", title: "Sold to Vega Auto", ref: "SO-3192" },
    { id: "m2", bucket: "Today", when: "9:40 AM", delta: -18, kind: "production", title: "Issued to Floor 2", ref: "JOB-901" },
    { id: "m3", bucket: "Yesterday", when: "4:20 PM", delta: -25, kind: "sale", title: "Sold to Coastal Pack", ref: "SO-3188" },
    { id: "m4", bucket: "Yesterday", when: "11:30 AM", delta: 200, kind: "purchase", title: "Received from Ganesh Paper Mart", ref: "GRN-1102" },
    { id: "m5", bucket: "Earlier", when: "27 Jun · 2:10 PM", delta: -4, kind: "damage", title: "Damaged in handling", ref: "ADJ-118" },
    { id: "m6", bucket: "Earlier", when: "26 Jun · 3:30 PM", delta: 100, kind: "purchase", title: "Supplier delivery", ref: "GRN-1099" },
  ],
  reservations: [
    { id: "r1", orderRef: "SO-3193", customer: "ABC Industries", qty: 20, due: "Tomorrow", by: "Priya Sharma" },
    { id: "r2", orderRef: "QT-2047", customer: "Sharma Tools", qty: 12, due: "3 Jul", by: "Amit Verma" },
    { id: "r3", orderRef: "SO-3199", customer: "Nilkanth Eng.", qty: 6, due: "5 Jul", by: "Priya Sharma" },
  ],
  incoming: [
    { id: "in1", ref: "PO-8821", supplier: "Ganesh Paper Mart", qty: 120, eta: "Tomorrow · 11 AM", status: "on-track" },
    { id: "in2", ref: "PO-8825", supplier: "Metro Stationery", qty: 60, eta: "5 Jul", status: "delayed", delayDays: 1 },
  ],
  outgoing: [
    { id: "o1", orderRef: "SO-3192", customer: "Vega Auto", qty: 24, shipOn: "Today · 3 PM", status: "packed" },
    { id: "o2", orderRef: "SO-3193", customer: "ABC Industries", qty: 20, shipOn: "3 Jul · 2 PM", status: "picking" },
    { id: "o3", orderRef: "SO-3188", customer: "Coastal Pack", qty: 25, shipOn: "Today · 5 PM", status: "queued" },
  ],
  adjustments: [
    { id: "a1", when: "27 Jun", delta: -4, reason: "Damaged in handling", by: "Warehouse · Mahesh" },
    { id: "a2", when: "12 Jun", delta: +2, reason: "Cycle count correction", by: "Ayesha N." },
  ],
  locations: [
    { warehouse: "Main Warehouse", shelf: "A-2-14", qty: 180, barcode: "890234-A", lastCount: "27 Jun", responsible: "Mahesh K." },
    { warehouse: "Main Warehouse", shelf: "A-2-15", qty: 48, barcode: "890234-B", lastCount: "27 Jun", responsible: "Mahesh K." },
    { warehouse: "Retail Counter", shelf: "R-05", qty: 17, barcode: "890234-R", lastCount: "24 Jun", responsible: "Sneha D." },
  ],
  alerts: [
    { id: "al1", tone: "warn", message: "This stock reaches reorder level in 4 days at current sell-through." },
    { id: "al2", tone: "warn", message: "Metro Stationery delayed previous shipment by 1 day." },
    { id: "al3", tone: "good", message: "Demand increased 18% vs last month." },
    { id: "al4", tone: "good", message: "No stock variance detected in the last cycle count." },
  ],
  analytics: {
    consumption30d: [8, 6, 10, 14, 12, 18, 22, 16, 12, 14, 20, 24, 22, 18, 16, 14, 20, 22, 24, 26, 22, 18, 14, 12, 16, 20, 24, 26, 28, 24],
    purchases30d: [0, 0, 100, 0, 0, 0, 0, 0, 0, 0, 150, 0, 0, 0, 0, 0, 100, 0, 0, 0, 0, 0, 0, 200, 0, 0, 0, 0, 0, 0],
    forecastDays: 6,
    velocity: "Fast",
    variance: 0,
  },
};

export function totalStock(b: StockBreakdown) {
  return b.available + b.reserved + b.damaged;
}
