// Production Workspace — the digital factory floor.
// Rich mock so the board feels like a real print/fabrication shop mid-shift.

export type Stage =
  | "Design"
  | "Approved"
  | "Printing"
  | "Cutting"
  | "Lamination"
  | "Packing"
  | "Dispatch"
  | "Completed";

export const STAGES: Stage[] = [
  "Design", "Approved", "Printing", "Cutting", "Lamination", "Packing", "Dispatch", "Completed",
];

export type Priority = "Low" | "Normal" | "High" | "Urgent";

export interface Job {
  id: string;         // JOB-2042
  orderRef: string;   // SO-3193
  customer: string;
  product: string;
  quantity: number;
  paper?: string;
  notes?: string;
  files: number;
  stage: Stage;
  priority: Priority;
  progress: number;   // 0..100
  operator: string;
  machine: string;
  deadline: string;   // "Today 5pm"
  eta: string;        // "Today 3:20 pm"
  startedAt?: string;
  value: number;      // INR
  delayed?: boolean;
}

export interface Machine {
  id: string;
  name: string;
  status: "Running" | "Idle" | "Offline" | "Maintenance";
  utilization: number;
  currentJob?: string;
  operator?: string;
  timeLeftMin?: number;
}

export interface Operator {
  id: string;
  name: string;
  initials: string;
  currentJob?: string;
  efficiency: number;
  hoursWorked: number;
  onBreak?: boolean;
  available?: boolean;
}

export interface TimelineEvent {
  id: string;
  time: string;
  title: string;
  detail: string;
  kind: "start" | "progress" | "complete" | "move" | "quality" | "issue";
  job?: string;
}

export interface QualityCheck {
  id: string;
  job: string;
  status: "Passed" | "Rejected" | "Rework";
  inspector: string;
  time: string;
  comment: string;
}

export interface DispatchQueueItem {
  id: string;
  job: string;
  customer: string;
  courier: string;
  pickup: string;
  invoice: string;
  tracking?: string;
}

export interface Insight {
  id: string;
  kind: "warn" | "ok";
  text: string;
}

export const PRODUCTION_SCORE = {
  value: 94,
  status: "Healthy",
  checks: [
    { ok: true, label: "Machines online" },
    { ok: true, label: "Material available" },
    { ok: false, label: "2 jobs delayed" },
    { ok: true, label: "No machine errors" },
  ],
};

export const FACTORY_OVERVIEW = {
  jobsToday: 18,
  completed: 6,
  running: 7,
  waiting: 3,
  delayed: 2,
  machineUtilization: 78,
  avgCompletionMin: 46,
  qualityScore: 97,
  revenueToday: "₹2.42L",
};

