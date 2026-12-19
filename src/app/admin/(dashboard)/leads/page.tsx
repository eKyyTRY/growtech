import { deleteLeadAction, updateLeadAction } from "@/app/admin/actions";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { Flash } from "@/components/admin/Flash";
import { getLeads, LEAD_STATUS } from "@/lib/admin";

export const dynamic = "force-dynamic";

type PageProps = { searchParams: Promise<{ saved?: string; error?: string }> };

export default async function AdminLeadsPage({ searchParams }: PageProps) {
  const [leads, params] = await Promise.all([getLeads(), searchParams]);
  const baru = leads.filter((lead) => lead.status === "baru").length;

  return (
    <div>
      <div>
        <h1 className="text-[26px] font-extrabold tracking-[-0.035em]">Pesan masuk</h1>
        <p className="mt-1 text-[13.5px] text-muted">
          {leads.length} pesan total, {baru} belum diproses.
        </p>
      </div>

      <Flash saved={params.saved} error={params.error} />

      {leads.length === 0 ? (
        <p className="card mt-6 p-6 text-[13px] text-muted">
          Belum ada pesan. Pesan dari formulir kontak akan muncul di sini.
        </p>
      ) : (
        <div className="card mt-6 overflow-x-auto">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Pengirim</th>
                <th>Layanan</th>
                <th>Pesan</th>
                <th>Status</th>
                <th className="text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr key={lead.id}>
                  <td>
                    <p className="font-semibold">{lead.name}</p>
                    <p className="text-[12px] text-muted">{lead.email}</p>
                    {lead.phone && (
                      <p className="font-mono text-[12px] text-faint">{lead.phone}</p>
                    )}
                  </td>
                  <td className="whitespace-nowrap text-muted">{lead.service ?? "-"}</td>
                  <td className="max-w-[360px]">
                    <p className="line-clamp-4 whitespace-pre-line text-[12.5px] text-muted">
                      {lead.message}
                    </p>
                    <p className="mt-1 font-mono text-[12px] text-faint">{lead.created_at}</p>
                  </td>
                  <td>
                    <form action={updateLeadAction} className="flex flex-col gap-1">
                      <input type="hidden" name="id" value={lead.id} />
                      <label
                        htmlFor={`status-${lead.id}`}
                        className="font-mono text-[12px] text-faint"
                      >
                        Status pesan
                      </label>
                      <div className="flex items-center gap-1.5">
                        <select
                          id={`status-${lead.id}`}
                          name="status"
                          defaultValue={lead.status}
                          className="admin-input admin-input-sm"
                        >
                          {LEAD_STATUS.map((status) => (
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
                      <DeleteButton action={deleteLeadAction} id={lead.id} />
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
