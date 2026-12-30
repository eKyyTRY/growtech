<div align="center">

# GrowTech Innovation

**Studio digital untuk bisnis yang tumbuh.**
Website, aplikasi mobile, dan infrastruktur cloud — satu tim, satu standar kualitas.

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-087ea4?style=for-the-badge&logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169e1?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06b6d4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

[Lihat situs](#mulai-cepat) · [Laporkan masalah](https://github.com/eKyyTRY/growtech/issues) · [Kontak](mailto:growtechinnovation@yahoo.com)

</div>

---

## Ringkasan

GrowTech adalah situs company profile + katalog layanan yang dibangun di atas **Next.js App Router**. Seluruh konten — layanan, paket harga, artikel, dan FAQ — disimpan di PostgreSQL, sehingga bisa diperbarui tanpa menyentuh kode. Form kontak menulis langsung ke database dan bisa dibaca lewat satu perintah CLI.

Didesain untuk **nol konfigurasi**: `npm run dev` otomatis menyalakan PostgreSQL lokal yang tertanam, membuat database, menerapkan skema, dan mengisi data contoh.

```bash
git clone https://github.com/eKyyTRY/growtech.git
cd growtech
npm install
npm run dev
# http://localhost:3000
```

---

## Fitur

<table>
<tr>
<td width="50%" valign="top">

**Pengalaman pengguna**
- Dark mode tanpa flash (skrip tema pra-render)
- Command palette pencarian halaman & artikel
- Mega menu desktop + navigasi mobile
- Tombol kembali ke atas
- Animasi reveal dan rotasi judul hero
- Floating WhatsApp CTA
- Aksesibilitas: skip link, fokus terlihat, `aria` lengkap

</td>
<td width="50%" valign="top">

**Teknis**
- Server Components + streaming
- Konten dari PostgreSQL, bukan hardcode
- Panel admin untuk CRUD artikel, layanan, paket, FAQ, dan pesan masuk
- Autentikasi cookie bertanda tangan + rate limit login
- Video company profile berbasis Remotion + player di halaman layanan video
- API route kontak dengan validasi sisi server
- Type-safe query layer (`src/lib/content.ts`)
- Desain token-based (CSS variables + Tailwind v4)
- Idempotent schema — aman dijalankan berulang
- Siap deploy ke Vercel + Postgres terkelola

</td>
</tr>
</table>

---

## Tech Stack

| Lapisan | Teknologi |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) |
| UI | React 19, Tailwind CSS 4, CSS variables |
| Bahasa | TypeScript 5.9 (strict) |
| Database | PostgreSQL 16 via `embedded-postgres` |
| Driver | `pg` (connection pool) |
| Font | Plus Jakarta Sans |

---

## Halaman

| Rute | Isi |
| --- | --- |
| `/` | Hero, bidang bisnis, studi layanan, daftar layanan, studi aplikasi, produk, harga, artikel, FAQ, kontak |
| `/layanan` | Detail kapabilitas: web, mobile, cloud, konsultasi |
| `/layanan/[slug]` | Halaman detail per layanan (website, aplikasi mobile, cloud, konsultasi, video) |
| `/proses` | Empat tahap kerja dari ide sampai rilis |
| `/harga` | Paket harga dari database |
| `/tentang` | Tim dan cara kerja |
| `/testimoni` | Daftar klien dan testimoni |
| `/blog` | Daftar artikel |
| `/blog/[slug]` | Detail artikel |
| `/faq` | Pertanyaan yang sering diajukan |
| `/kontak` | Form kontak + kanal WhatsApp/email |
| `/kebijakan-privasi`, `/syarat-ketentuan` | Dokumen legal |
| `/admin` | Panel admin: ringkasan, artikel, layanan, paket, FAQ, pesan masuk |

---

## Mulai Cepat

**Prasyarat:** Node.js 20+ dan npm. Tidak perlu memasang PostgreSQL secara manual.

