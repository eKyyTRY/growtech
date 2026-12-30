import { getLeads } from "@/lib/admin";
import { isAdmin } from "@/lib/auth";
import { csvEscape } from "@/lib/reply";

export async function GET() {
  if (!(await isAdmin())) {
    return new Response("Tidak diizinkan.", { status: 401 });
  }
  const leads = await getLeads();
  const lines = [
    ["ID", "Nama", "Email", "WhatsApp", "Layanan", "Pesan", "Status", "Waktu"].map(csvEscape).join(","),
    ...leads.map((lead) =>
      [
        lead.id,
        lead.name,
        lead.email,
        lead.phone ?? "",
        lead.service ?? "",
        lead.message,
        lead.status,
        lead.created_at,
      ]
        .map(csvEscape)
        .join(",")
    ),
  ];
  return new Response(`\uFEFF${lines.join("\r\n")}`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="pesan-masuk-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
