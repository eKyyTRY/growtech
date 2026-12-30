import Link from "next/link";
import { deletePartnerAction, updatePartnerAction } from "@/app/admin/actions";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { Flash } from "@/components/admin/Flash";
import { Pagination } from "@/components/admin/Pagination";
import { getPartnerApplications, PARTNER_STATUS } from "@/lib/admin";
import { whatsappReplyLink } from "@/lib/reply";

export const dynamic = "force-dynamic";

type PageProps = {
  searchParams: Promise<{ saved?: string; error?: string; q?: string; status?: string; page?: string }>;
};

export default async function AdminPartnersPage({ searchParams }: PageProps) {
  const [applications, params] = await Promise.all([
    getPartnerApplications(),
    searchParams,
  ]);
  const q = (params.q ?? "").trim().toLowerCase();
  const statusFilter = params.status ?? "";
  const baru = applications.filter((item) => item.status === "baru").length;

  const filtered = applications.filter((item) => {
    if (statusFilter && item.status !== statusFilter) return false;
    if (!q) return true;
    return [item.name, item.email, item.phone, item.company, item.website, item.message]
      .filter(Boolean)
      .some((value) => String(value).toLowerCase().includes(q));
  });

  const counts = Object.fromEntries(
    PARTNER_STATUS.map((status) => [
      status,
      applications.filter((item) => item.status === status).length,
    ])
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
          <h1 className="text-[26px] font-extrabold tracking-[-0.035em]">Pendaftar partner</h1>
          <p className="mt-1 text-[13.5px] text-muted">
            {applications.length} pendaftar total, {baru} belum dihubungi.
          </p>
        </div>
        <a href="/api/admin/partners/export" className="admin-btn">
          Ekspor CSV
        </a>
      </div>

      <Flash saved={params.saved} error={params.error} />

      <div className="mt-6 flex flex-col gap-3">
        <div className="flex flex-wrap gap-1.5">
          <Link
            href="/admin/partners"
            className={`admin-nav-link ${!statusFilter ? "admin-nav-link-active" : ""}`}
          >
            Semua ({applications.length})
          </Link>
          {PARTNER_STATUS.map((status) => (
            <Link
              key={status}
              href={`/admin/partners?status=${status}${q ? `&q=${encodeURIComponent(q)}` : ""}`}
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
            placeholder="Cari nama, perusahaan, atau isi pesan..."
            className="admin-input min-w-[220px] flex-1"
            aria-label="Cari pendaftar"
          />
          <button type="submit" className="admin-btn">
            Cari
          </button>
          {(q || statusFilter) && (
            <Link href="/admin/partners" className="admin-btn admin-btn-ghost">
              Reset
            </Link>
          )}
        </form>
      </div>

      {applications.length === 0 ? (
        <p className="card mt-4 p-6 text-[13px] text-muted">
          Belum ada pendaftar partner. Pendaftaran dari halaman /partner akan muncul di sini.
        </p>
      ) : filtered.length === 0 ? (
        <p className="card mt-4 p-6 text-[13px] text-muted">
          Tidak ada pendaftar yang cocok dengan filter.
        </p>
      ) : (
        <div className="card mt-4 overflow-x-auto">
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
              {paged.map((item) => {
                  const waLink = whatsappReplyLink(
                    item.phone,
                    `Halo ${item.name}, terima kasih sudah mendaftar program partner GrowTech.`
                  );
                  return (
                    <tr key={item.id}>
                      <td>
                        <p className="font-semibold">{item.name}</p>
                        <p className="text-[12px] text-muted">{item.email}</p>
                        {item.phone && (
                          <p className="font-mono text-[12px] text-faint">{item.phone}</p>
                        )}
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          <a
                            href={`mailto:${item.email}?subject=${encodeURIComponent(
                              "Pendaftaran partner GrowTech"
                            )}`}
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
                      <td className="text-muted">
                        {item.company || "-"}
                        {item.website && (
                          <span className="mt-0.5 block break-all font-mono text-[12px] text-faint">
                            {item.website}
                          </span>
                        )}
                      </td>
                      <td className="max-w-[360px]">
                        <p className="whitespace-pre-line break-words text-[12.5px] leading-[1.6] text-muted">
                          {item.message}
                        </p>
                        <p className="mt-1 font-mono text-[12px] text-faint">{item.created_at}</p>
                      </td>
                      <td>
                        <form action={updatePartnerAction} className="flex flex-col gap-1">
                          <input type="hidden" name="id" value={item.id} />
                          <label
                            htmlFor={`partner-status-${item.id}`}
                            className="font-mono text-[12px] text-faint"
                          >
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
                  );
                })}
            </tbody>
          </table>
        </div>
      )}

      {filtered.length > 0 && (
        <Pagination
          basePath="/admin/partners"
          page={currentPage}
          totalPages={totalPages}
          query={{ q: q ? params.q : undefined, status: statusFilter || undefined }}
        />
      )}
    </div>
  );
}
