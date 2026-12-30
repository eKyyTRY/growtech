import Link from "next/link";
import type { ServicePageData } from "@/lib/service-pages";
import { servicePages } from "@/lib/service-pages";
import { AppShowcase } from "./AppShowcase";
import { whatsappLinkFor } from "@/lib/site";
import { getSiteSettings } from "@/lib/settings";
import { Icon } from "./Icon";
import { VideoPlayer } from "./VideoPlayer";
import { SectionGrid } from "./SiteBackdrop";

function Corners() {
  return (
    <>
      <span aria-hidden="true" className="spec-mark -left-[6px] -top-[6px]" />
      <span aria-hidden="true" className="spec-mark -right-[6px] -top-[6px]" />
      <span aria-hidden="true" className="spec-mark -bottom-[6px] -left-[6px]" />
      <span aria-hidden="true" className="spec-mark -bottom-[6px] -right-[6px]" />
    </>
  );
}

function HeroVisual({ service }: { service: ServicePageData }) {
  const { address, backLabel, frontTitle, message } = service.hero;

  return (
    <div
      aria-hidden="true"
      className="relative mx-auto h-[350px] w-full max-w-[480px] sm:h-[400px]"
    >
      <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 480 400" fill="none">
        <path d="M0 90 L480 30" stroke="var(--strong)" strokeWidth="1" opacity="0.35" />
        <path d="M0 150 L480 90" stroke="var(--strong)" strokeWidth="1" opacity="0.24" />
        <path d="M0 330 L480 270" stroke="var(--strong)" strokeWidth="1" opacity="0.28" />
        <path d="M0 390 L480 330" stroke="var(--strong)" strokeWidth="1" opacity="0.18" />
      </svg>

      {/* Jendela belakang */}
      <div className="absolute right-0 top-2 w-[78%] overflow-hidden rounded-2xl border border-line bg-card shadow-[0_24px_48px_-36px_rgba(6,19,11,0.45)]">
        <div className="flex items-center gap-2 border-b border-line bg-page px-3.5 py-2.5">
          <span className="flex gap-1.5">
            <span className="size-2 rounded-full bg-strong" />
            <span className="size-2 rounded-full bg-line" />
            <span className="size-2 rounded-full bg-line" />
          </span>
          <span className="ml-2 min-w-0 flex-1 truncate rounded-md border border-line bg-card px-2.5 py-1 text-[12px] text-faint">
            {address}
          </span>
        </div>
        <div className="relative h-[200px] bg-page/60">
          <div className="pattern-dots absolute inset-0 opacity-40" />
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none">
            <path d="M50 0 V100" stroke="var(--line)" strokeDasharray="4 5" vectorEffect="non-scaling-stroke" />
            <path d="M0 55 L100 55" stroke="var(--line)" strokeDasharray="4 5" vectorEffect="non-scaling-stroke" />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 pl-[42%] pr-4 text-faint">
            <span className="grid size-11 place-items-center rounded-xl border border-line bg-card text-accent">
              <Icon name={service.icon} size={19} />
            </span>
            <span className="text-[12px] font-medium">{backLabel}</span>
          </div>
        </div>
      </div>

      {/* Kartu depan */}
      <div className="absolute bottom-0 left-0 w-[58%] overflow-hidden rounded-2xl border border-line bg-card shadow-[0_28px_52px_-32px_rgba(6,19,11,0.55)]">
        <div className="flex items-center gap-2 border-b border-line px-3.5 py-2.5">
          <span className="flex gap-1.5">
            <span className="size-2 rounded-full bg-strong" />
            <span className="size-2 rounded-full bg-line" />
            <span className="size-2 rounded-full bg-line" />
          </span>
          <span className="ml-1 text-[12px] font-semibold text-muted">{frontTitle}</span>
        </div>
        <div className="relative h-[188px] bg-surface">
          <div className="pattern-grid absolute inset-0 opacity-30" />
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" fill="none">
            <path d="M58 0 V100" stroke="var(--line)" strokeDasharray="4 5" vectorEffect="non-scaling-stroke" />
            <path d="M0 50 L100 50" stroke="var(--line)" strokeDasharray="4 5" vectorEffect="non-scaling-stroke" />
          </svg>
          <div className="absolute inset-0 grid place-items-center p-4">
            <p className="max-w-[190px] rounded-xl border border-line bg-card px-3.5 py-2.5 text-center text-[12px] font-medium leading-[1.55] text-muted shadow-[0_12px_24px_-18px_rgba(6,19,11,0.4)]">
              {message}
            </p>
          </div>
        </div>
      </div>

      <span aria-hidden="true" className="spec-mark -left-[6px] top-[34%] hidden sm:block" />
      <span aria-hidden="true" className="spec-mark -right-[6px] bottom-[12%] hidden sm:block" />
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  desc,
}: {
  eyebrow: string;
  title: string;
  desc?: string;
}) {
  return (
    <div className="mb-8 max-w-[640px]" data-reveal="0">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-[clamp(26px,3.2vw,40px)] font-extrabold leading-[1.12] tracking-[-0.035em] text-balance">
        {title}
      </h2>
      {desc && <p className="mt-3 max-w-[56ch] text-[15.5px] leading-[1.75] text-muted">{desc}</p>}
    </div>
  );
}

