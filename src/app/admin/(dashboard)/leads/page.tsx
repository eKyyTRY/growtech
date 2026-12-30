import Link from "next/link";
import { deleteLeadAction, updateLeadAction } from "@/app/admin/actions";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { Flash } from "@/components/admin/Flash";
import { Pagination } from "@/components/admin/Pagination";
import { getLeads, LEAD_STATUS } from "@/lib/admin";
import { whatsappReplyLink } from "@/lib/reply";

export const dynamic = "force-dynamic";

type PageProps = {
  searchParams: Promise<{ saved?: string; error?: string; q?: string; status?: string; page?: string }>;
};

export default async function AdminLeadsPage({ searchParams }: PageProps) {
  const [leads, params] = await Promise.all([getLeads(), searchParams]);
  const q = (params.q ?? "").trim().toLowerCase();
  const statusFilter = params.status ?? "";
  const baru = leads.filter((lead) => lead.status === "baru").length;

  const filtered = leads.filter((lead) => {
    if (statusFilter && lead.status !== statusFilter) return false;
    if (!q) return true;
    return [lead.name, lead.email, lead.phone, lead.service, lead.message]
      .filter(Boolean)
      .some((value) => String(value).toLowerCase().includes(q));
  });

  const counts = Object.fromEntries(
    LEAD_STATUS.map((status) => [status, leads.filter((lead) => lead.status === status).length])
  );

  const PAGE_SIZE = 20;
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(
    Math.max(1, Number.parseInt(params.page ?? "1", 10) || 1),
    totalPages
  );
  const paged = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[26px] font-extrabold tracking-[-0.035em]">Pesan masuk</h1>
          <p className="mt-1 text-[13.5px] text-muted">
            {leads.length} pesan total, {baru} belum diproses.
          </p>
        </div>
        <a href="/api/admin/leads/export" className="admin-btn">
          Ekspor CSV
        </a>
      </div>

      <Flash saved={params.saved} error={params.error} />

      <div className="mt-6 flex flex-col gap-3">
        <div className="flex flex-wrap gap-1.5">
          <Link
            href="/admin/leads"
            className={`admin-nav-link ${!statusFilter ? "admin-nav-link-active" : ""}`}
          >
            Semua ({leads.length})
          </Link>
          {LEAD_STATUS.map((status) => (
            <Link
              key={status}
              href={`/admin/leads?status=${status}${q ? `&q=${encodeURIComponent(q)}` : ""}`}
              className={`admin-nav-link ${statusFilter === status ? "admin-nav-link-active" : ""}`}
            >
              {status} ({counts[status] ?? 0})
            </Link>
          ))}
        </div>

        <form method="get" className="flex flex-wrap items-center gap-2">
          {statusFilter && <input type="hidden" name="status" value={statusFilter} />}
          <input
            type="search"
            name="q"
            defaultValue={params.q ?? ""}
            placeholder="Cari nama, email, layanan, atau isi pesan..."
            className="admin-input min-w-[220px] flex-1"
            aria-label="Cari pesan"
          />
          <button type="submit" className="admin-btn">
            Cari
          </button>
          {(q || statusFilter) && (
            <Link href="/admin/leads" className="admin-btn admin-btn-ghost">
              Reset
            </Link>
          )}
        </form>
      </div>

      {leads.length === 0 ? (
        <p className="card mt-4 p-6 text-[13px] text-muted">
          Belum ada pesan. Pesan dari formulir kontak akan muncul di sini.
        </p>
      ) : filtered.length === 0 ? (
        <p className="card mt-4 p-6 text-[13px] text-muted">
          Tidak ada pesan yang cocok dengan filter.
        </p>
      ) : (
        <div className="card mt-4 overflow-x-auto">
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
              {paged.map((lead) => {
                  const replySubject = encodeURIComponent("Balasan pesan GrowTech");
                  const waLink = whatsappReplyLink(
                    lead.phone,
                    `Halo ${lead.name}, terima kasih sudah menghubungi GrowTech.`
                  );
                  return (
                    <tr key={lead.id}>
                      <td>
                        <p className="font-semibold">{lead.name}</p>
                        <p className="text-[12px] text-muted">{lead.email}</p>
                        {lead.phone && (
                          <p className="font-mono text-[12px] text-faint">{lead.phone}</p>
                        )}
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          <a
                            href={`mailto:${lead.email}?subject=${replySubject}`}
                            className="admin-btn admin-btn-ghost !h-9 !px-2.5 !text-[12px]"
                          >
                            Balas email
                          </a>
                          {waLink && (
                            <a
                              href={waLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="admin-btn admin-btn-ghost !h-9 !px-2.5 !text-[12px]"
                            >
                              WhatsApp
                            </a>
                          )}
                        </div>
                      </td>
                      <td className="whitespace-nowrap text-muted">{lead.service ?? "-"}</td>
                      <td className="max-w-[400px]">
                        <p className="whitespace-pre-line break-words text-[12.5px] leading-[1.6] text-muted">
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
                  );
                })}
            </tbody>
          </table>
        </div>
      )}

      {filtered.length > 0 && (
        <Pagination
          basePath="/admin/leads"
          page={currentPage}
          totalPages={totalPages}
          query={{ q: q ? params.q : undefined, status: statusFilter || undefined }}
        />
      )}
    </div>
  );
}
