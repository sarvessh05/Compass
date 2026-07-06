import { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { CompassLogo } from "@/components/compass/Logo";

export default function Home() {
  useEffect(() => {
    document.title = "Compass — Run your business. Not your paperwork.";
  }, []);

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
        transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
        className="relative flex max-w-lg flex-col items-center text-center"
      >
        <CompassLogo size={36} />
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Run your business.
          <br />
          <span className="text-muted-foreground">Not your paperwork.</span>
        </h1>
        <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground">
          Compass is the ERP that runs like a precision machine — quiet,
          deliberate, and built for teams who care about the details.
        </p>
        <div className="mt-8 flex items-center gap-3">
          <Link
            to="/login"
            className="btn-physical inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground"
          >
            Sign in
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            to="/signup"
            className="inline-flex h-11 items-center rounded-xl border border-input bg-card px-5 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
          >
            Create account
          </Link>
        </div>
      </motion.main>
    </div>
  );
}
