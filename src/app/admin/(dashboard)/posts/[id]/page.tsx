import Link from "next/link";
import { notFound } from "next/navigation";
import { PostForm } from "@/components/admin/PostForm";
import { getAdminPost } from "@/lib/admin";

export const dynamic = "force-dynamic";

type PageProps = { params: Promise<{ id: string }> };

export default async function EditPostPage({ params }: PageProps) {
  const { id } = await params;
  const post = await getAdminPost(Number(id));
  if (!post) notFound();

  return (
    <div>
      <Link
        href="/admin/posts"
        className="inline-flex min-h-11 items-center text-[12px] font-semibold text-muted hover:text-ink"
      >
        ← Semua artikel
      </Link>
      <h1 className="mt-2 text-[26px] font-extrabold tracking-[-0.035em]">Edit artikel</h1>
      <p className="mt-1 text-[13.5px] text-muted">{post.title}</p>
      <div className="mt-6">
        <PostForm post={post} />
      </div>
    </div>
  );
}
