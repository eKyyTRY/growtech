"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Icon } from "./Icon";
import type { Service } from "@/lib/types";

const CATEGORIES = [
  { key: "all", label: "Semua", icon: "layers" },
  { key: "Build", label: "Build", icon: "rocket" },
  { key: "Grow", label: "Grow", icon: "trend" },
  { key: "Run", label: "Run", icon: "shield" },
] as const;

const CAT_DESC: Record<string, string> = {
  Build: "Membangun produk digital dari nol: website, aplikasi, video, dan dashboard.",
  Grow: "Menumbuhkan dan memasarkan: SEO, konten, integrasi, analytics, dan AI.",
  Run: "Menjaga dan memelihara: cloud, maintenance, keamanan, dan training.",
};

export function Services({
  services,
  showIntro = true,
}: {
  services: Service[];
  showIntro?: boolean;
}) {
  const [active, setActive] = useState<string>("all");

  const filtered = useMemo(() => {
    if (active === "all") return services;
    return services.filter((s) => s.category === active);
  }, [services, active]);

  const counts = useMemo(() => {
    const map: Record<string, number> = { Build: 0, Grow: 0, Run: 0 };
    for (const s of services) {
      if (map[s.category] !== undefined) map[s.category]++;
    }
    return map;
  }, [services]);

  return (
    <section id="layanan" className="section-y relative overflow-hidden">
      <div className="container-x">
        {showIntro && (
          <div className="mb-10 grid items-end gap-8 lg:grid-cols-[1fr_auto]" data-reveal="0" data-reveal-dir="left">
            <div className="max-w-[680px]">
              <p className="eyebrow">Layanan Kami</p>
              <h2 className="mt-4 text-[clamp(30px,3.9vw,48px)] font-extrabold leading-[1.08] tracking-[-0.04em] text-balance">
                Satu tim untuk seluruh kebutuhan digital Anda.
              </h2>
              <p className="mt-4 max-w-[56ch] text-[16.5px] leading-[1.75] text-muted">
                Dari landing page hingga sistem yang melayani banyak pengguna, strategi,
                desain, pengembangan, dan perawatan berjalan dalam satu alur kerja.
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

        {/* Category filter tabs */}
        <div className="mb-10 flex flex-wrap items-center gap-2.5" data-reveal="1" data-reveal-dir="fade">
          {CATEGORIES.map((cat) => {
            const isActive = active === cat.key;
            const count = cat.key === "all" ? services.length : counts[cat.key] ?? 0;
            return (
              <button
                key={cat.key}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActive(cat.key)}
                className={`group relative inline-flex min-h-11 items-center gap-2.5 rounded-xl border px-4 py-2.5 font-mono text-[12px] font-semibold tracking-[0.04em] transition-all duration-300 ${
                  isActive
                    ? "border-accent-2/50 bg-card text-ink shadow-sm dark:border-transparent dark:bg-signal dark:text-accent-fg dark:shadow-none"
                    : "border-line bg-card text-muted hover:border-accent-2/40 hover:text-fg"
                }`}
              >
                <Icon name={cat.icon} size={15} />
                <span>{cat.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[12px] tabular-nums ${
                    isActive
                      ? "bg-accent-soft text-accent dark:bg-black/20 dark:text-accent-fg"
                      : "bg-soft text-faint"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Category description */}
        {active !== "all" && CAT_DESC[active] && (
          <p className="mb-8 max-w-[60ch] text-[14px] leading-[1.7] text-muted animate-rise">
            {CAT_DESC[active]}
          </p>
        )}

        {/* Service cards grid */}
        {filtered.length === 0 ? (
          <div className="card p-8 text-center">
            <p className="text-[14px] text-muted">Belum ada layanan pada kategori ini.</p>
          </div>
        ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((service, index) => (
            <article
              key={service.id}
              className="group card card-hover relative flex flex-col overflow-hidden p-6 md:p-7"
              data-reveal={index + 2}
            >
              <div className="relative flex items-start justify-between gap-4">
                <span className="icon-tile">
                  <Icon name={service.icon} size={22} />
                </span>
                <div className="flex items-center gap-2">
                  <span className="rounded-full border border-line bg-soft px-2 py-0.5 font-mono text-[12px] font-semibold tracking-[0.1em] text-faint uppercase">
                    {service.category}
                  </span>
                  <span className="font-mono text-[12px] font-semibold tabular-nums tracking-[0.14em] text-faint">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
              </div>

              <h3 className="relative mt-5 text-[19px] font-bold leading-[1.2] tracking-[-0.03em]">
                {service.title}
              </h3>
              <p className="relative mt-2.5 flex-1 text-[13.5px] leading-[1.65] text-muted">
                {service.description}
              </p>

              <div className="relative mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {service.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-line bg-soft px-2 py-[3px] font-mono text-[12px] font-medium text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Link
                  href="/layanan"
                  aria-label={`Pelajari ${service.title}`}
                  className="grid size-11 place-items-center rounded-xl border border-line text-muted transition-all duration-300 group-hover:border-transparent group-hover:bg-signal group-hover:text-accent-fg"
                >
                  <Icon name="arrow-ur" size={14} />
                </Link>
              </div>
            </article>
          ))}
        </div>
        )}

        {/* CTA band */}
        <Link
          href="/harga"
          className="group mt-4 flex flex-col items-start justify-between gap-6 rounded-3xl bg-[linear-gradient(120deg,#0d0d0d,#242424_55%,#0a0a0a)] p-7 text-white transition-transform duration-300 hover:-translate-y-1 sm:flex-row sm:items-center md:p-8"
          data-reveal="0"
          data-reveal-dir="scale"
        >
          <div>
            <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.16em] text-white/75">
              Transparan sejak awal
            </p>
            <h3 className="mt-2 text-[22px] font-bold tracking-[-0.03em]">
              Lihat paket &amp; estimasi biaya
            </h3>
          </div>
          <span className="inline-flex min-h-11 items-center gap-3 text-[13px] font-semibold">
            Bandingkan paket
            <Icon name="arrow" size={16} className="transition-transform group-hover:translate-x-1" />
          </span>
        </Link>
      </div>
    </section>
  );
}
