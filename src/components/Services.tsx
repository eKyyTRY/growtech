"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Icon } from "./Icon";
import type { Service } from "@/lib/types";

const CATEGORIES = [
  { key: "all", label: "Semua" },
  { key: "Build", label: "Build" },
  { key: "Grow", label: "Grow" },
  { key: "Run", label: "Run" },
] as const;

const CAT_DESC: Record<string, string> = {
  Build: "Membuat website, aplikasi, video, dan dashboard.",
  Grow: "SEO, konten, integrasi, analitik, dan AI.",
  Run: "Cloud, pemeliharaan, keamanan, dan pelatihan.",
};

export function Services({
  services,
  showIntro = true,
  compact = false,
}: {
  services: Service[];
  showIntro?: boolean;
  compact?: boolean;
}) {
  const [active, setActive] = useState<string>("all");

  const featured = useMemo(() => {
    const picks: Service[] = [];
    for (const category of ["Build", "Grow", "Run"]) {
      const match = services.find((s) => s.category === category);
      if (match) picks.push(match);
    }
    return picks.slice(0, 3);
  }, [services]);

  const filtered = useMemo(() => {
    if (compact) return featured;
    if (active === "all") return services;
    return services.filter((s) => s.category === active);
  }, [services, active, compact, featured]);

  return (
    <section id="layanan" className="section-y relative overflow-hidden">
      <div aria-hidden="true" className="pattern-grid grid-fade-soft pointer-events-none absolute inset-0" />
      <div className="container-x relative">
        {showIntro && (
          <div
            className="mb-10 grid items-end gap-8 lg:grid-cols-[1fr_auto]"
            data-reveal="0"
            suppressHydrationWarning
          >
            <div className="max-w-[680px]">
              <p className="eyebrow">Layanan Kami</p>
              <h2 className="mt-3 text-[clamp(30px,3.9vw,48px)] font-extrabold leading-[1.1] tracking-[-0.035em] text-balance">
                Satu tim untuk website, aplikasi, dan server.
              </h2>
              <p className="mt-4 max-w-[56ch] text-[16.5px] leading-[1.75] text-muted">
                Dari landing page sampai sistem yang dipakai tim setiap hari.
                Desain, kode, dan perawatan dikerjakan orang yang sama.
              </p>
            </div>
            <Link href="/layanan" className="link-arrow group">
              Semua layanan
              <span className="arrow-dot">
                <Icon name="arrow" size={15} />
              </span>
            </Link>
          </div>
        )}

        {!compact && (
        <div
          className="mb-8 flex flex-wrap items-center justify-between gap-4"
          data-reveal="1"
          suppressHydrationWarning
        >
          <div className="inline-flex flex-wrap rounded-xl border border-line bg-card p-1">
            {CATEGORIES.map((cat) => {
              const isActive = active === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActive(cat.key)}
                  className={`min-h-10 rounded-lg px-4 text-[13.5px] font-semibold transition-colors ${
                    isActive
                      ? "bg-soft text-ink"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
          {active !== "all" && CAT_DESC[active] && (
            <p className="max-w-[52ch] text-[13.5px] leading-[1.6] text-muted">
              {CAT_DESC[active]}
            </p>
          )}
        </div>
        )}

        {filtered.length === 0 ? (
          <div className="card p-8 text-center">
            <p className="text-[14px] text-muted">Belum ada layanan pada kategori ini.</p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((service, index) => (
              <article
                key={service.id}
                className="group flex flex-col rounded-2xl border border-line bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-strong hover:shadow-[0_18px_36px_-28px_rgba(6,19,11,0.4)]"
                data-reveal={index + 1}
                suppressHydrationWarning
              >
                <span className="text-[12.5px] font-semibold text-accent">
                  {service.category}
                </span>
                <h3 className="mt-2 text-[18px] font-bold leading-[1.3] tracking-[-0.02em]">
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 text-[14px] leading-[1.65] text-muted">
                  {service.description}
                </p>
                <p className="mt-5 border-t border-line pt-4 text-[12.5px] leading-[1.5] text-faint">
                  {service.tags.slice(0, 3).join(" · ")}
                </p>
              </article>
            ))}
          </div>
        )}

        {!compact && (
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-line bg-soft p-6 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-[19px] font-bold tracking-[-0.025em]">
              Lihat paket &amp; estimasi biaya
            </h3>
            <p className="mt-1 text-[14px] text-muted">
              Harga awal yang bisa kami sesuaikan dengan kebutuhan Anda.
            </p>
          </div>
          <Link href="/harga" className="btn btn-ghost flex-none">
            Bandingkan paket
          </Link>
        </div>
        )}
      </div>
    </section>
  );
}
