// Rich mock for the Quotation Workspace — QT-2045 with ABC Industries.

export type QuoteStage = "Draft" | "Sent" | "Viewed" | "Negotiation" | "Approved" | "Converted";
export const QUOTE_STAGES: QuoteStage[] = ["Draft", "Sent", "Viewed", "Negotiation", "Approved", "Converted"];

export interface QuoteItem {
  id: string;
  sku: string;
  name: string;
  spec: string;
  qty: number;
  unit: string;
  rate: number;
  discountPct: number;
  taxPct: number;
}

export interface QuoteVersion {
  id: string; // v1, v2
  label: string;
  when: string;
  author: string;
  summary: string;
  changes: string[];
  value: number;
  itemCount: number;
  current?: boolean;
}

export interface QuoteMessage {
  id: string;
  from: "us" | "them";
  who: string;
  when: string;
  body: string;
}

export interface QuoteTimelineEvent {
  id: string;
  when: string;
  kind: "stage" | "note" | "message" | "version";
  title: string;
  detail?: string;
}

export interface Quotation {
  id: string;
  ref: string;
  customerId: string;
  customerName: string;
  customerShort: string;
  title: string;
  stage: QuoteStage;
  probability: number;
  validityDays: number;
  createdOn: string;
  owner: string;
  currency: string;
  notes: string;
  items: QuoteItem[];
  additionalDiscountPct: number;
  freight: number;
  roundOff: number;
  versions: QuoteVersion[];
  messages: QuoteMessage[];
  timeline: QuoteTimelineEvent[];
  approvers: { role: string; name: string; status: "approved" | "pending" | "waiting" }[];
}

export const QUOTE: Quotation = {
  id: "QT-2045",
  ref: "QT-2045",
  customerId: "abc-industries",
  customerName: "ABC Industries",
  customerShort: "AI",
  title: "Q2 replenishment — 5,000 brochures + fastener refill",
  stage: "Negotiation",
  probability: 85,
  validityDays: 5,
  createdOn: "22 Jun 2026",
  owner: "Priya Sharma",
  currency: "₹",
  notes: "Customer requested a 4% price revision on brochures. Rakesh approved up to 3%.",
  items: [
    { id: "i1", sku: "BR-A4-FC", name: "A4 Full-Color Brochure", spec: "170 GSM · matte lamination · fold", qty: 5000, unit: "pcs", rate: 14, discountPct: 3, taxPct: 18 },
    { id: "i2", sku: "M8-HXB", name: "M8 Hex Bolt", spec: "Stainless 304 · 40mm", qty: 240, unit: "pcs", rate: 22, discountPct: 0, taxPct: 18 },
    { id: "i3", sku: "PKG-HDPE", name: "HDPE Roll", spec: "Industrial packaging · 50m", qty: 50, unit: "rolls", rate: 640, discountPct: 5, taxPct: 12 },
    { id: "i4", sku: "SRV-DSGN", name: "Design revision", spec: "Second-pass artwork + proofing", qty: 1, unit: "lot", rate: 4500, discountPct: 0, taxPct: 18 },
  ],
  additionalDiscountPct: 1.5,
  freight: 1200,
  roundOff: -0.4,
  versions: [
    {
      id: "v1", label: "Version 1", when: "22 Jun · 11:04 AM", author: "Priya Sharma",
      summary: "Initial proposal", changes: ["Created with 3 line items", "List rates, no discount"],
      value: 132400, itemCount: 3,
    },
    {
      id: "v2", label: "Version 2", when: "24 Jun · 3:42 PM", author: "Priya Sharma",
      summary: "Added design revision line", changes: ["+ Design revision ₹4,500", "Freight added ₹1,200"],
      value: 138100, itemCount: 4,
    },
    {
      id: "v3", label: "Version 3", when: "27 Jun · 10:11 AM", author: "Amit Verma",
      summary: "Customer requested lower brochure rate", changes: ["Brochure ₹15 → ₹14", "Discount 0% → 3% on brochures"],
      value: 128000, itemCount: 4, current: true,
    },
  ],
  messages: [
    { id: "m1", from: "them", who: "Sunita Rao · Purchase", when: "27 Jun · 9:48 AM", body: "Priya, the brochure quantity is fine but we'd like to see ₹14 landed. Can you rework?" },
    { id: "m2", from: "us", who: "Priya Sharma", when: "27 Jun · 10:12 AM", body: "Sunita — done. Version 3 sent. ₹14 net with a 3% discount already baked in." },
    { id: "m3", from: "them", who: "Sunita Rao · Purchase", when: "27 Jun · 4:20 PM", body: "Almost there. Can we knock off the freight? Our truck will pick up." },
  ],
  timeline: [
    { id: "e1", when: "22 Jun · 11:04 AM", kind: "stage", title: "Draft created", detail: "Priya Sharma" },
    { id: "e2", when: "22 Jun · 11:31 AM", kind: "stage", title: "Sent to Sunita Rao", detail: "Email · WhatsApp" },
    { id: "e3", when: "23 Jun · 8:12 AM", kind: "stage", title: "Viewed by customer", detail: "Opened 4 times" },
    { id: "e4", when: "24 Jun · 3:42 PM", kind: "version", title: "Version 2 created", detail: "+ Design revision" },
    { id: "e5", when: "27 Jun · 9:48 AM", kind: "message", title: "Customer requested revision", detail: "Sunita Rao" },
    { id: "e6", when: "27 Jun · 10:11 AM", kind: "version", title: "Version 3 created", detail: "Brochure rate revised" },
    { id: "e7", when: "27 Jun · 10:14 AM", kind: "stage", title: "Moved to Negotiation", detail: "Auto — customer replied" },
  ],
  approvers: [
    { role: "Sales Owner", name: "Priya Sharma", status: "approved" },
    { role: "Head of Sales", name: "Rakesh Iyer", status: "pending" },
    { role: "Customer Sign-off", name: "Sunita Rao", status: "waiting" },
  ],
};

export function itemLineTotal(i: QuoteItem) {
  const gross = i.qty * i.rate;
  const net = gross * (1 - i.discountPct / 100);
  const tax = net * (i.taxPct / 100);
  return { gross, net, tax, total: net + tax };
}

export function quoteTotals(q: Quotation) {
  const lines = q.items.map(itemLineTotal);
  const subtotal = lines.reduce((s, l) => s + l.net, 0);
  const tax = lines.reduce((s, l) => s + l.tax, 0);
  const addlDisc = subtotal * (q.additionalDiscountPct / 100);
  const grand = subtotal - addlDisc + tax + q.freight + q.roundOff;
  return { subtotal, tax, addlDisc, freight: q.freight, roundOff: q.roundOff, grand };
}

export function fmtINR(n: number) {
  const abs = Math.abs(n);
  const s = abs.toLocaleString("en-IN", { maximumFractionDigits: 0 });
  return `${n < 0 ? "-" : ""}₹${s}`;
}
