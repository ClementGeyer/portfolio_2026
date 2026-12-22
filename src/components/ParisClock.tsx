"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@/content/types";

/** Current time in Europe/Paris. Renders a placeholder until mounted so the static HTML and first client render match. */
export default function ParisClock({ locale, label }: { locale: Locale; label: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const format = new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-GB", {
      timeZone: "Europe/Paris",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const tick = () => setTime(format.format(new Date()));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, [locale]);

  return (
    <p className="contact-clock">
      <span className="contact-clock-time">{time ?? "--:--"}</span> · {label}
    </p>
  );
}
