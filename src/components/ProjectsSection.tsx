import Link from "next/link";
import type { Project } from "@/lib/types";
import { Icon } from "./Icon";
import { SectionDecor } from "./SiteBackdrop";
import { Thumb } from "./Thumb";

export function ProjectsSection({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return null;
  const items = projects.slice(0, 3);

  return (
    <section id="proyek" className="section-y relative overflow-hidden border-y border-line">
      <div aria-hidden="true" className="pattern-grid grid-fade-soft pointer-events-none absolute inset-0" />
      <SectionDecor />
      <div className="container-x relative">
        <div
          className="mb-6 flex flex-col gap-4 md:mb-9 md:flex-row md:items-end md:justify-between"
          data-reveal="0"
        >
          <div className="max-w-[680px]">
            <p className="eyebrow inline-flex items-center gap-2">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
              Portofolio
            </p>
            <h2 className="mt-3 text-[clamp(28px,3.6vw,46px)] font-extrabold leading-[1.1] tracking-[-0.035em] text-balance">
              Masalah nyata, solusi yang bisa dilihat.
            </h2>
            <p className="mt-3 max-w-[54ch] text-[15px] leading-[1.7] text-muted">
              Sebagian proyek yang kami kerjakan, ditulis singkat dari masalah awal
              sampai hasil setelah berjalan.
            </p>
          </div>
          <Link
            href="/proyek"
            className="inline-flex min-h-11 flex-none items-center gap-2 text-[13.5px] font-semibold text-accent hover:underline"
          >
            Lihat semua proyek
            <Icon name="arrow" size={15} />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {items.map((project, index) => (
            <article key={project.id} data-reveal={index + 1}>
              <Link href={`/proyek/${project.slug}`} className="group block">
                <Thumb cover={project.cover} />
                <div className="mt-4 flex flex-wrap items-center gap-2 text-[12.5px] text-faint">
                  {project.year && <span className="chip">{project.year}</span>}
                  {project.client && <span>{project.client}</span>}
                </div>
                <h3 className="mt-2 text-[17px] font-bold leading-snug tracking-[-0.025em] transition-colors group-hover:text-accent">
                  {project.title}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-[1.6] text-muted">
                  {project.summary}
                </p>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
