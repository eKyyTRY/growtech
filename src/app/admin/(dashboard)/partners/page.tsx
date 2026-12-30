import { deletePartnerAction, updatePartnerAction } from "@/app/admin/actions";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { Flash } from "@/components/admin/Flash";
import { getPartnerApplications, PARTNER_STATUS } from "@/lib/admin";

export const dynamic = "force-dynamic";

type PageProps = { searchParams: Promise<{ saved?: string; error?: string }> };

export default async function AdminPartnersPage({ searchParams }: PageProps) {
  const [applications, params] = await Promise.all([getPartnerApplications(), searchParams]);
  const baru = applications.filter((item) => item.status === "baru").length;

  return (
    <div>
      <div>
        <h1 className="text-[26px] font-extrabold tracking-[-0.035em]">Pendaftar partner</h1>
        <p className="mt-1 text-[13.5px] text-muted">
          {applications.length} pendaftar total, {baru} belum dihubungi.
        </p>
      </div>

      <Flash saved={params.saved} error={params.error} />

      {applications.length === 0 ? (
        <p className="card mt-6 p-6 text-[13px] text-muted">
          Belum ada pendaftar partner. Pendaftaran dari halaman /partner akan muncul di sini.
        </p>
      ) : (
        <div className="card mt-6 overflow-x-auto">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Pendaftar</th>
                <th>Perusahaan</th>
                <th>Pesan</th>
                <th>Status</th>
                <th className="text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((item) => (
                <tr key={item.id}>
                  <td>
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-[12px] text-muted">{item.email}</p>
                    {item.phone && <p className="font-mono text-[12px] text-faint">{item.phone}</p>}
                  </td>
                  <td className="text-muted">
                    {item.company || "-"}
                    {item.website && (
                      <span className="mt-0.5 block break-all font-mono text-[12px] text-faint">
                        {item.website}
                      </span>
                    )}
                  </td>
                  <td className="max-w-[320px]">
                    <p className="line-clamp-4 whitespace-pre-line text-[12.5px] text-muted">
                      {item.message}
                    </p>
                    <p className="mt-1 font-mono text-[12px] text-faint">{item.created_at}</p>
                  </td>
                  <td>
                    <form action={updatePartnerAction} className="flex flex-col gap-1">
                      <input type="hidden" name="id" value={item.id} />
                      <label htmlFor={`partner-status-${item.id}`} className="font-mono text-[12px] text-faint">
                        Status pendaftar
                      </label>
                      <div className="flex items-center gap-1.5">
                        <select
                          id={`partner-status-${item.id}`}
                          name="status"
                          defaultValue={item.status}
                          className="admin-input admin-input-sm"
                        >
                          {PARTNER_STATUS.map((status) => (
                            <option key={status} value={status}>
                              {status}
                            </option>
                          ))}
                        </select>
                        <button type="submit" className="admin-btn">
                          Simpan
                        </button>
                      </div>
                    </form>
                  </td>
                  <td>
                    <div className="flex justify-end">
                      <DeleteButton action={deletePartnerAction} id={item.id} />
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
