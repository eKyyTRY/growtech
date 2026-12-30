import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { PartnerForm } from "@/components/PartnerForm";
import { SectionGrid } from "@/components/SiteBackdrop";
import { breadcrumbJsonLd } from "@/lib/seo";
import { whatsappLinkFor } from "@/lib/site";
import { getSiteSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Program Partner & Referral",
  description:
    "Program kemitraan GrowTech untuk agensi, freelancer, konsultan, dan komunitas yang ingin mereferensikan proyek website, aplikasi, dan cloud.",
  alternates: { canonical: "/partner" },
};

const partnerTypes = [
  {
    icon: "users",
    title: "Agensi & studio",
    description:
      "Anda punya klien yang butuh website atau aplikasi, dan ingin tim eksekusi tambahan.",
  },
  {
    icon: "brief",
    title: "Freelancer & konsultan",
    description:
      "Anda menemani klien di sisi strategi atau desain dan butuh partner teknis.",
  },
  {
    icon: "cap",
    title: "Komunitas & edukasi",
    description:
      "Anda rutin bertemu pemilik bisnis yang sedang mencari jasa digital.",
  },
];

const steps = [
  {
    title: "Daftar",
    description:
      "Isi formulir dengan cerita singkat tentang jaringan dan kebutuhan klien Anda.",
  },
  {
    title: "Diskusi singkat",
    description:
      "Kami kenalkan cara kerja dan pilihan kolaborasi yang cocok.",
  },
  {
    title: "Referensikan klien",
    description:
      "Kirim nama calon klien atau biarkan mereka menyebut nama Anda.",
  },
  {
    title: "Klien sepakat",
    description:
      "Kolaborasi resmi berjalan setelah penawaran proyek disetujui klien.",
  },
  {
    title: "Komisi cair",
    description:
      "Komisi dibayarkan setelah klien melunasi tagihan sesuai kesepakatan tertulis.",
  },
];

const commissionPoints = [
  "Besaran komisi disepakati tertulis sebelum klien sepakat, mengikuti jenis dan nilai proyek.",
  "Komisi dibayarkan setelah pembayaran klien masuk, bukan di awal kontrak.",
  "Hubungan dengan klien tetap transparan; kami tidak memotong komunikasi Anda dengan klien.",
  "Proyek yang berasal dari klien lama Anda tidak otomatis menjadi referral, kecuali disepakati lain.",
];

