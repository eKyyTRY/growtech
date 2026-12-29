import Link from "next/link";
import { formatDate } from "@/lib/content";
import type { Post } from "@/lib/types";
import { Icon } from "./Icon";
import { Thumb } from "./Thumb";

export function BlogCards({ posts, showAll = true }: { posts: Post[]; showAll?: boolean }) {
  return (
    <section id="blog" className="section-y relative overflow-hidden">
      <div aria-hidden="true" className="pattern-grid grid-fade-soft pointer-events-none absolute inset-0" />
      <span aria-hidden="true" className="spec-mark bottom-8 right-4 hidden xl:block" />

      <div className="container-x relative">
        <div
          className="relative mb-4 flex flex-col items-start justify-between gap-2 border-b border-line pb-4 sm:mb-6 sm:flex-row sm:items-end sm:gap-5 sm:pb-5"
          data-reveal="0"
          data-reveal-dir="left"
        >
          <div className="max-w-[620px]">
            <p className="eyebrow hidden md:inline-flex">Insight</p>
            <h2 className="text-[clamp(28px,3.6vw,46px)] font-extrabold leading-[1.1] tracking-[-0.035em] md:mt-3">
              Artikel dan berita
            </h2>
            <p className="mt-3 hidden max-w-[52ch] text-[15.5px] text-muted md:block">
              Catatan dari proyek yang kami kerjakan. Ditulis singkat dan tanpa jargon.
            </p>
          </div>
          {showAll && (
            <Link
              href="/blog"
              className="group inline-flex min-h-11 flex-none items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-muted transition-colors hover:text-ink"
            >
              Semua artikel
              <Icon
                name="arrow-ur"
                size={14}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </Link>
          )}
          <span aria-hidden="true" className="spec-mark -bottom-[6px] -right-[6px] hidden xl:block" />
        </div>

        {posts.length === 0 ? (
          <div className="card p-8 text-center">
            <p className="text-[14px] text-muted">Belum ada artikel yang diterbitkan.</p>
          </div>
        ) : (
          /* Mobile: kartu ringkas yang bisa digeser. Desktop: grid 3 kolom. */
          <div className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:grid md:grid-cols-3 md:gap-x-5 md:gap-y-10 md:overflow-visible md:px-0 md:pb-0">
            {posts.map((post, index) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className="group flex w-[74vw] max-w-[292px] shrink-0 snap-start flex-col rounded-2xl border border-line bg-card p-2.5 md:w-auto md:max-w-none md:rounded-none md:border-0 md:bg-transparent md:p-0"
                data-reveal={index + 1}
              >
                <div className="relative overflow-hidden rounded-xl transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:overflow-visible md:rounded-none md:group-hover:-translate-y-1">
                  <Thumb cover={post.cover} />
                  <span className="pointer-events-none absolute right-4 top-3.5 z-10 hidden size-8 translate-y-1 place-items-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 md:grid">
                    <Icon name="arrow" size={14} className="-rotate-45" />
                  </span>
                </div>

                <div className="flex flex-1 flex-col px-1 pb-0.5 pt-3 md:px-0 md:pb-0 md:pt-4">
                  <div className="flex items-start gap-2 text-[12px] text-faint md:text-[12.5px]">
                    <span className="flex-none whitespace-nowrap">{formatDate(post.published_at)}</span>
                    <span className="text-line">/</span>
                    <span className="min-w-0 font-semibold text-accent">{post.category}</span>
                  </div>

                  <h3 className="mt-2 line-clamp-2 text-[16px] font-bold leading-[1.35] tracking-[-0.025em] transition-colors duration-300 group-hover:text-accent md:line-clamp-none md:text-[19px]">
                    {post.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-[13px] leading-[1.55] text-muted md:mt-2 md:text-[13.5px] md:leading-[1.65]">
                    {post.excerpt}
                  </p>

                  <span className="mt-auto hidden items-center gap-1.5 pt-4 text-[13px] font-semibold text-ink md:inline-flex">
                    Baca artikel
                    <Icon
                      name="arrow"
                      size={14}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
