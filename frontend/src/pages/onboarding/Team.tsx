import { useState } from "react";
import { ArrowRight, ArrowLeft, Plus, X, Crown } from "lucide-react";
import { OnboardingShell, OnboardingNavButton } from "@/components/onboarding/OnboardingShell";
import { useOnboarding, setOnboarding } from "@/lib/onboarding-store";

const ROLES = [
  { id: "admin", label: "Admin", hint: "Full access" },
  { id: "manager", label: "Manager", hint: "Manage operations" },
  { id: "staff", label: "Staff", hint: "Day-to-day work" },
] as const;

export default function Team() {
  const s = useOnboarding();
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<"admin" | "manager" | "staff">("staff");

  const add = () => {
    const v = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return;
    setOnboarding({ invites: [...s.invites, { email: v, role }] });
    setEmail("");
  };

  const remove = (i: number) =>
    setOnboarding({ invites: s.invites.filter((_, idx) => idx !== i) });

  return (
    <OnboardingShell
      slug="team"
      eyebrow="Scene 06 · Team"
      title="Invite your team"
      subtitle="You can do this now or later — Compass works just as well solo. Invitees get an email with a link to join your workspace."
      footer={
        <>
          <OnboardingNavButton to="/onboarding/branding" variant="ghost">
            <ArrowLeft className="h-4 w-4" /> Back
          </OnboardingNavButton>
          <div className="flex items-center gap-3">
            <OnboardingNavButton to="/onboarding/import" variant="ghost">
              Skip for now
            </OnboardingNavButton>
            <OnboardingNavButton to="/onboarding/import">
              Continue <ArrowRight className="h-4 w-4" />
            </OnboardingNavButton>
          </div>
        </>
      }
    >
      <div className="space-y-5">
        {/* Owner card */}
        <div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground">
            <span className="text-sm font-bold">
              {(s.ownerName || s.companyName || "O").slice(0, 1).toUpperCase()}
            </span>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-foreground">
                {s.ownerName || "You"}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-accent px-2 py-0.5 text-[10px] font-semibold tracking-wider text-accent-foreground uppercase">
                <Crown className="h-2.5 w-2.5" /> Owner
              </span>
            </div>
            <div className="text-xs text-muted-foreground">{s.email || "Workspace owner — already added"}</div>
          </div>
        </div>

        {/* Invite form */}
        <div className="rounded-2xl border border-dashed border-border bg-card/60 p-4">
          <div className="text-[10px] font-semibold tracking-wider text-blueprint uppercase">Invite an employee</div>
          <div className="mt-3 flex flex-col gap-2 sm:flex-row">
            <input
              type="email"
              placeholder="teammate@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && add()}
              className="flex-1 rounded-lg border border-input bg-card px-3 py-2 text-sm text-foreground outline-none focus:border-ring focus:shadow-[0_0_0_4px_color-mix(in_oklab,var(--ring)_18%,transparent)]"
            />
            <div className="flex gap-1">
              {ROLES.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRole(r.id)}
                  className={[
                    "rounded-md border px-2.5 py-1.5 text-xs font-medium",
                    role === r.id
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-background text-foreground hover:border-ring/60",
                  ].join(" ")}
                >
                  {r.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={add}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium text-foreground hover:border-ring/60"
            >
              <Plus className="h-4 w-4" /> Invite
            </button>
          </div>
        </div>

        {/* Invites list */}
        {s.invites.length > 0 && (
          <div className="grid gap-2 sm:grid-cols-2">
            {s.invites.map((inv, i) => (
              <div key={i} className="flex items-center gap-3 rounded-xl border border-border bg-card p-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-xs font-bold text-foreground">
                  {inv.email.slice(0, 1).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-medium text-foreground">{inv.email}</div>
                  <div className="text-[11px] text-muted-foreground capitalize">{inv.role}</div>
                </div>
                <button
                  type="button"
                  onClick={() => remove(i)}
                  className="text-muted-foreground hover:text-destructive"
                  aria-label="Remove invite"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </OnboardingShell>
  );
}
