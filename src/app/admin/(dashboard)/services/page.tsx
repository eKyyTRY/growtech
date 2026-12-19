import Link from "next/link";
import { deleteServiceAction } from "@/app/admin/actions";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { Flash } from "@/components/admin/Flash";
import { getServices } from "@/lib/content";

export const dynamic = "force-dynamic";

type PageProps = { searchParams: Promise<{ saved?: string; error?: string }> };

export default async function AdminServicesPage({ searchParams }: PageProps) {
  const [services, params] = await Promise.all([getServices(), searchParams]);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[26px] font-extrabold tracking-[-0.035em]">Layanan</h1>
          <p className="mt-1 text-[13.5px] text-muted">{services.length} layanan aktif.</p>
        </div>
        <Link href="/admin/services/new" className="btn btn-sm">
          Tambah layanan
        </Link>
      </div>

      <Flash saved={params.saved} error={params.error} />

      {services.length === 0 ? (
        <p className="card mt-6 p-6 text-[13px] text-muted">
          Belum ada layanan. Tambahkan layanan pertama untuk menampilkannya di situs.
        </p>
      ) : (
        <div className="card mt-6 overflow-x-auto">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Layanan</th>
                <th>Tag</th>
                <th className="text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {services.map((service) => (
                <tr key={service.id}>
                  <td>
                    <p className="font-semibold">{service.title}</p>
                    <p className="mt-0.5 line-clamp-2 max-w-[520px] text-[12px] text-muted">
                      {service.description}
                    </p>
                  </td>
                  <td className="text-muted">{service.tags.join(", ")}</td>
                  <td>
                    <div className="flex items-center justify-end gap-2">
                      <Link href={`/admin/services/${service.id}`} className="admin-btn">
                        Edit
                      </Link>
                      <DeleteButton action={deleteServiceAction} id={service.id} />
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
