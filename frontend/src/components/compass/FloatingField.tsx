import { useId, useState, forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import { motion, AnimatePresence } from "motion/react";

interface FloatingFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "placeholder"> {
  label: string;
  trailing?: ReactNode;
  error?: string | null;
}

export const FloatingField = forwardRef<HTMLInputElement, FloatingFieldProps>(
  function FloatingField({ label, trailing, error, id, value, onFocus, onBlur, className, ...rest }, ref) {
    const reactId = useId();
    const inputId = id ?? reactId;
    const [focused, setFocused] = useState(false);
    const hasValue = typeof value === "string" && value.length > 0;
    const floated = focused || hasValue;

    return (
      <div className="field">
        <div
          className={[
            "relative rounded-xl border bg-card transition-[border-color,box-shadow] duration-200",
            error
              ? "border-destructive shadow-[0_0_0_4px_color-mix(in_oklab,var(--destructive)_15%,transparent)]"
              : focused
                ? "border-ring shadow-[0_0_0_4px_color-mix(in_oklab,var(--ring)_18%,transparent)]"
                : "border-input",
          ].join(" ")}
        >
          <label
            htmlFor={inputId}
            className={[
              "pointer-events-none absolute left-3.5 origin-left select-none text-muted-foreground transition-all duration-200",
              floated
                ? "top-1.5 text-[11px] font-medium tracking-wide text-foreground/70"
                : "top-1/2 -translate-y-1/2 text-sm",
            ].join(" ")}
          >
            {label}
          </label>
          <input
            id={inputId}
            ref={ref}
            value={value}
            onFocus={(e) => {
              setFocused(true);
              onFocus?.(e);
            }}
            onBlur={(e) => {
              setFocused(false);
              onBlur?.(e);
            }}
            className={[
              "w-full bg-transparent px-3.5 pt-5 pb-1.5 text-sm font-medium text-foreground outline-none",
              trailing ? "pr-10" : "",
              className ?? "",
            ].join(" ")}
            {...rest}
          />
          {trailing && (
            <div className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground">
              {trailing}
            </div>
          )}
        </div>
        <AnimatePresence initial={false}>
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -4, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: -4, height: 0 }}
              transition={{ duration: 0.18 }}
              className="mt-1.5 px-1 text-xs font-medium text-destructive"
            >
              {error}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    );
  },
);
