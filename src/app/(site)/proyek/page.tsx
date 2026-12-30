import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { ProjectVisual } from "@/components/ProjectVisual";
import { getProjects } from "@/lib/content";
import { breadcrumbJsonLd } from "@/lib/seo";
import { whatsappLinkFor } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Proyek & Produk",
  description:
    "Produk dan proyek yang dibangun GrowTech: PantauDuit, KZStore, dan PosyanduOne. Lihat masalah, solusi, dan tautan langsung ke produknya.",
  alternates: { canonical: "/proyek" },
};

export default async function ProyekPage() {
  const projects = await getProjects();

  return (
    <main>
      <JsonLd
        data={breadcrumbJsonLd([
          { label: "Beranda", href: "/" },
          { label: "Proyek", href: "/proyek" },
        ])}
      />
      <PageHero
        eyebrow="Proyek"
        title={
          <>
            Produk nyata yang <span className="text-accent">kami bangun</span> dan rawat.
          </>
        }
        description="Kami tidak hanya mengerjakan pesanan; kami juga membangun produk sendiri seperti PantauDuit, KZStore, dan PosyanduOne. Setiap proyek di sini bisa langsung Anda kunjungi."
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Proyek" }]}
        actions={
          <>
            <Link href="/kontak" className="btn group">
              Diskusikan proyek Anda
              <Icon name="arrow" size={17} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href={whatsappLinkFor({ page: "proyek" })}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <Icon name="whatsapp" size={17} />
              Tanya via WhatsApp
            </a>
          </>
        }
        meta={["Produk aktif", "Bisa dikunjungi langsung", "Dibangun & dirawat satu tim"]}
      />

      <section className="section-y">
        <div className="container-x">
          {projects.length === 0 ? (
            <p className="card p-8 text-center text-[14px] text-muted">
              Belum ada proyek yang ditampilkan.
            </p>
          ) : (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project, index) => (
                <article
                  key={project.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-card p-3 transition duration-300 hover:border-strong md:rounded-[26px] md:p-4"
                  data-reveal={index + 1}
                >
                  <Link href={`/proyek/${project.slug}`} className="block">
                    <ProjectVisual project={project} />
                  </Link>

                  <div className="flex flex-1 flex-col px-1 pb-1 pt-3 md:pt-4">
                    <p className="line-clamp-1 text-[12px] font-medium uppercase tracking-[0.06em] text-faint">
                      {project.category || project.client}
                      {project.stack.length > 0 && (
                        <span className="hidden md:inline">
                          <span className="mx-1 text-line">/</span>
                          {project.stack.join(", ")}
                        </span>
                      )}
                    </p>
                    <h2 className="mt-1.5 text-[19px] font-bold leading-tight tracking-[-0.025em] transition-colors group-hover:text-accent md:text-[21px]">
                      <Link href={`/proyek/${project.slug}`}>{project.title}</Link>
                    </h2>
                    <p className="mt-1.5 text-[13.5px] leading-[1.65] text-muted">
                      {project.summary}
                    </p>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3 md:pt-4">
                      <Link
                        href={`/proyek/${project.slug}`}
                        className="inline-flex min-h-11 items-center gap-1.5 text-[13px] font-semibold text-ink hover:text-accent"
                      >
                        Lihat detail
                        <Icon name="arrow" size={14} />
                      </Link>
                      {project.url && (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-arrow group/link inline-flex min-h-11 items-center gap-2 text-[13px]"
                        >
                          {project.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                          <span className="arrow-dot transition-transform duration-300 group-hover/link:translate-x-0.5">
                            <Icon name="arrow" size={13} className="-rotate-45" />
                          </span>
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
