"use client";

import { useState } from "react";

export function CopyEmail() {
  const email = "halo@growtech.id";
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
      className="border-b border-dashed border-faint text-left hover:opacity-65"
    >
      {copied ? "Tersalin ✓" : email}
    </button>
  );
}
