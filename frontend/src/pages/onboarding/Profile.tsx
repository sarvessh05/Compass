import { ArrowRight, ArrowLeft, Upload } from "lucide-react";
import { useRef } from "react";
import { OnboardingShell, OnboardingNavButton } from "@/components/onboarding/OnboardingShell";
import { CompanyCardPreview } from "@/components/onboarding/CompanyCardPreview";
import { FloatingField } from "@/components/compass/FloatingField";
import { useOnboarding, setOnboarding } from "@/lib/onboarding-store";

export default function Profile() {
  const s = useOnboarding();
  const fileRef = useRef<HTMLInputElement>(null);

  const canContinue = s.companyName.trim().length > 1;

  const onLogo = (file: File | null) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setOnboarding({ logoDataUrl: String(reader.result) });
    reader.readAsDataURL(file);
  };

  return (
    <OnboardingShell
      slug="profile"
      eyebrow="Scene 02 · Identity"
      title="Tell us about your business"
      subtitle="This becomes the identity that appears on invoices, dispatches, and every document Compass generates."
      aside={<CompanyCardPreview />}
      footer={
        <>
          <OnboardingNavButton to="/onboarding/welcome" variant="ghost">
            <ArrowLeft className="h-4 w-4" /> Back
          </OnboardingNavButton>
          <OnboardingNavButton to="/onboarding/model" disabled={!canContinue}>
            Continue <ArrowRight className="h-4 w-4" />
          </OnboardingNavButton>
        </>
      }
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2 flex items-center gap-4 rounded-xl border border-dashed border-border bg-card/60 p-4">
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="group relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-xl border border-border bg-secondary transition-colors hover:border-ring"
          >
            {s.logoDataUrl ? (
              <img src={s.logoDataUrl} alt="" className="h-full w-full object-cover" />
            ) : (
              <Upload className="h-5 w-5 text-muted-foreground" />
            )}
          </button>
          <div className="flex-1">
            <div className="text-sm font-semibold text-foreground">Company logo</div>
            <div className="text-xs text-muted-foreground">PNG or SVG, square works best. Optional — you can add later.</div>
          </div>
          {s.logoDataUrl && (
            <button
              type="button"
              onClick={() => setOnboarding({ logoDataUrl: null })}
              className="text-xs font-medium text-muted-foreground hover:text-destructive"
            >
              Remove
            </button>
          )}
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => onLogo(e.target.files?.[0] ?? null)}
          />
        </div>

        <FloatingField
          label="Company name"
          value={s.companyName}
          onChange={(e) => setOnboarding({ companyName: e.target.value })}
          autoFocus
        />
        <FloatingField
          label="Industry / sector"
          value={s.industry}
          onChange={(e) => setOnboarding({ industry: e.target.value })}
        />
        <FloatingField
          label="GSTIN"
          value={s.gstin}
          onChange={(e) => setOnboarding({ gstin: e.target.value.toUpperCase() })}
        />
        <FloatingField
          label="Phone"
          type="tel"
          value={s.phone}
          onChange={(e) => setOnboarding({ phone: e.target.value })}
        />
        <FloatingField
          label="Business email"
          type="email"
          value={s.email}
          onChange={(e) => setOnboarding({ email: e.target.value })}
        />
        <FloatingField
          label="Website"
          value={s.website}
          onChange={(e) => setOnboarding({ website: e.target.value })}
        />
        <div className="sm:col-span-2">
          <FloatingField
            label="Registered address"
            value={s.address}
            onChange={(e) => setOnboarding({ address: e.target.value })}
          />
        </div>
      </div>
    </OnboardingShell>
  );
}
