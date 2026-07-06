import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Loader2, Check, ArrowLeft } from "lucide-react";
import { Gears } from "@/components/compass/Gears";
import { FloatingField } from "@/components/compass/FloatingField";
import { CompassLogo } from "@/components/compass/Logo";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState(false);
  const [status, setStatus] = useState<"idle" | "typing" | "submitting" | "sent">("idle");
  const [impulse, setImpulse] = useState(0);

  useEffect(() => {
    document.title = "Reset your password — Compass";
  }, []);

  const valid = EMAIL_RE.test(email);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (!valid) return;
    setStatus("submitting");
    await new Promise((r) => setTimeout(r, 1100));
    setStatus("sent");
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-12">
      <div className="blueprint-grid pointer-events-none absolute inset-0" />
      <span className="corner-marker top-6 left-6 border-t border-l" />
      <span className="corner-marker top-6 right-6 border-t border-r" />
      <span className="corner-marker bottom-6 left-6 border-b border-l" />
      <span className="corner-marker bottom-6 right-6 border-b border-r" />

      <motion.main
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-sm"
      >
        <div className="flex flex-col items-center text-center">
          <CompassLogo />
          <p className="mt-3 text-[15px] font-light text-muted-foreground">
            Misplaced your key?
          </p>
        </div>

        <div className="mt-8 mb-2">
          <Gears impulse={impulse} state={status === "submitting" || status === "sent" ? "success" : status === "typing" ? "typing" : "idle"} />
        </div>

        <AnimatePresence mode="wait">
          {status === "sent" ? (
            <motion.div
              key="sent"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-xl border border-border bg-card p-4 text-center"
            >
              <div className="mx-auto mb-2 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[color-mix(in_oklab,var(--success)_18%,transparent)] text-[var(--color-success)]">
                <Check className="h-4 w-4" strokeWidth={3} />
              </div>
              <p className="text-sm font-semibold text-foreground">Check your inbox</p>
              <p className="mt-1 text-xs text-muted-foreground">
                We sent a reset link to <span className="font-medium text-foreground">{email}</span>.
              </p>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              onSubmit={submit}
              className="space-y-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              noValidate
            >
              <FloatingField
                label="Email"
                type="email"
                autoComplete="email"
                value={email}
                error={touched && email.length > 0 && !valid ? "Enter a valid email address" : null}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setImpulse((i) => i + 1);
                  setStatus("typing");
                }}
                onBlur={() => setTouched(true)}
              />
              <button
                type="submit"
                disabled={status === "submitting"}
                className="btn-physical relative mt-1 inline-flex h-11 w-full items-center justify-center rounded-xl bg-primary text-sm font-semibold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-90"
              >
                {status === "submitting" ? (
                  <span className="inline-flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending link…
                  </span>
                ) : (
                  "Send reset link"
                )}
              </button>
            </motion.form>
          )}
        </AnimatePresence>

        <Link
          to="/login"
          className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to sign in
        </Link>
      </motion.main>
    </div>
  );
}