export default async function PartnerPage() {
  const settings = await getSiteSettings();

  return (
    <main>
      <JsonLd
        data={breadcrumbJsonLd([
          { label: "Beranda", href: "/" },
          { label: "Partner", href: "/partner" },
        ])}
      />
      <PageHero
        eyebrow="Partner"
        title={
          <>
            Tumbuh bersama, <span className="text-accent">saling menguntungkan</span>.
          </>
        }
        description="Punya jaringan bisnis atau klien yang sedang butuh website, aplikasi, atau infrastruktur cloud? Mari bekerja sama dengan skema yang jelas dan transparan."
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Partner" }]}
        actions={
          <>
            <a href="#daftar" className="btn group">
              Daftar sebagai partner
              <Icon
                name="arrow"
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
            <a
              href={whatsappLinkFor({ page: "program partner" }, settings.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <Icon name="whatsapp" size={17} />
              Tanya dulu
            </a>
          </>
        }
        meta={["Skema komisi tertulis", "Klien tetap milik Anda", "Komunikasi jelas"]}
      />

      <section className="section-y relative overflow-hidden">
        <SectionGrid />
        <div className="container-x relative">
          <div className="max-w-[640px]">
            <p className="eyebrow">Cocok untuk</p>
            <h2 className="mt-3 text-[clamp(26px,3.2vw,40px)] font-extrabold leading-[1.1] tracking-[-0.04em] text-balance">
              Siapa yang bisa bergabung.
            </h2>
            <p className="mt-3 text-[15px] leading-[1.7] text-muted">
              Program ini terbuka untuk siapa pun yang dipercaya kliennya dan ingin
              menghadirkan solusi digital yang dikerjakan rapi.
            </p>
          </div>

          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {partnerTypes.map((item, index) => (
              <article
                key={item.title}
                className="group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-line bg-card p-5 transition-[border-color,box-shadow,transform] duration-300 hover:border-strong hover:shadow-[0_26px_60px_-34px_rgba(0,0,0,0.4)] motion-safe:hover:-translate-y-1 md:p-6"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-6 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100"
                />
                <div className="flex items-center justify-between gap-3">
                  <span className="grid size-10 flex-none place-items-center rounded-xl bg-accent-soft text-accent transition-colors group-hover:bg-accent group-hover:text-accent-fg">
                    <Icon name={item.icon} size={18} />
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-[12px] font-semibold tabular-nums tracking-[0.14em] text-faint"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-4 text-[17px] font-bold leading-tight tracking-[-0.025em]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.65] text-muted">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-y border-line bg-card py-12 md:py-16">
        <SectionGrid />
        <div className="container-x relative">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-[620px]">
              <p className="eyebrow inline-flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-accent" />
                Cara kerja
              </p>
              <h2 className="mt-3 text-[clamp(25px,3vw,38px)] font-extrabold leading-[1.1] tracking-[-0.035em] text-balance">
                Alur kemitraan dari daftar sampai komisi.
              </h2>
              <p className="mt-3 max-w-[54ch] text-[14.5px] leading-[1.7] text-muted">
                Tiap tahap punya kesepakatan yang jelas, jadi Anda tahu kapan klien mulai
                berjalan dan kapan komisi cair.
              </p>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-page px-3.5 py-1.5 text-[12px] font-semibold text-muted">
              <span className="size-1.5 rounded-full bg-accent" />
              5 langkah
            </span>
          </div>

          <ol className="relative mt-9 grid gap-8 lg:grid-cols-5 lg:gap-5">
            {steps.map((step, index) => {
              const isLast = index === steps.length - 1;
              return (
                <li
                  key={step.title}
                  className="relative flex gap-4 lg:flex-col lg:gap-0"
                  data-reveal={index}
                >
                  {!isLast && (
                    <>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -bottom-8 left-[21px] top-11 w-px border-l border-dashed border-strong/70 lg:hidden"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute left-11 right-[-20px] top-[21px] hidden h-px border-t border-dashed border-strong/70 lg:block"
                      />
                    </>
                  )}
                  <span
                    className={`relative z-10 grid size-11 flex-none place-items-center rounded-full border text-[13px] font-bold tabular-nums shadow-[0_0_0_4px_var(--card)] ${
                      isLast
                        ? "border-accent bg-accent text-accent-fg"
                        : "border-line bg-card text-ink"
                    }`}
                  >
                    {index + 1}
                  </span>
                  <div className="group relative min-w-0 flex-1 overflow-hidden rounded-2xl border border-line bg-page p-4 transition-[border-color,box-shadow,transform] duration-300 hover:border-strong hover:shadow-[0_24px_54px_-38px_rgba(0,0,0,0.45)] motion-safe:hover:-translate-y-0.5 md:p-5 lg:mt-5">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-5 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100"
                    />
                    <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-faint">
                      Langkah {String(index + 1).padStart(2, "0")}
                    </p>
                    <h3 className="mt-1.5 text-[15px] font-bold leading-tight tracking-[-0.02em]">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-[13px] leading-[1.65] text-muted">
                      {step.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section className="section-y relative overflow-hidden">
        <div className="container-x">
          <div className="grid gap-5 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start lg:gap-8">
            <div className="relative overflow-hidden rounded-[26px] border border-accent bg-accent p-6 text-accent-fg shadow-[0_32px_70px_-38px_rgba(0,0,0,0.65)] md:p-8 lg:sticky lg:top-28">
              <div
                aria-hidden="true"
                className="pattern-dots pointer-events-none absolute inset-0 opacity-[0.14] invert"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-20 size-48 rounded-full bg-accent-fg/10 blur-2xl"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-6 top-0 h-px bg-accent-fg/50"
              />

              <div className="relative flex items-center justify-between gap-3">
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-accent-fg/70">
                  Skema komisi
                </p>
                <span className="grid size-10 flex-none place-items-center rounded-2xl border border-accent-fg/15 bg-accent-fg/10 text-accent-fg">
                  <Icon name="shield" size={18} />
                </span>
              </div>
              <h2 className="relative mt-3 text-[clamp(25px,3vw,36px)] font-extrabold leading-[1.1] tracking-[-0.035em] text-balance">
                Aturan yang kami tulis di depan.
              </h2>

              <ul className="relative mt-5 grid gap-3 border-t border-dashed border-accent-fg/20 pt-5 text-[13.5px] leading-[1.6] text-accent-fg/85">
                {commissionPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-0.5 grid size-[18px] flex-none place-items-center rounded-full bg-accent-fg/15 text-accent-fg">
                      <Icon name="check" size={11} />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <p className="relative mt-5 border-t border-dashed border-accent-fg/20 pt-4 text-[12.5px] leading-[1.65] text-accent-fg/65">
                Detail angka komisi, cara pembayaran, dan durasi atribusi dituangkan
                dalam kesepakatan partner sebelum proyek pertama berjalan.
              </p>
            </div>

            <div id="daftar" className="scroll-mt-28">
              <PartnerForm />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-soft py-10 md:py-12">
        <div className="container-x">
          <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-line bg-card p-5 sm:flex-row sm:items-center md:p-6">
            <div className="flex items-start gap-3">
              <span className="grid size-10 flex-none place-items-center rounded-xl bg-accent-soft text-accent">
                <Icon name="layers" size={18} />
              </span>
              <div>
                <h2 className="text-[15.5px] font-bold tracking-[-0.02em]">
                  Ingin melihat contoh pekerjaan sebelum mengajak klien?
                </h2>
                <p className="mt-1 max-w-[56ch] text-[13.5px] leading-[1.6] text-muted">
                  Lihat produk yang kami bangun dan rawat sendiri, lengkap dengan tautan
                  ke situs yang bisa langsung dikunjungi.
                </p>
              </div>
            </div>
            <Link href="/proyek" className="btn btn-sm shrink-0">
              Lihat portofolio proyek
              <Icon name="arrow" size={14} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
