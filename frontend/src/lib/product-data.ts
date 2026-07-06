// Mock data for the Product Workspace — every SKU is an asset with identity.

export interface StockLevels {
  onHand: number;      // physical
  reserved: number;    // committed to open orders
  incoming: number;    // in transit / PO expected
  reorderLevel: number;
  incomingEta?: string; // "Tomorrow", "3 Jul"
}

export interface ProductHealth {
  overall: number;                 // 0..100
  parts: { id: string; label: string; value: number; hint: string }[];
}

export interface SupplierEntry {
  id: string;
  name: string;
  tier: "primary" | "secondary";
  leadTimeDays: number;
  avgPurchasePrice: number;
  lastPurchase: string;
  reliabilityScore: number;
}

export interface PricePoint {
  when: string;           // "Jan", "Feb"...
  purchase: number;
  selling: number;
}

export interface SalesSnapshot {
  unitsSold: number;
  revenue: number;
  marginPct: number;
  velocity: 1 | 2 | 3 | 4 | 5; // stars
}

export interface ProductTimelineEvent {
  id: string;
  when: string;
  kind: "added" | "received" | "priced" | "sold" | "reorder" | "supplier" | "note";
  title: string;
  detail?: string;
}

export interface ProductInsight {
  id: string;
  tone: "warn" | "good" | "info";
  message: string;
}

export interface ProductDoc {
  id: string;
  name: string;
  kind: "spec" | "image" | "certificate" | "hsn" | "other";
  size: string;
  when: string;
}

export interface WarehouseBin {
  warehouse: string;
  location: string;
  qty: number;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: string;
  brand: string;
  unit: string;             // "reams", "pcs", "kg"
  hsn: string;
  gstPct: number;
  currency: string;
  sellingPrice: number;
  purchasePrice: number;
  imageMonogram: string;    // e.g. "A4"
  imageColor: string;       // tailwind swatch bg class
  description: string;
  stock: StockLevels;
  bins: WarehouseBin[];
  health: ProductHealth;
  suppliers: SupplierEntry[];
  priceHistory: PricePoint[];
  sales: SalesSnapshot;
  timeline: ProductTimelineEvent[];
  insights: ProductInsight[];
  docs: ProductDoc[];
  purchases: { id: string; when: string; supplier: string; qty: number; rate: number }[];
  salesRows: { id: string; when: string; customer: string; qty: number; rate: number }[];
  daysCover: number;        // sell-through runway
  createdOn: string;
}

