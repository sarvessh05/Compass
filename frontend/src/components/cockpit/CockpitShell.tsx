import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Bell, ChevronDown, Command, Plus, Search } from "lucide-react";
import { CompassLogo } from "@/components/compass/Logo";
import { HUBS, MODULES } from "@/lib/cockpit-data";
import { useOnboarding } from "@/lib/onboarding-store";

interface CockpitShellProps {
  children: ReactNode;
  activeSlug?: string;
}

// Slugs that already have a real route wired up.
const LIVE_LINKS: Record<string, string> = {
  cockpit: "/cockpit",
  customers: "/customers/abc-industries",
  quotations: "/quotations/QT-2045",
  orders: "/orders/SO-3193",
  products: "/products/a4-copier-75",
  inventory: "/inventory/a4-copier-75",
  "purchase-orders": "/purchase-orders/PO-2026",
  production: "/production/floor",
};

export function CockpitShell({ children, activeSlug = "cockpit" }: CockpitShellProps) {
  const s = useOnboarding();
  const owner = (s.ownerName || "there").split(" ")[0];
  const company = s.companyName || "Compass Workspace";
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => { setNow(new Date()); const t = setInterval(() => setNow(new Date()), 60_000); return () => clearInterval(t); }, []);
  const hour = now?.getHours() ?? 9;
  const greeting = now == null ? "Welcome" : hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const dateLabel = now ? now.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" }) : "";

  // Group modules by hub
  const hubItems = useMemo(() => {
    const byHub: Record<string, typeof MODULES[number][]> = {};
    for (const m of MODULES) (byHub[m.hub] ??= []).push(m);
    return byHub;
  }, []);

  const activeHub = MODULES.find((m) => m.slug === activeSlug)?.hub ?? "command";
  const [openHubs, setOpenHubs] = useState<Record<string, boolean>>(() => ({ [activeHub]: true }));
  const toggle = (id: string) => setOpenHubs((o) => ({ ...o, [id]: !o[id] }));

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="flex min-h-screen">
        {/* ── Sidebar ── */}
        <aside className="hidden w-[240px] shrink-0 border-r border-border bg-card/40 lg:flex lg:flex-col">
          <div className="flex h-16 items-center gap-2 border-b border-border px-5">
            <CompassLogo />
          </div>
          <nav className="flex-1 overflow-y-auto px-3 py-4">
            {HUBS.map((hub) => {
              const items = hubItems[hub.id] ?? [];
              if (items.length === 0) return null;
              const isOpen = openHubs[hub.id] ?? hub.id === activeHub;
              const hasActive = items.some((i) => i.slug === activeSlug);
              return (
                <div key={hub.id} className="mb-2">
                  <button
                    type="button"
                    onClick={() => toggle(hub.id)}
                    className={[
                      "group flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left transition-colors",
                      hasActive ? "text-foreground" : "text-foreground/80 hover:bg-secondary",
                    ].join(" ")}
                    aria-expanded={isOpen}
                  >
                    <div className="flex flex-col">
                      <span className="text-[10px] font-bold tracking-[0.2em] text-blueprint uppercase">
                        {hub.label}
                      </span>
                      <span className="text-[10px] text-muted-foreground normal-case tracking-normal">
                        {hub.hint}
                      </span>
                    </div>
                    <ChevronDown className={`h-3.5 w-3.5 text-muted-foreground transition-transform ${isOpen ? "" : "-rotate-90"}`} />
                  </button>
                  {isOpen && (
                    <ul className="mt-1 space-y-0.5 pl-1">
                      {items.map((m) => {
                        const isActive = m.slug === activeSlug;
                        const cls = [
                          "group flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-sm transition-colors",
                          isActive
                            ? "bg-accent font-semibold text-primary"
                            : "text-foreground/75 hover:bg-secondary hover:text-foreground",
                        ].join(" ");
                        const dot = (
                          <span
                            className={[
                              "h-1.5 w-1.5 rounded-full",
                              isActive ? "bg-primary" : "bg-border group-hover:bg-muted-foreground/60",
                            ].join(" ")}
                          />
                        );
                        const linkTo = LIVE_LINKS[m.slug];
                        return (
                          <li key={m.slug}>
                            {linkTo ? (
                              <Link to={linkTo} className={cls}>
                                {dot}{m.label}
                              </Link>
                            ) : (
                              <span className={cls + " cursor-not-allowed opacity-70"}>{dot}{m.label}</span>
                            )}
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              );
            })}
          </nav>
          <div className="border-t border-border p-3">
            <div className="rounded-lg border border-dashed border-border bg-card/60 p-3">
              <div className="text-[10px] font-bold tracking-[0.16em] text-blueprint uppercase">
                Workspace
              </div>
              <div className="mt-1 truncate text-sm font-semibold">{company}</div>
              <div className="text-[11px] text-muted-foreground capitalize">
                {s.model ?? "general"} · {s.currency}
              </div>
            </div>
          </div>
        </aside>

        {/* ── Main ── */}
        <main className="min-w-0 flex-1">
          <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b border-border bg-background/85 px-6 backdrop-blur">
            <div className="hidden flex-1 lg:block">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
                {greeting}, {owner}
              </p>
              <p className="text-[13px] text-muted-foreground" suppressHydrationWarning>
                {dateLabel || "\u00a0"}
              </p>
            </div>
            <div className="flex flex-1 items-center gap-2 lg:max-w-md">
              <div className="relative w-full">
                <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Jump to anything — orders, customers, products…"
                  readOnly
                  onClick={() => window.dispatchEvent(new CustomEvent("open-command-palette"))}
                  className="h-10 w-full rounded-lg border border-border bg-card pr-14 pl-9 text-sm placeholder:text-muted-foreground focus:border-ring focus:ring-2 focus:ring-ring/30 focus:outline-none cursor-pointer"
                />
                <kbd 
                  onClick={() => window.dispatchEvent(new CustomEvent("open-command-palette"))}
                  className="absolute top-1/2 right-2.5 inline-flex h-6 -translate-y-1/2 items-center gap-1 rounded border border-border bg-secondary px-1.5 font-mono text-[10px] font-semibold text-muted-foreground cursor-pointer"
                >
                  <Command className="h-3 w-3" />K
                </kbd>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                className="btn-physical relative inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-card text-foreground/80 hover:text-foreground"
                aria-label="Notifications"
              >
                <Bell className="h-4 w-4" />
                <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-destructive ring-2 ring-card" />
              </button>
              <button
                type="button"
                className="btn-physical inline-flex h-10 items-center gap-1.5 rounded-lg bg-primary px-3.5 text-sm font-semibold text-primary-foreground"
              >
                <Plus className="h-4 w-4" /> New
              </button>
            </div>
          </header>

          {children}
        </main>
      </div>
    </div>
  );
}
