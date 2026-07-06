import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { OnboardingShell, OnboardingNavButton } from "@/components/onboarding/OnboardingShell";
import { useOnboarding } from "@/lib/onboarding-store";

export default function Ready() {
  const s = useOnboarding();
  const [drawn, setDrawn] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDrawn(true), 100);
    return () => clearTimeout(t);
  }, []);

  const summary = [
    ["Workspace", s.companyName || "Untitled"],
    ["Business model", labelForModel(s.model) + (s.subType ? ` · ${s.subType}` : "")],
    ["Currency", s.currency],
    ["Time zone", s.timezone],
    ["Invoice theme", s.invoiceTheme],
    ["Team invites", String(s.invites.length)],
    ["Starting data", s.importChoice ?? "—"],
  ] as const;

  return (
    <OnboardingShell
      slug="ready"
      eyebrow="Scene 08 · Ready"
      title="Your workspace is ready"
      subtitle="Compass is calibrated. The gears are in place. Step inside — your command center is waiting."
      aside={
        <div>
          <p className="mb-3 text-[10px] font-semibold tracking-[0.2em] text-muted-foreground uppercase">
            Calibration complete
          </p>
          <BlueprintCheck drawn={drawn} />
        </div>
      }
      footer={
        <>
          <span className="text-xs text-muted-foreground">You can revisit any of these from Settings.</span>
          <OnboardingNavButton to="/cockpit">
            Enter Compass <ArrowRight className="h-4 w-4" />
          </OnboardingNavButton>
        </>
      }
    >
      <div className="rounded-2xl border border-border bg-card p-5">
        <div className="text-[10px] font-semibold tracking-wider text-blueprint uppercase">
          Summary
        </div>
        <dl className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
          {summary.map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-3 border-b border-dashed border-border/60 pb-2 last:border-0">
              <dt className="text-[11px] tracking-wider text-muted-foreground uppercase">{k}</dt>
              <dd className="truncate text-sm font-medium text-foreground capitalize">{v || "—"}</dd>
            </div>
          ))}
        </dl>
      </div>
    </OnboardingShell>
  );
}

function labelForModel(m: string | null) {
  switch (m) {
    case "distribution": return "Distribution & Wholesale";
    case "manufacturing": return "Manufacturing & Fabrication";
    case "project": return "Project & Job Work";
    case "trading": return "Trading";
    case "service": return "Service";
    case "custom": return "Custom workspace";
    default: return "—";
  }
}

function BlueprintCheck({ drawn }: { drawn: boolean }) {
  return (
    <div className="relative aspect-square w-full max-w-[280px] mx-auto">
      <svg viewBox="0 0 200 200" className="h-full w-full" fill="none">
        {/* blueprint grid */}
        <defs>
          <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="M10 0 L0 0 0 10" stroke="var(--color-blueprint)" strokeWidth="0.4" opacity="0.18" />
          </pattern>
        </defs>
        <rect width="200" height="200" fill="url(#grid)" />

        {/* outer arcs */}
        <motion.circle
          cx="100" cy="100" r="78"
          stroke="var(--color-blueprint)" strokeWidth="0.8" opacity="0.4"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: drawn ? 1 : 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        />
        <motion.circle
          cx="100" cy="100" r="58"
          stroke="var(--color-blueprint)" strokeWidth="0.8" opacity="0.55"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: drawn ? 1 : 0 }}
          transition={{ duration: 1.2, delay: 0.15, ease: "easeInOut" }}
        />

        {/* check */}
        <motion.path
          d="M70 102 L92 124 L134 80"
          stroke="var(--color-primary)"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: drawn ? 1 : 0 }}
          transition={{ duration: 0.7, delay: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
        />

        {/* corner ticks */}
        {[
          [20, 20, "M20 28 L20 20 L28 20"],
          [180, 20, "M180 28 L180 20 L172 20"],
          [20, 180, "M20 172 L20 180 L28 180"],
          [180, 180, "M180 172 L180 180 L172 180"],
        ].map(([_, __, d]) => (
          <motion.path
            key={String(d)}
            d={d as string}
            stroke="var(--color-blueprint)"
            strokeWidth="1.2"
            initial={{ opacity: 0 }}
            animate={{ opacity: drawn ? 0.8 : 0 }}
            transition={{ delay: 1.6, duration: 0.4 }}
          />
        ))}
      </svg>

      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: drawn ? 1 : 0, y: drawn ? 0 : 6 }}
        transition={{ delay: 1.8, duration: 0.4 }}
        className="absolute inset-x-0 -bottom-2 text-center"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-accent px-3 py-1 text-[11px] font-semibold tracking-wider text-primary uppercase">
          <Check className="h-3 w-3" strokeWidth={3} /> Calibrated
        </span>
      </motion.div>
    </div>
  );
}
