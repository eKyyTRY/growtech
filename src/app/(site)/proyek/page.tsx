import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { Thumb } from "@/components/Thumb";
import { getProjects } from "@/lib/content";
import { breadcrumbJsonLd } from "@/lib/seo";
import { whatsappLinkFor } from "@/lib/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Portofolio & Studi Kasus",
  description:
    "Contoh proyek website, aplikasi mobile, dan dashboard yang dikerjakan GrowTech: masalah, solusi, dan hasil yang dicapai.",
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
        eyebrow="Portofolio"
        title={
          <>
            Masalah nyata, <span className="text-accent">solusi</span> yang bisa dilihat.
          </>
        }
        description="Beberapa proyek yang kami kerjakan beserta konteks masalah, pendekatan, dan hasilnya. Nama dan angka ditampilkan sesuai izin klien."
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Proyek" }]}
        actions={
          <>
            <Link href="/kontak" className="btn group">
              Diskusikan proyek Anda
              <Icon name="arrow" size={17} className="transition-transform group-hover:translate-x-1" />
            </Link>
            <a
              href={whatsappLinkFor({ page: "portofolio" })}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <Icon name="whatsapp" size={17} />
              Tanya via WhatsApp
            </a>
          </>
        }
        meta={["Studi kasus singkat", "Layanan disesuaikan", "Penawaran tertulis"]}
      />

      <section className="section-y">
        <div className="container-x">
          {projects.length === 0 ? (
            <p className="card p-8 text-center text-[14px] text-muted">
              Belum ada proyek yang ditampilkan. Hubungi kami untuk melihat contoh pekerjaan yang relevan.
            </p>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {projects.map((project, index) => (
                <article key={project.id} data-reveal={index + 1}>
                  <Link href={`/proyek/${project.slug}`} className="group block">
                    <Thumb cover={project.cover} />
                    <div className="mt-4 flex flex-wrap items-center gap-2 text-[12.5px] text-faint">
                      {project.year && <span className="chip">{project.year}</span>}
                      {project.client && <span>{project.client}</span>}
                    </div>
                    <h2 className="mt-2 text-[20px] font-bold leading-snug tracking-[-0.025em] transition-colors group-hover:text-accent md:text-[22px]">
                      {project.title}
                    </h2>
                    <p className="mt-2 text-[14px] leading-[1.65] text-muted">{project.summary}</p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-semibold text-accent">
                      Baca studi kasus
                      <Icon name="arrow" size={14} />
                    </span>
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
