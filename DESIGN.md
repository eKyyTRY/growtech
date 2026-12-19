# GrowTech Design Direction

Reading this as: situs profil dan katalog layanan studio digital untuk pemilik bisnis dan tim teknis di Indonesia, dengan bahasa visual terminal/console hijau fosfor yang tenang, dial **ENERGY 2 / RHYTHM 2 / MOTION 2**.

## Identitas

GrowTech adalah studio rekayasa, bukan agensi dekoratif. Bahasa visualnya diambil dari alat kerja sehari-hari: prompt terminal, label berkas, grid cetak biru, dan aksen fosfor hijau. Semua elemen dekoratif harus punya alasan yang bisa ditulis dalam satu baris.

## Dials

- **ENERGY 2 (Balanced):** hero tegas dan jelas, tetapi halaman tetap mudah dipindai.
- **RHYTHM 2 (Consistent with breaks):** ritme section konsisten dengan variasi komposisi di hero, proses, dan harga.
- **MOTION 2 (Scroll-reveal, transitions):** gerakan hanya untuk memperjelas fokus dan perubahan state; tidak ada loop dekoratif tanpa henti.

## Palet

- Netral terang: `--bg #f6faf7`, `--page #edf6f0`, `--card #ffffff`, `--soft #e2f1e7`, teks utama `--fg #06130b`.
- Netral gelap: `--bg #060c08`, `--page #030704`, `--card #0b130d`, `--soft #111b13`, teks utama `--fg #f0f7f1`.
- Aksen utama: hijau fosfor (`--accent`, `--accent-2`, `--accent-3`, `--accent-bright`). Satu aksen saja, dipakai untuk status aktif, tautan, dan fokus.
- Tema terang dan gelap sama-sama resmi. Toggle tema wajib bekerja di keduanya.

Alasan: hijau fosfor merujuk pada layar terminal dan pertumbuhan bisnis, sementara latar terang menjaga keterbacaan untuk klien nonteknis.

## Tipografi

- JetBrains Mono untuk seluruh UI: alasan identitas alat rekayasa dan konsistensi angka/tabel.
- Hierarki dibangun lewat ukuran, ketebalan, warna token, dan casing, bukan dengan ukuran di bawah 12px.
- Font minimum 12px di seluruh situs dan admin.

## Teknik dan Batas Dosis

- **Grid cetak biru (`.grid-bg`):** hanya di hero dan header halaman sebagai motif identitas studio. Tidak dipakai di kartu, section isi, atau footer.
- **Glassmorphism:** tidak dipakai. Header, kartu, dan badge memakai permukaan solid bertoken.
- **Glow:** hanya satu aksen fokus, yaitu `term-glow` pada frasa aksen statis di hero. Tombol, kartu, dan latar tidak memakai glow.
- **Shadow:** hanya untuk pemisahan elevasi panel utama (misalnya mockup ponsel dan dialog), bukan default semua kartu.
- **Radius:** kartu 24px, kontrol dan input 12px, tombol 12px, label/chip pill. Variasi ini disengaja: kontrol terasa seperti tombol perintah, kartu terasa seperti panel.
- **Panah:** panah diizinkan pada tautan `.link-arrow` sebagai motif navigasi, bukan dise-barang tombol.
- **Scanline:** tekstur halus hanya di hero sebagai referensi layar terminal, tanpa animasi.
- **Ikon:** ikon garis dari set internal `Icon.tsx` dipilih karena mewakili objek nyata (globe, cloud, phone, chat, file), bukan dekorasi abstrak.

## Gerakan

- `Reveal` saat scroll dan transisi hover/fokus untuk membantu orientasi.
- Frasa aksen di hero ditampilkan statis dengan `term-glow`, tanpa efek ketik atau kata berputar.
- Tidak ada `animate-ping`, float, marquee, kilau logo, atau scan berulang. Semua animasi non-esensial berhenti di bawah `prefers-reduced-motion: reduce`.

## Konten dan Kejujuran

- Tidak ada angka, nama klien, testimoni, atau status palsu. Harga dan paket diambil dari database dan ditandai sebagai contoh bila belum final.
- Tautan sosial hanya ditampilkan jika akun nyata tersedia; selain itu kanal kontak memakai email dan WhatsApp dari `src/lib/site.ts`.
- CTA menyebut tindakan konkret (misalnya "Jadwalkan konsultasi", "Lihat paket & estimasi biaya").
- Semua UI data punya state kosong, memuat, dan gagal.
