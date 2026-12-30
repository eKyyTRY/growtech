/**
 * Ganti nomor di bawah dengan nomor WhatsApp bisnis yang sebenarnya.
 * Format internasional tanpa tanda "+" dan tanpa spasi.
 */
export const SITE = {
  url: process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "") || "https://growtech.id",
  email: "growtechinnovation@yahoo.com",
  whatsapp: "6281535271965",
  instagram: "https://www.instagram.com/growtech.id",
  tiktok: "https://www.tiktok.com/@growtech.id",
  discord: "https://discord.gg/growtech",
  github: "https://github.com/eKyyTRY/growtech",
  /** Isi dengan link Cal.com/Calendly bila jadwal konsultasi daring tersedia. */
  consultationUrl: process.env.NEXT_PUBLIC_CONSULTATION_URL?.trim() || "",
};

export const WHATSAPP_DEFAULT_MESSAGE =
  "Halo GrowTech, saya ingin konsultasi tentang proyek digital.";

export function whatsappLinkWithMessage(
  message: string,
  phone: string = SITE.whatsapp
): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function whatsappLinkFor(
  context: { service?: string; plan?: string; page?: string },
  phone: string = SITE.whatsapp
): string {
  if (context.plan) {
    return whatsappLinkWithMessage(
      `Halo GrowTech, saya tertarik dengan paket ${context.plan}. Boleh minta rincian fitur dan estimasinya?`,
      phone
    );
  }
  if (context.service) {
    return whatsappLinkWithMessage(
      `Halo GrowTech, saya ingin konsultasi tentang layanan ${context.service}.`,
      phone
    );
  }
  if (context.page) {
    return whatsappLinkWithMessage(
      `Halo GrowTech, saya sedang melihat halaman ${context.page} dan ingin bertanya tentang kebutuhan proyek digital.`,
      phone
    );
  }
  return whatsappLinkWithMessage(WHATSAPP_DEFAULT_MESSAGE, phone);
}

export const whatsappLink = whatsappLinkWithMessage(WHATSAPP_DEFAULT_MESSAGE);
