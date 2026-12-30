import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { ProjectVisual } from "@/components/ProjectVisual";
import { getProjects } from "@/lib/content";
import { breadcrumbJsonLd } from "@/lib/seo";
import { whatsappLinkFor } from "@/lib/site";
import { getSiteSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Proyek & Produk",
  description:
    "Produk dan proyek yang dibangun GrowTech: PantauDuit, KZStore, dan PosyanduOne. Lihat masalah, solusi, dan tautan langsung ke produknya.",
  alternates: { canonical: "/proyek" },
};

export default async function ProyekPage() {
  const [projects, settings] = await Promise.all([getProjects(), getSiteSettings()]);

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
              href={whatsappLinkFor({ page: "proyek" }, settings.whatsapp)}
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

      <section className="section-y relative overflow-hidden">
        <div aria-hidden="true" className="pattern-grid grid-fade-soft pointer-events-none absolute inset-0" />
        <div className="container-x relative">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3 md:mb-8">
            <div>
              <p className="eyebrow">Daftar proyek</p>
              <h2 className="mt-2 text-[clamp(24px,3vw,36px)] font-extrabold leading-[1.1] tracking-[-0.035em]">
                Dipakai nyata, dirawat rutin.
              </h2>
            </div>
            <span className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3.5 py-1.5 text-[12px] font-semibold text-muted">
              <span className="size-1.5 rounded-full bg-accent" />
              {projects.length} produk aktif
            </span>
          </div>

          {projects.length === 0 ? (
            <p className="card p-8 text-center text-[14px] text-muted">
              Belum ada proyek yang ditampilkan.
            </p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
              {projects.map((project) => (
                <article
                  key={project.id}
                  className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-[24px] border border-line bg-card p-3 transition-[border-color,box-shadow,transform] duration-300 hover:border-strong hover:shadow-[0_26px_60px_-34px_rgba(0,0,0,0.4)] motion-safe:hover:-translate-y-1 md:rounded-[26px] md:p-4"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-6 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100"
                  />
                  <Link href={`/proyek/${project.slug}`} className="block" aria-label={`Lihat detail ${project.title}`}>
                    <ProjectVisual project={project} />
                  </Link>

                  <div className="flex flex-1 flex-col px-1 pb-1 pt-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-soft px-2.5 py-1 text-[12px] font-medium leading-none text-muted">
                        <span className="size-1.5 rounded-full bg-accent" />
                        {project.category || project.client}
                      </span>
                      {project.year && (
                        <span className="text-[12px] font-medium tabular-nums text-faint">
                          {project.year}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-3 text-[20px] font-extrabold leading-tight tracking-[-0.03em] transition-colors group-hover:text-accent">
                      <Link href={`/proyek/${project.slug}`}>{project.title}</Link>
                    </h3>
                    <p className="mt-2 flex-1 text-[13.5px] leading-[1.65] text-muted">
                      {project.summary}
                    </p>

                    {project.stack.length > 0 && (
                      <ul className="mt-4 flex flex-wrap gap-1.5">
                        {project.stack.slice(0, 4).map((item) => (
                          <li
                            key={item}
                            className="rounded-full border border-line bg-soft/70 px-2.5 py-1 text-[12px] leading-none text-muted"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-3">
                      <Link
                        href={`/proyek/${project.slug}`}
                        className="inline-flex min-h-11 items-center gap-1.5 text-[13px] font-semibold text-ink transition-colors hover:text-accent"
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

          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-line bg-card p-5 sm:flex-row sm:items-center md:p-6">
            <div className="flex items-start gap-3">
              <span className="grid size-10 flex-none place-items-center rounded-xl bg-accent-soft text-accent">
                <Icon name="brief" size={18} />
              </span>
              <div>
                <h2 className="text-[15.5px] font-bold tracking-[-0.02em]">
                  Punya ide produk atau sistem internal?
                </h2>
                <p className="mt-1 max-w-[56ch] text-[13.5px] leading-[1.6] text-muted">
                  Kami bantu validasi alur, memilih teknologi, dan membangun versi awal
                  yang siap dipakai.
                </p>
              </div>
            </div>
            <Link href="/kontak" className="btn btn-sm shrink-0">
              Mulai diskusi
              <Icon name="arrow" size={14} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
