import Link from "next/link";
import { deletePostAction } from "@/app/admin/actions";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { Flash } from "@/components/admin/Flash";
import { formatDate, getPosts } from "@/lib/content";

export const dynamic = "force-dynamic";

type PageProps = { searchParams: Promise<{ saved?: string; error?: string }> };

export default async function AdminPostsPage({ searchParams }: PageProps) {
  const [posts, params] = await Promise.all([getPosts(undefined, true), searchParams]);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[26px] font-extrabold tracking-[-0.035em]">Artikel</h1>
          <p className="mt-1 text-[13.5px] text-muted">{posts.length} artikel di blog.</p>
        </div>
        <Link href="/admin/posts/new" className="btn btn-sm">
          Tulis artikel
        </Link>
      </div>

      <Flash saved={params.saved} error={params.error} />

      {posts.length === 0 ? (
        <p className="card mt-6 p-6 text-[13px] text-muted">
          Belum ada artikel. Mulai dengan menulis artikel pertama.
        </p>
      ) : (
        <div className="card mt-6 overflow-x-auto">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Judul</th>
                <th>Kategori</th>
                <th>Tanggal</th>
                <th className="text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => {
                const scheduled =
                  post.is_published && post.published_at > new Date().toISOString().slice(0, 10);
                return (
                <tr key={post.id}>
                  <td>
                    <p className="font-semibold">
                      {post.title}
                      {!post.is_published ? (
                        <span className="ml-2 rounded-full bg-soft px-2 py-0.5 font-mono text-[12px] text-faint">
                          draft
                        </span>
                      ) : scheduled ? (
                        <span className="ml-2 rounded-full border border-accent/30 bg-accent-soft px-2 py-0.5 font-mono text-[12px] text-accent">
                          terjadwal
                        </span>
                      ) : null}
                    </p>
                    <p className="font-mono text-[12px] text-faint">/blog/{post.slug}</p>
                  </td>
                  <td className="text-muted">{post.category}</td>
                  <td className="whitespace-nowrap text-muted">
                    {formatDate(post.published_at)}
                  </td>
                  <td>
                    <div className="flex items-center justify-end gap-2">
                      <Link href={`/admin/posts/${post.id}`} className="admin-btn">
                        Edit
                      </Link>
                      <DeleteButton action={deletePostAction} id={post.id} />
                    </div>
                  </td>
                </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
