import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useEffect } from "react";

type State = "idle" | "typing" | "error" | "success";

interface GearsProps {
  /** Cumulative rotation impulses (e.g., keystroke count). */
  impulse: number;
  state: State;
}

/**
 * Three precision gears in blueprint line-art.
 * Gear ratios are real: rotation proportional to 1 / radius, alternating signs.
 */
export function Gears({ impulse, state }: GearsProps) {
  // Base rotation driven by impulses. Each key turns the big gear ~8°.
  const base = useMotionValue(0);
  const spring = useSpring(base, { stiffness: 120, damping: 18, mass: 0.6 });

  useEffect(() => {
    const step = state === "success" ? 360 : state === "typing" ? 8 : 4;
    base.set(impulse * step);
  }, [impulse, state, base]);

  // Gear A: radius 44 (big). Gears B,C: radius 26, 22.
  const rotA = spring;
  const rotB = useTransform(spring, (v) => -v * (44 / 26));
  const rotC = useTransform(spring, (v) => -v * (44 / 22));

  const stroke = state === "error" ? "var(--color-destructive)" : "var(--color-blueprint)";

  return (
    <div
      aria-hidden
      style={{ position: "relative", width: "100%", maxWidth: 280, height: 160, margin: "0 auto", userSelect: "none" }}
    >
      {/* Engineering corner markers */}
      <span className="corner-marker top-0 left-0 border-t-2 border-l-2" />
      <span className="corner-marker top-0 right-0 border-t-2 border-r-2" />
      <span className="corner-marker bottom-0 left-0 border-b-2 border-l-2" />
      <span className="corner-marker bottom-0 right-0 border-b-2 border-r-2" />

      <motion.svg
        viewBox="0 0 280 160"
        preserveAspectRatio="xMidYMid meet"
        width="100%"
        height="100%"
        style={{ display: "block" }}
        animate={
          state === "error"
            ? { x: [0, -1.5, 1.5, -1, 1, 0] }
            : { x: 0 }
        }
        transition={{ duration: 0.35 }}
      >
        {/* Measurement line */}
        <g stroke={stroke} strokeWidth="0.6" opacity="0.35">
          <line x1="20" y1="148" x2="260" y2="148" />
          <line x1="20" y1="144" x2="20" y2="152" />
          <line x1="260" y1="144" x2="260" y2="152" />
          <line x1="140" y1="144" x2="140" y2="152" />
        </g>

        {/* Connecting shaft with success/error pulse */}
        <line
          x1="70"
          y1="78"
          x2="210"
          y2="78"
          stroke={stroke}
          strokeWidth="1"
          opacity="0.5"
          strokeDasharray="3 3"
        />
        {(state === "error" || state === "success") && (
          <motion.line
            x1="70"
            y1="78"
            x2="210"
            y2="78"
            stroke={state === "error" ? "var(--color-destructive)" : "var(--color-primary)"}
            strokeWidth="1.6"
            initial={{ pathLength: 0, opacity: 0.8 }}
            animate={{ pathLength: 1, opacity: 0 }}
            transition={{ duration: state === "success" ? 1.1 : 0.6 }}
          />
        )}

        {/* Gear A — large, left */}
        <motion.g style={{ rotate: rotA, originX: "90px", originY: "78px" }}>
          <Gear cx={90} cy={78} r={44} teeth={14} stroke={stroke} />
        </motion.g>
        {/* Gear B — medium, right-top */}
        <motion.g style={{ rotate: rotB, originX: "190px", originY: "56px" }}>
          <Gear cx={190} cy={56} r={26} teeth={10} stroke={stroke} />
        </motion.g>
        {/* Gear C — small, right-bottom */}
        <motion.g style={{ rotate: rotC, originX: "210px", originY: "108px" }}>
          <Gear cx={210} cy={108} r={22} teeth={9} stroke={stroke} />
        </motion.g>

        {/* Authenticating halo */}
        {state === "success" && (
          <motion.circle
            cx="90"
            cy="78"
            r="52"
            fill="none"
            stroke="var(--color-primary)"
            strokeWidth="1"
            initial={{ pathLength: 0, opacity: 0.9 }}
            animate={{ pathLength: 1, opacity: 0 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          />
        )}
      </motion.svg>
    </div>
  );
}

function Gear({
  cx,
  cy,
  r,
  teeth,
  stroke,
}: {
  cx: number;
  cy: number;
  r: number;
  teeth: number;
  stroke: string;
}) {
  const toothHeight = r * 0.18;
  const innerR = r;
  const outerR = r + toothHeight;
  const path: string[] = [];
  const total = teeth * 2;
  for (let i = 0; i < total; i++) {
    const a0 = (i / total) * Math.PI * 2;
    const a1 = ((i + 1) / total) * Math.PI * 2;
    const rad = i % 2 === 0 ? outerR : innerR;
    const x = cx + Math.cos(a0) * rad;
    const y = cy + Math.sin(a0) * rad;
    path.push(`${i === 0 ? "M" : "L"} ${x.toFixed(2)} ${y.toFixed(2)}`);
    const x1 = cx + Math.cos(a1) * rad;
    const y1 = cy + Math.sin(a1) * rad;
    path.push(`L ${x1.toFixed(2)} ${y1.toFixed(2)}`);
  }
  path.push("Z");
  return (
    <g fill="none" stroke={stroke} strokeWidth="1.2" strokeLinejoin="round">
      <path d={path.join(" ")} />
      <circle cx={cx} cy={cy} r={r * 0.55} />
      <circle cx={cx} cy={cy} r={r * 0.12} fill={stroke} opacity="0.6" />
      {/* spokes */}
      {[0, 60, 120].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <line
            key={deg}
            x1={cx + Math.cos(rad) * r * 0.15}
            y1={cy + Math.sin(rad) * r * 0.15}
            x2={cx + Math.cos(rad) * r * 0.5}
            y2={cy + Math.sin(rad) * r * 0.5}
          />
        );
      })}
    </g>
  );
}
