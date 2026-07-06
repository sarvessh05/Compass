import { ArrowRight, ArrowLeft, Upload } from "lucide-react";
import { useRef } from "react";
import { OnboardingShell, OnboardingNavButton } from "@/components/onboarding/OnboardingShell";
import { InvoicePreview } from "@/components/onboarding/InvoicePreview";
import { useOnboarding, setOnboarding } from "@/lib/onboarding-store";

const ACCENTS = ["#2F4FB8", "#0F766E", "#B45309", "#7C3AED", "#BE123C", "#111827"];
const THEMES = [
  { id: "modern", label: "Modern", hint: "Color bar, generous spacing" },
  { id: "classic", label: "Classic", hint: "Tracked caps, formal" },
  { id: "minimal", label: "Minimal", hint: "No color bar, quiet" },
] as const;

export default function Branding() {
  const s = useOnboarding();
  const fileRef = useRef<HTMLInputElement>(null);

  const onLogo = (file: File | null) => {
    if (!file) return;
    const r = new FileReader();
    r.onload = () => setOnboarding({ logoDataUrl: String(r.result) });
    r.readAsDataURL(file);
  };

  return (
    <OnboardingShell
      slug="branding"
      eyebrow="Scene 05 · Brand"
      title="Workspace branding"
      subtitle="Compass uses this on every invoice, quote, and dispatch note. Pick a theme on the right, watch it change live."
      aside={<InvoicePreview />}
      footer={
        <>
          <OnboardingNavButton to="/onboarding/preferences" variant="ghost">
            <ArrowLeft className="h-4 w-4" /> Back
          </OnboardingNavButton>
          <OnboardingNavButton to="/onboarding/team">
            Continue <ArrowRight className="h-4 w-4" />
          </OnboardingNavButton>
        </>
      }
    >
      <div className="space-y-6">
        <div className="rounded-2xl border border-border bg-card/70 p-5">
          <div className="text-[10px] font-semibold tracking-wider text-blueprint uppercase">Logo</div>
          <div className="mt-3 flex items-center gap-4">
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-xl border border-border bg-secondary hover:border-ring"
            >
              {s.logoDataUrl ? (
                <img src={s.logoDataUrl} alt="" className="h-full w-full object-cover" />
              ) : (
                <Upload className="h-5 w-5 text-muted-foreground" />
              )}
            </button>
            <div className="text-xs text-muted-foreground">
              Reuse the logo from Scene 02, or upload a different one for documents.
            </div>
            <input
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => onLogo(e.target.files?.[0] ?? null)}
            />
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card/70 p-5">
          <div className="text-[10px] font-semibold tracking-wider text-blueprint uppercase">Accent color</div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {ACCENTS.map((c) => {
              const on = c.toLowerCase() === s.accentHex.toLowerCase();
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setOnboarding({ accentHex: c })}
                  className={[
                    "h-9 w-9 rounded-full border-2 transition-all",
                    on ? "scale-110 border-foreground shadow-md" : "border-white/0 hover:scale-105",
                  ].join(" ")}
                  style={{ background: c }}
                  aria-label={c}
                />
              );
            })}
            <label className="ml-2 flex items-center gap-2 rounded-md border border-border bg-background px-2 py-1 text-xs">
              Custom
              <input
                type="color"
                value={s.accentHex}
                onChange={(e) => setOnboarding({ accentHex: e.target.value })}
                className="h-5 w-7 cursor-pointer border-0 bg-transparent p-0"
              />
            </label>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-card/70 p-5">
          <div className="text-[10px] font-semibold tracking-wider text-blueprint uppercase">Invoice theme</div>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {THEMES.map((t) => {
              const on = t.id === s.invoiceTheme;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setOnboarding({ invoiceTheme: t.id })}
                  className={[
                    "rounded-xl border p-3 text-left transition-all",
                    on ? "border-primary bg-accent" : "border-border bg-background hover:border-ring/60",
                  ].join(" ")}
                >
                  <div className="text-sm font-semibold text-foreground">{t.label}</div>
                  <div className="mt-0.5 text-[11px] text-muted-foreground">{t.hint}</div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </OnboardingShell>
  );
}
