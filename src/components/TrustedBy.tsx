"use client";

import { useEffect, useState } from "react";

const fields = [
  "Retail & F&B",
  "Jasa profesional",
  "Pendidikan",
  "Kesehatan",
  "Teknologi",
  "Instansi",
  "Manufaktur",
  "Logistik",
];

export function TrustedBy() {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPaused(true);
    }
  }, []);

  return (
    <section aria-labelledby="trusted-title" className="border-b border-line bg-page">
      <div className="container-x py-8 md:py-10">
        <div
          className="flex items-center justify-between gap-4"
          data-reveal="0"
          suppressHydrationWarning
        >
          <div>
            <p className="eyebrow">Bidang bisnis</p>
            <h2
              id="trusted-title"
              className="mt-2 text-[clamp(20px,2.2vw,26px)] font-bold leading-tight tracking-[-0.025em]"
            >
              Bidang yang sering kami tangani.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            aria-pressed={paused}
            className="min-h-11 flex-none rounded-lg border border-line bg-card px-3 text-[12.5px] font-medium text-muted transition-colors hover:border-strong hover:text-ink"
          >
            {paused ? "Lanjutkan" : "Jeda"}
          </button>
        </div>

        <div
          className="trusted-marquee mt-5 overflow-hidden border-y border-line py-4"
          data-reveal="1"
          suppressHydrationWarning
        >
          <div className={`trusted-track ${paused ? "is-paused" : ""}`}>
            {[0, 1].map((copy) => (
              <ul
                key={copy}
                className="trusted-group"
                aria-hidden={copy === 1 ? "true" : undefined}
              >
                {fields.map((field) => (
                  <li key={`${copy}-${field}`} className="trusted-item">
                    {field}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
