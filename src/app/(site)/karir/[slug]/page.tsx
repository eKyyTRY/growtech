import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { getCareer, getCareers } from "@/lib/content";
import { breadcrumbJsonLd, jobJsonLd } from "@/lib/seo";
import { whatsappLinkFor } from "@/lib/site";
import { getSiteSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const career = await getCareer(slug);
  if (!career) return { title: "Lowongan tidak ditemukan" };
  return {
    title: `${career.title} — Karir`,
    description: career.summary,
    alternates: { canonical: `/karir/${career.slug}` },
    openGraph: {
      title: `${career.title} | Karir GrowTech Innovation`,
      description: career.summary,
      url: `/karir/${career.slug}`,
      type: "article",
    },
  };
}

const applySteps = [
  ["Tulis subjek", "Gunakan nama posisi di subjek email supaya lamaran mudah ditemukan."],
  ["Lampirkan CV & portofolio", "CV singkat dan contoh karya lebih membantu daripada daftar panjang."],
  ["Ceritakan motivasi", "Satu paragraf kenapa Anda tertarik dengan posisi dan cara kerja kami."],
];

export default async function CareerDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const [career, settings] = await Promise.all([getCareer(slug), getSiteSettings()]);
  if (!career) notFound();

  const others = (await getCareers(true)).filter((item) => item.id !== career.id).slice(0, 3);
  const mailHref = `mailto:${settings.email}?subject=${encodeURIComponent(
    `Lamaran ${career.title} — GrowTech`
  )}`;
  const crumbs = [
    { label: "Beranda", href: "/" },
    { label: "Karir", href: "/karir" },
    { label: career.title },
  ];

  return (
    <main>
      <JsonLd data={[jobJsonLd(career), breadcrumbJsonLd(crumbs)]} />
      <PageHero
        eyebrow="Karir"
        title={career.title}
        description={career.summary}
        crumbs={crumbs.map(({ label, href }) => (href ? { label, href } : { label }))}
        actions={
          <>
            <a href={mailHref} className="btn group">
              <Icon name="mail" size={17} />
              Lamar posisi ini
            </a>
            <Link href="/karir" className="btn btn-ghost">
              Semua lowongan
            </Link>
          </>
        }
        meta={[
          career.type,
          career.location,
          career.is_open ? "Masih dibuka" : "Ditutup",
        ]}
      />

      <section className="section-y relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pattern-grid grid-fade-soft pointer-events-none absolute inset-0"
        />
        <div className="container-x relative grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-10">
          <div className="grid content-start gap-5">
            <section className="relative overflow-hidden rounded-[24px] border border-line bg-card p-5 md:p-7">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-6 top-0 h-px bg-accent/60"
              />
              <div className="flex items-center gap-3">
                <span className="grid size-10 flex-none place-items-center rounded-xl bg-accent-soft text-accent">
                  <Icon name="brief" size={18} />
                </span>
                <div>
                  <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-faint">
                    Posisi
                  </p>
                  <h2 className="mt-0.5 text-[20px] font-extrabold leading-tight tracking-[-0.03em] md:text-[23px]">
                    Deskripsi pekerjaan
                  </h2>
                </div>
              </div>
              <div className="mt-4 grid gap-4 border-t border-line pt-5 text-[15px] leading-[1.8] text-muted">
                {career.description.split(/\n{2,}/).map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>

            {career.requirements.length > 0 && (
              <section className="relative overflow-hidden rounded-[24px] border border-line bg-card p-5 md:p-7">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 flex-none place-items-center rounded-xl bg-accent-soft text-accent">
                    <Icon name="check" size={18} />
                  </span>
                  <div>
                    <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-faint">
                      Kualifikasi
                    </p>
                    <h2 className="mt-0.5 text-[20px] font-extrabold leading-tight tracking-[-0.03em] md:text-[23px]">
                      Yang kami cari
                    </h2>
                  </div>
                </div>
                <ul className="mt-4 grid gap-2.5 border-t border-line pt-5 sm:grid-cols-2">
                  {career.requirements.map((item, index) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-2xl border border-line bg-page p-3.5 text-[13.5px] leading-[1.6] text-ink"
                    >
                      <span className="grid size-6 flex-none place-items-center rounded-full bg-accent-soft text-[12px] font-bold tabular-nums text-accent">
                        {index + 1}
                      </span>
                      <span className="min-w-0 pt-0.5">{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="relative overflow-hidden rounded-[24px] border border-accent bg-accent p-5 text-accent-fg shadow-[0_32px_70px_-38px_rgba(0,0,0,0.65)] md:p-6">
              <div
                aria-hidden="true"
                className="pattern-dots pointer-events-none absolute inset-0 opacity-[0.14] invert"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-20 size-48 rounded-full bg-accent-fg/10 blur-2xl"
              />
              <div className="relative flex items-center justify-between gap-3">
                <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-accent-fg/70">
                  Cara melamar
                </p>
                <span className="grid size-10 flex-none place-items-center rounded-2xl border border-accent-fg/15 bg-accent-fg/10 text-accent-fg">
                  <Icon name="mail" size={18} />
                </span>
              </div>
              <h2 className="relative mt-2 text-[22px] font-extrabold leading-tight tracking-[-0.03em] md:text-[24px]">
                Kirim lamaran Anda
              </h2>
              <p className="relative mt-2 text-[13.5px] leading-[1.65] text-accent-fg/80">
                Kirim CV singkat, portofolio (kalau ada), dan satu paragraf kenapa Anda
                tertarik dengan posisi ini.
              </p>

              <ul className="relative mt-4 grid gap-2.5 border-t border-dashed border-accent-fg/20 pt-4">
                {applySteps.map(([title, description], index) => (
                  <li key={title} className="flex items-start gap-2.5 text-[13px] leading-[1.55]">
                    <span className="grid size-5 flex-none place-items-center rounded-full bg-accent-fg/15 text-[12px] font-bold tabular-nums">
                      {index + 1}
                    </span>
                    <span className="text-accent-fg/80">
                      <b className="block font-semibold text-accent-fg">{title}</b>
                      {description}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="relative mt-5 grid gap-2.5">
                <a
                  href={mailHref}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-accent-fg px-4 text-[13.5px] font-semibold text-accent transition-colors hover:bg-accent-fg/90"
                >
                  <Icon name="mail" size={16} />
                  Kirim lamaran via email
                </a>
                <Link
                  href="/kontak"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-accent-fg/20 bg-accent-fg/10 px-4 text-[13.5px] font-semibold text-accent-fg transition-colors hover:bg-accent-fg/15"
                >
                  Atau lewat formulir kontak
                </Link>
              </div>
            </div>

            <div className="mt-3 flex items-start gap-2.5 rounded-2xl border border-line bg-card p-4 text-[12.5px] leading-[1.6] text-muted">
              <Icon name="shield" size={16} className="mt-0.5 flex-none text-accent" />
              <span>
                Kami hanya menghubungi kandidat yang masuk kriteria. Data lamaran hanya
                dipakai untuk proses rekrutmen.
              </span>
            </div>

            <a
              href={whatsappLinkFor({ page: `karir ${career.title}` }, settings.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex min-h-11 items-center gap-2 px-1 text-[13.5px] font-semibold text-accent hover:underline"
            >
              <Icon name="whatsapp" size={15} />
              Tanya dulu sebelum melamar
            </a>
          </aside>
        </div>
      </section>

      {others.length > 0 && (
        <section className="border-t border-line bg-card py-12 md:py-16">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="eyebrow">Lowongan lain</p>
                <h2 className="mt-2 text-[22px] font-extrabold tracking-[-0.03em] md:text-[26px]">
                  Posisi lain yang masih dibuka
                </h2>
              </div>
              <Link
                href="/karir"
                className="inline-flex min-h-11 items-center gap-2 text-[13.5px] font-semibold text-accent hover:underline"
              >
                Semua lowongan
                <Icon name="arrow" size={14} />
              </Link>
            </div>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {others.map((item) => (
                <Link
                  key={item.id}
                  href={`/karir/${item.slug}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-line bg-page p-5 transition-[border-color,box-shadow,transform] duration-300 hover:border-strong hover:shadow-[0_26px_60px_-34px_rgba(0,0,0,0.4)] motion-safe:hover:-translate-y-1"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-6 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100"
                  />
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent-soft px-2.5 py-1 text-[12px] font-semibold leading-none text-accent">
                      {item.type}
                    </span>
                    <span className="text-[12px] font-medium text-faint">{item.location}</span>
                  </div>
                  <h3 className="mt-3 text-[17px] font-bold leading-tight tracking-[-0.025em] transition-colors group-hover:text-accent">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex-1 text-[13px] leading-[1.6] text-muted">
                    {item.summary}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 border-t border-line pt-3 text-[13px] font-semibold text-ink">
                    Lihat detail
                    <Icon name="arrow" size={14} />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
