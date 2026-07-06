import { motion, AnimatePresence } from "motion/react";
import { Check, Minus } from "lucide-react";

export interface PasswordRule {
  label: string;
  test: (value: string) => boolean;
}

export const DEFAULT_RULES: PasswordRule[] = [
  { label: "At least 8 characters", test: (v) => v.length >= 8 },
  { label: "One uppercase letter", test: (v) => /[A-Z]/.test(v) },
  { label: "One number", test: (v) => /\d/.test(v) },
  { label: "One symbol", test: (v) => /[^A-Za-z0-9]/.test(v) },
];

export function evaluateRules(value: string, rules: PasswordRule[] = DEFAULT_RULES) {
  return rules.map((r) => ({ label: r.label, passed: r.test(value) }));
}

export function PasswordChecklist({
  value,
  show,
  rules = DEFAULT_RULES,
}: {
  value: string;
  show: boolean;
  rules?: PasswordRule[];
}) {
  const results = evaluateRules(value, rules);
  return (
    <AnimatePresence initial={false}>
      {show && (
        <motion.ul
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
          className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1.5 overflow-hidden px-1 text-xs"
        >
          {results.map((r) => (
            <li key={r.label} className="flex items-center gap-1.5">
              <motion.span
                animate={{
                  backgroundColor: r.passed
                    ? "color-mix(in oklab, var(--success) 18%, transparent)"
                    : "color-mix(in oklab, var(--muted-foreground) 12%, transparent)",
                  color: r.passed ? "var(--color-success)" : "var(--color-muted-foreground)",
                  scale: r.passed ? 1 : 0.95,
                }}
                transition={{ duration: 0.18 }}
                className="inline-flex h-4 w-4 items-center justify-center rounded-full"
              >
                {r.passed ? <Check className="h-3 w-3" strokeWidth={3} /> : <Minus className="h-3 w-3" />}
              </motion.span>
              <span
                className={
                  r.passed ? "text-foreground/80" : "text-muted-foreground"
                }
              >
                {r.label}
              </span>
            </li>
          ))}
        </motion.ul>
      )}
    </AnimatePresence>
  );
}