```bash
# 1. Pasang dependensi
npm install

# 2. Siapkan database (init + skema + seed)
npm run db:setup

# 3. Jalankan dev server
npm run dev
```

`npm run dev` dan `npm run build` sudah otomatis memanggil `db:start` lewat `predev`/`prebuild`, jadi langkah 2 hanya perlu sekali di awal.

### Perintah

| Perintah | Fungsi |
| --- | --- |
| `npm run dev` | Dev server + PostgreSQL lokal |
| `npm run build` | Build produksi |
| `npm start` | Jalankan hasil build |
| `npm run lint` | Type check (`tsc --noEmit`) |
| `npm run db:setup` | Init cluster, buat DB, skema, seed |
| `npm run db:start` / `db:stop` | Nyalakan / matikan PostgreSQL |
| `npm run db:status` | Cek status server database |
| `npm run db:reset` | Hapus data lalu setup ulang |
| `npm run db:seed` | Isi ulang data contoh |
| `npm run db:leads` | Tampilkan pesan dari form kontak |
| `npm run video:studio` | Buka Remotion Studio untuk mengedit video |
| `npm run video:render` | Render video company profile ke `out/company-profile.mp4` |

---

## Konfigurasi

Salin `.env.local` (sudah disertakan untuk pengembangan lokal):

```env
DATABASE_URL=postgresql://postgres@127.0.0.1:5433/growtech
PGPORT=5433
PGDATA=.pgdata

# Panel admin
ADMIN_PASSWORD=ganti-password-ini
AUTH_SECRET=string-acak-panjang
```

| Variabel | Default | Keterangan |
| --- | --- | --- |
| `DATABASE_URL` | `postgresql://postgres@127.0.0.1:5433/growtech` | Koneksi pool aplikasi |
| `PGPORT` | `5433` | Port PostgreSQL lokal |
| `PGDATA` | `.pgdata` | Lokasi data cluster |
| `ADMIN_PASSWORD` | `growtech` | Password login panel admin — **wajib diganti di produksi** |
| `AUTH_SECRET` | diturunkan dari password | Kunci tanda tangan cookie sesi (opsional, disarankan diisi) |

Nomor WhatsApp dan email bisnis diatur di `src/lib/site.ts`.

---

## Panel Admin

Buka `/admin` lalu masuk dengan `ADMIN_PASSWORD`:

| Rute | Fungsi |
| --- | --- |
| `/admin` | Ringkasan jumlah konten dan pesan terbaru |
| `/admin/posts` | Buat, edit, hapus artikel blog |
| `/admin/services` | Kelola layanan di beranda dan `/layanan` |
| `/admin/plans` | Kelola paket harga di beranda dan `/harga` |
| `/admin/faqs` | Kelola pertanyaan umum |
| `/admin/leads` | Baca pesan masuk, ubah status, hapus |

Sesi disimpan pada cookie `httpOnly` bertanda tangan HMAC selama 7 hari. Login dibatasi 5 percobaan per menit per alamat IP. Semua perubahan memakai Server Actions dan memvalidasi input di server, lalu memanggil `revalidatePath` agar halaman publik ikut diperbarui.

> Panel admin tidak diindeks mesin pencari (`robots: noindex`) dan seluruh halaman `/admin` dialihkan ke `/login` bila sesi tidak valid.

---

## Video Company Profile (Remotion)

