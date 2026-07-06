import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Eye, EyeOff, Loader2, Check } from "lucide-react";
import { Gears } from "@/components/compass/Gears";
import { FloatingField } from "@/components/compass/FloatingField";
import { CompassLogo } from "@/components/compass/Logo";
import { PasswordChecklist, evaluateRules } from "@/components/compass/PasswordChecklist";
import { setOnboarding } from "@/lib/onboarding-store";

type Status = "idle" | "typing" | "submitting" | "error" | "success";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Signup() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [emailTouched, setEmailTouched] = useState(false);
  const [pwdFocused, setPwdFocused] = useState(false);
  const [confirmTouched, setConfirmTouched] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const impulses = useRef(0);
  const [impulse, setImpulse] = useState(0);

  useEffect(() => {
    document.title = "Create your account — Compass";
  }, []);

  const emailValid = EMAIL_RE.test(email);
  const emailError = emailTouched && email.length > 0 && !emailValid ? "Enter a valid email address" : null;

  const ruleResults = evaluateRules(password);
  const passwordStrong = ruleResults.every((r) => r.passed);

  const confirmMatches = confirm.length > 0 && confirm === password;
  const confirmError =
    confirmTouched && confirm.length > 0 && !confirmMatches ? "Passwords don't match" : null;

  const canSubmit = name.trim().length > 0 && emailValid && passwordStrong && confirmMatches;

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
    setConfirmTouched(true);
    if (!canSubmit) {
      setStatus("error");
      return;
    }
    setStatus("submitting");
    await new Promise((r) => setTimeout(r, 1100));
    setStatus("success");
    setOnboarding({ ownerName: name.trim(), email: email.trim() });
    await new Promise((r) => setTimeout(r, 900));
    navigate("/onboarding/welcome");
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
        transition={{ duration: 0.5, ease: [0.2, 0.8, 0.2, 1] }}
        className="relative w-full max-w-sm"
      >
        <div className="flex flex-col items-center text-center">
          <CompassLogo />
          <p className="mt-3 text-[15px] font-light leading-snug text-muted-foreground">
            A precision machine
            <br />
            <span className="text-foreground/80">for your business.</span>
          </p>
        </div>

        <div className="mt-8 mb-2">
          <Gears impulse={impulse} state={gearState} />
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3" noValidate>
          <FloatingField
            label="Full name"
            autoComplete="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              tick();
            }}
          />

          <FloatingField
            label="Work email"
            type="email"
            autoComplete="email"
            value={email}
            error={emailError}
            trailing={
              emailValid ? (
                <motion.span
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
            }}
            onBlur={() => setEmailTouched(true)}
          />

          <div>
            <FloatingField
              label="Password"
              type={showPwd ? "text" : "password"}
              autoComplete="new-password"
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
              }}
              onFocus={() => setPwdFocused(true)}
              onBlur={() => setPwdFocused(false)}
            />
            <PasswordChecklist value={password} show={pwdFocused || password.length > 0} />
          </div>

          <FloatingField
            label="Confirm password"
            type={showPwd ? "text" : "password"}
            autoComplete="new-password"
            value={confirm}
            error={confirmError}
            trailing={
              confirmMatches ? (
                <motion.span
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[color-mix(in_oklab,var(--success)_18%,transparent)] text-[var(--color-success)]"
                >
                  <Check className="h-3 w-3" strokeWidth={3} />
                </motion.span>
              ) : null
            }
            onChange={(e) => {
              setConfirm(e.target.value);
              tick();
            }}
            onBlur={() => setConfirmTouched(true)}
          />

          <button
            type="submit"
            disabled={status === "submitting" || status === "success"}
            className="btn-physical relative mt-2 inline-flex h-11 w-full items-center justify-center rounded-xl bg-primary text-sm font-semibold tracking-tight text-primary-foreground disabled:cursor-not-allowed disabled:opacity-90"
          >
            <AnimatePresence mode="wait" initial={false}>
              {status === "submitting" ? (
                <motion.span key="l" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="inline-flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Calibrating…
                </motion.span>
              ) : status === "success" ? (
                <motion.span key="s" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="inline-flex items-center gap-2">
                  <Check className="h-4 w-4" strokeWidth={3} />
                  Aligned
                </motion.span>
              ) : (
                <motion.span key="d" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                  Create account
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-muted-foreground">
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-foreground hover:text-primary">
            Sign in
          </Link>
        </p>
      </motion.main>
    </div>
  );
}
