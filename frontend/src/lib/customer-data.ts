// Mock data for the Customer Workspace — ABC Industries and a few others.

export type CustomerStatus = "active" | "dormant" | "watch";

export interface Customer {
  id: string;
  name: string;
  shortName: string;
  logoColor: string; // tailwind color class fragment
  industry: string;
  status: CustomerStatus;
  since: string; // year
  manager: string;
  favorite: boolean;
  gstVerified: boolean;
  gstin: string;
  phone: string;
  email: string;
  website: string;
  billingAddress: string;
  shippingAddress: string;
  // financial
  lifetimeRevenue: string;
  outstanding: string;
  creditLimit: string;
  avgOrderValue: string;
  avgPaymentDays: number;
  lastPayment: { date: string; amount: string };
  // current business
  openQuotations: number;
  openOrders: number;
  productionJobs: number;
  pendingInvoices: number;
  upcomingDeliveries: number;
  // health
  relationshipScore: number;
  insights: { tone: "good" | "warn"; text: string }[];
  // team
  team: { role: string; name: string }[];
  tags: string[];
}

export const CUSTOMERS: Record<string, Customer> = {
  "abc-industries": {
    id: "abc-industries",
    name: "ABC Industries",
    shortName: "AI",
    logoColor: "from-amber-500 to-orange-600",
    industry: "Manufacturing · Fasteners",
    status: "watch",
    since: "2022",
    manager: "Priya Sharma",
    favorite: true,
    gstVerified: true,
    gstin: "27ABCDE1234F1Z5",
    phone: "+91 98200 41122",
    email: "accounts@abcindustries.in",
    website: "abcindustries.in",
    billingAddress: "Plot 14, MIDC Industrial Area, Andheri East, Mumbai 400093",
    shippingAddress: "Warehouse 7, JNPT Road, Navi Mumbai 400707",
    lifetimeRevenue: "₹28.4L",
    outstanding: "₹84,200",
    creditLimit: "₹2.50L",
    avgOrderValue: "₹46,800",
    avgPaymentDays: 11,
    lastPayment: { date: "12 Jun 2026", amount: "₹62,400" },
    openQuotations: 2,
    openOrders: 5,
    productionJobs: 3,
    pendingInvoices: 1,
    upcomingDeliveries: 2,
    relationshipScore: 92,
    insights: [
      { tone: "good", text: "Always pays within 15 days" },
      { tone: "warn", text: "Outstanding invoice due in 3 days" },
      { tone: "good", text: "Purchased 18 times this year" },
      { tone: "warn", text: "Orders typically spike every August" },
    ],
    team: [
      { role: "Account Manager", name: "Priya Sharma" },
      { role: "Sales", name: "Amit Verma" },
      { role: "Support", name: "Rakesh Iyer" },
    ],
    tags: ["VIP", "Wholesale", "Repeat Buyer", "Priority"],
  },
  "vega-auto": {
    id: "vega-auto",
    name: "Vega Auto",
    shortName: "VA",
    logoColor: "from-sky-500 to-indigo-600",
    industry: "Automotive · Components",
    status: "active",
    since: "2023",
    manager: "Amit Verma",
    favorite: false,
    gstVerified: true,
    gstin: "29VEGAA9876K1Z2",
    phone: "+91 98765 11223",
    email: "purchase@vegaauto.com",
    website: "vegaauto.com",
    billingAddress: "12 Hosur Road, Bengaluru 560100",
    shippingAddress: "12 Hosur Road, Bengaluru 560100",
    lifetimeRevenue: "₹14.2L",
    outstanding: "₹0",
    creditLimit: "₹1.50L",
    avgOrderValue: "₹38,400",
    avgPaymentDays: 8,
    lastPayment: { date: "24 Jun 2026", amount: "₹46,800" },
    openQuotations: 1,
    openOrders: 2,
    productionJobs: 1,
    pendingInvoices: 0,
    upcomingDeliveries: 1,
    relationshipScore: 88,
    insights: [
      { tone: "good", text: "No overdue invoices ever" },
      { tone: "good", text: "Average payment cycle: 8 days" },
    ],
    team: [
      { role: "Account Manager", name: "Amit Verma" },
      { role: "Sales", name: "Priya Sharma" },
      { role: "Support", name: "Rakesh Iyer" },
    ],
    tags: ["Repeat Buyer", "Priority"],
  },
};

