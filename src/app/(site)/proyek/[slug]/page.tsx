import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { ProjectVisual } from "@/components/ProjectVisual";
import { getProject, getProjects } from "@/lib/content";
import { breadcrumbJsonLd, projectJsonLd } from "@/lib/seo";
import { whatsappLinkFor } from "@/lib/site";
import { getSiteSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) return { title: "Proyek tidak ditemukan" };
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/proyek/${project.slug}` },
    openGraph: {
      title: `${project.title} | GrowTech Innovation`,
      description: project.summary,
      url: `/proyek/${project.slug}`,
      type: "article",
    },
  };
}

const sectionMeta: Record<string, { icon: string; heading: string }> = {
  Masalah: { icon: "search", heading: "Kenapa produk ini dibuat" },
  Solusi: { icon: "code", heading: "Yang kami bangun" },
  Hasil: { icon: "trend", heading: "Dampak setelah dipakai" },
};

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const [project, settings] = await Promise.all([getProject(slug), getSiteSettings()]);
  if (!project) notFound();

  const others = (await getProjects()).filter((item) => item.id !== project.id).slice(0, 2);
  const domain = project.url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  const crumbs = [
    { label: "Beranda", href: "/" },
    { label: "Proyek", href: "/proyek" },
    { label: project.title },
  ];

  const sections = [
    ["Masalah", project.problem],
    ["Solusi", project.solution],
    ["Hasil", project.result],
  ].filter(([, body]) => body.trim().length > 0);

  return (
    <main>
      <JsonLd data={[projectJsonLd(project), breadcrumbJsonLd(crumbs)]} />
      <PageHero
        eyebrow={project.category ? `Proyek · ${project.category}` : "Proyek"}
        title={project.title}
        description={project.summary}
        crumbs={crumbs.map(({ label, href }) => (href ? { label, href } : { label }))}
        actions={
          <>
            {project.url && (
              <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn group">
                Kunjungi {domain}
                <Icon
                  name="arrow"
                  size={16}
                  className="-rotate-45 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            )}
            <a
              href={whatsappLinkFor({ page: `proyek ${project.title}` }, settings.whatsapp)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <Icon name="whatsapp" size={17} />
              Diskusikan kebutuhan serupa
            </a>
          </>
        }
        meta={[project.category, ...project.stack].filter(Boolean)}
      />

      <section className="section-y relative overflow-hidden">
        <div aria-hidden="true" className="pattern-grid grid-fade-soft pointer-events-none absolute inset-0" />
        <div className="container-x relative">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-10 xl:gap-12">
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-[24px] border border-line bg-card p-3 md:p-4">
                <ProjectVisual project={project} size="hero" />

                <dl className="mt-4 grid gap-0 px-1 text-[13.5px] sm:grid-cols-2 lg:grid-cols-1">
                  {[
                    ["Kategori", project.category],
                    ["Tahun", project.year],
                    ["Layanan", project.services.join(", ")],
                    ["Teknologi", project.stack.join(", ")],
                  ]
                    .filter(([, value]) => value)
                    .map(([label, value], index) => (
                      <div
                        key={label}
                        className={`flex items-start justify-between gap-4 py-3 ${
                          index > 0 ? "border-t border-line" : ""
                        }`}
                      >
                        <dt className="flex-none text-[12px] font-semibold uppercase tracking-[0.1em] text-faint">
                          {label}
                        </dt>
                        <dd className="text-right text-[13px] font-medium leading-[1.5] text-ink">
                          {value}
                        </dd>
                      </div>
                    ))}
                </dl>
              </div>

              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn mt-3 w-full"
                >
                  Kunjungi {domain}
                  <Icon name="arrow" size={15} className="-rotate-45" />
                </a>
              )}

              <p className="mt-3 flex items-start gap-2.5 px-1 text-[12.5px] leading-[1.6] text-muted">
                <Icon name="shield" size={15} className="mt-0.5 flex-none text-accent" />
                Dibangun dan dirawat oleh tim GrowTech, dari perencanaan sampai
                pemeliharaan rutin.
              </p>
            </aside>

            <div className="grid gap-4">
              {sections.map(([title, body], index) => {
                const meta = sectionMeta[title] ?? { icon: "check", heading: title };
                return (
                  <section
                    key={title}
                    className="group relative overflow-hidden rounded-2xl border border-line bg-card p-5 md:p-7"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-6 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100"
                    />
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span className="grid size-10 flex-none place-items-center rounded-xl bg-accent-soft text-accent">
                          <Icon name={meta.icon} size={18} />
                        </span>
                        <div>
                          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-faint">
                            {title}
                          </p>
                          <h2 className="mt-0.5 text-[20px] font-extrabold leading-tight tracking-[-0.03em] md:text-[23px]">
                            {meta.heading}
                          </h2>
                        </div>
                      </div>
                      <span
                        aria-hidden="true"
                        className="hidden text-[32px] font-extrabold leading-none tracking-[-0.05em] text-line sm:block"
                      >
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <div className="mt-4 grid gap-3 text-[14.5px] leading-[1.75] text-muted">
                      {body.split(/\n{2,}/).map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </section>
                );
              })}

              <div className="relative mt-2 overflow-hidden rounded-2xl border border-line bg-footer p-5 text-footerfg md:p-7">
                <div aria-hidden="true" className="pattern-dots pointer-events-none absolute inset-0 opacity-20" />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-10 -top-16 size-44 rounded-full bg-accent/20 blur-3xl"
                />
                <div className="relative max-w-[520px]">
                  <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-footerfg/70">
                    Kolaborasi
                  </p>
                  <h2 className="mt-2 text-[clamp(21px,2.6vw,28px)] font-extrabold leading-[1.15] tracking-[-0.03em]">
                    Ada masalah serupa di bisnis Anda?
                  </h2>
                  <p className="mt-2.5 text-[13.5px] leading-[1.7] text-footerfg/80">
                    Ceritakan kondisi saat ini. Kami bantu petakan langkah paling masuk
                    akal sesuai anggaran dan waktu Anda.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2.5">
                    <Link href="/kontak" className="btn btn-sm bg-footerfg text-footer hover:bg-footerfg/90">
                      Konsultasi gratis
                      <Icon name="arrow" size={14} />
                    </Link>
                    <a
                      href={whatsappLinkFor({ page: `proyek ${project.title}` }, settings.whatsapp)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 rounded-[10px] border border-footerfg/25 bg-footerfg/5 px-4 text-[13px] font-semibold text-footerfg transition-colors hover:bg-footerfg/10"
                    >
                      <Icon name="whatsapp" size={15} />
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {others.length > 0 && (
        <section className="border-t border-line bg-soft py-12 md:py-16">
          <div className="container-x">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <h2 className="text-[22px] font-extrabold tracking-[-0.03em] md:text-[26px]">
                Proyek lainnya
              </h2>
              <Link
                href="/proyek"
                className="inline-flex min-h-11 items-center gap-2 text-[13.5px] font-semibold text-accent hover:underline"
              >
                Semua proyek
                <Icon name="arrow" size={14} />
              </Link>
            </div>
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              {others.map((item) => (
                <Link
                  key={item.id}
                  href={`/proyek/${item.slug}`}
                  className="group flex flex-col rounded-[24px] border border-line bg-card p-3 transition-[border-color,box-shadow,transform] duration-300 hover:border-strong hover:shadow-[0_26px_60px_-34px_rgba(0,0,0,0.4)] md:flex-row md:items-center md:gap-4 md:p-4"
                >
                  <div className="md:w-[46%] md:flex-none">
                    <ProjectVisual project={item} />
                  </div>
                  <div className="min-w-0 px-1 pt-4 md:py-2 md:pr-2 md:pt-2">
                    <p className="text-[12px] font-medium uppercase tracking-[0.08em] text-faint">
                      {item.category}
                    </p>
                    <h3 className="mt-1.5 text-[18px] font-bold tracking-[-0.025em] transition-colors group-hover:text-accent">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-[13.5px] leading-[1.6] text-muted">
                      {item.summary}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-accent">
                      Lihat detail
                      <Icon name="arrow" size={14} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
