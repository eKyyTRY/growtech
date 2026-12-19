import Link from "next/link";
import { formatDate } from "@/lib/content";
import type { Post } from "@/lib/types";
import { Icon } from "./Icon";
import { Thumb } from "./Thumb";

export function BlogCards({ posts, showAll = true }: { posts: Post[]; showAll?: boolean }) {
  return (
    <section id="blog" className="section-y">
      <div className="container-x">
        <div className="mb-11 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end" data-reveal="0" data-reveal-dir="left">
          <div className="max-w-[620px]">
            <p className="eyebrow">Insight</p>
            <h2 className="mt-4 text-[clamp(30px,3.9vw,48px)] font-extrabold leading-[1.08] tracking-[-0.04em]">
              Artikel dan berita
            </h2>
            <p className="mt-3 max-w-[52ch] text-[16px] text-muted">
              Catatan praktis dari proyek nyata, tanpa jargon yang tidak perlu.
            </p>
          </div>
          {showAll && (
            <Link href="/blog" className="link-arrow group">
              Semua artikel
              <span className="arrow-dot">
                <Icon name="arrow" size={15} />
              </span>
            </Link>
          )}
        </div>

        {posts.length === 0 ? (
          <div className="card p-8 text-center">
            <p className="text-[14px] text-muted">Belum ada artikel yang diterbitkan.</p>
          </div>
        ) : (
        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post, index) => (
            <Link
              key={post.id}
              href={`/blog/${post.slug}`}
              className="group flex h-full min-w-0 flex-col"
              data-reveal={index + 1}
            >
              <div className="transition-transform duration-500 group-hover:-translate-y-1">
                <Thumb cover={post.cover} />
              </div>
              <div className="mt-4 flex items-center gap-2 font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-faint">
                <span>{formatDate(post.published_at)}</span>
                <span className="size-1 rounded-full bg-line" />
                <span className="font-semibold text-accent">{post.category}</span>
              </div>
              <h3 className="mt-2 text-[18px] font-bold leading-[1.35] tracking-[-0.025em] transition-colors group-hover:text-accent">
                {post.title}
              </h3>
              <p className="mt-2 line-clamp-2 text-[14px] leading-[1.65] text-muted">
                {post.excerpt}
              </p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-4 font-mono text-[12px] font-semibold uppercase tracking-[0.08em] text-ink">
                Baca artikel
              </span>
            </Link>
          ))}
        </div>
        )}
      </div>
    </section>
  );
}
