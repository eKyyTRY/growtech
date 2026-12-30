import type { Metadata } from "next";
import { LegalDoc } from "@/components/LegalDoc";
import { getSiteSettings } from "@/lib/settings";

export const metadata: Metadata = {
  title: "Kebijakan Privasi",
  description: "Bagaimana GrowTech mengumpulkan, memakai, dan melindungi data Anda.",
};

export const dynamic = "force-dynamic";

export default async function KebijakanPrivasiPage() {
  const settings = await getSiteSettings();

  return (
    <LegalDoc
      eyebrow="Kebijakan Privasi"
      title="Cara kami menjaga data Anda."
      description="Dokumen ini menjelaskan data apa yang kami kumpulkan lewat situs dan formulir kontak, bagaimana data itu dipakai, serta hak Anda atas data tersebut."
      updated="11 Desember 2026"
      sections={[
        {
          heading: "Data yang kami kumpulkan",
          paragraphs: [
            "Saat Anda mengisi formulir kontak, kami menerima nama, alamat email, nomor WhatsApp (opsional), jenis layanan yang diminati, dan isi pesan Anda.",
            "Kami juga dapat menerima data teknis dasar seperti jenis perangkat dan halaman yang dikunjungi untuk memahami cara situs dipakai. Kami tidak meminta data sensitif seperti nomor identitas atau informasi rekening.",
          ],
        },
        {
          heading: "Cara data digunakan",
          paragraphs: [
            "Data dipakai untuk membalas pertanyaan Anda, menyiapkan penawaran, dan menjaga komunikasi terkait proyek. Kami tidak menjual atau menyewakan data Anda kepada pihak lain.",
            "Email dan nomor WhatsApp hanya kami gunakan untuk keperluan komunikasi yang Anda mulai atau setujui.",
          ],
        },
        {
          heading: "Penyimpanan dan keamanan",
          paragraphs: [
            "Data disimpan pada infrastruktur yang aksesnya dibatasi untuk tim yang berkepentingan. Kami menerapkan kontrol akses, pencatatan, dan pencadangan rutin.",
            "Data disimpan selama diperlukan untuk melayani permintaan Anda atau memenuhi kewajiban hukum yang berlaku.",
          ],
        },
        {
          heading: "Hak Anda",
          paragraphs: [
            `Anda dapat meminta salinan, koreksi, atau penghapusan data yang kami simpan dengan mengirim email ke ${settings.email}.`,
            "Permintaan akan kami proses dalam waktu yang wajar setelah identitas Anda terverifikasi.",
          ],
        },
        {
          heading: "Perubahan kebijakan",
          paragraphs: [
            "Kami dapat memperbarui dokumen ini dari waktu ke waktu. Versi terbaru selalu tersedia di halaman ini beserta tanggal pembaruannya.",
          ],
        },
      ]}
    />
  );
}
