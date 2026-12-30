import Link from "next/link";
import { deleteTestimonialAction } from "@/app/admin/actions";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { Flash } from "@/components/admin/Flash";
import { getAdminTestimonials } from "@/lib/admin";

export const dynamic = "force-dynamic";

type PageProps = { searchParams: Promise<{ saved?: string; error?: string }> };

export default async function AdminTestimonialsPage({ searchParams }: PageProps) {
  const [testimonials, params] = await Promise.all([getAdminTestimonials(), searchParams]);
  const published = testimonials.filter((item) => item.is_published).length;

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[26px] font-extrabold tracking-[-0.035em]">Testimoni</h1>
          <p className="mt-1 text-[13.5px] text-muted">
            {testimonials.length} testimoni, {published} tampil di situs.
          </p>
        </div>
        <Link href="/admin/testimonials/new" className="btn btn-sm">
          Tambah testimoni
        </Link>
      </div>

      <Flash saved={params.saved} error={params.error} />

      {testimonials.length === 0 ? (
        <p className="card mt-6 p-6 text-[13px] text-muted">
          Belum ada testimoni. Tambahkan ulasan klien yang sudah memberi izin.
        </p>
      ) : (
        <div className="card mt-6 overflow-x-auto">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Klien</th>
                <th>Ulasan</th>
                <th>Status</th>
                <th className="text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {testimonials.map((item) => (
                <tr key={item.id}>
                  <td>
                    <p className="font-semibold">
                      {item.name}
                      <span className="ml-2 rounded-full bg-soft px-2 py-0.5 font-mono text-[12px] text-faint">
                        {item.initials || "-"}
                      </span>
                    </p>
                    <p className="text-[12px] text-muted">{item.role}</p>
                  </td>
                  <td className="max-w-[420px]">
                    <p className="line-clamp-3 text-[12.5px] text-muted">&ldquo;{item.quote}&rdquo;</p>
                  </td>
                  <td>
                    <span className={`chip ${item.is_published ? "border-accent/40 text-accent" : ""}`}>
                      {item.is_published ? "Tampil" : "Draft"}
                    </span>
                    <p className="mt-1 font-mono text-[12px] text-faint">Urutan {item.sort_order}</p>
                  </td>
                  <td>
                    <div className="flex items-center justify-end gap-2">
                      <Link href={`/admin/testimonials/${item.id}`} className="admin-btn">
                        Edit
                      </Link>
                      <DeleteButton action={deleteTestimonialAction} id={item.id} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
