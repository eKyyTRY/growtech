import Link from "next/link";
import { getAdminStats, getLeads } from "@/lib/admin";

export const dynamic = "force-dynamic";

const cards = [
  { href: "/admin/posts", label: "Artikel", key: "posts" },
  { href: "/admin/services", label: "Layanan", key: "services" },
  { href: "/admin/plans", label: "Paket harga", key: "plans" },
  { href: "/admin/projects", label: "Portofolio", key: "projects" },
  { href: "/admin/careers", label: "Karir", key: "careers" },
  { href: "/admin/faqs", label: "FAQ", key: "faqs" },
  { href: "/admin/leads", label: "Pesan masuk", key: "leads" },
  { href: "/admin/partners", label: "Pendaftar partner", key: "partners" },
] as const;

export default async function AdminDashboard() {
  const [stats, leads] = await Promise.all([getAdminStats(), getLeads()]);
  const recent = leads.slice(0, 5);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[26px] font-extrabold tracking-[-0.035em]">Ringkasan</h1>
          <p className="mt-1 text-[13.5px] text-muted">
            Kelola konten situs dan pesan dari formulir kontak.
          </p>
        </div>
        {stats.new_leads > 0 && (
          <Link href="/admin/leads" className="chip min-h-11 border-accent-2 text-accent">
            {stats.new_leads} pesan baru
          </Link>
        )}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => (
          <Link key={card.href} href={card.href} className="card card-hover p-5">
            <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-faint">
              {card.label}
            </p>
            <p className="mt-2 text-[34px] font-extrabold leading-none tracking-[-0.04em]">
              {stats[card.key]}
            </p>
            <p className="mt-2 text-[12px] text-muted">Buka pengelolaan</p>
          </Link>
        ))}
      </div>

      <section className="mt-10">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-[12px] font-bold uppercase tracking-[0.16em] text-faint">
            Pesan terbaru
          </h2>
          <Link href="/admin/leads" className="inline-flex min-h-11 items-center text-[12px] font-semibold text-accent hover:underline">
            Semua pesan
          </Link>
        </div>

        {recent.length === 0 ? (
          <p className="card p-6 text-[13px] text-muted">Belum ada pesan masuk.</p>
        ) : (
          <div className="card overflow-x-auto">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Nama</th>
                  <th>Kontak</th>
                  <th>Pesan</th>
                  <th>Waktu</th>
                </tr>
              </thead>
              <tbody>
                {recent.map((lead) => (
                  <tr key={lead.id}>
                    <td className="font-semibold">{lead.name}</td>
                    <td className="text-muted">{lead.email}</td>
                    <td className="max-w-[320px] truncate text-muted">{lead.message}</td>
                    <td className="whitespace-nowrap text-faint">{lead.created_at}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
