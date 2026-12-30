import Link from "next/link";
import {
  getAdminActivity,
  getAdminStats,
  getLeads,
  getPartnerApplications,
} from "@/lib/admin";

export const dynamic = "force-dynamic";

const cards = [
  { href: "/admin/posts", label: "Artikel", key: "posts", badge: "drafts", badgeLabel: "draft" },
  { href: "/admin/services", label: "Layanan", key: "services" },
  { href: "/admin/plans", label: "Paket harga", key: "plans" },
  { href: "/admin/projects", label: "Portofolio", key: "projects" },
  { href: "/admin/testimonials", label: "Testimoni", key: "testimonials" },
  { href: "/admin/careers", label: "Karir", key: "careers" },
  { href: "/admin/faqs", label: "FAQ", key: "faqs" },
  { href: "/admin/media", label: "Media", key: "media" },
  { href: "/admin/leads", label: "Pesan masuk", key: "leads", badge: "new_leads", badgeLabel: "baru" },
  {
    href: "/admin/partners",
    label: "Pendaftar partner",
    key: "partners",
    badge: "new_partners",
    badgeLabel: "baru",
  },
] as const;

const quickActions = [
  { href: "/admin/posts/new", label: "Tulis artikel" },
  { href: "/admin/testimonials/new", label: "Tambah testimoni" },
  { href: "/admin/plans/new", label: "Tambah paket" },
  { href: "/admin/media", label: "Unggah media" },
];

export default async function AdminDashboard() {
  const [stats, leads, partners, activity] = await Promise.all([
    getAdminStats(),
    getLeads(),
    getPartnerApplications(),
    getAdminActivity(6),
  ]);
  const recentLeads = leads.slice(0, 5);
  const recentPartners = partners.slice(0, 5);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[26px] font-extrabold tracking-[-0.035em]">Ringkasan</h1>
          <p className="mt-1 text-[13.5px] text-muted">
            Kelola konten situs, media, dan pesan dari pengunjung.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {stats.new_leads > 0 && (
            <Link href="/admin/leads" className="chip min-h-11 border-accent-2 text-accent">
              {stats.new_leads} pesan baru
            </Link>
          )}
          {stats.new_partners > 0 && (
            <Link href="/admin/partners" className="chip min-h-11 border-accent-2 text-accent">
              {stats.new_partners} partner baru
            </Link>
          )}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {quickActions.map((action) => (
          <Link key={action.href} href={action.href} className="admin-btn admin-btn-ghost">
            + {action.label}
          </Link>
        ))}
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => {
          const badge =
            "badge" in card && card.badge
              ? Number(stats[card.badge as keyof typeof stats] ?? 0)
              : 0;
          return (
            <Link key={card.href} href={card.href} className="card card-hover p-5">
              <div className="flex items-start justify-between gap-3">
                <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-faint">
                  {card.label}
                </p>
                {badge > 0 && "badgeLabel" in card && (
                  <span className="rounded-full border border-accent/30 bg-accent-soft px-2 py-0.5 text-[12px] font-semibold leading-none text-accent">
                    {badge} {card.badgeLabel}
                  </span>
                )}
              </div>
              <p className="mt-2 text-[34px] font-extrabold leading-none tracking-[-0.04em]">
                {stats[card.key]}
              </p>
              <p className="mt-2 text-[12px] text-muted">Buka pengelolaan</p>
            </Link>
          );
        })}
      </div>

      <div className="mt-10 grid gap-6 xl:grid-cols-2">
        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-[12px] font-bold uppercase tracking-[0.16em] text-faint">
              Pesan terbaru
            </h2>
            <Link
              href="/admin/leads"
              className="inline-flex min-h-11 items-center text-[12px] font-semibold text-accent hover:underline"
            >
              Semua pesan
            </Link>
          </div>

          {recentLeads.length === 0 ? (
            <p className="card p-6 text-[13px] text-muted">Belum ada pesan masuk.</p>
          ) : (
            <div className="card overflow-x-auto">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Nama</th>
                    <th>Pesan</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentLeads.map((lead) => (
                    <tr key={lead.id}>
                      <td>
                        <p className="font-semibold">{lead.name}</p>
                        <p className="text-[12px] text-faint">{lead.created_at}</p>
                      </td>
                      <td className="max-w-[220px]">
                        <p className="line-clamp-2 text-muted">{lead.message}</p>
                      </td>
                      <td>
                        <span className="chip">{lead.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-[12px] font-bold uppercase tracking-[0.16em] text-faint">
              Pendaftar partner terbaru
            </h2>
            <Link
              href="/admin/partners"
              className="inline-flex min-h-11 items-center text-[12px] font-semibold text-accent hover:underline"
            >
              Semua partner
            </Link>
          </div>

          {recentPartners.length === 0 ? (
            <p className="card p-6 text-[13px] text-muted">Belum ada pendaftar partner.</p>
          ) : (
            <div className="card overflow-x-auto">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Pendaftar</th>
                    <th>Perusahaan</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentPartners.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <p className="font-semibold">{item.name}</p>
                        <p className="text-[12px] text-faint">{item.created_at}</p>
                      </td>
                      <td className="text-muted">{item.company || "-"}</td>
                      <td>
                        <span className="chip">{item.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>

      <section className="mt-10">
        <h2 className="mb-4 text-[12px] font-bold uppercase tracking-[0.16em] text-faint">
          Aktivitas terbaru
        </h2>
        {activity.length === 0 ? (
          <p className="card p-6 text-[13px] text-muted">Belum ada aktivitas tercatat.</p>
        ) : (
          <ul className="card divide-y divide-line">
            {activity.map((item) => (
              <li key={item.id} className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 px-4 py-3">
                <span className="text-[13px] text-ink">
                  {item.action}
                  {item.detail && <span className="text-muted"> · {item.detail}</span>}
                </span>
                <span className="font-mono text-[12px] text-faint">{item.created_at}</span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
