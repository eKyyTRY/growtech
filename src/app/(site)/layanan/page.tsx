import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { Process } from "@/components/Process";
import { Services } from "@/components/Services";
import { getServices } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Layanan",
  description:
    "Pengembangan website, aplikasi mobile, video, SEO, cloud, maintenance, keamanan, dan konsultasi teknologi untuk bisnis Anda.",
};

const pillars = [
  {
    icon: "rocket",
    title: "Build",
    desc: "Membuat website, aplikasi, video, dan dashboard dari awal.",
  },
  {
    icon: "trend",
    title: "Grow",
    desc: "SEO, konten, integrasi, analitik, dan AI untuk menjangkau lebih banyak pelanggan.",
  },
  {
    icon: "shield",
    title: "Run",
    desc: "Cloud, pemeliharaan, keamanan, dan pelatihan tim.",
  },
];

const specs = [
  ["Website & Landing Page", "Company profile, toko online, landing page, sampai dashboard admin."],
  ["Aplikasi Mobile", "Android dan iOS dengan alur jelas, terhubung ke API dan database."],
  ["Cloud & Infrastruktur", "Hosting, domain, SSL, backup, monitoring, dan pindah server."],
  ["SEO & Konten", "Riset kata kunci, perbaikan teknis, dan penulisan artikel."],
  ["Integrasi & Otomasi", "Payment gateway, WhatsApp API, CRM, dan sinkron data antar sistem."],
  ["Perawatan & Keamanan", "Update berkala, perbaikan bug, pengamanan server, dan dukungan."],
];

const stack = [
  { icon: "code", label: "Tampilan", note: "Next.js & React" },
  { icon: "server", label: "Server", note: "API & database" },
  { icon: "layers", label: "Komponen", note: "Desain konsisten" },
  { icon: "cloud", label: "Cloud", note: "Publikasi & monitoring" },
];

const capabilityTicker = [
  "Website",
  "Landing Page",
  "Company Profile",
  "Aplikasi Mobile",
  "Dashboard Admin",
  "SEO & Konten",
  "Cloud & Hosting",
  "Integrasi API",
  "Video & Animasi",
  "Perawatan",
];

