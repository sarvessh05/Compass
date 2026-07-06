import { motion, AnimatePresence } from "motion/react";
import { ArrowRight, ArrowLeft, Check, Sparkles } from "lucide-react";
import { OnboardingShell, OnboardingNavButton } from "@/components/onboarding/OnboardingShell";
import { useOnboarding, setOnboarding, type BusinessModel } from "@/lib/onboarding-store";

interface ModelDef {
  id: BusinessModel;
  name: string;
  tagline: string;
  best: string[];
  workflow: string[];
  modules: string[];
  recommended?: boolean;
  subTypes: string[];
}

const MODELS: ModelDef[] = [
  {
    id: "distribution",
    name: "Distribution & Wholesale",
    tagline: "Buy, stock, and sell in bulk.",
    best: ["FMCG distributors", "Electrical & hardware", "Pharma distribution", "Packaging", "Spare parts"],
    workflow: ["Purchase", "Inventory", "Sales Order", "Invoice", "Dispatch", "Payment"],
    modules: ["Inventory", "Purchase Orders", "Suppliers", "Customers", "GST Billing", "Dispatch", "Payments"],
    recommended: true,
    subTypes: ["Industrial Supplies", "Electrical", "Packaging", "Hardware", "Chemicals", "FMCG", "Other"],
  },
  {
    id: "manufacturing",
    name: "Manufacturing & Fabrication",
    tagline: "Transform raw materials into finished goods.",
    best: ["Fabrication units", "Machine shops", "Furniture", "Metal works", "Industrial workshops"],
    workflow: ["Quotation", "Work Order", "Production", "QC", "Dispatch", "Invoice"],
    modules: ["Production Jobs", "Raw Materials", "Inventory", "Dispatch", "Staff Assignment"],
    subTypes: ["Metal fabrication", "Furniture", "Machine parts", "Plastic & moulding", "Textile", "Other"],
  },
  {
    id: "project",
    name: "Project & Job Work",
    tagline: "Execute custom jobs for each client.",
    best: ["Commercial printing", "Signage", "CNC & laser", "Custom packaging", "Interior works"],
    workflow: ["Inquiry", "Quotation", "Approval", "Job", "Delivery", "Invoice"],
    modules: ["Job Board", "Attachments", "Milestones", "Customer Timeline", "Quotations"],
    subTypes: ["Printing", "Signage", "CNC / Laser", "Interior works", "Custom packaging", "Other"],
  },
  {
    id: "trading",
    name: "Trading Business",
    tagline: "Buy and resell — fast turnover.",
    best: ["Electronics", "Laptop dealers", "Mobile stores", "Office supplies", "Retail + B2B"],
    workflow: ["Purchase", "Stock", "Sale", "GST Invoice", "Payment"],
    modules: ["Inventory", "Barcode", "GST Billing", "Customers", "Sales Reports"],
    subTypes: ["Mobile shop", "Laptop store", "Electronics", "Office supplies", "Computer accessories", "Other"],
  },
  {
    id: "service",
    name: "Service Business",
    tagline: "Sell expertise instead of products.",
    best: ["Agencies", "Consultants", "IT services", "Maintenance", "Repair centers"],
    workflow: ["Inquiry", "Quote", "Service", "Invoice", "Payment"],
    modules: ["Clients", "Quotations", "Time Tracking", "Invoicing", "Payments"],
    subTypes: ["Agency", "IT services", "Consulting", "Maintenance", "Repair", "Other"],
  },
  {
    id: "custom",
    name: "Custom Workspace",
    tagline: "Pick your own modules — start clean.",
    best: ["Unique processes", "Hybrid businesses", "Power users"],
    workflow: ["You decide"],
    modules: ["Customers", "Inventory", "Quotations", "Production", "Purchase Orders", "Dispatch", "Payroll", "Expenses", "Reports"],
    subTypes: [],
  },
];

