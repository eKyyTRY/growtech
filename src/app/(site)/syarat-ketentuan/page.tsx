import type { Metadata } from "next";
import { LegalDoc } from "@/components/LegalDoc";
import { getSiteSettings } from "@/lib/settings";

export const metadata: Metadata = {
  title: "Syarat & Ketentuan",
  description: "Ketentuan penggunaan situs dan layanan GrowTech Innovation.",
};

export const dynamic = "force-dynamic";

export default async function SyaratKetentuanPage() {
  await getSiteSettings();

  return (
    <LegalDoc
      eyebrow="Syarat & Ketentuan"
      title="Ketentuan kerja sama."
      description="Dokumen ini mengatur penggunaan situs GrowTech dan dasar kerja sama untuk proyek yang kami kerjakan. Setiap proyek tetap memiliki penawaran tertulis tersendiri."
      updated="11 Desember 2026"
      sections={[
        {
          heading: "Ruang lingkup layanan",
          paragraphs: [
            "GrowTech menyediakan jasa desain dan pengembangan website, aplikasi mobile, serta infrastruktur cloud. Cakupan setiap proyek dituliskan dalam penawaran dan disepakati sebelum pekerjaan dimulai.",
            "Permintaan di luar ruang lingkup yang disepakati akan dihitung sebagai pekerjaan tambahan dengan estimasi terpisah.",
          ],
        },
        {
          heading: "Pembayaran",
          paragraphs: [
            "Pembayaran dibagi per tahap pekerjaan sesuai penawaran. Pekerjaan tahap berikutnya dimulai setelah pembayaran tahap sebelumnya diterima.",
            "Biaya pihak ketiga seperti domain, hosting, atau lisensi ditagih terpisah kecuali dinyatakan lain dalam penawaran.",
          ],
        },
        {
          heading: "Hak kekayaan intelektual",
          paragraphs: [
            "Setelah pelunasan, hak penggunaan atas hasil akhir desain dan kode dialihkan kepada klien. Kami tetap berhak menampilkan karya tersebut dalam portofolio kecuali disepakati lain.",
            "Aset pihak ketiga tetap tunduk pada lisensi masing-masing penyedia.",
          ],
        },
        {
          heading: "Dukungan dan pemeliharaan",
          paragraphs: [
            "Garansi perbaikan bug berlaku untuk periode yang tertulis di penawaran. Pemeliharaan berkelanjutan, pembaruan, dan pemantauan tersedia sebagai paket terpisah.",
            "Kerusakan akibat perubahan yang dilakukan pihak lain di luar tim kami tidak termasuk garansi.",
          ],
        },
        {
          heading: "Batasan tanggung jawab",
          paragraphs: [
            "Kami berupaya memberikan hasil terbaik, namun tidak menjamin hasil bisnis tertentu seperti peningkatan penjualan atau peringkat pencarian.",
            "Tanggung jawab kami atas klaim apa pun dibatasi pada nilai jasa yang telah dibayarkan untuk proyek terkait.",
          ],
        },
        {
          heading: "Perubahan ketentuan",
          paragraphs: [
            "Ketentuan ini dapat diperbarui sewaktu-waktu. Untuk proyek yang sedang berjalan, ketentuan yang berlaku adalah versi yang disepakati dalam penawaran.",
          ],
        },
      ]}
    />
  );
}
