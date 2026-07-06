import { ArrowRight, ArrowLeft, Users, Boxes, Truck, Sparkles, Check } from "lucide-react";
import { OnboardingShell, OnboardingNavButton } from "@/components/onboarding/OnboardingShell";
import { useOnboarding, setOnboarding } from "@/lib/onboarding-store";

const CHOICES = [
  { id: "customers", title: "Customers", icon: Users, hint: "Bring your existing customer list — CSV or Excel." },
  { id: "products", title: "Products", icon: Boxes, hint: "Import your catalog with prices and stock levels." },
  { id: "suppliers", title: "Suppliers", icon: Truck, hint: "Add your vendor list and contact details." },
  { id: "fresh", title: "Start fresh", icon: Sparkles, hint: "Clean slate. Add things as you go — no pressure." },
] as const;

export default function Import() {
  const s = useOnboarding();
  return (
    <OnboardingShell
      slug="import"
      eyebrow="Scene 07 · Data"
      title="Bring your data in"
      subtitle="You don't have to import anything now. Pick what's easiest — you can come back to this from Settings anytime."
      footer={
        <>
          <OnboardingNavButton to="/onboarding/team" variant="ghost">
            <ArrowLeft className="h-4 w-4" /> Back
          </OnboardingNavButton>
          <OnboardingNavButton to="/onboarding/ready" disabled={!s.importChoice}>
            Continue <ArrowRight className="h-4 w-4" />
          </OnboardingNavButton>
        </>
      }
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {CHOICES.map((c) => {
          const on = s.importChoice === c.id;
          const Icon = c.icon;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => setOnboarding({ importChoice: c.id })}
              className={[
                "group relative flex items-start gap-4 rounded-2xl border bg-card p-5 text-left transition-all",
                on
                  ? "border-primary shadow-[0_0_0_4px_color-mix(in_oklab,var(--ring)_18%,transparent)]"
                  : "border-border hover:-translate-y-0.5 hover:border-ring/60",
              ].join(" ")}
            >
              <div
                className={[
                  "flex h-12 w-12 items-center justify-center rounded-xl border",
                  on ? "border-primary bg-accent text-primary" : "border-border bg-secondary text-muted-foreground",
                ].join(" ")}
              >
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-base font-bold tracking-tight text-foreground">{c.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{c.hint}</p>
              </div>
              {on && (
                <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground shadow">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
              )}
            </button>
          );
        })}
      </div>

      {s.importChoice && s.importChoice !== "fresh" && (
        <div className="mt-6 rounded-2xl border border-dashed border-border bg-card/60 p-5 text-sm text-muted-foreground">
          We'll prompt you to upload your file once you enter Compass — the importer guides you through column mapping and validation step by step.
        </div>
      )}
    </OnboardingShell>
  );
}