export const PRODUCT: Product = {
  id: "a4-copier-75",
  sku: "PP-A4-75G",
  name: "A4 Copier Paper 75 GSM",
  category: "Paper & Printing",
  brand: "JK Copier",
  unit: "reams",
  hsn: "4802",
  gstPct: 12,
  currency: "₹",
  sellingPrice: 285,
  purchasePrice: 214,
  imageMonogram: "A4",
  imageColor: "bg-gradient-to-br from-sky-100 to-blue-200 text-blue-800",
  description: "Premium 75 GSM white copier paper. 500 sheets per ream. FSC-certified pulp, 96 CIE brightness.",
  stock: {
    onHand: 248,
    reserved: 42,
    incoming: 80,
    reorderLevel: 100,
    incomingEta: "Tomorrow",
  },
  bins: [
    { warehouse: "Main Warehouse", location: "A-2-14", qty: 180 },
    { warehouse: "Main Warehouse", location: "A-2-15", qty: 48 },
    { warehouse: "Retail Counter", location: "R-05", qty: 20 },
  ],
  health: {
    overall: 92,
    parts: [
      { id: "avail", label: "Availability", value: 96, hint: "In stock across all warehouses" },
      { id: "demand", label: "Demand", value: 92, hint: "Selling faster than last quarter" },
      { id: "margin", label: "Profitability", value: 88, hint: "Margin dropped 3% this month" },
      { id: "supplier", label: "Supplier Reliability", value: 94, hint: "2 vendors, both on-time last 6 POs" },
    ],
  },
  suppliers: [
    { id: "s1", name: "Ganesh Paper Mart", tier: "primary", leadTimeDays: 3, avgPurchasePrice: 214, lastPurchase: "28 Jun · 200 reams @ ₹212", reliabilityScore: 96 },
    { id: "s2", name: "Metro Stationery Co.", tier: "secondary", leadTimeDays: 5, avgPurchasePrice: 219, lastPurchase: "14 May · 100 reams @ ₹221", reliabilityScore: 88 },
  ],
  priceHistory: [
    { when: "Jan", purchase: 208, selling: 275 },
    { when: "Feb", purchase: 210, selling: 275 },
    { when: "Mar", purchase: 212, selling: 280 },
    { when: "Apr", purchase: 212, selling: 280 },
    { when: "May", purchase: 216, selling: 285 },
    { when: "Jun", purchase: 214, selling: 285 },
  ],
  sales: { unitsSold: 142, revenue: 42000, marginPct: 28, velocity: 4 },
  timeline: [
    { id: "e1", when: "Today · 10:12 AM", kind: "reorder", title: "Reorder triggered", detail: "Available 206 → below buffer of 250" },
    { id: "e2", when: "Today · 9:45 AM", kind: "sold", title: "Sold 24 reams", detail: "SO-3192 · Vega Auto" },
    { id: "e3", when: "Yesterday · 4:20 PM", kind: "priced", title: "Selling price ₹280 → ₹285", detail: "Priya Sharma · applied to open quotes" },
    { id: "e4", when: "28 Jun · 11:30 AM", kind: "received", title: "GRN-1102 · 200 reams received", detail: "Ganesh Paper Mart · @ ₹212" },
    { id: "e5", when: "14 May", kind: "received", title: "GRN-1064 · 100 reams received", detail: "Metro Stationery · @ ₹221" },
    { id: "e6", when: "02 Jan", kind: "added", title: "Product added to catalog", detail: "By Rakesh Iyer" },
  ],
  insights: [
    { id: "i1", tone: "warn", message: "This product will run out in 6 days at current sell-through." },
    { id: "i2", tone: "good", message: "Highest selling SKU in Paper & Printing this month." },
    { id: "i3", tone: "warn", message: "Margin dropped 3% — purchase price up ₹2 in June." },
    { id: "i4", tone: "good", message: "Ganesh Paper Mart delivered 1 day early on last PO." },
  ],
  docs: [
    { id: "d1", name: "product-spec-sheet.pdf", kind: "spec", size: "220 KB", when: "02 Jan" },
    { id: "d2", name: "a4-ream-hero.jpg", kind: "image", size: "1.1 MB", when: "02 Jan" },
    { id: "d3", name: "FSC-certificate.pdf", kind: "certificate", size: "180 KB", when: "02 Jan" },
    { id: "d4", name: "HSN-4802-ruling.pdf", kind: "hsn", size: "90 KB", when: "02 Jan" },
  ],
  purchases: [
    { id: "po1", when: "28 Jun", supplier: "Ganesh Paper Mart", qty: 200, rate: 212 },
    { id: "po2", when: "14 May", supplier: "Metro Stationery", qty: 100, rate: 221 },
    { id: "po3", when: "22 Apr", supplier: "Ganesh Paper Mart", qty: 150, rate: 212 },
    { id: "po4", when: "18 Mar", supplier: "Ganesh Paper Mart", qty: 200, rate: 210 },
  ],
  salesRows: [
    { id: "so1", when: "Today", customer: "Vega Auto", qty: 24, rate: 285 },
    { id: "so2", when: "Yesterday", customer: "Coastal Pack", qty: 40, rate: 285 },
    { id: "so3", when: "27 Jun", customer: "Sharma Tools", qty: 18, rate: 280 },
    { id: "so4", when: "24 Jun", customer: "ABC Industries", qty: 60, rate: 280 },
  ],
  daysCover: 6,
  createdOn: "02 Jan 2026",
};

export function available(s: StockLevels) {
  return Math.max(0, s.onHand - s.reserved);
}

export function fmtINR(n: number) {
  const abs = Math.abs(n);
  const s = abs.toLocaleString("en-IN", { maximumFractionDigits: 0 });
  return `${n < 0 ? "-" : ""}₹${s}`;
}
