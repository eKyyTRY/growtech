"use client";

import { useEffect, useState, type ReactElement } from "react";
import { Icon } from "./Icon";

const ROTATE_MS = 4000;

const features = [
  {
    key: "website",
    icon: "globe",
    title: "Pengembangan Website",
    description:
      "Landing page dan company profile yang cepat, responsif, dan mudah diperbarui.",
  },
  {
    key: "mobile",
    icon: "phone",
    title: "Aplikasi Mobile",
    description:
      "Aplikasi Android dan iOS dengan alur sederhana, terhubung ke sistem Anda.",
  },
  {
    key: "cloud",
    icon: "server",
    title: "Cloud & Server",
    description:
      "Infrastruktur stabil dan aman yang siap naik kapasitas saat trafik meningkat.",
  },
  {
    key: "maintenance",
    icon: "shield",
    title: "Pemeliharaan",
    description:
      "Backup, pemantauan, dan pembaruan rutin agar produk selalu cepat dan aman.",
  },
] as const;

type FeatureKey = (typeof features)[number]["key"];

function WebsitePreview() {
  const items = [
    { icon: "globe", label: "Landing Page", color: "text-[#8ff0b3]" },
    { icon: "layers", label: "Company Profile", color: "text-[#7dd3fc]" },
    { icon: "card", label: "Toko Online", color: "text-[#fde68a]" },
    { icon: "dashboard", label: "Dashboard", color: "text-[#c4b5fd]" },
  ] as const;

  return (
    <div className="flex h-full flex-col px-4 py-5 sm:px-6 sm:py-6 xl:px-10 xl:py-8">
      <div className="flex items-center justify-between">
        <span className="text-[13px] font-extrabold tracking-[-0.03em] text-white sm:text-[14px]">
          GrowTech.
        </span>
        <div className="hidden items-center gap-5 text-[12px] text-white/50 sm:flex">
          <span>Layanan</span>
          <span>Harga</span>
          <span>Blog</span>
        </div>
        <span className="rounded-full bg-white px-3 py-1.5 text-[12px] font-semibold text-black sm:px-3.5">
          Konsultasi
        </span>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.05] px-2.5 py-1 text-[12px] text-white/65 sm:px-3">
          <span className="size-1.5 rounded-full bg-[#6ee79a]" />
          Studio digital di Indonesia
        </span>
        <p className="mt-3 max-w-[18ch] text-[24px] font-extrabold leading-[1.06] tracking-[-0.035em] text-balance text-white sm:mt-4 sm:text-[30px] sm:tracking-[-0.04em] xl:text-[36px]">
          Website yang cepat &amp; meyakinkan.
        </p>
        <p className="mt-2 max-w-[38ch] text-[12px] leading-relaxed text-white/50 sm:mt-2.5 sm:max-w-[40ch]">
          Desain rapi, loading cepat, dan siap dikelola tim Anda.
        </p>
        <div className="mt-4 flex items-center gap-2 sm:mt-5">
          <span className="rounded-lg bg-white px-3.5 py-2 text-[12px] font-semibold text-black sm:px-4">
            Konsultasi gratis
          </span>
          <span className="rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 text-[12px] font-semibold text-white/80 sm:px-4">
            Lihat layanan
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-1.5 border-t border-white/10 pt-3 text-[12px] text-white/55 sm:flex sm:items-center sm:justify-between sm:gap-3">
        {items.map((item) => (
          <span key={item.label} className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <Icon name={item.icon} size={13} className={item.color} />
            {item.label}
          </span>
        ))}
      </div>
    </div>
  );
}

