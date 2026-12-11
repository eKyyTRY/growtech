<div align="center">

# GrowTech Innovation

**Studio digital untuk bisnis yang tumbuh.**
Website, aplikasi mobile, dan infrastruktur cloud — satu tim, satu standar kualitas.

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-087ea4?style=for-the-badge&logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178c6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169e1?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-06b6d4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)

[Lihat situs](#mulai-cepat) · [Laporkan masalah](https://github.com/eKyyTRY/growtech/issues) · [Kontak](mailto:halo@growtech.id)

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
- Scroll progress bar dan tombol kembali ke atas
- Animasi count-up, rotating word, dan reveal
- Floating WhatsApp CTA
- Aksesibilitas: skip link, fokus terlihat, `aria` lengkap

</td>
<td width="50%" valign="top">

**Teknis**
- Server Components + streaming
- Konten dari PostgreSQL, bukan hardcode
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
| Font | Space Grotesk, Inter, JetBrains Mono |

---

## Halaman

| Rute | Isi |
| --- | --- |
| `/` | Hero, statistik, layanan, studi aplikasi, proses, harga, artikel, FAQ, kontak |
| `/layanan` | Detail kapabilitas: web, mobile, cloud, konsultasi |
| `/aplikasi` | Studi alur kerja aplikasi mobile |
| `/proses` | Empat tahap kerja dari ide sampai rilis |
| `/harga` | Paket Starter, Pro, Bisnis, dan Kustom |
| `/tentang` | Tim dan cara kerja |
| `/blog` | Daftar artikel |
| `/blog/[slug]` | Detail artikel |
| `/faq` | Pertanyaan yang sering diajukan |
| `/kontak` | Form kontak + kanal WhatsApp/email |
| `/kebijakan-privasi`, `/syarat-ketentuan` | Dokumen legal |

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

---

## Konfigurasi

Salin `.env.local` (sudah disertakan untuk pengembangan lokal):

```env
DATABASE_URL=postgresql://postgres@127.0.0.1:5433/growtech
PGPORT=5433
PGDATA=.pgdata
```

| Variabel | Default | Keterangan |
| --- | --- | --- |
| `DATABASE_URL` | `postgresql://postgres@127.0.0.1:5433/growtech` | Koneksi pool aplikasi |
| `PGPORT` | `5433` | Port PostgreSQL lokal |
| `PGDATA` | `.pgdata` | Lokasi data cluster |

Nomor WhatsApp dan email bisnis diatur di `src/lib/site.ts`.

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
│  │  ├─ api/contact/ # Endpoint form kontak (POST)
│  │  ├─ blog/        # Daftar + detail artikel
│  │  ├─ ...          # Halaman lain (App Router)
│  │  ├─ layout.tsx   # Shell, metadata, tema, pencarian
│  │  └─ globals.css  # Token warna, utilitas, animasi
│  ├─ components/     # Header, hero, pricing, form, dsb.
│  └─ lib/
│     ├─ content.ts   # Query konten (services, plans, posts, faqs)
│     ├─ db.ts        # Pool koneksi + helper query
│     ├─ site.ts      # Identitas & kontak bisnis
│     └─ types.ts     # Tipe bersama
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
leads     ─ pesan masuk dari form kontak
```

Menambah artikel cukup dengan satu `insert` ke tabel `posts` — halaman blog dan command palette pencarian langsung ikut menyesuaikan tanpa mengubah kode.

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

Proyek mendeteksi lingkungan Vercel dan **melewati PostgreSQL lokal**, sehingga cukup menyediakan database terkelola.

1. Buat database di Neon / Supabase / Vercel Postgres.
2. Set `DATABASE_URL` di environment Vercel.
3. Jalankan `scripts/schema.sql` sekali ke database tersebut (opsional: `scripts/seed.mjs`).
4. Deploy — `next build` berjalan otomatis.

> Di lingkungan serverless, pool koneksi dibatasi (`max: 3`) agar aman terhadap banyak instance.

---

<div align="center">

Dibangun dengan teliti oleh **GrowTech Innovation**.
[growtech.id](https://growtech.id) · [halo@growtech.id](mailto:halo@growtech.id)

</div>