export default async function LayananPage() {
  const services = await getServices();

  return (
    <main>
      <PageHero
        eyebrow="Layanan"
        title={
          <>
            Website, aplikasi, dan cloud. <span className="text-accent">Satu tim</span>{" "}
            dari awal sampai rilis.
          </>
        }
        description="Dari halaman profil perusahaan sampai sistem internal yang dipakai setiap hari. Kami bantu mulai dari perencanaan, desain, pengembangan, sampai perawatan setelah rilis."
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Layanan" }]}
        actions={
          <>
            <Link href="/kontak" className="btn group">
              Jadwalkan konsultasi
              <Icon name="arrow" size={17} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/harga" className="btn btn-ghost">
              Lihat Paket &amp; Harga
            </Link>
          </>
        }
        meta={["Tampil baik di HP dan komputer", "SEO dasar sudah disiapkan", "Kode dan akses diserahkan"]}
      />

      {/* Strip kapabilitas bergerak */}
      <section aria-label="Kapabilitas" className="overflow-hidden border-b border-line bg-page py-4">
        <div className="trusted-marquee overflow-hidden">
          <div className="trusted-track">
            {[0, 1].map((copy) => (
              <ul
                key={copy}
                className="trusted-group"
                aria-hidden={copy === 1 ? "true" : undefined}
              >
                {capabilityTicker.map((item) => (
                  <li key={`${copy}-${item}`} className="trusted-item">
                    {item}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      {/* Kapabilitas utama: daftar bersih dengan ikon */}
      <section className="section-y relative overflow-hidden">
        <div aria-hidden="true" className="pattern-grid grid-fade-soft pointer-events-none absolute inset-0" />
        <div className="container-x relative grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div data-reveal="0" data-reveal-dir="left">
            <p className="eyebrow">Kapabilitas</p>
            <h2 className="mt-3 text-[clamp(28px,3.4vw,42px)] font-extrabold leading-[1.1] tracking-[-0.035em] text-balance">
              Tiga kelompok layanan untuk kebutuhan bisnis.
            </h2>
            <p className="mt-4 max-w-[44ch] text-[15.5px] leading-[1.75] text-muted">
              Kami bantu dari membuat produk, memasarkannya, sampai menjaga server dan
              aplikasi tetap berjalan.
            </p>
          </div>

          <div className="grid gap-4">
            {pillars.map((pillar, index) => (
              <div
                key={pillar.title}
                className="group flex items-start gap-4 rounded-2xl border border-line bg-card p-5 transition-colors hover:border-strong md:p-6"
                data-reveal={index + 1}
              >
                <span className="grid size-11 flex-none place-items-center rounded-xl bg-accent-soft text-accent">
                  <Icon name={pillar.icon} size={20} />
                </span>
                <div className="min-w-0">
                  <div className="flex items-baseline gap-3">
                    <h3 className="text-[18px] font-bold tracking-[-0.02em]">{pillar.title}</h3>
                    <span className="text-[12.5px] font-semibold text-faint">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-1.5 max-w-[56ch] text-[14.5px] leading-[1.7] text-muted">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Spesifikasi kapabilitas: grid berbingkai dengan penanda sudut */}
      <section className="pb-4">
        <div className="container-x">
          <div className="mb-8 flex items-end justify-between gap-4" data-reveal="0">
            <div>
              <p className="eyebrow">Spesifikasi kapabilitas</p>
              <h2 className="mt-3 max-w-[560px] text-[clamp(26px,3vw,38px)] font-extrabold leading-[1.12] tracking-[-0.035em]">
                Yang bisa kami kerjakan untuk Anda.
              </h2>
            </div>
          </div>

          <div className="relative border-t border-l border-line">
            <span aria-hidden="true" className="spec-mark -left-px -top-[5px]" />
            <span aria-hidden="true" className="spec-mark -right-[5px] -top-[5px]" />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3">
              {specs.map(([title, desc], index) => (
                <article
                  key={title}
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
                  <h3 className="mt-2 text-[16.5px] font-bold tracking-[-0.02em]">{title}</h3>
                  <p className="mt-2 text-[14px] leading-[1.7] text-muted">{desc}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Arsitektur & alur kerja */}
      <section className="section-y">
        <div className="container-x">
          <div className="relative rounded-2xl border border-line bg-card">
            <span aria-hidden="true" className="spec-mark -left-[6px] -top-[6px]" />
            <span aria-hidden="true" className="spec-mark -right-[6px] -top-[6px]" />
            <span aria-hidden="true" className="spec-mark -bottom-[6px] -left-[6px]" />
            <span aria-hidden="true" className="spec-mark -bottom-[6px] -right-[6px]" />
            <div className="grid overflow-hidden rounded-2xl lg:grid-cols-[0.85fr_1.15fr]">
              <div className="p-7 md:p-9" data-reveal="0" data-reveal-dir="left">
                <p className="eyebrow">Arsitektur aplikasi</p>
                <h2 className="mt-3 text-[clamp(26px,3vw,38px)] font-extrabold leading-[1.12] tracking-[-0.035em]">
                  Kode dan akses sepenuhnya milik Anda.
                </h2>
                <p className="mt-4 max-w-[42ch] text-[15px] leading-[1.75] text-muted">
                  Tampilan, server, dan database disusun sesuai kebutuhan bisnis Anda.
                  Setelah selesai, kode dan akses diserahkan sepenuhnya.
                </p>
                <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-line bg-page px-3 py-1.5 text-[12.5px] text-muted">
                  <span className="size-1.5 rounded-full bg-accent" />
                  Kode dan akses sepenuhnya milik Anda
                </span>
              </div>

              <div className="relative border-t border-line bg-page p-6 md:p-8 lg:border-l lg:border-t-0">
                <div aria-hidden="true" className="pattern-dots absolute inset-0 opacity-40" />

                <div className="relative hidden items-center gap-4 sm:flex">
                  <div className="grid w-[42%] flex-none gap-2.5">
                    {stack.map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center gap-3 rounded-xl border border-line bg-card px-3 py-2.5"
                      >
                        <Icon name={item.icon} size={16} className="flex-none text-accent" />
                        <span className="min-w-0">
                          <b className="block truncate text-[12.5px] font-semibold">{item.label}</b>
                          <small className="block truncate text-[12px] text-faint">{item.note}</small>
                        </span>
                      </div>
                    ))}
                  </div>

                  <svg
                    className="h-[230px] min-w-0 flex-1"
                    viewBox="0 0 200 230"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path d="M0 32 C 70 32, 70 115, 140 115" stroke="var(--accent)" strokeWidth="1.2" />
                    <path d="M0 86 C 70 86, 70 115, 140 115" stroke="var(--accent-2)" strokeWidth="1.2" opacity="0.7" />
                    <path d="M0 142 C 70 142, 70 115, 140 115" stroke="var(--strong)" strokeWidth="1.2" />
                    <path d="M0 198 C 70 198, 70 115, 140 115" stroke="var(--strong)" strokeWidth="1.2" opacity="0.7" />
                    <path d="M178 115 H 200" stroke="var(--strong)" strokeDasharray="4 4" strokeWidth="1.2" />
                  </svg>

                  <div className="grid w-[30%] flex-none justify-items-center gap-4">
                    <span className="grid size-14 place-items-center rounded-2xl border border-line bg-card text-[15px] font-extrabold tracking-[-0.03em] shadow-[0_10px_24px_-18px_rgba(6,19,11,0.5)]">
                      GT
                    </span>
                    <div className="w-full rounded-xl border border-line bg-card p-3">
                      <div className="flex items-center gap-1.5">
                        <span className="size-2 rounded-full bg-accent" />
                        <span className="size-2 rounded-full bg-strong" />
                        <span className="size-2 rounded-full bg-line" />
                      </div>
                      <span className="mt-3 block h-2 w-2/3 rounded bg-soft" />
                      <span className="mt-2 block h-2 w-full rounded bg-soft" />
                      <span className="mt-2 block h-2 w-1/2 rounded bg-soft" />
                    </div>
                  </div>
                </div>

                <div className="relative grid gap-2.5 sm:hidden">
                  {stack.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center gap-3 rounded-xl border border-line bg-card px-3 py-2.5"
                    >
                      <Icon name={item.icon} size={16} className="flex-none text-accent" />
                      <span className="min-w-0">
                        <b className="block truncate text-[12.5px] font-semibold">{item.label}</b>
                        <small className="block truncate text-[12px] text-faint">{item.note}</small>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Services services={services} showIntro={false} />

      <Process />
    </main>
  );
}
