"use client";

import { useEffect, useRef, useState } from "react";
import { CheckIcon, ClipboardIcon } from "./icons";

/** Copies the address and swaps icon + label in place. Both faces share one grid cell, so the width never changes. */
export default function CopyEmailButton({ email, label, copiedLabel }: { email: string; label: string; copiedLabel: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      return;
    }
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <button type="button" className="copy-btn" data-copied={copied} onClick={copy}>
        <span className="copy-face copy-face-idle"><ClipboardIcon />{label}</span>
        <span className="copy-face copy-face-done"><CheckIcon />{copiedLabel}</span>
      </button>
      <span className="sr-only" aria-live="polite">{copied ? copiedLabel : ""}</span>
    </>
  );
}