function MobilePreview() {
  return (
    <div className="relative flex h-full items-center justify-center">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_80%_15%,rgba(56,189,248,0.28),transparent_70%),radial-gradient(55%_45%_at_15%_85%,rgba(110,231,154,0.24),transparent_70%)]" />

      <div className="absolute left-5 top-10 hidden w-[136px] rounded-xl border border-white/10 bg-white/[0.06] p-3 backdrop-blur-sm xl:block">
        <div className="flex items-center gap-2">
          <span className="grid size-7 place-items-center rounded-lg bg-[#6ee79a]/15 text-[#6ee79a]">
            <Icon name="zap" size={14} />
          </span>
          <div>
            <p className="text-[12px] font-semibold text-white">Push notification</p>
            <p className="text-[12px] text-white/45">Terkirim 12 detik lalu</p>
          </div>
        </div>
      </div>

      <div className="absolute bottom-12 right-5 hidden w-[132px] rounded-xl border border-white/10 bg-white/[0.06] p-3 backdrop-blur-sm xl:block">
        <p className="text-[12px] text-white/50">Rating pengguna</p>
        <p className="mt-1 text-[20px] font-extrabold tracking-[-0.03em] text-white">4.9</p>
        <div className="mt-1 flex gap-1">
          {[0, 1, 2, 3, 4].map((star) => (
            <span key={star} className="size-1.5 rounded-full bg-[#6ee79a]" />
          ))}
        </div>
      </div>

      <div className="relative h-[320px] w-[176px] rounded-[28px] border border-white/15 bg-[#0c130f] p-2 shadow-[0_35px_70px_-30px_rgba(0,0,0,0.9)] sm:h-[336px] sm:w-[182px] sm:rounded-[30px] xl:h-[350px] xl:w-[186px]">
        <div className="flex h-full flex-col rounded-[22px] border border-white/[0.06] bg-[#080d0a] p-2.5 sm:rounded-[23px] sm:p-3">
          <div className="flex items-center justify-between text-[12px] text-white/45">
            <span>9:41</span>
            <span className="h-3.5 w-11 rounded-full bg-black sm:h-4 sm:w-12" />
          </div>

          <div className="mt-3 flex items-center justify-between">
            <div>
              <p className="text-[12px] text-white/45">Selamat datang</p>
              <p className="text-[14px] font-bold tracking-[-0.02em] text-white sm:text-[15px]">
                Halo, Rani
              </p>
            </div>
            <span className="size-7 rounded-full bg-gradient-to-br from-[#6ee79a] to-[#38bdf8] sm:size-8" />
          </div>

          <div className="mt-2.5 rounded-2xl bg-white p-2.5 text-black sm:p-3">
            <p className="text-[12px] font-medium text-black/55">Pesanan hari ini</p>
            <div className="mt-0.5 flex items-end justify-between sm:mt-1">
              <span className="text-[24px] font-extrabold leading-none tracking-[-0.04em] sm:text-[26px]">
                128
              </span>
              <span className="rounded-full bg-black/5 px-2 py-0.5 text-[12px] font-semibold">
                +12%
              </span>
            </div>
          </div>

          <div className="mt-2.5 grid gap-1 sm:gap-1.5">
            {["Pesanan baru", "Pembayaran", "Pengiriman"].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.04] px-2 py-1.5 sm:px-2.5 sm:py-2"
              >
                <span className="size-5 flex-none rounded-md bg-white/10 sm:size-6 sm:rounded-lg" />
                <span className="whitespace-nowrap text-[12px] font-medium text-white/80">
                  {item}
                </span>
                <span className="ml-auto size-1.5 rounded-full bg-[#6ee79a]" />
              </div>
            ))}
          </div>

          <div className="mt-auto flex items-center justify-around rounded-xl border border-white/[0.07] bg-white/[0.03] py-1.5 sm:py-2">
            {[0, 1, 2, 3].map((dot) => (
              <span
                key={dot}
                className={`h-1.5 rounded-full ${dot === 0 ? "w-5 bg-white" : "w-1.5 bg-white/25"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function CloudPreview() {
  const bars = [42, 56, 48, 68, 60, 86, 74];

  return (
    <div className="flex h-full flex-col gap-2.5 p-4 sm:gap-3 sm:p-6 xl:p-8">
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[12px] text-white/45">Infrastruktur</p>
          <p className="text-[15px] font-bold tracking-[-0.02em] text-white sm:text-[16px]">
            Status server
          </p>
        </div>
        <span className="inline-flex flex-none items-center gap-1.5 rounded-full border border-[#6ee79a]/25 bg-[#6ee79a]/10 px-2.5 py-1 text-[12px] font-medium text-[#8ff0b3] sm:px-3">
          <span className="size-1.5 rounded-full bg-[#6ee79a]" />
          <span className="sm:hidden">Sistem normal</span>
          <span className="hidden sm:inline">Semua sistem normal</span>
        </span>
      </div>

      <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
        {[
          ["Uptime", "99,99%"],
          ["Latensi", "42 ms"],
          ["Backup", "Harian"],
        ].map(([label, value]) => (
          <div
            key={label}
            className="rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-2 sm:px-3 sm:py-2.5"
          >
            <p className="text-[12px] text-white/45">{label}</p>
            <p className="mt-0.5 text-[14px] font-bold tracking-[-0.02em] text-white sm:text-[16px]">
              {value}
            </p>
          </div>
        ))}
      </div>

      <div className="flex flex-1 flex-col rounded-xl border border-white/10 bg-white/[0.03] p-3 sm:p-4">
        <div className="flex items-center justify-between">
          <p className="text-[12px] font-medium text-white/70">Trafik 7 hari terakhir</p>
          <span className="text-[12px] text-white/40">+18,4%</span>
        </div>
        <div className="mt-2.5 flex flex-1 items-end gap-1.5 sm:mt-3 sm:gap-2">
          {bars.map((height, index) => (
            <span
              key={index}
              className="flex-1 rounded-t-md bg-gradient-to-t from-[#38bdf8]/30 via-[#6ee79a]/60 to-[#8ff0b3]"
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/40 px-3 py-2.5 text-[12px] text-white/55 sm:px-4 sm:py-3">
        <span className="whitespace-nowrap">
          <span className="text-[#8ff0b3]">$</span> deploy production
        </span>
        <span className="whitespace-nowrap text-white/75">Berhasil 38 dtk</span>
      </div>
    </div>
  );
}

function MaintenancePreview() {
  return (
    <div className="flex h-full flex-col gap-2 p-4 sm:gap-3 sm:p-6 xl:p-8">
      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[12px] text-white/45">Pemantauan</p>
          <p className="text-[15px] font-bold tracking-[-0.02em] text-white sm:text-[16px]">
            Produk tetap sehat
          </p>
        </div>
        <span className="inline-flex flex-none items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[12px] text-white/70 sm:px-3">
          <span className="size-1.5 rounded-full bg-[#6ee79a]" />
          Aktif 24/7
        </span>
      </div>

      <div className="grid flex-1 content-center gap-2 sm:grid-cols-[1.05fr_0.95fr] sm:gap-3">
        <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-2.5 text-left sm:flex-col sm:justify-center sm:p-4 sm:text-center lg:p-5">
          <span className="grid size-9 flex-none place-items-center rounded-xl bg-[#6ee79a]/15 text-[#8ff0b3] sm:size-12 sm:rounded-2xl lg:size-14">
            <Icon name="shield" size={20} />
          </span>
          <div className="min-w-0">
            <p className="text-[14px] font-bold leading-tight tracking-[-0.02em] text-white sm:mt-3 sm:text-[15px] lg:mt-4 lg:text-[18px]">
              Situs Anda aman
            </p>
            <p className="mt-0.5 text-[12px] leading-snug text-white/50 sm:mt-1">
              Terakhir dicek 2 menit lalu.
            </p>
          </div>
        </div>

        <div className="grid gap-1.5 sm:gap-2">
          {[
            ["Backup harian", "Otomatis"],
            ["Update keamanan", "Bulanan"],
            ["Laporan performa", "Mingguan"],
          ].map(([label, note]) => (
            <div
              key={label}
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-2.5 py-1.5 sm:gap-3 sm:px-3 sm:py-3"
            >
              <span className="grid size-6 flex-none place-items-center rounded-lg bg-[#6ee79a]/15 text-[#8ff0b3] sm:size-7">
                <Icon name="check" size={13} />
              </span>
              <div className="flex min-w-0 flex-1 items-center justify-between gap-2 sm:block">
                <p className="truncate text-[12px] font-semibold text-white/85">{label}</p>
                <p className="flex-none text-[12px] text-white/40">{note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 sm:px-4 sm:py-3">
        <div className="flex items-center justify-between text-[12px] text-white/60">
          <span>Uptime bulan ini</span>
          <span className="font-semibold text-white">99,9%</span>
        </div>
        <div className="mt-1.5 flex gap-1 sm:mt-2">
          {Array.from({ length: 24 }).map((_, index) => (
            <span
              key={index}
              className={`h-1.5 flex-1 rounded-full sm:h-2 ${
                index === 19 ? "bg-white/20" : "bg-[#6ee79a]/70"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

const previews: Record<FeatureKey, () => ReactElement> = {
  website: WebsitePreview,
  mobile: MobilePreview,
  cloud: CloudPreview,
  maintenance: MaintenancePreview,
};

export function ShowcaseTabs() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => {
      if (document.hidden) return;
      setActive((index) => (index + 1) % features.length);
    }, ROTATE_MS);
    return () => window.clearTimeout(timer);
  }, [active, paused]);

  return (
    <section
      aria-labelledby="showcase-title"
      className="section-y relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pattern-grid grid-fade-soft pointer-events-none absolute inset-0"
      />
      <div className="container-x relative">
        <div className="max-w-[860px]" data-reveal="0" suppressHydrationWarning>
          <p className="eyebrow">Produk Digital</p>
          <h2
            id="showcase-title"
            className="mt-2.5 text-[26px] font-extrabold leading-[1.08] tracking-[-0.035em] text-balance sm:mt-3 sm:text-[34px] lg:text-[clamp(38px,4.3vw,56px)] lg:leading-[1.06] lg:tracking-[-0.04em]"
          >
            Luncurkan produk digital yang siap berkembang dari nol.
          </h2>
        </div>

        <div
          className="mt-6 grid grid-cols-1 items-start gap-6 lg:mt-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10 xl:mt-14 xl:gap-16"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="min-w-0" data-reveal="1" suppressHydrationWarning>
            <p className="max-w-[46ch] text-[14.5px] leading-[1.55] tracking-[-0.01em] text-muted sm:text-[16px] lg:max-w-[30ch] lg:text-[20px] lg:leading-[1.45] lg:tracking-[-0.02em] lg:text-ink xl:text-[23px]">
              GrowTech membantu bisnis di Indonesia meluncurkan website, aplikasi, dan
              sistem yang rapi sejak hari pertama.
            </p>

            <div className="mt-5 hidden h-px w-full bg-line lg:mt-7 lg:block" />

            <p className="mt-6 hidden text-[12px] font-semibold uppercase tracking-[0.18em] text-faint lg:block">
              Kapabilitas
            </p>

            <div
              role="tablist"
              aria-label="Kapabilitas GrowTech"
              aria-orientation="vertical"
              className="mt-4 grid grid-cols-2 gap-2 lg:mt-3 lg:grid-cols-1"
            >
              {features.map((feature, index) => {
                const isActive = index === active;
                return (
                  <button
                    key={feature.key}
                    type="button"
                    role="tab"
                    id={`showcase-tab-${index}`}
                    aria-selected={isActive}
                    aria-controls="showcase-preview"
                    onClick={() => setActive(index)}
                    className={`group relative min-h-[60px] overflow-hidden rounded-2xl border px-3 py-2.5 text-left transition-all duration-300 lg:min-h-0 lg:w-full lg:px-5 lg:py-4 ${
                      isActive
                        ? "border-accent bg-accent text-accent-fg shadow-[0_16px_36px_-28px_rgba(0,0,0,0.5)] lg:border-line lg:bg-card lg:text-ink lg:shadow-[0_18px_40px_-32px_rgba(0,0,0,0.45)]"
                        : "border-line bg-card text-ink hover:border-strong lg:border-transparent lg:bg-transparent lg:hover:bg-soft/70"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-4 left-0 top-4 hidden w-[3px] rounded-r-full bg-accent transition-opacity duration-300 lg:block ${
                        isActive ? "opacity-100" : "opacity-0"
                      }`}
                    />
                    <span className="flex min-h-[44px] items-center gap-2 lg:min-h-0 lg:justify-between lg:gap-4">
                      <span
                        className={`grid size-7 flex-none place-items-center rounded-lg transition-colors lg:hidden ${
                          isActive
                            ? "bg-accent-fg/15 text-accent-fg"
                            : "bg-soft text-muted"
                        }`}
                      >
                        <Icon name={feature.icon} size={15} />
                      </span>
                      <span className="flex min-h-[30px] min-w-0 flex-1 items-center lg:block">
                        <span
                          className={`block text-[12.5px] font-semibold leading-[1.2] tracking-[-0.01em] lg:text-[15px] lg:font-bold lg:leading-normal lg:tracking-[-0.015em] ${
                            isActive
                              ? "lg:text-ink"
                              : "lg:text-muted lg:group-hover:text-ink"
                          }`}
                        >
                          {feature.title}
                        </span>
                      </span>
                      <span className="hidden text-[12px] font-medium tabular-nums text-faint lg:inline">
                        0{index + 1}
                      </span>
                    </span>

                    <span
                      className={`hidden transition-[grid-template-rows] duration-300 lg:grid ${
                        isActive ? "lg:grid-rows-[1fr]" : "lg:grid-rows-[0fr]"
                      }`}
                    >
                      <span className="overflow-hidden">
                        <span className="mt-1.5 block max-w-[38ch] text-[13.5px] leading-[1.6] text-muted">
                          {feature.description}
                        </span>
                      </span>
                    </span>

                    {isActive && (
                      <>
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-3 bottom-0 h-[2px] overflow-hidden rounded-full bg-accent-fg/20 lg:hidden"
                        >
                          <span
                            key={`${active}-${paused ? "pause" : "run"}`}
                            className="showcase-progress block h-full w-full rounded-full bg-accent-fg"
                            style={{
                              animationDuration: `${ROTATE_MS}ms`,
                              animationPlayState: paused ? "paused" : "running",
                            }}
                          />
                        </span>
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-5 bottom-0 hidden h-[2px] overflow-hidden rounded-full bg-soft lg:block"
                        >
                          <span
                            key={`${active}-${paused ? "pause" : "run"}`}
                            className="showcase-progress block h-full w-full rounded-full bg-accent"
                            style={{
                              animationDuration: `${ROTATE_MS}ms`,
                              animationPlayState: paused ? "paused" : "running",
                            }}
                          />
                        </span>
                      </>
                    )}
                  </button>
                );
              })}
            </div>

            <p className="mt-3 min-h-[42px] text-[13px] leading-[1.6] text-muted lg:hidden">
              {features[active].description}
            </p>
          </div>

          <div className="relative min-w-0" data-reveal="2" suppressHydrationWarning>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-6 rounded-[36px] bg-[radial-gradient(60%_60%_at_50%_50%,color-mix(in_srgb,var(--accent-soft)_85%,transparent),transparent_75%)] blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-px rounded-[22px] bg-gradient-to-b from-white/[0.12] via-white/[0.04] to-transparent sm:rounded-[26px]"
            />

            <div className="relative overflow-hidden rounded-[21px] bg-[#0a0e0c] shadow-[0_0_0_1px_rgba(255,255,255,0.06),0_50px_100px_-40px_rgba(0,0,0,0.85)] sm:rounded-[25px]">
              <div className="flex items-center gap-3 border-b border-white/[0.06] bg-gradient-to-b from-white/[0.06] to-white/[0.02] px-3 py-2.5 sm:px-4 sm:py-3">
                <div className="flex items-center gap-1.5">
                  <span className="size-2.5 rounded-full bg-[#ff5f57]/80 sm:size-3" />
                  <span className="size-2.5 rounded-full bg-[#febc2e]/80 sm:size-3" />
                  <span className="size-2.5 rounded-full bg-[#28c840]/80 sm:size-3" />
                </div>

                <div className="mx-auto flex min-w-0 items-center gap-2 rounded-full border border-white/[0.07] bg-white/[0.04] px-3 py-1 text-[12px] text-white/45 sm:px-4">
                  <Icon name="lock" size={12} className="flex-none text-white/35" />
                  <span className="truncate">growtech.id</span>
                  <span className="hidden text-white/25 sm:inline">/landing</span>
                </div>

                <span className="hidden text-white/30 sm:block">
                  <Icon name="refresh" size={13} />
                </span>
              </div>

              <div
                id="showcase-preview"
                role="tabpanel"
                aria-labelledby={`showcase-tab-${active}`}
                className="relative h-[350px] overflow-hidden bg-[#060a08] text-white sm:h-[400px] xl:h-[440px]"
              >
                <div
                  aria-hidden="true"
                  className="pattern-dots pointer-events-none absolute inset-0 opacity-[0.12]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/[0.05] to-transparent"
                />

                {features.map((feature, index) => {
                  const Preview = previews[feature.key];
                  const isActive = index === active;
                  return (
                    <div
                      key={feature.key}
                      aria-hidden={!isActive}
                      className={`absolute inset-0 transition-all ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isActive
                          ? "translate-y-0 scale-100 opacity-100 delay-100 duration-500"
                          : "pointer-events-none translate-y-2 scale-[0.985] opacity-0 duration-150"
                      }`}
                    >
                      <Preview />
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between px-1 text-[12px] text-faint sm:mt-4">
              <span className="inline-flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-accent" />
                Pratinjau langsung
              </span>
              <span className="tabular-nums">
                0{active + 1} / 0{features.length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
