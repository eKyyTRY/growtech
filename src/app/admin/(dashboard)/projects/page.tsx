import Link from "next/link";
import { deleteProjectAction } from "@/app/admin/actions";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { Flash } from "@/components/admin/Flash";
import { getAdminProjects } from "@/lib/admin";

export const dynamic = "force-dynamic";

type PageProps = { searchParams: Promise<{ saved?: string; error?: string }> };

export default async function AdminProjectsPage({ searchParams }: PageProps) {
  const [projects, params] = await Promise.all([getAdminProjects(), searchParams]);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[26px] font-extrabold tracking-[-0.035em]">Portofolio</h1>
          <p className="mt-1 text-[13.5px] text-muted">{projects.length} proyek ditampilkan.</p>
        </div>
        <Link href="/admin/projects/new" className="btn btn-sm">
          Tambah proyek
        </Link>
      </div>

      <Flash saved={params.saved} error={params.error} />

      {projects.length === 0 ? (
        <p className="card mt-6 p-6 text-[13px] text-muted">
          Belum ada proyek. Tambahkan proyek pertama untuk menampilkannya di halaman portofolio.
        </p>
      ) : (
        <div className="card mt-6 overflow-x-auto">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Proyek</th>
                <th>Klien</th>
                <th>Tahun</th>
                <th className="text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((project) => (
                <tr key={project.id}>
                  <td>
                    <p className="font-semibold">{project.title}</p>
                    <p className="font-mono text-[12px] text-faint">/proyek/{project.slug}</p>
                  </td>
                  <td className="text-muted">{project.client || "-"}</td>
                  <td className="whitespace-nowrap text-muted">{project.year || "-"}</td>
                  <td>
                    <div className="flex items-center justify-end gap-2">
                      <Link href={`/admin/projects/${project.id}`} className="admin-btn">
                        Edit
                      </Link>
                      <DeleteButton action={deleteProjectAction} id={project.id} />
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
