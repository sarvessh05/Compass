import { Building2, Globe, MapPin, Phone, Mail } from "lucide-react";
import { useOnboarding } from "@/lib/onboarding-store";

export function CompanyCardPreview() {
  const s = useOnboarding();
  const name = s.companyName || "Your Company Name";
  const empty = !s.companyName && !s.gstin && !s.phone && !s.email;

  return (
    <div className="relative">
      <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-muted-foreground uppercase">
        Live preview
      </p>
      <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-[0_1px_0_0_rgba(255,255,255,0.6)_inset,0_30px_60px_-30px_rgba(20,30,80,0.18)]">
        {/* corner ticks */}
        <span className="corner-marker top-2 left-2 border-t border-l opacity-50" />
        <span className="corner-marker top-2 right-2 border-t border-r opacity-50" />
        <span className="corner-marker bottom-2 left-2 border-b border-l opacity-50" />
        <span className="corner-marker bottom-2 right-2 border-b border-r opacity-50" />

        <div className="flex items-start gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-secondary">
            {s.logoDataUrl ? (
              <img src={s.logoDataUrl} alt="" className="h-full w-full object-cover" />
            ) : (
              <Building2 className="h-6 w-6 text-muted-foreground" />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-lg font-bold tracking-tight text-foreground">{name}</h3>
            <p className="mt-0.5 text-xs text-muted-foreground">{s.industry || "Industry not set"}</p>
          </div>
        </div>

        <dl className="mt-6 space-y-2.5 text-sm">
          <Row icon={<Hash />} label="GSTIN" value={s.gstin || "—"} />
          <Row icon={<Phone className="h-3.5 w-3.5" />} label="Phone" value={s.phone || "—"} />
          <Row icon={<Mail className="h-3.5 w-3.5" />} label="Email" value={s.email || "—"} />
          <Row icon={<Globe className="h-3.5 w-3.5" />} label="Website" value={s.website || "—"} />
          <Row icon={<MapPin className="h-3.5 w-3.5" />} label="Address" value={s.address || "—"} multiline />
        </dl>

        {empty && (
          <p className="mt-5 border-t border-dashed border-border pt-4 text-[11px] text-muted-foreground/80">
            This card updates as you type — it's how your business will appear across Compass.
          </p>
        )}
      </div>
    </div>
  );
}

function Hash() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 9h16M4 15h16M10 3 8 21M16 3l-2 18" strokeLinecap="round" />
    </svg>
  );
}

function Row({
  icon,
  label,
  value,
  multiline,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  multiline?: boolean;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center text-muted-foreground">
        {icon}
      </div>
      <div className="min-w-0 flex-1">
        <div className="text-[10px] font-medium tracking-wide text-muted-foreground uppercase">
          {label}
        </div>
        <div
          className={[
            "text-foreground/90",
            multiline ? "whitespace-pre-wrap text-xs leading-relaxed" : "truncate text-sm",
          ].join(" ")}
        >
          {value}
        </div>
      </div>
    </div>
  );
}