export async function ServiceDetail({ service }: { service: ServicePageData }) {
  const [settings, related] = await Promise.all([
    getSiteSettings(),
    Promise.resolve(servicePages.filter((item) => item.slug !== service.slug)),
  ]);

  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-line">
        <SectionGrid />
        <div
          aria-hidden="true"
          className="hero-glow pointer-events-none absolute inset-x-0 -top-28 h-72 opacity-70"
        />

        <div className="container-x relative pb-14 pt-10 md:pb-20 md:pt-14">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-[13px] text-faint">
            <Link href="/" className="inline-flex min-h-11 items-center transition-colors hover:text-ink">
              Beranda
            </Link>
            <span>/</span>
            <Link href="/layanan" className="inline-flex min-h-11 items-center transition-colors hover:text-ink">
              Layanan
            </Link>
            <span>/</span>
            <span className="font-medium text-muted">{service.name}</span>
          </nav>

          <div className="mt-6 grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <p className="eyebrow">{service.eyebrow}</p>
                <span className="rounded-full border border-accent/30 bg-accent-soft px-2.5 py-1 text-[12px] font-semibold text-accent">
                  {service.badge}
                </span>
              </div>

              <h1 className="mt-4 text-[clamp(34px,4.4vw,56px)] font-extrabold leading-[1.06] tracking-[-0.04em] text-balance">
                {service.titleLead} <span className="text-accent">{service.titleAccent}</span>{" "}
                {service.titleTail}
              </h1>

              <p className="mt-5 max-w-[58ch] text-[16.5px] leading-[1.75] text-muted">
                {service.description}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link href="/kontak" className="btn group">
                  Konsultasi gratis
                  <Icon name="arrow" size={17} className="transition-transform group-hover:translate-x-1" />
                </Link>
                <a
                  href={whatsappLinkFor({ service: service.name }, settings.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost"
                >
                  <Icon name="whatsapp" size={17} />
                  Tanya via WhatsApp
                </a>
                <Link href="/harga" className="inline-flex min-h-11 items-center gap-2 px-2 text-[13.5px] font-semibold text-accent hover:underline">
                  Lihat paket &amp; harga
                </Link>
              </div>

              <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2.5 text-[13px] text-muted">
                {service.meta.map((item) => (
                  <li key={item} className="inline-flex items-center gap-2">
                    <Icon name="check" size={14} className="text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <HeroVisual service={service} />
          </div>
        </div>
      </section>

      {/* Spesifikasi kapabilitas */}
      <section className="section-y relative overflow-hidden">
        <SectionGrid />
        <div className="container-x relative">
          <SectionHeading
            eyebrow="Spesifikasi kapabilitas"
            title="Yang Anda dapatkan dari layanan ini."
            desc="Cakupan kerja yang jelas. Dikerjakan satu tim dari perencanaan sampai serah terima."
          />

          <div className="relative border-l border-t border-line">
            <Corners />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3">
              {service.specs.map((spec, index) => (
                <article
                  key={spec.title}
                  className="group relative border-b border-r border-line p-6 transition-colors hover:bg-soft/60 md:p-7"
                  data-reveal={index + 1}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100"
                  />
                  <span className="text-[12.5px] font-semibold text-faint">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 text-[16.5px] font-bold tracking-[-0.02em]">{spec.title}</h3>
                  <p className="mt-2 text-[14px] leading-[1.7] text-muted">{spec.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Ekosistem */}
      <section className="pb-4">
        <div className="container-x">
          <div className="flex items-end justify-between gap-4" data-reveal="0">
            <div>
              <p className="eyebrow">Teknologi yang biasa dipakai</p>
              <h2 className="mt-2 text-[15px] font-medium text-muted">
                Beberapa tools dan teknologi yang sering kami pakai untuk layanan ini.
              </h2>
            </div>
          </div>

          <div className="relative mt-6 border-l border-t border-line">
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8">
              {service.ecosystem.map((item) => (
                <div
                  key={item}
                  className="flex min-h-[74px] items-center justify-center gap-2 border-b border-r border-line px-3 text-center text-[13px] font-semibold text-muted transition-colors hover:bg-soft/60 hover:text-ink"
                >
                  <span className="size-1.5 flex-none rounded-full bg-accent" />
                  {item}
                </div>
              ))}
            </div>
            <span aria-hidden="true" className="spec-mark -bottom-[6px] -right-[6px]" />
          </div>
        </div>
      </section>

      {service.extra === "app" && <AppShowcase showIntro={false} />}

      {service.extra === "video" && (
        <section className="section-y">
          <div className="container-x">
            <div className="mx-auto max-w-[1040px]">
              <div className="relative overflow-hidden rounded-[28px] border border-line bg-[#0a0a0a]">
                <VideoPlayer />
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-[12.5px] text-muted">
                  Contoh animasi company profile berdurasi 24 detik.
                </p>
                <span className="chip text-[12px]">
                  <i className="size-1.5 rounded-full bg-signal" />
                  Dirender dengan Remotion
                </span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Alur kerja */}
      <section className="section-y">
        <div className="container-x">
          <SectionHeading
            eyebrow="Alur kerja"
            title="Empat tahap kerja yang jelas."
            desc="Setiap tahap punya hasil yang bisa Anda tinjau sebelum lanjut."
          />

          <div className="relative border-l border-t border-line">
            <span aria-hidden="true" className="spec-mark -left-px -top-[5px]" />
            <span aria-hidden="true" className="spec-mark -bottom-[6px] -right-[6px]" />
            <ol className="grid sm:grid-cols-2 lg:grid-cols-4">
              {service.phases.map((phase, index) => (
                <li
                  key={phase.title}
                  className="border-b border-r border-line p-6 md:p-7"
                  data-reveal={index + 1}
                >
                  <span className="text-[12px] font-semibold tracking-[0.08em] text-faint">
                    TAHAP {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-[17.5px] font-bold tracking-[-0.02em]">{phase.title}</h3>
                  <p className="mt-2 text-[14px] leading-[1.7] text-muted">{phase.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Pilihan layanan */}
      <section className="section-y border-y border-line bg-card">
        <div className="container-x">
          <SectionHeading
            eyebrow="Pilihan layanan"
            title="Pilih titik mulai yang paling dekat."
            desc="Tiga pilihan awal. Ruang lingkup bisa disesuaikan setelah diskusi."
          />

          <div className="relative border-l border-t border-line">
            <Corners />
            <div className="grid lg:grid-cols-3">
              {service.options.map((option, index) => (
                <article
                  key={option.title}
                  className="group flex flex-col border-b border-r border-line p-6 transition-colors hover:bg-soft/40 md:p-7"
                  data-reveal={index + 1}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[12.5px] font-semibold text-faint">
                      {String(index + 1).padStart(2, "0")} / {option.category}
                    </span>
                    <Link
                      href="/kontak"
                      className="inline-flex min-h-9 items-center gap-1 text-[12.5px] font-semibold text-accent transition-colors hover:text-ink"
                    >
                      Tanya dulu
                      <Icon name="arrow" size={13} />
                    </Link>
                  </div>

                  <h3 className="mt-4 text-[21px] font-bold leading-[1.2] tracking-[-0.025em]">
                    {option.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.7] text-muted">{option.desc}</p>

                  <ul className="mt-5 grid gap-2.5">
                    {option.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-[13.5px] text-muted">
                        <span className="mt-[7px] size-1.5 flex-none rounded-full bg-strong" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-6">
                    <div className="border-t border-line pt-5">
                      <span className="block text-[12px] text-faint">Estimasi pengerjaan</span>
                      <b className="mt-1 block text-[15px] font-bold tracking-[-0.01em]">
                        {option.duration}
                      </b>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <p className="mt-4 text-[12.5px] text-faint">
            Estimasi bisa berubah sesuai ruang lingkup final yang disepakati sebelum pengerjaan.
          </p>
        </div>
      </section>

      {/* Standar kerja */}
      <section className="section-y">
        <div className="container-x">
          <SectionHeading
            eyebrow="Standar kerja"
            title="Standar yang kami pakai di setiap proyek."
          />

          <div className="relative border-l border-t border-line">
            <span aria-hidden="true" className="spec-mark -left-px -top-[5px]" />
            <span aria-hidden="true" className="spec-mark -bottom-[6px] -right-[6px]" />
            <div className="grid sm:grid-cols-2 lg:grid-cols-4">
              {service.standards.map((standard, index) => (
                <article
                  key={standard.title}
                  className="border-b border-r border-line p-6 md:p-7"
                  data-reveal={index + 1}
                >
                  <span className="text-[12px] font-semibold tracking-[0.08em] text-faint">
                    STANDAR {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-[16.5px] font-bold tracking-[-0.02em]">
                    {standard.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.7] text-muted">{standard.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-12">
        <div className="container-x">
          <div className="relative rounded-2xl border border-line bg-card">
            <Corners />
            <div className="grid lg:grid-cols-[1.25fr_0.75fr]">
              <div className="p-7 md:p-11" data-reveal="0">
                <h2 className="max-w-[560px] text-[clamp(26px,3.2vw,40px)] font-extrabold leading-[1.12] tracking-[-0.035em] text-balance">
                  {service.cta.titleLead}{" "}
                  <span className="text-muted">{service.cta.titleMuted}</span>
                </h2>
                <p className="mt-4 max-w-[52ch] text-[15.5px] leading-[1.75] text-muted">
                  {service.cta.desc}
                </p>
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <Link href="/kontak" className="btn group">
                    Konsultasi gratis
                    <Icon name="arrow" size={17} className="transition-transform group-hover:translate-x-1" />
                  </Link>
                  <Link href="/harga" className="btn btn-ghost">
                    Lihat paket &amp; harga
                  </Link>
                </div>
              </div>

              <div className="flex flex-col justify-between gap-6 border-t border-line p-7 md:p-9 lg:border-l lg:border-t-0">
                <p className="text-[14px] leading-[1.75] text-muted">{service.cta.aside}</p>
                <Link href="/layanan" className="btn btn-ghost w-max">
                  Lihat semua layanan
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Layanan lain */}
      <section className="pb-14">
        <div className="container-x">
          <div className="flex items-center justify-between gap-4">
            <p className="eyebrow">Layanan lainnya</p>
            <Link href="/layanan" className="link-arrow group hidden sm:inline-flex">
              Semua layanan
              <span className="arrow-dot">
                <Icon name="arrow" size={14} />
              </span>
            </Link>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/layanan/${item.slug}`}
                className="group flex items-center justify-between gap-3 rounded-xl border border-line bg-card px-4 py-3.5 transition-colors hover:border-strong hover:bg-soft"
              >
                <span className="inline-flex min-w-0 items-center gap-3">
                  <span className="grid size-8 flex-none place-items-center rounded-lg bg-soft text-accent transition-colors group-hover:bg-accent-soft">
                    <Icon name={item.icon} size={15} />
                  </span>
                  <b className="truncate text-[13.5px] font-semibold">{item.name}</b>
                </span>
                <Icon
                  name="arrow"
                  size={14}
                  className="flex-none text-faint transition-transform group-hover:translate-x-1"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
