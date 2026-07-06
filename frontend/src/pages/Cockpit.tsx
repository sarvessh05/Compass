import { useEffect } from "react";
import { CockpitShell } from "@/components/cockpit/CockpitShell";
import { GaugeCluster } from "@/components/cockpit/GaugeCluster";
import { KPIStrip } from "@/components/cockpit/KPIStrip";
import { AttentionPanel } from "@/components/cockpit/AttentionPanel";
import { LivePanel } from "@/components/cockpit/LivePanel";
import { ActionPanel } from "@/components/cockpit/ActionPanel";

export default function Cockpit() {
  useEffect(() => {
    document.title = "Cockpit — Compass";
  }, []);

  return (
    <CockpitShell activeSlug="cockpit">
      <div className="relative">
        {/* faint blueprint behind the page */}
        <div className="pointer-events-none absolute inset-0 blueprint-grid" aria-hidden />

        <div className="relative space-y-6 p-6 lg:p-8">
          {/* ── ROW 1 · Health (Question 01) ── */}
          <section className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 lg:p-8">
            <div className="grid gap-8 xl:grid-cols-[1.6fr_1fr]">
              <div>
                <p className="text-[10px] font-bold tracking-[0.22em] text-blueprint uppercase">
                  Question 01 · Health
                </p>
                <h1 className="mt-1 text-2xl font-bold tracking-tight text-foreground sm:text-[28px]">
                  How is your business?
                </h1>
                <p className="mt-1.5 max-w-md text-sm text-muted-foreground">
                  One number, four dimensions. Click any sub-score to drill into the records that
                  drive it.
                </p>
                <div className="mt-6">
                  <GaugeCluster />
                </div>
              </div>

              <div className="flex flex-col justify-between gap-6">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.22em] text-muted-foreground uppercase">
                    Today at a glance
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Live KPIs vs yesterday. Green deltas point the right way for each metric.
                  </p>
                </div>
                <KPIStrip />
              </div>
            </div>
          </section>

          {/* ── ROW 2 · Asymmetric: Attention dominates ── */}
          <section className="grid gap-6 lg:grid-cols-[1.75fr_1fr]">
            <AttentionPanel />
            <div className="flex flex-col gap-6">
              <LivePanel />
            </div>
          </section>

          {/* ── ROW 3 · Action ── */}
          <ActionPanel />

          {/* footer plate */}
          <footer className="flex items-center justify-between border-t border-dashed border-border pt-4">
            <p className="text-[10px] font-bold tracking-[0.2em] text-muted-foreground uppercase">
              Compass · Business Command Center · v0.1
            </p>
            <p className="text-[10px] font-bold tracking-[0.2em] text-muted-foreground uppercase tabular-nums">
              Last sync · just now
            </p>
          </footer>
        </div>
      </div>
    </CockpitShell>
  );
}
