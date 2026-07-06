import { motion } from "motion/react";

export function CompassLogo({ size = 28 }: { size?: number }) {
  return (
    <motion.div
      whileHover={{ rotate: 18 }}
      transition={{ type: "spring", stiffness: 220, damping: 14 }}
      className="inline-flex items-center gap-2.5"
    >
      <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden>
        <circle cx="16" cy="16" r="13" stroke="currentColor" strokeWidth="1.4" />
        <circle cx="16" cy="16" r="2" fill="currentColor" />
        <path d="M16 5 L19 16 L16 27 L13 16 Z" fill="currentColor" opacity="0.85" />
        <path d="M16 5 L19 16 L16 16 Z" fill="currentColor" />
      </svg>
      <span className="text-lg font-bold tracking-tight text-foreground">
        Compass
      </span>
    </motion.div>
  );
}
