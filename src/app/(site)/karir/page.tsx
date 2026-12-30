import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { getCareers } from "@/lib/content";
import { breadcrumbJsonLd } from "@/lib/seo";
import { whatsappLinkFor } from "@/lib/site";
import { getSiteSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Karir di GrowTech",
  description:
    "Lowongan kerja dan magang di GrowTech Innovation untuk developer, desainer, dan penulis konten yang suka bekerja rapi.",
  alternates: { canonical: "/karir" },
};

const values = [
  {
    icon: "chat",
    title: "Komunikasi tertulis",
    description:
      "Keputusan dan progres dicatat supaya kerja tidak bergantung pada ingatan.",
  },
  {
    icon: "shield",
    title: "Kualitas di atas kecepatan semu",
    description:
      "Lebih baik selesai rapi dan teruji daripada cepat tapi rapuh.",
  },
  {
    icon: "cap",
    title: "Belajar sambil mengerjakan",
    description:
      "Umpan balik rutin dan ruang untuk mencoba hal baru dengan pendampingan.",
  },
];

export default async function KarirPage() {
  const [careers, settings] = await Promise.all([getCareers(true), getSiteSettings()]);

  return (
    <main>
      <JsonLd
        data={breadcrumbJsonLd([
          { label: "Beranda", href: "/" },
          { label: "Karir", href: "/karir" },
        ])}
      />
      <PageHero
        eyebrow="Karir"
        title={
          <>
            Bangun produk yang <span className="text-accent">benar-benar dipakai</span>.
          </>
        }
        description="Kami tim kecil yang mengerjakan website, aplikasi mobile, dan infrastruktur cloud untuk bisnis di Indonesia. Kalau Anda suka pekerjaan rapi dan komunikasi jelas, mari bicara."
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Karir" }]}
        actions={
          <>
            <a
              href={`mailto:${settings.email}?subject=${encodeURIComponent("Lamaran kerja GrowTech")}`}
              className="btn group"
            >
              <Icon name="mail" size={17} />
              Kirim lamaran via email
            </a>
            <a
              href={whatsappLinkFor({ page: "karir" }, settings.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <Icon name="whatsapp" size={17} />
              Tanya lowongan
            </a>
          </>
        }
        meta={["Remote / Indonesia", "Komunikasi tertulis", "Umpan balik rutin"]}
      />

      <section className="section-y relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pattern-grid grid-fade-soft pointer-events-none absolute inset-0"
        />
        <div className="container-x relative">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="max-w-[620px]">
              <p className="eyebrow">Lowongan dibuka</p>
              <h2 className="mt-3 text-[clamp(26px,3.2vw,40px)] font-extrabold leading-[1.1] tracking-[-0.04em] text-balance">
                Posisi yang sedang kami cari.
              </h2>
            </div>
            {careers.length > 0 && (
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3.5 py-1.5 text-[12px] font-semibold text-muted">
                <span className="size-1.5 rounded-full bg-accent" />
                {careers.length} posisi aktif
              </span>
            )}
          </div>

          {careers.length === 0 ? (
            <div className="mt-7 rounded-[24px] border border-line bg-card p-6 md:p-8">
              <span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent">
                <Icon name="brief" size={18} />
              </span>
              <h3 className="mt-4 text-[18px] font-bold tracking-[-0.02em]">
                Belum ada lowongan aktif
              </h3>
              <p className="mt-2 max-w-[52ch] text-[14px] leading-[1.7] text-muted">
                Kami tetap senang menerima lamaran terbuka. Kirim portofolio dan
                ceritakan jenis pekerjaan yang Anda cari ke {settings.email}.
              </p>
              <a href={`mailto:${settings.email}`} className="btn btn-sm mt-4">
                <Icon name="mail" size={15} />
                Kirim lamaran terbuka
              </a>
            </div>
          ) : (
            <div className="mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {careers.map((career) => (
                <article
                  key={career.id}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-line bg-card p-5 transition-[border-color,box-shadow,transform] duration-300 hover:border-strong hover:shadow-[0_26px_60px_-34px_rgba(0,0,0,0.4)] motion-safe:hover:-translate-y-1 md:p-6"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-6 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100"
                  />
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent-soft px-2.5 py-1 text-[12px] font-semibold leading-none text-accent">
                      <span className="size-1.5 rounded-full bg-accent" />
                      {career.type}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-soft px-2.5 py-1 text-[12px] font-medium leading-none text-muted">
                      <Icon name="pin" size={12} />
                      {career.location}
                    </span>
                  </div>

                  <h3 className="mt-4 text-[20px] font-extrabold leading-tight tracking-[-0.03em] transition-colors group-hover:text-accent">
                    {career.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[13.5px] leading-[1.65] text-muted">
                    {career.summary}
                  </p>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-3">
                    <Link
                      href={`/karir/${career.slug}`}
                      className="inline-flex min-h-11 items-center gap-1.5 text-[13px] font-semibold text-ink transition-colors hover:text-accent"
                    >
                      Lihat detail posisi
                      <Icon name="arrow" size={14} />
                    </Link>
                    <span
                      aria-hidden="true"
                      className="grid size-8 flex-none place-items-center rounded-full border border-line text-muted transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-accent-fg"
                    >
                      <Icon name="arrow" size={14} />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-line bg-card py-12 md:py-16">
        <div
          aria-hidden="true"
          className="pattern-grid grid-fade-soft pointer-events-none absolute inset-0"
        />
        <div className="container-x relative">
          <div className="max-w-[620px]">
            <p className="eyebrow">Cara kami bekerja</p>
            <h2 className="mt-3 text-[clamp(25px,3vw,38px)] font-extrabold leading-[1.1] tracking-[-0.035em] text-balance">
              Tiga hal yang kami jaga di tim.
            </h2>
          </div>

          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {values.map((value, index) => (
              <article
                key={value.title}
                className="group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-line bg-page p-5 md:p-6"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-1 -top-3 text-[64px] font-extrabold leading-none tracking-[-0.06em] text-line/60 transition-colors group-hover:text-accent-soft"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="relative grid size-10 place-items-center rounded-xl bg-accent-soft text-accent">
                  <Icon name={value.icon} size={18} />
                </span>
                <h3 className="relative mt-4 text-[16.5px] font-bold leading-tight tracking-[-0.025em]">
                  {value.title}
                </h3>
                <p className="relative mt-2 text-[13.5px] leading-[1.65] text-muted">
                  {value.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-line bg-page p-5 sm:flex-row sm:items-center md:p-6">
            <div className="flex items-start gap-3">
              <span className="grid size-10 flex-none place-items-center rounded-xl bg-accent-soft text-accent">
                <Icon name="pen" size={18} />
              </span>
              <div>
                <h2 className="text-[15.5px] font-bold tracking-[-0.02em]">
                  Tidak menemukan posisi yang cocok?
                </h2>
                <p className="mt-1 max-w-[56ch] text-[13.5px] leading-[1.6] text-muted">
                  Kirim lamaran terbuka atau tanya lewat WhatsApp. Ceritakan keahlian
                  dan jenis pekerjaan yang Anda cari.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={`mailto:${settings.email}?subject=${encodeURIComponent("Lamaran terbuka GrowTech")}`}
                className="btn btn-sm"
              >
                <Icon name="mail" size={15} />
                Lamaran terbuka
              </a>
              <a
                href={whatsappLinkFor({ page: "karir" }, settings.whatsapp)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm btn-ghost"
              >
                <Icon name="whatsapp" size={15} />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
