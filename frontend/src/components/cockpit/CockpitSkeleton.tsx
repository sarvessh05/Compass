import { Skeleton } from "@/components/ui/skeleton";

export function CockpitSkeleton() {
  return (
    <div className="relative min-h-screen bg-background">
      {/* Blueprint Grid Background */}
      <div className="pointer-events-none absolute inset-0 blueprint-grid" aria-hidden />

      <div className="relative space-y-6 p-6 lg:p-8">
        {/* ROW 1: Cockpit Health Panel Skeleton */}
        <div className="rounded-2xl border border-border bg-card p-6 lg:p-8">
          <div className="grid gap-8 xl:grid-cols-[1.6fr_1fr]">
            <div className="space-y-4">
              <div className="space-y-2">
                <Skeleton className="h-3.5 w-24" />
                <Skeleton className="h-7 w-64" />
                <Skeleton className="h-4 w-96 max-w-full" />
              </div>
              
              {/* Mock Gauges */}
              <div className="grid grid-cols-2 gap-4 pt-4 sm:grid-cols-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="flex flex-col items-center p-4 border border-border rounded-xl space-y-3">
                    <Skeleton className="h-16 w-16 rounded-full" />
                    <Skeleton className="h-4 w-16" />
                    <Skeleton className="h-3 w-8" />
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6">
              <div className="space-y-2">
                <Skeleton className="h-3.5 w-28" />
                <Skeleton className="h-4 w-48 max-w-full" />
              </div>
              
              {/* Mock KPI Strip */}
              <div className="grid gap-4 sm:grid-cols-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="p-4 border border-border rounded-xl space-y-2.5">
                    <Skeleton className="h-3 w-16" />
                    <Skeleton className="h-6 w-20" />
                    <Skeleton className="h-3 w-10" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ROW 2: Attention & Live Panel Skeleton */}
        <div className="grid gap-6 lg:grid-cols-[1.75fr_1fr]">
          <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
            <Skeleton className="h-5 w-40" />
            <div className="space-y-3">
              <Skeleton className="h-20 w-full rounded-xl" />
              <Skeleton className="h-20 w-full rounded-xl" />
              <Skeleton className="h-20 w-full rounded-xl" />
            </div>
          </div>
          
          <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
            <Skeleton className="h-5 w-32" />
            <div className="space-y-3">
              <Skeleton className="h-12 w-full rounded-lg" />
              <Skeleton className="h-12 w-full rounded-lg" />
              <Skeleton className="h-12 w-full rounded-lg" />
            </div>
          </div>
        </div>

        {/* ROW 3: Action Panel Skeleton */}
        <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
          <Skeleton className="h-5 w-36" />
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-24 w-full rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
