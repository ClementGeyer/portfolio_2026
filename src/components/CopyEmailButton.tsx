"use client";

import { useEffect, useMemo, useState } from "react";
import { createEmailCopier } from "@/lib/emailCopier";

/** Copies the address in one click, swaps its label for a moment and announces the copy to screen readers. */
export default function CopyEmailButton({ email, label, copiedLabel }: { email: string; label: string; copiedLabel: string }) {
  const [copied, setCopied] = useState(false);
  const copier = useMemo(() => createEmailCopier(email, setCopied), [email]);

  useEffect(() => () => copier.dispose(), [copier]);

  return (
    <>
      <button type="button" className="copy-btn" onClick={copier.copy}>{copied ? copiedLabel : label}</button>
      <span className="sr-only" aria-live="polite">{copied ? copiedLabel : ""}</span>
    </>
  );
}