export default function Model() {
  const s = useOnboarding();
  const selected = MODELS.find((m) => m.id === s.model) ?? null;
  const showSubStep = !!selected && selected.id !== "custom" && selected.subTypes.length > 0;
  const showCustomStep = selected?.id === "custom";
  const canContinue = !!selected && (selected.id === "custom" ? s.customModules.length > 0 : !!s.subType);

  return (
    <OnboardingShell
      slug="model"
      eyebrow="Scene 03 · Operations"
      title="How does your business operate?"
      subtitle="We'll customize your workspace based on how you manage customers, orders, inventory, and production. You can always change this later."
      footer={
        <>
          <OnboardingNavButton to="/onboarding/profile" variant="ghost">
            <ArrowLeft className="h-4 w-4" /> Back
          </OnboardingNavButton>
          <OnboardingNavButton to="/onboarding/preferences" disabled={!canContinue}>
            Continue <ArrowRight className="h-4 w-4" />
          </OnboardingNavButton>
        </>
      }
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {MODELS.map((m) => {
          const active = s.model === m.id;
          return (
            <button
              key={m.id}
              type="button"
              onClick={() => setOnboarding({ model: m.id, subType: null, customModules: m.id === "custom" ? s.customModules : [] })}
              className={[
                "group relative text-left rounded-2xl border bg-card p-5 transition-all duration-200",
                active
                  ? "border-primary shadow-[0_0_0_4px_color-mix(in_oklab,var(--ring)_18%,transparent)]"
                  : "border-border hover:border-ring/60 hover:-translate-y-0.5",
              ].join(" ")}
            >
              {m.recommended && (
                <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-accent px-2 py-0.5 text-[9px] font-semibold tracking-wider text-accent-foreground uppercase">
                  <Sparkles className="h-2.5 w-2.5" /> Most chosen
                </span>
              )}
              <h3 className="text-base font-bold tracking-tight text-foreground">{m.name}</h3>
              <p className="mt-0.5 text-xs text-muted-foreground">{m.tagline}</p>

              <div className="mt-4 text-[10px] font-semibold tracking-wider text-blueprint uppercase">Workflow</div>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-1 gap-y-1 text-[11px] text-foreground/80">
                {m.workflow.map((w, i) => (
                  <span key={w} className="flex items-center gap-1">
                    <span>{w}</span>
                    {i < m.workflow.length - 1 && <span className="text-muted-foreground/60">→</span>}
                  </span>
                ))}
              </div>

              <div className="mt-4 text-[10px] font-semibold tracking-wider text-blueprint uppercase">Best for</div>
              <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{m.best.join(" · ")}</p>

              {active && (
                <motion.span
                  layoutId="model-tick"
                  className="absolute -top-2 -left-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground shadow"
                >
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </motion.span>
              )}
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0, y: 8, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: 8, height: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-6 overflow-hidden"
          >
            <div className="rounded-2xl border border-border bg-card/70 p-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <div className="text-[10px] font-semibold tracking-wider text-blueprint uppercase">
                    Modules we'll enable
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {selected.modules.map((mod) => (
                      <span
                        key={mod}
                        className="inline-flex items-center gap-1 rounded-md border border-border bg-background px-2 py-1 text-[11px] font-medium text-foreground"
                      >
                        <Check className="h-3 w-3 text-primary" strokeWidth={3} />
                        {mod}
                      </span>
                    ))}
                  </div>
                </div>

                {showSubStep && (
                  <div>
                    <div className="text-[10px] font-semibold tracking-wider text-blueprint uppercase">
                      What best describes your business?
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {selected.subTypes.map((st) => {
                        const on = s.subType === st;
                        return (
                          <button
                            key={st}
                            type="button"
                            onClick={() => setOnboarding({ subType: st })}
                            className={[
                              "rounded-md border px-2.5 py-1 text-[11px] font-medium transition-all",
                              on
                                ? "border-primary bg-primary text-primary-foreground"
                                : "border-border bg-background text-foreground hover:border-ring/60",
                            ].join(" ")}
                          >
                            {st}
                          </button>
                        );
                      })}
                    </div>
                    <p className="mt-2 text-[11px] text-muted-foreground">
                      Personalizes terminology, dashboard suggestions, and sample data.
                    </p>
                  </div>
                )}

                {showCustomStep && (
                  <div>
                    <div className="text-[10px] font-semibold tracking-wider text-blueprint uppercase">
                      Pick the modules you want
                    </div>
                    <div className="mt-2 grid grid-cols-2 gap-1.5">
                      {selected.modules.map((mod) => {
                        const on = s.customModules.includes(mod);
                        return (
                          <label
                            key={mod}
                            className={[
                              "flex cursor-pointer items-center gap-2 rounded-md border px-2.5 py-1.5 text-[11px] font-medium transition-all",
                              on
                                ? "border-primary bg-accent text-accent-foreground"
                                : "border-border bg-background text-foreground hover:border-ring/60",
                            ].join(" ")}
                          >
                            <input
                              type="checkbox"
                              className="sr-only"
                              checked={on}
                              onChange={(e) =>
                                setOnboarding({
                                  customModules: e.target.checked
                                    ? [...s.customModules, mod]
                                    : s.customModules.filter((x) => x !== mod),
                                })
                              }
                            />
                            <span
                              className={[
                                "flex h-3.5 w-3.5 items-center justify-center rounded-sm border",
                                on ? "border-primary bg-primary" : "border-border",
                              ].join(" ")}
                            >
                              {on && <Check className="h-2.5 w-2.5 text-primary-foreground" strokeWidth={4} />}
                            </span>
                            {mod}
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </OnboardingShell>
  );
}
