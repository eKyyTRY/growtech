import Link from "next/link";
import { deleteCareerAction } from "@/app/admin/actions";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { Flash } from "@/components/admin/Flash";
import { getAdminCareers } from "@/lib/admin";

export const dynamic = "force-dynamic";

type PageProps = { searchParams: Promise<{ saved?: string; error?: string }> };

export default async function AdminCareersPage({ searchParams }: PageProps) {
  const [careers, params] = await Promise.all([getAdminCareers(), searchParams]);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[26px] font-extrabold tracking-[-0.035em]">Karir</h1>
          <p className="mt-1 text-[13.5px] text-muted">{careers.length} lowongan terdaftar.</p>
        </div>
        <Link href="/admin/careers/new" className="btn btn-sm">
          Tambah lowongan
        </Link>
      </div>

      <Flash saved={params.saved} error={params.error} />

      {careers.length === 0 ? (
        <p className="card mt-6 p-6 text-[13px] text-muted">
          Belum ada lowongan. Tambahkan lowongan pertama untuk menampilkannya di halaman karir.
        </p>
      ) : (
        <div className="card mt-6 overflow-x-auto">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Posisi</th>
                <th>Tipe</th>
                <th>Status</th>
                <th className="text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {careers.map((career) => (
                <tr key={career.id}>
                  <td>
                    <p className="font-semibold">{career.title}</p>
                    <p className="font-mono text-[12px] text-faint">/karir/{career.slug}</p>
                  </td>
                  <td className="whitespace-nowrap text-muted">{career.type}</td>
                  <td>
                    <span className={`chip ${career.is_open ? "border-accent/40 text-accent" : ""}`}>
                      {career.is_open ? "Dibuka" : "Ditutup"}
                    </span>
                  </td>
                  <td>
                    <div className="flex items-center justify-end gap-2">
                      <Link href={`/admin/careers/${career.id}`} className="admin-btn">
                        Edit
                      </Link>
                      <DeleteButton action={deleteCareerAction} id={career.id} />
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
