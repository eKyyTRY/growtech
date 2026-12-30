import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Thumb } from "@/components/Thumb";
import { getProject, getProjects } from "@/lib/content";
import { breadcrumbJsonLd, projectJsonLd } from "@/lib/seo";
import { whatsappLinkFor } from "@/lib/site";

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

export default async function ProjectDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();

  const others = (await getProjects()).filter((item) => item.id !== project.id).slice(0, 2);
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
        eyebrow={project.client ? `Studi kasus · ${project.client}` : "Studi kasus"}
        title={project.title}
        description={project.summary}
        crumbs={crumbs.map(({ label, href }) => (href ? { label, href } : { label }))}
        actions={
          <>
            <a
              href={whatsappLinkFor({ page: `proyek ${project.title}` })}
              target="_blank"
              rel="noopener noreferrer"
              className="btn group"
            >
              <Icon name="whatsapp" size={17} />
              Punya kebutuhan serupa?
            </a>
            <Link href="/proyek" className="btn btn-ghost">
              Semua proyek
            </Link>
          </>
        }
        meta={[project.services.join(" · "), project.stack.join(" · "), project.year].filter(Boolean)}
      />

      <section className="section-y">
        <div className="container-x grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Thumb cover={project.cover} />
            <dl className="mt-5 grid gap-3 rounded-2xl border border-line bg-card p-5 text-[13.5px]">
              {project.client && (
                <div className="flex justify-between gap-4">
                  <dt className="text-faint">Klien</dt>
                  <dd className="text-right font-medium text-ink">{project.client}</dd>
                </div>
              )}
              {project.year && (
                <div className="flex justify-between gap-4">
                  <dt className="text-faint">Tahun</dt>
                  <dd className="font-medium text-ink">{project.year}</dd>
                </div>
              )}
              {project.services.length > 0 && (
                <div className="flex justify-between gap-4">
                  <dt className="text-faint">Layanan</dt>
                  <dd className="text-right font-medium text-ink">{project.services.join(", ")}</dd>
                </div>
              )}
              {project.stack.length > 0 && (
                <div className="flex justify-between gap-4">
                  <dt className="text-faint">Teknologi</dt>
                  <dd className="text-right font-medium text-ink">{project.stack.join(", ")}</dd>
                </div>
              )}
              {project.url && (
                <div className="flex justify-between gap-4">
                  <dt className="text-faint">Tautan</dt>
                  <dd className="text-right font-medium">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="break-all text-accent hover:underline"
                    >
                      {project.url.replace(/^https?:\/\//, "")}
                    </a>
                  </dd>
                </div>
              )}
            </dl>
          </div>

          <div className="grid gap-8">
            {sections.map(([title, body]) => (
              <section key={title}>
                <p className="eyebrow">{title}</p>
                <h2 className="mt-2 text-[22px] font-extrabold tracking-[-0.03em] md:text-[26px]">
                  {title === "Masalah" && "Apa yang dihadapi klien"}
                  {title === "Solusi" && "Apa yang kami kerjakan"}
                  {title === "Hasil" && "Hasil setelah berjalan"}
                </h2>
                <div className="mt-3 grid gap-3 text-[15px] leading-[1.75] text-muted">
                  {body.split(/\n{2,}/).map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}

            <div className="rounded-2xl border border-line bg-soft p-5 md:p-6">
              <h3 className="text-[16px] font-bold tracking-[-0.02em]">
                Ada masalah serupa di bisnis Anda?
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-[1.65] text-muted">
                Ceritakan kondisi saat ini. Kami bantu petakan langkah paling masuk akal
                sesuai anggaran dan waktu Anda.
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <Link href="/kontak" className="btn btn-sm">
                  Konsultasi gratis
                </Link>
                <a
                  href={whatsappLinkFor({ page: `proyek ${project.title}` })}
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
        </div>
      </section>

      {others.length > 0 && (
        <section className="border-t border-line py-12 md:py-16">
          <div className="container-x">
            <h2 className="text-[22px] font-extrabold tracking-[-0.03em]">Proyek lainnya</h2>
            <div className="mt-5 grid gap-6 md:grid-cols-2">
              {others.map((item) => (
                <Link key={item.id} href={`/proyek/${item.slug}`} className="group block">
                  <Thumb cover={item.cover} />
                  <h3 className="mt-3 text-[17px] font-bold tracking-[-0.02em] transition-colors group-hover:text-accent">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[13.5px] leading-[1.6] text-muted">{item.summary}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </main>
  );
}