export const JOBS: Job[] = [
  { id: "JOB-2038", orderRef: "SO-3182", customer: "Coastal Pack", product: "Corrugated Boxes", quantity: 2400, paper: "5-ply Kraft", files: 2, stage: "Design", priority: "Normal", progress: 25, operator: "Meera", machine: "Design Bay", deadline: "Fri 6pm", eta: "Thu 2pm", value: 68400 },
  { id: "JOB-2039", orderRef: "SO-3184", customer: "Sharma Tools", product: "Product Catalogue", quantity: 500, paper: "170gsm Art", files: 4, stage: "Design", priority: "Low", progress: 10, operator: "Meera", machine: "Design Bay", deadline: "Mon 6pm", eta: "Sat 5pm", value: 42200 },
  { id: "JOB-2040", orderRef: "SO-3188", customer: "Vega Auto", product: "Brochures A4", quantity: 1200, paper: "130gsm Gloss", files: 3, stage: "Approved", priority: "Normal", progress: 40, operator: "Anita", machine: "Queue", deadline: "Wed 6pm", eta: "Wed 11am", value: 38900 },
  { id: "JOB-2041", orderRef: "SO-3190", customer: "Nilkanth Engg.", product: "Sticker Rolls", quantity: 8000, paper: "PP Vinyl", files: 1, stage: "Approved", priority: "High", progress: 45, operator: "Anita", machine: "Queue", deadline: "Today 8pm", eta: "Today 6pm", value: 54200 },
  { id: "JOB-2042", orderRef: "SO-3193", customer: "ABC Industries", product: "Business Cards", quantity: 5000, paper: "300gsm Matt", notes: "Spot UV on logo. Rounded corners.", files: 3, stage: "Printing", priority: "High", progress: 82, operator: "Rahul", machine: "Printer 2", deadline: "Today 5pm", eta: "Today 3:20pm", startedAt: "09:00", value: 46800 },
  { id: "JOB-2043", orderRef: "SO-3195", customer: "Coastal Pack", product: "Product Labels", quantity: 12000, paper: "80gsm Chromo", files: 2, stage: "Printing", priority: "Normal", progress: 55, operator: "Kunal", machine: "Printer 1", deadline: "Tomorrow 2pm", eta: "Today 7pm", value: 61200 },
  { id: "JOB-2044", orderRef: "SO-3178", customer: "Sharma Tools", product: "Flyer Batch", quantity: 3000, paper: "150gsm Art", files: 1, stage: "Cutting", priority: "Normal", progress: 68, operator: "Vikas", machine: "Cutter A", deadline: "Today 6pm", eta: "Today 4pm", value: 22400 },
  { id: "JOB-2045", orderRef: "SO-3181", customer: "Nilkanth Engg.", product: "Invoice Books", quantity: 250, paper: "70gsm Maplitho", files: 1, stage: "Cutting", priority: "Low", progress: 40, operator: "Vikas", machine: "Cutter A", deadline: "Fri 2pm", eta: "Thu 5pm", value: 18600 },
  { id: "JOB-2046", orderRef: "SO-3175", customer: "Vega Auto", product: "Product Boxes", quantity: 800, paper: "300gsm SBS", files: 2, stage: "Lamination", priority: "High", progress: 72, operator: "Sonia", machine: "Laminator", deadline: "Today 7pm", eta: "Today 6pm", value: 96200 },
  { id: "JOB-2047", orderRef: "SO-3170", customer: "Coastal Pack", product: "Book Covers", quantity: 600, paper: "250gsm Art", files: 1, stage: "Packing", priority: "Normal", progress: 88, operator: "Prakash", machine: "Pack Station 1", deadline: "Today 6pm", eta: "Today 3pm", value: 34200 },
  { id: "JOB-2048", orderRef: "SO-3168", customer: "Sharma Tools", product: "Calendar 2027", quantity: 1500, paper: "300gsm Matt", files: 5, stage: "Packing", priority: "Urgent", progress: 60, operator: "Prakash", machine: "Pack Station 2", deadline: "Today 4pm", eta: "Today 5:10pm", value: 88400, delayed: true },
  { id: "JOB-2049", orderRef: "SO-3162", customer: "ABC Industries", product: "Notepads", quantity: 400, paper: "80gsm Bond", files: 1, stage: "Packing", priority: "Normal", progress: 95, operator: "Prakash", machine: "Pack Station 1", deadline: "Today 5pm", eta: "Today 2:30pm", value: 12800 },
  { id: "JOB-2050", orderRef: "SO-3155", customer: "Vega Auto", product: "Marketing Kit", quantity: 300, paper: "Mixed", files: 6, stage: "Dispatch", priority: "High", progress: 100, operator: "Rakesh", machine: "Loading Bay", deadline: "Today 3pm", eta: "Today 2pm", value: 128400 },
  { id: "JOB-2051", orderRef: "SO-3150", customer: "Nilkanth Engg.", product: "Signboards", quantity: 12, paper: "Sunboard", files: 2, stage: "Dispatch", priority: "Urgent", progress: 100, operator: "Rakesh", machine: "Loading Bay", deadline: "Today 12pm", eta: "Today 1pm", value: 46200, delayed: true },
  { id: "JOB-2052", orderRef: "SO-3145", customer: "Coastal Pack", product: "Box Samples", quantity: 20, paper: "SBS", files: 1, stage: "Completed", priority: "Low", progress: 100, operator: "Sonia", machine: "—", deadline: "Yesterday", eta: "Delivered", value: 4200 },
  { id: "JOB-2053", orderRef: "SO-3141", customer: "Sharma Tools", product: "Letterheads", quantity: 2000, paper: "100gsm Bond", files: 1, stage: "Completed", priority: "Normal", progress: 100, operator: "Kunal", machine: "—", deadline: "Today 11am", eta: "Delivered 10:20am", value: 18400 },
];

export const MACHINES: Machine[] = [
  { id: "m1", name: "Printer 1", status: "Running", utilization: 82, currentJob: "JOB-2043", operator: "Kunal", timeLeftMin: 48 },
  { id: "m2", name: "Printer 2", status: "Running", utilization: 65, currentJob: "JOB-2042", operator: "Rahul", timeLeftMin: 32 },
  { id: "m3", name: "Cutter A", status: "Running", utilization: 71, currentJob: "JOB-2044", operator: "Vikas", timeLeftMin: 22 },
  { id: "m4", name: "Cutter B", status: "Idle", utilization: 0 },
  { id: "m5", name: "Laminator", status: "Running", utilization: 74, currentJob: "JOB-2046", operator: "Sonia", timeLeftMin: 40 },
  { id: "m6", name: "Pack Station 1", status: "Running", utilization: 90, currentJob: "JOB-2047", operator: "Prakash", timeLeftMin: 12 },
  { id: "m7", name: "Pack Station 2", status: "Running", utilization: 88, currentJob: "JOB-2048", operator: "Prakash", timeLeftMin: 65 },
  { id: "m8", name: "Digital Press", status: "Maintenance", utilization: 0 },
  { id: "m9", name: "Screen Printer", status: "Offline", utilization: 0 },
];

