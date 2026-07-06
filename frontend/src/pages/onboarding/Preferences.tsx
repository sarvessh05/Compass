import { ArrowRight, ArrowLeft } from "lucide-react";
import { OnboardingShell, OnboardingNavButton } from "@/components/onboarding/OnboardingShell";
import { useOnboarding, setOnboarding } from "@/lib/onboarding-store";

const CURRENCIES = ["INR", "USD", "EUR", "GBP", "AED"];
const TIMEZONES = ["Asia/Kolkata", "Asia/Dubai", "Europe/London", "America/New_York", "UTC"];
const FY = ["Apr–Mar", "Jan–Dec", "Jul–Jun"];
const NUMBER_FMT = ["1,23,456.78", "123,456.78", "123.456,78"];
const TAX = ["GST 5%", "GST 12%", "GST 18%", "GST 28%", "VAT 5%", "No tax"];

export default function Preferences() {
  const s = useOnboarding();
  return (
    <OnboardingShell
      slug="preferences"
      eyebrow="Scene 04 · Defaults"
      title="Business preferences"
      subtitle="The defaults that quietly power every document. Set once — Compass uses them everywhere."
      footer={
        <>
          <OnboardingNavButton to="/onboarding/model" variant="ghost">
            <ArrowLeft className="h-4 w-4" /> Back
          </OnboardingNavButton>
          <OnboardingNavButton to="/onboarding/branding">
            Continue <ArrowRight className="h-4 w-4" />
          </OnboardingNavButton>
        </>
      }
    >
      <div className="space-y-8">
        <Section title="Money">
          <Pills label="Currency" value={s.currency} options={CURRENCIES} onChange={(v) => setOnboarding({ currency: v })} />
          <Pills label="Default tax" value={s.defaultTax} options={TAX} onChange={(v) => setOnboarding({ defaultTax: v })} />
          <Pills label="Number format" value={s.numberFormat} options={NUMBER_FMT} onChange={(v) => setOnboarding({ numberFormat: v })} />
        </Section>

        <Section title="Time">
          <Pills label="Time zone" value={s.timezone} options={TIMEZONES} onChange={(v) => setOnboarding({ timezone: v })} />
          <Pills label="Financial year" value={s.financialYear} options={FY} onChange={(v) => setOnboarding({ financialYear: v })} />
        </Section>

        <Section title="Documents">
          <div>
            <div className="mb-1.5 text-[10px] font-semibold tracking-wider text-blueprint uppercase">
              Invoice prefix
            </div>
            <div className="flex items-center gap-2">
              <input
                value={s.invoicePrefix}
                onChange={(e) => setOnboarding({ invoicePrefix: e.target.value })}
                className="w-32 rounded-lg border border-input bg-card px-3 py-2 text-sm font-mono font-semibold tracking-wide text-foreground outline-none focus:border-ring focus:shadow-[0_0_0_4px_color-mix(in_oklab,var(--ring)_18%,transparent)]"
              />
              <span className="font-mono text-sm text-muted-foreground">00042</span>
              <span className="ml-3 text-xs text-muted-foreground">Preview of your next invoice number.</span>
            </div>
          </div>
        </Section>
      </div>
    </OnboardingShell>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="mb-3 text-xs font-semibold tracking-[0.18em] text-foreground/70 uppercase">{title}</h2>
      <div className="space-y-5 rounded-2xl border border-border bg-card/70 p-5">{children}</div>
    </section>
  );
}

function Pills({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
}) {
  return (
    <div>
      <div className="mb-1.5 text-[10px] font-semibold tracking-wider text-blueprint uppercase">{label}</div>
      <div className="flex flex-wrap gap-1.5">
        {options.map((o) => {
          const on = o === value;
          return (
            <button
              key={o}
              type="button"
              onClick={() => onChange(o)}
              className={[
                "rounded-md border px-2.5 py-1 text-[12px] font-medium transition-all",
                on
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-background text-foreground hover:border-ring/60",
              ].join(" ")}
            >
              {o}
            </button>
          );
        })}
      </div>
    </div>
  );
}
