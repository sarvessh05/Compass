import { motion } from "motion/react";
import { Link, useLocation } from "react-router-dom";
import { Check } from "lucide-react";
import type { ReactNode } from "react";
import { CompassLogo } from "@/components/compass/Logo";
import { ONBOARDING_STEPS, type OnboardingSlug } from "@/lib/onboarding-store";

interface Props {
  slug: OnboardingSlug;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  /** Right rail (live preview, illustration). Hidden on mobile. */
  aside?: ReactNode;
  children: ReactNode;
  /** Footer area: back link + primary CTA */
  footer?: ReactNode;
}

export function OnboardingShell({ slug, eyebrow, title, subtitle, aside, children, footer }: Props) {
  const { pathname } = useLocation();
  const currentIndex = ONBOARDING_STEPS.findIndex((s) => s.slug === slug);

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <div className="blueprint-grid pointer-events-none absolute inset-0" />
      <span className="corner-marker top-6 left-6 border-t border-l" />
      <span className="corner-marker top-6 right-6 border-t border-r" />
      <span className="corner-marker bottom-6 left-6 border-b border-l" />
      <span className="corner-marker bottom-6 right-6 border-b border-r" />

      {/* Top bar */}
      <header className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-6 pt-6">
        <CompassLogo size={26} />
        <div className="hidden items-center gap-2 text-[11px] font-medium tracking-wider text-muted-foreground uppercase sm:flex">
          <span>Setup</span>
          <span className="text-foreground/40">·</span>
          <span className="text-foreground">
            {String(currentIndex + 1).padStart(2, "0")} / {String(ONBOARDING_STEPS.length).padStart(2, "0")}
          </span>
        </div>
      </header>

      {/* Progress rail */}
      <div className="relative z-10 mx-auto mt-6 max-w-6xl px-6">
        <ol className="grid grid-cols-8 gap-1.5">
          {ONBOARDING_STEPS.map((step, i) => {
            const done = i < currentIndex;
            const active = i === currentIndex;
            return (
              <li key={step.slug} className="flex flex-col gap-1.5">
                <motion.div
                  className="h-[3px] rounded-full"
                  initial={false}
                  animate={{
                    backgroundColor: done
                      ? "var(--color-primary)"
                      : active
                        ? "var(--color-blueprint)"
                        : "color-mix(in oklab, var(--foreground) 10%, transparent)",
                    opacity: done || active ? 1 : 0.6,
                  }}
                  transition={{ duration: 0.4 }}
                />
                <span
                  className={[
                    "hidden text-[10px] font-medium tracking-wide uppercase md:block",
                    active ? "text-foreground" : done ? "text-foreground/70" : "text-muted-foreground/70",
                  ].join(" ")}
                >
                  {done && <Check className="mr-1 inline h-3 w-3" strokeWidth={3} />}
                  {step.label}
                </span>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Body */}
      <main className="relative z-10 mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 pt-12 pb-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)]">
        <motion.section
          key={pathname}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
          className="min-w-0"
        >
          {eyebrow && (
            <p className="mb-3 text-[11px] font-semibold tracking-[0.18em] text-blueprint uppercase">
              {eyebrow}
            </p>
          )}
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{title}</h1>
          {subtitle && (
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">{subtitle}</p>
          )}
          <div className="mt-8">{children}</div>
          {footer && <div className="mt-10 flex items-center justify-between gap-4">{footer}</div>}
        </motion.section>

        {aside && (
          <motion.aside
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.2, 0.8, 0.2, 1] }}
            className="hidden lg:block"
          >
            <div className="sticky top-10">{aside}</div>
          </motion.aside>
        )}
      </main>
    </div>
  );
}

export function OnboardingNavButton({
  to,
  disabled,
  children,
  onClick,
  variant = "primary",
}: {
  to?: string;
  disabled?: boolean;
  children: ReactNode;
  onClick?: () => void;
  variant?: "primary" | "ghost";
}) {
  const base =
    variant === "primary"
      ? "inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-[0_1px_0_0_rgba(255,255,255,0.15)_inset,0_8px_20px_-12px_var(--color-primary)] transition-all duration-150 hover:-translate-y-px active:translate-y-0 active:shadow-none disabled:cursor-not-allowed disabled:opacity-50"
      : "inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground";

  if (to && !disabled) {
    return (
      <Link to={to} className={base} onClick={onClick}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" disabled={disabled} onClick={onClick} className={base}>
      {children}
    </button>
  );
}
