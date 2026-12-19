"use client";

import { useState } from "react";
import { SITE } from "@/lib/site";

export function CopyEmail() {
  const email = SITE.email;
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      /* clipboard bisa diblokir browser */
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  }

  return (
    <button
      type="button"
      onClick={copy}
      title="Klik untuk menyalin"
      className="inline-flex min-h-11 items-center border-b border-dashed border-faint text-left hover:opacity-65"
      aria-live="polite"
    >
      {copied ? "Tersalin ✓" : email}
    </button>
  );
}
