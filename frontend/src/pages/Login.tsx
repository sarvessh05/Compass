import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Eye, EyeOff, Loader2, Check } from "lucide-react";
import { Gears } from "@/components/compass/Gears";
import { FloatingField } from "@/components/compass/FloatingField";
import { CompassLogo } from "@/components/compass/Logo";

type Status = "idle" | "typing" | "submitting" | "error" | "success";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [remember, setRemember] = useState(true);
  const [emailTouched, setEmailTouched] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [formError, setFormError] = useState<string | null>(null);
  const impulses = useRef(0);
  const [impulse, setImpulse] = useState(0);

  useEffect(() => {
    document.title = "Sign in — Compass";
  }, []);

  const emailValid = EMAIL_RE.test(email);
  const emailError = emailTouched && email.length > 0 && !emailValid ? "Enter a valid email address" : null;

  const tick = () => {
    impulses.current += 1;
    setImpulse(impulses.current);
    if (status !== "submitting" && status !== "success") setStatus("typing");
  };

  const gearState = useMemo(() => {
    if (status === "submitting" || status === "success") return "success" as const;
    if (status === "error") return "error" as const;
    if (status === "typing") return "typing" as const;
    return "idle" as const;
  }, [status]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setEmailTouched(true);
    if (!emailValid) {
      setFormError("Please check your email address.");
      setStatus("error");
      return;
    }
    if (password.length < 1) {
      setFormError("Enter your password to continue.");
      setStatus("error");
      return;
    }

    setFormError(null);
    setStatus("submitting");
    // Simulated auth
    await new Promise((r) => setTimeout(r, 1100));

    // Demo: any password "wrong" triggers error scene; otherwise success.
    if (password.toLowerCase() === "wrong") {
      setStatus("error");
      setFormError("That email and password don't match.");
      return;
    }

    setStatus("success");
    await new Promise((r) => setTimeout(r, 900));
    navigate("/");
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background px-4 py-12">
      {/* Blueprint grid */}
      <div className="blueprint-grid pointer-events-none absolute inset-0" />

      {/* Outer measurement corner markers */}
      <span className="corner-marker top-6 left-6 border-t border-l" />
      <span className="corner-marker top-6 right-6 border-t border-r" />
      <span className="corner-marker bottom-6 left-6 border-b border-l" />
      <span className="corner-marker bottom-6 right-6 border-b border-r" />

      <motion.main
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
        className="relative w-full max-w-sm"
      >
        {/* Brand */}
        <div className="flex flex-col items-center text-center">
          <CompassLogo />
          <p className="mt-3 text-[15px] font-light leading-snug text-muted-foreground">
            Run your business.
            <br />
            <span className="text-foreground/80">Not your paperwork.</span>
          </p>
        </div>

        {/* Mechanical assembly */}
        <div className="mt-8 mb-2">
          <Gears impulse={impulse} state={gearState} />
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-4 space-y-3" noValidate>
          <FloatingField
            label="Email"
            type="email"
            autoComplete="email"
            inputMode="email"
            value={email}
            error={emailError}
            trailing={
              emailValid ? (
                <motion.span
                  key="ok"
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[color-mix(in_oklab,var(--success)_18%,transparent)] text-[var(--color-success)]"
                >
                  <Check className="h-3 w-3" strokeWidth={3} />
                </motion.span>
              ) : null
            }
            onChange={(e) => {
              setEmail(e.target.value);
              tick();
              if (status === "error") {
                setStatus("typing");
                setFormError(null);
              }
            }}
            onBlur={() => setEmailTouched(true)}
          />

          <FloatingField
            label="Password"
            type={showPwd ? "text" : "password"}
            autoComplete="current-password"
            value={password}
            trailing={
              <button
                type="button"
                onClick={() => setShowPwd((s) => !s)}
                className="rounded-md p-1 text-muted-foreground transition-colors hover:text-foreground"
                aria-label={showPwd ? "Hide password" : "Show password"}
                tabIndex={-1}
              >
                {showPwd ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            }
            onChange={(e) => {
              setPassword(e.target.value);
              tick();
              if (status === "error") {
                setStatus("typing");
                setFormError(null);
              }
            }}
          />

          <div className="flex items-center justify-between pt-0.5 text-xs">
            <label className="flex cursor-pointer items-center gap-2 text-muted-foreground select-none">
              <span
                className={[
                  "relative inline-flex h-4 w-4 items-center justify-center rounded-[5px] border transition-colors",
                  remember
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-input bg-card",
                ].join(" ")}
              >
                <AnimatePresence>
                  {remember && (
                    <motion.span
                      initial={{ scale: 0.4, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.4, opacity: 0 }}
                      transition={{ duration: 0.12 }}
                    >
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </motion.span>
                  )}
                </AnimatePresence>
              </span>
              <input
                type="checkbox"
                className="sr-only"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
              />
              Remember me
            </label>
            <Link
              to="/forgot-password"
              className="font-medium text-foreground/70 transition-colors hover:text-primary"
            >
              Forgot password?
            </Link>
          </div>

          <AnimatePresence>
            {formError && status === "error" && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="rounded-lg border border-destructive/30 bg-[color-mix(in_oklab,var(--destructive)_8%,transparent)] px-3 py-2 text-xs font-medium text-destructive"
                role="alert"
              >
                {formError}
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="submit"
            disabled={status === "submitting" || status === "success"}
            className="btn-physical relative mt-1 inline-flex h-11 w-full items-center justify-center rounded-xl bg-primary text-sm font-semibold tracking-tight text-primary-foreground disabled:cursor-not-allowed disabled:opacity-90"
          >
            <AnimatePresence mode="wait" initial={false}>
              {status === "submitting" ? (
                <motion.span
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="inline-flex items-center gap-2"
                >
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Authenticating…
                </motion.span>
              ) : status === "success" ? (
                <motion.span
                  key="ok"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="inline-flex items-center gap-2"
                >
                  <Check className="h-4 w-4" strokeWidth={3} />
                  Aligned
                </motion.span>
              ) : (
                <motion.span key="default" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  Sign in
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {/* Divider */}
          <div className="relative pt-2">
            <div className="absolute inset-0 flex items-center" aria-hidden>
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center">
              <span className="bg-background px-3 text-[11px] font-medium tracking-wider text-muted-foreground uppercase">
                Or
              </span>
            </div>
          </div>

          <button
            type="button"
            disabled
            title="Coming soon"
            className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-input bg-card text-sm font-medium text-foreground/80 transition-colors hover:bg-secondary disabled:cursor-not-allowed"
          >
            <GoogleMark />
            Continue with Google
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          New to Compass?{" "}
          <Link to="/signup" className="font-semibold text-foreground hover:text-primary">
            Create an account
          </Link>
        </p>
      </motion.main>

      {/* Success exit overlay */}
      <AnimatePresence>
        {status === "success" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="pointer-events-none absolute inset-0 bg-background"
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function GoogleMark() {
  return (
    <svg width="16" height="16" viewBox="0 0 48 48" aria-hidden>
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.9 32.5 29.4 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.1 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.2-.1-2.3-.4-3.5z"/>
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.6 16 19 13 24 13c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.1 6.1 29.3 4 24 4 16.3 4 9.7 8.4 6.3 14.7z"/>
      <path fill="#4CAF50" d="M24 44c5.2 0 10-2 13.6-5.3l-6.3-5.2C29.2 35 26.7 36 24 36c-5.4 0-9.9-3.5-11.5-8.3l-6.5 5C9.5 39.6 16.2 44 24 44z"/>
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.1-4 5.5l6.3 5.2C41.4 35.6 44 30.2 44 24c0-1.2-.1-2.3-.4-3.5z"/>
    </svg>
  );
}