export const OPERATORS: Operator[] = [
  { id: "o1", name: "Rahul Sharma", initials: "RS", currentJob: "JOB-2042", efficiency: 94, hoursWorked: 5.2 },
  { id: "o2", name: "Kunal Verma", initials: "KV", currentJob: "JOB-2043", efficiency: 88, hoursWorked: 4.8 },
  { id: "o3", name: "Vikas Rao", initials: "VR", currentJob: "JOB-2044", efficiency: 91, hoursWorked: 5.6 },
  { id: "o4", name: "Sonia Patil", initials: "SP", currentJob: "JOB-2046", efficiency: 96, hoursWorked: 4.4 },
  { id: "o5", name: "Prakash Iyer", initials: "PI", currentJob: "JOB-2047", efficiency: 92, hoursWorked: 6.0 },
  { id: "o6", name: "Anita Desai", initials: "AD", currentJob: "JOB-2041", efficiency: 89, hoursWorked: 3.2 },
  { id: "o7", name: "Meera Nair", initials: "MN", currentJob: "JOB-2038", efficiency: 90, hoursWorked: 3.8 },
  { id: "o8", name: "Rakesh Kumar", initials: "RK", currentJob: "JOB-2050", efficiency: 87, hoursWorked: 4.1 },
  { id: "o9", name: "Divya Menon", initials: "DM", efficiency: 93, hoursWorked: 2.0, onBreak: true },
  { id: "o10", name: "Suresh Pillai", initials: "SP", efficiency: 85, hoursWorked: 1.5, available: true },
];

export const TIMELINE: TimelineEvent[] = [
  { id: "t1", time: "09:00", title: "Printing started", detail: "JOB-2042 · Printer 2 · Rahul", kind: "start", job: "JOB-2042" },
  { id: "t2", time: "09:42", title: "Paper loaded", detail: "300gsm Matt · 5,000 sheets", kind: "progress", job: "JOB-2042" },
  { id: "t3", time: "10:05", title: "First proof approved", detail: "Colour check passed", kind: "quality", job: "JOB-2042" },
  { id: "t4", time: "10:12", title: "Moved to Cutting", detail: "JOB-2044 → Cutter A", kind: "move", job: "JOB-2044" },
  { id: "t5", time: "10:20", title: "Cutting started", detail: "Vikas · 3,000 pcs", kind: "start", job: "JOB-2044" },
  { id: "t6", time: "10:48", title: "Lamination halfway", detail: "JOB-2046 · 72% complete", kind: "progress", job: "JOB-2046" },
  { id: "t7", time: "11:04", title: "Quality check passed", detail: "JOB-2047 · Inspector Deepa", kind: "quality", job: "JOB-2047" },
  { id: "t8", time: "11:22", title: "Delay flagged", detail: "JOB-2048 pacing behind deadline", kind: "issue", job: "JOB-2048" },
  { id: "t9", time: "11:40", title: "Job completed", detail: "JOB-2053 · Letterheads dispatched", kind: "complete", job: "JOB-2053" },
];

export const QUALITY: QualityCheck[] = [
  { id: "q1", job: "JOB-2047", status: "Passed", inspector: "Deepa", time: "11:04", comment: "Colour and trim match proof." },
  { id: "q2", job: "JOB-2046", status: "Rework", inspector: "Deepa", time: "10:48", comment: "Bubble in lamination — re-run one bundle." },
  { id: "q3", job: "JOB-2044", status: "Passed", inspector: "Ajay", time: "10:32", comment: "Cut accuracy within tolerance." },
  { id: "q4", job: "JOB-2050", status: "Passed", inspector: "Deepa", time: "09:50", comment: "Kit contents verified." },
  { id: "q5", job: "JOB-2039", status: "Rejected", inspector: "Ajay", time: "09:20", comment: "Design file resolution too low. Waiting on customer." },
];

export const DISPATCH_QUEUE: DispatchQueueItem[] = [
  { id: "d1", job: "JOB-2050", customer: "Vega Auto", courier: "BlueDart", pickup: "Today 3:00pm", invoice: "INV-2098", tracking: "BD1029447IN" },
  { id: "d2", job: "JOB-2051", customer: "Nilkanth Engg.", courier: "In-house van", pickup: "Today 1:30pm", invoice: "INV-2099" },
  { id: "d3", job: "JOB-2047", customer: "Coastal Pack", courier: "DTDC", pickup: "Today 4:15pm", invoice: "Pending" },
];

export const INSIGHTS: Insight[] = [
  { id: "i1", kind: "warn", text: "Cutter B idle for 2 hours — no queued jobs." },
  { id: "i2", kind: "warn", text: "JOB-2048 may miss its 4pm deadline by 70 min." },
  { id: "i3", kind: "ok", text: "Production efficiency up 12% vs last Tuesday." },
  { id: "i4", kind: "ok", text: "All required materials available for tomorrow's schedule." },
];

export const MATERIAL_USAGE = [
  { name: "Paper (kg)", used: 412, cap: 600 },
  { name: "Ink (L)", used: 8.4, cap: 12 },
  { name: "Lamination Film (m²)", used: 240, cap: 400 },
  { name: "Corrugated Sheets", used: 620, cap: 900 },
];

export const SHIFT = {
  label: "Shift A · 09:00 – 18:00",
  supervisor: "Priya Menon",
};

export function jobsByStage(stage: Stage) {
  return JOBS.filter((j) => j.stage === stage);
}

export function fmtINR(n: number) {
  return "₹" + n.toLocaleString("en-IN");
}
