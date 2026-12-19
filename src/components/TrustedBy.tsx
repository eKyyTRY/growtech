"use client";

import { useEffect, useState } from "react";
import { Icon } from "./Icon";

const fields = [
  { label: "Retail & F&B", icon: "layers" },
  { label: "Jasa profesional", icon: "brief" },
  { label: "Pendidikan", icon: "book" },
  { label: "Kesehatan", icon: "shield" },
  { label: "Teknologi", icon: "code" },
  { label: "Instansi", icon: "globe" },
  { label: "Manufaktur", icon: "wrench" },
  { label: "Logistik", icon: "chart" },
];

export function TrustedBy() {
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPaused(true);
    }
  }, []);

  return (
    <section
      aria-labelledby="trusted-title"
      className="border-b border-line bg-page"
    >
      <div className="container-x pt-5 pb-3 md:pt-6 md:pb-4">
        <div className="flex items-center justify-between gap-4" data-reveal="0" data-reveal-dir="left">
          <div>
            <p className="eyebrow">Fokus layanan</p>
            <h2
              id="trusted-title"
              className="mt-2 text-[clamp(22px,2.4vw,30px)] font-extrabold leading-tight tracking-[-0.035em]"
            >
              Solusi untuk berbagai bidang bisnis.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            aria-pressed={paused}
            aria-label={paused ? "Lanjutkan animasi" : "Jeda animasi"}
            title={paused ? "Lanjutkan animasi" : "Jeda animasi"}
            className="trusted-toggle"
          >
            <Icon name={paused ? "play" : "pause"} size={16} />
          </button>
        </div>

        <div
          className="trusted-marquee mt-4 overflow-hidden border-y border-line py-3"
          data-reveal="1"
          data-reveal-dir="fade"
        >
          <div className={`trusted-track ${paused ? "is-paused" : ""}`}>
            {[0, 1].map((copy) => (
              <div
                key={copy}
                className="trusted-group"
                aria-hidden={copy === 1 ? "true" : undefined}
              >
                {fields.map((field) => (
                  <div key={`${copy}-${field.label}`} className="trusted-item">
                    <span className="trusted-icon">
                      <Icon name={field.icon} size={17} />
                    </span>
                    <span>
                      <span className="block font-mono text-[12px] uppercase tracking-[0.1em] text-faint">
                        Bidang
                      </span>
                      <span className="block text-[14px] font-semibold text-ink">
                        {field.label}
                      </span>
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