export type TimelineKind = "payment" | "invoice" | "production" | "quotation" | "contact" | "order" | "note";

export interface TimelineEvent {
  id: string;
  when: string;
  bucket: string; // "Today" | "Yesterday" | "2 Days Ago" ...
  kind: TimelineKind;
  title: string;
  detail?: string;
  value?: string;
  user?: string;
}

export const TIMELINE: TimelineEvent[] = [
  { id: "t1", when: "10:24 AM", bucket: "Today", kind: "payment", title: "Payment received", detail: "UPI · against INV-2041", value: "₹84,000", user: "System" },
  { id: "t2", when: "Yesterday · 4:18 PM", bucket: "Yesterday", kind: "invoice", title: "Invoice generated", detail: "INV-2042 · 240 units · M8 Hex Bolt", value: "₹46,800", user: "Priya Sharma" },
  { id: "t3", when: "2 days ago", bucket: "2 Days Ago", kind: "production", title: "Production started", detail: "JOB-882 · Floor 2 · 240 units", user: "Floor 2 lead" },
  { id: "t4", when: "4 days ago", bucket: "4 Days Ago", kind: "quotation", title: "Quotation approved", detail: "QT-2201 · accepted as-is", value: "₹46,800", user: "Rajesh Mehta" },
  { id: "t5", when: "7 days ago", bucket: "7 Days Ago", kind: "contact", title: "New contact added", detail: "Sunita Rao · Purchase Manager", user: "Amit Verma" },
  { id: "t6", when: "12 days ago", bucket: "Earlier this month", kind: "order", title: "Order confirmed", detail: "#SO-3187 · 5 line items", value: "₹1.12L", user: "Priya Sharma" },
  { id: "t7", when: "21 days ago", bucket: "Earlier this month", kind: "payment", title: "Payment received", detail: "NEFT · against INV-2038", value: "₹62,400", user: "System" },
];

export const ORDERS = [
  { id: "SO-3192", status: "In production", value: "₹46,800", due: "08 Jul", progress: 62, owner: "Priya S." },
  { id: "SO-3187", status: "Confirmed", value: "₹1,12,400", due: "12 Jul", progress: 24, owner: "Amit V." },
  { id: "SO-3174", status: "Awaiting dispatch", value: "₹84,200", due: "01 Jul", progress: 92, owner: "Rakesh I." },
  { id: "SO-3168", status: "Delivered", value: "₹38,400", due: "21 Jun", progress: 100, owner: "Priya S." },
  { id: "SO-3151", status: "Delivered", value: "₹62,400", due: "08 Jun", progress: 100, owner: "Priya S." },
];

export const QUOTATIONS = [
  { id: "QT-2207", stage: "Sent", value: "₹1.28L", title: "240 units · M8 Hex Bolt + 50 HDPE Roll", when: "Sent 2 days ago" },
  { id: "QT-2205", stage: "Viewed", value: "₹62,400", title: "Custom bracket — 50 units", when: "Viewed yesterday" },
  { id: "QT-2202", stage: "Negotiating", value: "₹2.40L", title: "Annual rate contract — fasteners", when: "Counter-offer received" },
  { id: "QT-2199", stage: "Approved", value: "₹46,800", title: "240 units · M8 Hex Bolt", when: "Converted to SO-3192" },
  { id: "QT-2188", stage: "Rejected", value: "₹1.10L", title: "Trial — stainless variant", when: "Rejected on price" },
  { id: "QT-2178", stage: "Draft", value: "₹38,000", title: "Replenishment — quick draft", when: "Saved by Amit" },
] as const;

