import { headers } from "next/headers";

export type ResetDelivery = "email" | "log" | "unavailable";

async function appOrigin(): Promise<string> {
  const configured = process.env.APP_URL?.trim();
  if (configured) return configured.replace(/\/+$/, "");
  const store = await headers();
  const host = store.get("x-forwarded-host") ?? store.get("host") ?? "localhost:3000";
  const proto =
    store.get("x-forwarded-proto") ??
    (host.startsWith("localhost") || host.startsWith("127.") ? "http" : "https");
  return `${proto}://${host}`;
}

function resetUrl(token: string, origin: string): string {
  return `${origin}/reset-password?token=${encodeURIComponent(token)}`;
}

export async function sendPasswordResetEmail(
  email: string,
  token: string
): Promise<ResetDelivery> {
  const url = resetUrl(token, await appOrigin());
  const apiKey = process.env.RESEND_API_KEY?.trim();

  if (apiKey) {
    try {
      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.MAIL_FROM?.trim() || "GrowTech <onboarding@resend.dev>",
          to: [email],
          subject: "Reset password GrowTech",
          text: [
            "Halo,",
            "",
            "Kami menerima permintaan untuk mengatur ulang password GrowTech.",
            `Buka tautan berikut dalam 15 menit: ${url}`,
            "",
            "Jika Anda tidak merasa meminta reset password, abaikan email ini.",
          ].join("\n"),
          html: [
            "<p>Halo,</p>",
            "<p>Kami menerima permintaan untuk mengatur ulang password GrowTech.</p>",
            `<p>Buka tautan berikut dalam 15 menit: <a href="${url}">${url}</a></p>`,
            "<p>Jika Anda tidak merasa meminta reset password, abaikan email ini.</p>",
          ].join(""),
        }),
      });
      if (!response.ok) {
        console.error(`[auth] Resend menolak email reset dengan status ${response.status}.`);
        return process.env.NODE_ENV !== "production" ? logResetUrl(url) : "unavailable";
      }
      return "email";
    } catch {
      console.error("[auth] Gagal mengirim email reset password.");
      return process.env.NODE_ENV !== "production" ? logResetUrl(url) : "unavailable";
    }
  }

  if (process.env.NODE_ENV !== "production") {
    return logResetUrl(url);
  }

  console.error("[auth] RESEND_API_KEY belum diatur. Email reset password tidak terkirim.");
  return "unavailable";
}

function logResetUrl(url: string): "log" {
  console.info("[auth] Tautan reset password (mode pengembangan):", url);
  return "log";
}


async function sendAdminEmail(subject: string, lines: string[]): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const { getSiteSettings } = await import("@/lib/settings");
  const settings = await getSiteSettings();
  const to = process.env.ADMIN_NOTIFICATION_EMAIL?.trim() || settings.email;
  const text = lines.join("\n");

  if (!apiKey) {
    if (process.env.NODE_ENV !== "production") {
      console.info(`[mail] ${subject} (mode pengembangan, tidak dikirim):\n${text}`);
    }
    return;
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.MAIL_FROM?.trim() || "GrowTech <onboarding@resend.dev>",
        to: [to],
        subject,
        text,
      }),
    });
    if (!response.ok) {
      console.error(`[mail] Resend menolak notifikasi dengan status ${response.status}.`);
    }
  } catch {
    console.error("[mail] Gagal mengirim notifikasi admin.");
  }
}

export async function sendNewLeadNotification(lead: {
  name: string;
  email: string;
  phone?: string | null;
  service?: string | null;
  message: string;
}): Promise<void> {
  await sendAdminEmail(`Pesan masuk baru: ${lead.name}`, [
    "Ada pesan baru dari formulir kontak GrowTech.",
    "",
    `Nama: ${lead.name}`,
    `Email: ${lead.email}`,
    `WhatsApp: ${lead.phone || "-"}`,
    `Layanan: ${lead.service || "-"}`,
    "",
    "Pesan:",
    lead.message,
    "",
    "Buka panel admin untuk membalas dan mengubah status.",
  ]);
}

export async function sendNewPartnerNotification(application: {
  name: string;
  email: string;
  phone?: string | null;
  company?: string | null;
  website?: string | null;
  message: string;
}): Promise<void> {
  await sendAdminEmail(`Pendaftar partner baru: ${application.name}`, [
    "Ada pendaftaran partner baru di GrowTech.",
    "",
    `Nama: ${application.name}`,
    `Email: ${application.email}`,
    `WhatsApp: ${application.phone || "-"}`,
    `Perusahaan: ${application.company || "-"}`,
    `Website: ${application.website || "-"}`,
    "",
    "Pesan:",
    application.message,
    "",
    "Buka panel admin untuk meninjau pendaftaran ini.",
  ]);
}
