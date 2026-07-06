import { useSyncExternalStore } from "react";

export type BusinessModel =
  | "distribution"
  | "manufacturing"
  | "project"
  | "trading"
  | "service"
  | "custom";

export interface OnboardingState {
  // identity
  ownerName: string;
  // profile
  companyName: string;
  logoDataUrl: string | null;
  industry: string;
  gstin: string;
  phone: string;
  email: string;
  website: string;
  address: string;
  // model
  model: BusinessModel | null;
  subType: string | null;
  customModules: string[];
  // preferences
  currency: string;
  timezone: string;
  financialYear: string;
  invoicePrefix: string;
  numberFormat: string;
  defaultTax: string;
  // branding
  accentHex: string;
  invoiceTheme: "classic" | "modern" | "minimal";
  // team
  invites: { email: string; role: "admin" | "manager" | "staff" }[];
  // import
  importChoice: "customers" | "products" | "suppliers" | "fresh" | null;
}

const KEY = "compass.onboarding.v1";

const initial: OnboardingState = {
  ownerName: "",
  companyName: "",
  logoDataUrl: null,
  industry: "",
  gstin: "",
  phone: "",
  email: "",
  website: "",
  address: "",
  model: null,
  subType: null,
  customModules: [],
  currency: "INR",
  timezone: "Asia/Kolkata",
  financialYear: "Apr–Mar",
  invoicePrefix: "INV-",
  numberFormat: "1,23,456.78",
  defaultTax: "GST 18%",
  accentHex: "#2F4FB8",
  invoiceTheme: "modern",
  invites: [],
  importChoice: null,
};

let state: OnboardingState = load();
const listeners = new Set<() => void>();

function load(): OnboardingState {
  if (typeof window === "undefined") return initial;
  try {
    const raw = window.sessionStorage.getItem(KEY);
    if (!raw) return initial;
    return { ...initial, ...(JSON.parse(raw) as Partial<OnboardingState>) };
  } catch {
    return initial;
  }
}

function persist() {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* ignore */
  }
}

export function setOnboarding(patch: Partial<OnboardingState>) {
  state = { ...state, ...patch };
  persist();
  listeners.forEach((l) => l());
}

export function resetOnboarding() {
  state = initial;
  persist();
  listeners.forEach((l) => l());
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function getSnapshot() {
  return state;
}

function getServerSnapshot() {
  return initial;
}

export function useOnboarding(): OnboardingState {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export const ONBOARDING_STEPS = [
  { slug: "welcome", label: "Welcome", to: "/onboarding/welcome" },
  { slug: "profile", label: "Business Profile", to: "/onboarding/profile" },
  { slug: "model", label: "Business Model", to: "/onboarding/model" },
  { slug: "preferences", label: "Preferences", to: "/onboarding/preferences" },
  { slug: "branding", label: "Branding", to: "/onboarding/branding" },
  { slug: "team", label: "Team", to: "/onboarding/team" },
  { slug: "import", label: "Import Data", to: "/onboarding/import" },
  { slug: "ready", label: "Ready", to: "/onboarding/ready" },
] as const;

export type OnboardingSlug = (typeof ONBOARDING_STEPS)[number]["slug"];
