"use client";

import { useEffect, useState } from "react";
import type { SiteContent } from "@/content/types";

function MoonIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
    </svg>
  );
}

function SunIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

/** Light / dark switch. The initial theme is set before paint by src/app/themeScript.ts. */
export default function ThemeToggle({ c }: { c: SiteContent }) {
  // Render "light" until mounted so the server HTML and the first client render match.
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    setIsDark(document.documentElement.dataset.theme === "dark");
  }, []);

  const toggle = () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage unavailable (private mode, blocked): the choice lasts for this page only.
    }
    setIsDark(next === "dark");
  };

  return (
    <button type="button" className="theme-toggle" aria-pressed={isDark} aria-label={c.nav.themeLabel} onClick={toggle}>
      {isDark ? <SunIcon /> : <MoonIcon />}
    </button>
  );
}
