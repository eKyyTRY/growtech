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
  return `${origin}/admin/reset-password?token=${encodeURIComponent(token)}`;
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
          subject: "Reset password admin GrowTech",
          text: [
            "Halo,",
            "",
            "Kami menerima permintaan untuk mengatur ulang password admin GrowTech.",
            `Buka tautan berikut dalam 15 menit: ${url}`,
            "",
            "Jika Anda tidak merasa meminta reset password, abaikan email ini.",
          ].join("\n"),
          html: [
            "<p>Halo,</p>",
            "<p>Kami menerima permintaan untuk mengatur ulang password admin GrowTech.</p>",
            `<p>Buka tautan berikut dalam 15 menit: <a href="${url}">${url}</a></p>`,
            "<p>Jika Anda tidak merasa meminta reset password, abaikan email ini.</p>",
          ].join(""),
        }),
      });
      if (!response.ok) {
        console.error(`[admin] Resend menolak email reset dengan status ${response.status}.`);
        return process.env.NODE_ENV !== "production" ? logResetUrl(url) : "unavailable";
      }
      return "email";
    } catch {
      console.error("[admin] Gagal mengirim email reset password.");
      return process.env.NODE_ENV !== "production" ? logResetUrl(url) : "unavailable";
    }
  }

  if (process.env.NODE_ENV !== "production") {
    return logResetUrl(url);
  }

  console.error("[admin] RESEND_API_KEY belum diatur. Email reset password tidak terkirim.");
  return "unavailable";
}

function logResetUrl(url: string): "log" {
  console.info("[admin] Tautan reset password (mode pengembangan):", url);
  return "log";
}
