/**
 * Ganti nomor di bawah dengan nomor WhatsApp bisnis yang sebenarnya.
 * Format internasional tanpa tanda "+" dan tanpa spasi.
 */
export const SITE = {
  email: "halo@growtech.id",
  whatsapp: "6281234567890",
  whatsappDisplay: "+62 8xx-xxxx-xxxx",
  instagram: "https://www.instagram.com/growtech.id",
  tiktok: "https://www.tiktok.com/@growtech.id",
  discord: "https://discord.gg/growtech",
  github: "https://github.com/eKyyTRY/growtech",
};

export const whatsappLink = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(
  "Halo GrowTech, saya ingin konsultasi tentang proyek digital."
)}`;
