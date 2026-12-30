"use client";

import { useState } from "react";


export function CopyEmail({ email = "growtechinnovation@yahoo.com" }: { email?: string }) {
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
      className="inline-flex min-h-11 items-center text-left underline decoration-footerfg/30 underline-offset-4 hover:opacity-65 lg:min-h-8 lg:border-b lg:border-dashed lg:border-faint lg:no-underline"
      aria-live="polite"
    >
      {copied ? "Tersalin ✓" : email}
    </button>
  );
}
