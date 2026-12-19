import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Icon } from "@/components/Icon";
import { Thumb } from "@/components/Thumb";
import { formatDate, getPost, getPosts } from "@/lib/content";

export const dynamic = "force-dynamic";

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();
  return { title: post.title, description: post.excerpt };
}

async function RelatedPosts({ slug }: { slug: string }) {
  const others = await getPosts(4);
  const related = others.filter((item) => item.slug !== slug).slice(0, 3);
  if (related.length === 0) return null;
  return (
    <section className="mx-auto mt-16 max-w-[780px] border-t border-line pt-10">
      <h2 className="mb-6 text-[12px] font-bold uppercase tracking-[0.16em] text-faint">
        Artikel lainnya
      </h2>
      <div className="grid gap-6 sm:grid-cols-3">
        {related.map((item) => (
          <Link key={item.id} href={`/blog/${item.slug}`} className="group block">
            <Thumb cover={item.cover} />
            <h3 className="mt-3 text-[15px] font-bold leading-snug transition-colors group-hover:text-accent">
              {item.title}
            </h3>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default async function PostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const paragraphs = post.body.split(/\n{2,}/).filter(Boolean);
  const readingMinutes = Math.max(1, Math.ceil(post.body.split(/\s+/).length / 200));

  return (
    <main>
      <div className="container-x pb-16 pt-10 md:pt-14">
        <Link
          href="/blog"
          className="inline-flex min-h-11 items-center gap-2 text-[13px] font-semibold text-muted transition-colors hover:text-ink"
        >
          <Icon name="arrow" size={14} className="rotate-180" />
          Semua artikel
        </Link>

        <article className="mx-auto mt-8 max-w-[780px]">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[12px] uppercase tracking-[0.06em]">
            <span className="rounded-full border border-line bg-soft px-2.5 py-1 font-semibold text-accent">
              {post.category}
            </span>
            <span className="text-faint">{formatDate(post.published_at)}</span>
            <span className="size-1 rounded-full bg-line" />
            <span className="text-faint">{readingMinutes} menit baca</span>
          </div>

          <h1 className="mt-4 text-[clamp(30px,4.2vw,50px)] font-extrabold leading-[1.08] tracking-[-0.045em] text-balance">
            {post.title}
          </h1>
          <p className="mt-4 text-[17.5px] leading-[1.7] text-muted">{post.excerpt}</p>

          <div className="mt-8">
            <Thumb cover={post.cover} />
          </div>

          <div className="prose-copy mt-10 grid gap-5 text-[16px] leading-[1.85] text-muted">
            {paragraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </div>

          <div className="relative mt-12 overflow-hidden rounded-3xl bg-[linear-gradient(130deg,#111111,#262626_60%,#0a0a0a)] p-7 text-white md:p-9">
            <h2 className="relative text-[21px] font-bold tracking-[-0.03em]">
              Butuh bantuan untuk proyek Anda?
            </h2>
            <p className="relative mt-2 max-w-[52ch] text-[14px] leading-relaxed text-white/75">
              Ceritakan kebutuhan Anda. Konsultasi awal gratis lewat WhatsApp atau email.
            </p>
            <Link href="/kontak" className="btn relative mt-5">
              <Icon name="chat" size={17} />
              Diskusikan kebutuhan proyek
            </Link>
          </div>
        </article>

        <Suspense
          fallback={
            <div className="mx-auto mt-16 max-w-[780px] border-t border-line pt-10" aria-live="polite">
              <p className="sr-only">Memuat artikel lainnya...</p>
              <div className="h-4 w-32 rounded bg-soft" aria-hidden="true" />
              <div className="mt-6 grid gap-6 sm:grid-cols-3" aria-hidden="true">
                {[0, 1, 2].map((item) => (
                  <div key={item}>
                    <div className="aspect-[16/10] rounded-2xl bg-soft" />
                    <div className="mt-3 h-4 w-4/5 rounded bg-soft" />
                  </div>
                ))}
              </div>
            </div>
          }
        >
          <RelatedPosts slug={post.slug} />
        </Suspense>
      </div>
    </main>
  );
}
