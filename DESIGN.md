# GrowTech Design Direction

Reading this as: situs profil dan katalog layanan studio digital untuk pemilik bisnis dan tim teknis di Indonesia, dengan bahasa visual bersih, tipografi lembut, dan satu aksen hijau yang tenang, dial **ENERGY 2 / RHYTHM 2 / MOTION 2**.

## Identitas

GrowTech adalah studio rekayasa, bukan agensi dekoratif. Bahasa visualnya bersih dan tenang: permukaan solid bertoken, tipografi Plus Jakarta Sans yang lembut, dan satu aksen hijau. Tidak ada kostum terminal, grid dekoratif, atau efek dekoratif lain.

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

- Plus Jakarta Sans untuk seluruh UI: bentuknya lembut dan netral, tetap terbaca jelas untuk klien nonteknis sekaligus terasa hangat dan modern.
- JetBrains Mono tidak lagi dipakai; angka dan label kecil tetap memakai Plus Jakarta Sans dengan `tabular-nums` bila perlu.
- Hierarki dibangun lewat ukuran, ketebalan, warna token, dan casing, bukan dengan ukuran di bawah 12px.
- Font minimum 12px di seluruh situs dan admin.

## Teknik dan Batas Dosis

- **Grid dan scanline:** tidak dipakai. Latar memakai permukaan solid bertoken.
- **Glassmorphism:** tidak dipakai. Header, kartu, dan badge memakai permukaan solid bertoken.
- **Glow dan gradient text:** tidak dipakai. Aksen hanya warna solid `--accent`.
- **Shadow:** hanya untuk pemisahan elevasi panel utama (misalnya mockup perangkat dan dialog), bukan default semua kartu.
- **Radius:** kartu dan panel 16px, kontrol/input/tombol 10px. Tidak ada pill dekoratif.
- **Panah:** panah hanya pada tautan `.link-arrow` sebagai penanda navigasi.
- **Ikon:** ikon garis dari set internal `Icon.tsx` dipilih karena mewakili objek nyata (globe, cloud, phone, chat, file), bukan dekorasi abstrak.

## Gerakan

- `Reveal` saat scroll dan transisi hover/fokus untuk membantu orientasi.
- Frasa aksen di hero ditampilkan statis dengan warna solid, tanpa efek ketik atau kata berputar.
- Tidak ada `animate-ping`, float, marquee, kilau logo, atau scan berulang. Semua animasi non-esensial berhenti di bawah `prefers-reduced-motion: reduce`.

## Konten dan Kejujuran

- Tidak ada angka, nama klien, testimoni, atau status palsu. Harga dan paket diambil dari database dan ditandai sebagai contoh bila belum final.
- Tautan sosial hanya ditampilkan jika akun nyata tersedia; selain itu kanal kontak memakai email dan WhatsApp dari `src/lib/site.ts`.
- CTA menyebut tindakan konkret (misalnya "Jadwalkan konsultasi", "Lihat paket & estimasi biaya").
- Semua UI data punya state kosong, memuat, dan gagal.
