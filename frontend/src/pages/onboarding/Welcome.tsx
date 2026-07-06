import { motion } from "motion/react";
import { ArrowRight, Clock } from "lucide-react";
import { OnboardingShell, OnboardingNavButton } from "@/components/onboarding/OnboardingShell";
import { Gears } from "@/components/compass/Gears";
import { useOnboarding } from "@/lib/onboarding-store";

export default function Welcome() {
  const s = useOnboarding();
  const greeting = s.ownerName ? `Welcome, ${s.ownerName.split(" ")[0]}` : "Welcome to Compass";

  return (
    <OnboardingShell
      slug="welcome"
      eyebrow="Scene 01 · Welcome"
      title={greeting}
      subtitle="We're going to set up your digital business — eight quick scenes, no fluff. Everything you enter shapes how Compass behaves for you and your team."
      aside={
        <div>
          <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-muted-foreground uppercase">
            The machine
          </p>
          <Gears impulse={0} state="idle" />
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            Compass is a precision instrument. Every gear you set in motion now defines
            how the system serves you later.
          </p>
        </div>
      }
      footer={
        <>
          <span className="text-xs text-muted-foreground">You can pause anytime — we'll remember where you left off.</span>
          <OnboardingNavButton to="/onboarding/profile">
            Let's build your workspace <ArrowRight className="h-4 w-4" />
          </OnboardingNavButton>
        </>
      }
    >
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 gap-4 sm:grid-cols-3"
      >
        <Stat icon={<Clock className="h-4 w-4" />} k="3–5 min" v="Estimated setup" />
        <Stat k="8 scenes" v="One decision at a time" />
        <Stat k="Editable" v="Change anything later" />
      </motion.div>

      <div className="mt-10 rounded-2xl border border-dashed border-border bg-card/50 p-5">
        <h3 className="text-sm font-semibold text-foreground">What we'll set up</h3>
        <ol className="mt-3 grid grid-cols-1 gap-x-6 gap-y-1.5 text-sm text-muted-foreground sm:grid-cols-2">
          {[
            "Business profile & identity",
            "How your business operates",
            "Currency, timezone, tax defaults",
            "Branding & invoice theme",
            "Invite your team",
            "Import existing data",
          ].map((item, i) => (
            <li key={item} className="flex items-baseline gap-2">
              <span className="text-[10px] font-bold text-blueprint tabular-nums">
                {String(i + 2).padStart(2, "0")}
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ol>
      </div>
    </OnboardingShell>
  );
}

function Stat({ icon, k, v }: { icon?: React.ReactNode; k: string; v: string }) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="flex items-center gap-1.5 text-blueprint">
        {icon}
        <span className="text-sm font-bold tracking-tight text-foreground">{k}</span>
      </div>
      <div className="mt-1 text-xs text-muted-foreground">{v}</div>
    </div>
  );
}