Animasi company profile dibuat dengan [Remotion](https://remotion.dev) di folder `remotion/`.

- **Preview interaktif:** halaman `/layanan/video-company-profile` memakai `@remotion/player`, jadi video bisa diputar tanpa render.
- **Studio:** `npm run video:studio` membuka timeline visual untuk mengedit teks, warna, dan timing.
- **Render MP4:** `npm run video:render` menghasilkan `out/company-profile.mp4` (1920×1080, 30 fps, 24 detik).

Komposisi `CompanyProfile` terdiri dari lima adegan: intro logo, statement, kartu layanan, statistik, dan CTA. Palet mengikuti token hijau situs (`#063B00`); ubah konstanta `COLORS` di `remotion/CompanyProfile.tsx` bila warna berubah.

> Render pertama mengunduh Chrome Headless Shell secara otomatis oleh Remotion dan membutuhkan koneksi internet. Jika unduhan diblokir, gunakan Chrome lokal:
>
> ```bash
> npx remotion render remotion/index.ts CompanyProfile out/company-profile.mp4 \
>   --browser-executable=/usr/bin/google-chrome
> ```

---

## Struktur Proyek

```text
growtech/
├─ scripts/
│  ├─ db.mjs          # Manajer PostgreSQL lokal (setup, start, seed, leads)
│  ├─ schema.sql      # Skema idempotent: services, plans, posts, faqs, leads
│  └─ seed.mjs        # Data contoh
├─ src/
│  ├─ app/
│  │  ├─ (site)/      # Halaman publik + shell header/footer
│  │  ├─ admin/       # Panel admin (login, dashboard, CRUD)
│  │  ├─ api/contact/ # Endpoint form kontak (POST)
│  │  ├─ layout.tsx   # Shell global: html, metadata, tema
│  │  └─ globals.css  # Token warna, utilitas, animasi
│  ├─ components/     # Header, hero, pricing, form, dsb.
│  └─ lib/
│     ├─ admin.ts     # Query + validasi CRUD panel admin
│     ├─ auth.ts      # Sesi cookie, password, rate limit
│     ├─ content.ts   # Query konten (services, plans, posts, faqs)
│     ├─ db.ts        # Pool koneksi + helper query
│     ├─ site.ts      # Identitas & kontak bisnis
│     └─ types.ts     # Tipe bersama
├─ remotion/          # Komposisi video company profile
│  ├─ CompanyProfile.tsx
│  ├─ Root.tsx
│  └─ index.ts
└─ legacy/            # Versi statis lama (arsip)
```

---

## Basis Data & Konten

Skema dibuat otomatis dari `scripts/schema.sql`:

```text
services  ─ layanan (icon, judul, deskripsi, tag)
plans     ─ paket harga (fitur, highlight, label CTA)
posts     ─ artikel blog (slug, isi, kategori, tanggal)
faqs      ─ pertanyaan umum
leads     ─ pesan masuk dari form kontak (status: baru/diproses/selesai)
```

Semua tabel konten memiliki `updated_at` yang diperbarui otomatis saat diedit lewat panel admin. Menambah artikel bisa lewat `/admin/posts` atau satu `insert` ke tabel `posts` — halaman blog dan command palette pencarian langsung ikut menyesuaikan tanpa mengubah kode.

### Alur form kontak

```text
Klien ──POST /api/contact──▶ validasi ──▶ INSERT leads ──▶ 201 { ok, id }
                                  │
                                  └── 422 pesan error per field
```

Baca pesan yang masuk:

```bash
npm run db:leads
```

---

## Deployment

Proyek mendeteksi lingkungan Vercel/Netlify dan **melewati PostgreSQL lokal**, sehingga cukup menyediakan database terkelola.

1. Buat database di Neon / Supabase / Railway.
2. Set `DATABASE_URL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, dan `AUTH_SECRET` di environment hosting. Opsional: `NEXT_PUBLIC_SITE_URL`, `APP_URL`, `RESEND_API_KEY`, `MAIL_FROM`.
3. Jalankan `scripts/schema.sql` sekali ke database tersebut, lalu `node scripts/seed.mjs` untuk data awal.
4. Deploy — `next build` berjalan otomatis.

> Tanpa `DATABASE_URL` yang bisa dijangkau dari server, halaman yang membaca konten akan menampilkan "Halaman ini gagal dimuat." Di lingkungan serverless, pool koneksi dibatasi (`max: 3`) agar aman terhadap banyak instance.

---

<div align="center">

Dibangun dengan teliti oleh **GrowTech Innovation**.
[growtech.id](https://growtech.id) · [growtechinnovation@yahoo.com](mailto:growtechinnovation@yahoo.com)

</div>
