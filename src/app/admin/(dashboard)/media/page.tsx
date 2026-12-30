import { deleteMediaAction, uploadMediaAction } from "@/app/admin/actions";
import { CopyTextButton } from "@/components/admin/CopyTextButton";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { Flash } from "@/components/admin/Flash";
import { getMediaList } from "@/lib/admin";

export const dynamic = "force-dynamic";

type PageProps = { searchParams: Promise<{ saved?: string; error?: string }> };

function formatSize(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default async function AdminMediaPage({ searchParams }: PageProps) {
  const [items, params] = await Promise.all([getMediaList(), searchParams]);

  return (
    <div>
      <div>
        <h1 className="text-[26px] font-extrabold tracking-[-0.035em]">Media</h1>
        <p className="mt-1 text-[13.5px] text-muted">
          Unggah gambar dan salin URL-nya untuk logo proyek atau kartu konten.
        </p>
      </div>

      <Flash saved={params.saved} error={params.error} />

      <form
        action={uploadMediaAction}
        encType="multipart/form-data"
        className="card mt-6 flex flex-col gap-4 p-5 sm:flex-row sm:items-end sm:justify-between md:p-6"
      >
        <div className="min-w-0 flex-1">
          <label className="admin-label" htmlFor="file">
            Pilih gambar
          </label>
          <input
            id="file"
            name="file"
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            required
            className="admin-input pt-[10px]"
          />
          <p className="admin-help">JPG, PNG, WEBP, atau GIF. Maksimal 3 MB.</p>
        </div>
        <button type="submit" className="btn shrink-0">
          Unggah gambar
        </button>
      </form>

      {items.length === 0 ? (
        <p className="card mt-4 p-6 text-[13px] text-muted">
          Belum ada media. Unggah gambar pertama di atas.
        </p>
      ) : (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => {
            const url = `/api/media/${item.id}`;
            return (
              <article key={item.id} className="card overflow-hidden">
                <div className="grid h-40 place-items-center overflow-hidden border-b border-line bg-soft p-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={url}
                    alt={item.filename}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <div className="p-4">
                  <p className="truncate text-[13px] font-semibold" title={item.filename}>
                    {item.filename}
                  </p>
                  <p className="mt-0.5 font-mono text-[12px] text-faint">
                    {formatSize(item.size)} · {item.created_at}
                  </p>
                  <p className="mt-2 break-all rounded-lg border border-line bg-soft px-2.5 py-1.5 font-mono text-[12px] text-muted">
                    {url}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <CopyTextButton value={url} />
                    <DeleteButton action={deleteMediaAction} id={item.id} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
