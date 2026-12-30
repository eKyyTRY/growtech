import { getPartnerApplications } from "@/lib/admin";
import { isAdmin } from "@/lib/auth";
import { csvEscape } from "@/lib/reply";

export async function GET() {
  if (!(await isAdmin())) {
    return new Response("Tidak diizinkan.", { status: 401 });
  }
  const applications = await getPartnerApplications();
  const lines = [
    ["ID", "Nama", "Email", "WhatsApp", "Perusahaan", "Website", "Pesan", "Status", "Waktu"]
      .map(csvEscape)
      .join(","),
    ...applications.map((item) =>
      [
        item.id,
        item.name,
        item.email,
        item.phone ?? "",
        item.company ?? "",
        item.website ?? "",
        item.message,
        item.status,
        item.created_at,
      ]
        .map(csvEscape)
        .join(",")
    ),
  ];
  return new Response(`\uFEFF${lines.join("\r\n")}`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="pendaftar-partner-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
