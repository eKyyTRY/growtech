import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { Thumb } from "@/components/Thumb";
import { formatDate, getPosts } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Artikel dan berita",
  description: "Tulisan GrowTech seputar website, aplikasi mobile, dan infrastruktur cloud.",
};

async function PostList() {
  const posts = await getPosts();
  if (posts.length === 0) {
    return (
      <div className="card p-8 text-center">
        <h2 className="text-[17px] font-bold tracking-[-0.02em]">Belum ada artikel</h2>
        <p className="mt-1 text-[14px] text-muted">
          Artikel pertama sedang disiapkan. Kembali lagi minggu depan atau tanyakan kebutuhan Anda.
        </p>
      </div>
    );
  }
  return (
    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      {posts.map((post, index) => (
        <Link
          key={post.id}
          href={`/blog/${post.slug}`}
          className="reveal group flex h-full min-w-0 flex-col"
          style={{ animationDelay: `${index * 70}ms` }}
        >
          <div className="transition-transform duration-500 group-hover:-translate-y-1">
            <Thumb cover={post.cover} />
          </div>
          <div className="mt-4 flex items-center gap-2 font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-faint">
            <span>{formatDate(post.published_at)}</span>
            <span className="size-1 rounded-full bg-line" />
            <span className="font-semibold text-accent">{post.category}</span>
          </div>
          <h2 className="mt-2 text-[19px] font-bold leading-[1.35] tracking-[-0.025em] transition-colors group-hover:text-accent">
            {post.title}
          </h2>
          <p className="mt-2 line-clamp-2 text-[14px] leading-[1.65] text-muted">
            {post.excerpt}
          </p>
          <span className="mt-auto inline-flex items-center gap-1.5 pt-4 font-mono text-[12px] font-semibold uppercase tracking-[0.08em]">
            Baca artikel
          </span>
        </Link>
      ))}
    </div>
  );
}

export default function BlogPage() {
  return (
    <main>
      <PageHero
        eyebrow="Blog"
        title={
          <>
            Catatan dari <span className="grad-text">proyek nyata</span>.
          </>
        }
        description="Panduan praktis seputar website, aplikasi mobile, dan infrastruktur, ditulis dari pengalaman mengerjakan proyek, bukan dari tren semata."
        crumbs={[{ label: "Beranda", href: "/" }, { label: "Blog" }]}
        meta={["Tanpa jargon", "Berbasis pengalaman", "Diperbarui berkala"]}
      />

      <section className="section-y">
        <div className="container-x">
          <Suspense
            fallback={
              <div aria-busy="true" aria-live="polite">
                <p className="sr-only">Memuat daftar artikel...</p>
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
                  {[0, 1, 2].map((item) => (
                    <div key={item}>
                      <div className="aspect-[16/10] rounded-2xl bg-soft" />
                      <div className="mt-4 h-3 w-32 rounded bg-soft" />
                      <div className="mt-3 h-5 w-4/5 rounded bg-soft" />
                      <div className="mt-2 h-4 w-full rounded bg-soft" />
                    </div>
                  ))}
                </div>
              </div>
            }
          >
            <PostList />
          </Suspense>

          <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
            <Link href="/" className="link-arrow group">
              <span className="arrow-dot">
                <Icon name="arrow" size={15} className="rotate-180" />
              </span>
              Kembali ke beranda
            </Link>
            <Link href="/kontak" className="btn btn-ghost btn-sm">
              Ajukan pertanyaan
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
