import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { getCareer, getCareers } from "@/lib/content";
import { breadcrumbJsonLd, jobJsonLd } from "@/lib/seo";
import { SITE } from "@/lib/site";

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

export default async function CareerDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const career = await getCareer(slug);
  if (!career) notFound();

  const others = (await getCareers(true)).filter((item) => item.id !== career.id).slice(0, 3);
  const mailHref = `mailto:${SITE.email}?subject=${encodeURIComponent(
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
        meta={[career.type, career.location, career.is_open ? "Masih dibuka" : "Ditutup"]}
      />

      <section className="section-y">
        <div className="container-x grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <div>
            <p className="eyebrow">Deskripsi pekerjaan</p>
            <div className="mt-3 grid gap-4 text-[15px] leading-[1.8] text-muted">
              {career.description.split(/\n{2,}/).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {career.requirements.length > 0 && (
              <div className="mt-8">
                <p className="eyebrow">Kualifikasi</p>
                <ul className="mt-3 grid gap-2.5">
                  {career.requirements.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[14px] leading-[1.6] text-ink">
                      <span className="mt-0.5 grid size-5 flex-none place-items-center rounded-full bg-accent-soft text-accent">
                        <Icon name="check" size={11} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-2xl border border-line bg-card p-5 md:p-6">
              <h2 className="text-[16px] font-bold tracking-[-0.02em]">Cara melamar</h2>
              <p className="mt-2 text-[13.5px] leading-[1.7] text-muted">
                Kirim CV singkat, portofolio (kalau ada), dan satu paragraf kenapa Anda
                tertarik dengan posisi ini. Tulis posisi di subjek email.
              </p>
              <div className="mt-4 grid gap-2.5">
                <a href={mailHref} className="btn w-full">
                  <Icon name="mail" size={16} />
                  {SITE.email}
                </a>
                <Link href="/kontak" className="btn btn-ghost w-full">
                  Atau lewat formulir kontak
                </Link>
              </div>
              <p className="mt-3 text-[12px] leading-relaxed text-faint">
                Kami hanya menghubungi kandidat yang masuk kriteria. Data lamaran hanya
                dipakai untuk proses rekrutmen.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {others.length > 0 && (
        <section className="border-t border-line py-12 md:py-16">
          <div className="container-x">
            <h2 className="text-[22px] font-extrabold tracking-[-0.03em]">Lowongan lain</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {others.map((item) => (
                <Link key={item.id} href={`/karir/${item.slug}`} className="card card-hover p-5">
                  <span className="chip">{item.type}</span>
                  <h3 className="mt-3 text-[16px] font-bold tracking-[-0.02em]">{item.title}</h3>
                  <p className="mt-1 text-[13px] leading-[1.55] text-muted">{item.location}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