export const INVOICES = [
  { id: "INV-2042", status: "Pending", amount: "₹46,800", date: "29 Jun 2026", due: "13 Jul" },
  { id: "INV-2041", status: "Overdue", amount: "₹84,200", date: "16 Jun 2026", due: "30 Jun" },
  { id: "INV-2038", status: "Paid", amount: "₹62,400", date: "02 Jun 2026", due: "16 Jun" },
  { id: "INV-2031", status: "Paid", amount: "₹38,400", date: "18 May 2026", due: "01 Jun" },
  { id: "INV-2024", status: "Partial", amount: "₹1,12,400", date: "02 May 2026", due: "16 May" },
];

export const PAYMENTS = [
  { id: "PMT-991", date: "29 Jun 2026", mode: "UPI", ref: "UPI/8821-AB", amount: "₹84,000", invoice: "INV-2041", balance: "₹84,200" },
  { id: "PMT-984", date: "02 Jun 2026", mode: "NEFT", ref: "NEFT/HD-44102", amount: "₹62,400", invoice: "INV-2038", balance: "₹0" },
  { id: "PMT-972", date: "18 May 2026", mode: "Cheque", ref: "CHQ-002241", amount: "₹38,400", invoice: "INV-2031", balance: "₹0" },
  { id: "PMT-961", date: "02 May 2026", mode: "NEFT", ref: "NEFT/HD-43891", amount: "₹56,200", invoice: "INV-2024", balance: "₹56,200" },
];

export const PRODUCTION_JOBS = [
  { id: "JOB-882", stage: "Cutting", progress: 62, assigned: "Floor 2", deadline: "06 Jul", order: "SO-3192" },
  { id: "JOB-879", stage: "Printing", progress: 28, assigned: "Floor 1", deadline: "10 Jul", order: "SO-3187" },
  { id: "JOB-871", stage: "Packing", progress: 88, assigned: "Floor 2", deadline: "01 Jul", order: "SO-3174" },
];

export const DOCUMENT_FOLDERS = [
  { id: "invoices", label: "Invoices", count: 28 },
  { id: "po", label: "Purchase Orders", count: 12 },
  { id: "design", label: "Design Files", count: 7 },
  { id: "photos", label: "Photos", count: 41 },
  { id: "cad", label: "CAD", count: 4 },
  { id: "other", label: "Other", count: 9 },
];

export const NOTES = [
  { id: "n1", pinned: true, author: "Priya Sharma", when: "2 days ago", body: "Sunita prefers WhatsApp confirmations over email. Always cc accounts." },
  { id: "n2", pinned: false, author: "Amit Verma", when: "1 week ago", body: "They're testing a stainless variant — offer 5% on trial run if asked." },
  { id: "n3", pinned: false, author: "Rakesh Iyer", when: "3 weeks ago", body: "Loading dock at JNPT warehouse fits only 14-ft trucks. Brief courier." },
];

export const ACTIVITY = [
  { id: "ac1", who: "Priya Sharma", what: "marked QT-2199 as Approved", when: "4 days ago" },
  { id: "ac2", who: "System", what: "received payment ₹84,000 via UPI", when: "Today · 10:24 AM" },
  { id: "ac3", who: "Amit Verma", what: "added contact Sunita Rao", when: "7 days ago" },
  { id: "ac4", who: "Priya Sharma", what: "raised credit limit to ₹2.50L", when: "14 days ago" },
  { id: "ac5", who: "System", what: "auto-generated INV-2042 from SO-3192", when: "Yesterday · 4:18 PM" },
  { id: "ac6", who: "Rakesh Iyer", what: "uploaded photo · GRN-1102", when: "21 days ago" },
];
