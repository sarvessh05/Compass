import { useEffect } from "react";
import { Outlet } from "react-router-dom";

export default function OnboardingLayout() {
  useEffect(() => {
    document.title = "Set up your workspace — Compass";
  }, []);

  return <Outlet />;
}
