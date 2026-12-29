#!/usr/bin/env node
/** Mengisi tabel konten dengan data contoh. Tabel `leads` tidak disentuh. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";

const { Client } = pg;
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

function loadEnv(file) {
  if (!fs.existsSync(file)) return;
  for (const line of fs.readFileSync(file, "utf8").split("\n")) {
    const match = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (!match) continue;
    const [, key, raw] = match;
    if (process.env[key] === undefined) process.env[key] = raw.replace(/^["']|["']$/g, "");
  }
}
loadEnv(path.join(root, ".env.local"));

const services = [
  // ── Build ──
  {
    icon: "globe",
    title: "Pengembangan Website",
    description:
      "Company profile, landing page, toko online, sampai dashboard admin. Tampil baik di HP dan komputer, dengan SEO dasar sudah disiapkan.",
    tags: ["Next.js", "Laravel", "CMS"],
    category: "Build",
  },
  {
    icon: "phone",
    title: "Aplikasi Mobile",
    description:
      "Aplikasi Android dan iOS dengan alur sederhana. Tersambung ke API dan database, siap dipublikasikan ke toko aplikasi.",
    tags: ["Android", "iOS", "Flutter"],
    category: "Build",
  },
  {
    icon: "film",
    title: "Video Company Profile",
    description:
      "Video profil perusahaan: naskah, storyboard, produksi, dan motion graphics. Cocok untuk pitch, pameran, dan media sosial.",
    tags: ["Video", "Company Profile", "Motion"],
    category: "Build",
  },
  {
    icon: "rocket",
    title: "Landing Page Sprint",
    description:
      "Satu halaman untuk promosi yang siap dalam 5–7 hari. Riset kata kunci, teks penawaran, dan desain yang mengarahkan pengunjung ke kontak.",
    tags: ["Landing Page", "Copywriting", "CRO"],
    category: "Build",
  },
  {
    icon: "dashboard",
    title: "Dashboard Internal",
    description:
      "Laporan penjualan, stok, dan KPI tim dalam satu layar. Data diperbarui otomatis supaya keputusan bisa lebih cepat.",
    tags: ["Dashboard", "Reporting", "Visualisasi"],
    category: "Build",
  },
  {
    icon: "zap",
    title: "MVP Aplikasi",
    description:
      "Bangun versi awal aplikasi dalam 4–6 minggu. Satu alur inti yang berfungsi penuh untuk diuji ke pengguna.",
    tags: ["MVP", "Validasi", "Startup"],
    category: "Build",
  },
  // ── Grow ──
  {
    icon: "trend",
    title: "SEO & Content",
    description:
      "Riset kata kunci, perbaikan teknis, dan penulisan artikel supaya situs Anda lebih mudah ditemukan di pencarian.",
    tags: ["SEO", "Konten", "Analitik"],
    category: "Grow",
  },
  {
    icon: "card",
    title: "Integrasi Pembayaran & WhatsApp",
    description:
      "Pasang payment gateway, otomatisasi WhatsApp, dan sinkron data pesanan. Pekerjaan yang berulang jadi lebih cepat.",
    tags: ["Payment Gateway", "WhatsApp API", "Otomasi"],
    category: "Grow",
  },
  {
    icon: "palette",
    title: "UI/UX Audit",
    description:
      "Evaluasi antarmuka produk Anda dengan daftar perbaikan prioritas. Hasilnya bisa dipakai sebagai acuan pengembangan berikutnya.",
    tags: ["Audit", "UX Research", "Desain"],
    category: "Grow",
  },
  {
    icon: "bot",
    title: "Otomasi & AI",
    description:
      "Chatbot WhatsApp, ringkasan dokumen otomatis, dan alur kerja internal berbasis AI. Pekerjaan repetitif dikurangi.",
    tags: ["AI", "Chatbot", "Otomasi"],
    category: "Grow",
  },
  {
    icon: "chart",
    title: "Data & Analytics",
    description:
      "Dashboard KPI, pelacakan konversi, dan laporan bulanan. Data dipakai untuk melihat perilaku pengguna dan hasil kampanye.",
    tags: ["Analytics", "KPI", "Laporan"],
    category: "Grow",
  },
  // ── Run ──
  {
    icon: "cloud",
    title: "Cloud & Infrastruktur",
    description:
      "Setup hosting, domain, SSL, backup, dan monitoring. Kalau perlu pindah server, kami bantu tanpa menghentikan layanan.",
    tags: ["VPS", "CI/CD", "Backup"],
    category: "Run",
  },
  {
    icon: "wrench",
    title: "Pemeliharaan & Monitoring",
    description:
      "Paket bulanan untuk update, backup berkala, cek keamanan, dan laporan kondisi sistem.",
    tags: ["Maintenance", "Monitoring", "Support"],
    category: "Run",
  },
  {
    icon: "shield",
    title: "Keamanan & Kepatuhan",
    description:
      "Audit akses, pengamanan server, dan aturan perlindungan data. Bantu pastikan sistem Anda memenuhi standar keamanan yang berlaku.",
    tags: ["Security", "Hardening", "Compliance"],
    category: "Run",
  },
  {
    icon: "refresh",
    title: "Konsultasi Teknologi",
    description:
      "Pilih teknologi yang sesuai, rapikan struktur aplikasi, dan susun rencana pengembangan mengikuti anggaran dan target bisnis.",
    tags: ["Arsitektur", "Audit Teknis", "Roadmap"],
    category: "Run",
  },
];

const plans = [
  {
    name: "Landing Page",
    audience: "Untuk promosi dan penjualan",
    price: "Rp100.000 – Rp200.000",
    price_note: "/proyek",
    features: ["1 halaman fokus", "CTA WhatsApp", "Responsif", "SEO dasar", "Copywriting"],
    highlighted: false,
    cta_label: "Lihat paket Landing Page",
  },
  {
    name: "Company Profile",
    audience: "Untuk membangun kepercayaan",
    price: "Rp250.000 – Rp650.000",
    price_note: "/proyek",
    features: ["4–6 halaman", "Panel admin/CMS", "Blog & artikel", "Integrasi WhatsApp", "SEO on-page"],
    highlighted: false,
    cta_label: "Lihat paket Company Profile",
  },
  {
    name: "Sistem Internal",
    audience: "Untuk mengelola operasional",
    price: "Rp700.000 – Rp1.500.000",
    price_note: "/proyek",
    features: ["Dashboard", "Database", "Multi-user", "Laporan", "Integrasi API"],
    highlighted: false,
    cta_label: "Lihat paket Sistem Internal",
  },
  {
    name: "Custom",
    audience: "Untuk bisnis besar dan kebutuhan khusus",
    price: "Custom",
    price_note: "sesuai ruang lingkup",
    features: ["Kebutuhan khusus", "Prioritas pengerjaan", "Kontrak & SLA", "Pemeliharaan", "Konsultasi langsung"],
    highlighted: false,
    cta_label: "Lihat paket Custom",
  },
];

const posts = [
  {
    slug: "memilih-teknologi-website-bisnis",
    title: "Cara memilih teknologi yang tepat untuk website bisnis",
    excerpt:
      "Bandingkan CMS, framework, dan hosting berdasarkan kebutuhan, bukan tren.",
    category: "Website, Pemrograman",
    cover: "code",
    published_at: "2026-11-18",
    body: `Banyak bisnis memilih teknologi karena sedang populer. Akibatnya biaya perawatan bisa membengkak. Cara yang lebih aman adalah mulai dari kebutuhan: siapa yang mengelola konten, seberapa sering konten berubah, dan fitur apa yang harus jalan sejak hari pertama.

Untuk company profile yang jarang berubah, CMS ringan atau situs statis sudah cukup. Untuk toko online, Anda butuh keranjang, pembayaran, dan manajemen stok. Untuk dashboard internal, framework seperti Next.js atau Laravel memberi ruang tumbuh yang lebih luas.

Biaya jangka panjang sering terlewat. Tanyakan siapa yang merawat situs setelah rilis, bagaimana backup dilakukan, dan apakah tim Anda bisa mengubah konten sendiri. Teknologi yang baik adalah yang bisa dirawat oleh tim Anda.

Jangan lupa kecepatan dan SEO. Pilih hosting yang dekat dengan pengguna, aktifkan kompresi dan cache, lalu pastikan struktur halaman mudah dibaca mesin pencari. Tren berubah, kebutuhan bisnis lebih stabil.`,
  },
  {
    slug: "checklist-sebelum-merilis-aplikasi-mobile",
    title: "Daftar periksa sebelum merilis aplikasi mobile",
    excerpt:
      "Dari pengujian perangkat sampai kelengkapan toko aplikasi, ini yang perlu siap.",
    category: "Mobile, Rilis",
    cover: "phone",
    published_at: "2026-11-04",
    body: `Sebelum rilis pertama, siapkan daftar periksa dan jalankan berurutan.

Uji di perangkat nyata, bukan hanya emulator. Coba layar kecil, koneksi lambat, dan mode gelap. Periksa alur yang paling sering dipakai: masuk, mencari, dan menyelesaikan transaksi.

Lengkapi materi toko aplikasi: ikon, tangkapan layar, deskripsi, kebijakan privasi, dan alamat dukungan. Banyak rilis tertunda karena dokumen ini belum siap.

Siapkan juga rencana setelah rilis. Pasang pelaporan crash, pantau ulasan pengguna, dan sediakan kanal bantuan. Rilis adalah awal dari siklus perbaikan.`,
  },
  {
    slug: "website-cepat-membantu-penjualan",
    title: "Mengapa website yang cepat membantu penjualan",
    excerpt:
      "Kecepatan memuat halaman memengaruhi pengunjung dan peringkat pencarian.",
    category: "Infrastruktur, Cloud",
    cover: "cloud",
    published_at: "2026-10-21",
    body: `Setiap detik tambahan waktu muat membuat sebagian pengunjung pergi. Di halaman produk, selisih satu detik bisa terasa pada jumlah orang yang menyelesaikan pembelian.

Kecepatan dipengaruhi ukuran gambar, jumlah skrip, kualitas hosting, dan jarak server ke pengguna. Perbaikan termurah biasanya ada di gambar dan font yang belum dikompres.

Ukur dulu, jangan mengandalkan perasaan. Catat waktu muat sebelum perubahan, perbaiki satu hal, lalu ukur lagi. Fokus ke halaman yang paling penting bagi bisnis Anda.

Hosting juga berperan besar. Server yang dekat dengan pengguna, CDN untuk aset statis, dan cache yang benar bisa memotong waktu muat tanpa mengubah desain.`,
  },
  {
    slug: "panel-admin-yang-mudah-dipakai",
    title: "Membuat panel admin yang benar-benar dipakai tim",
    excerpt:
      "Fitur lengkap tidak berguna kalau tim Anda memilih mengirim file lewat chat.",
    category: "Produk, Desain",
    cover: "layers",
    published_at: "2026-10-09",
    body: `Panel admin yang baik bukan yang menunya paling banyak. Yang penting adalah pekerjaan harian bisa selesai dalam beberapa klik.

Mulai dari tugas yang paling sering dilakukan. Kalau tim hanya perlu mengganti teks dan menambah produk, jangan paksa mereka memahami struktur database atau istilah teknis.

Beri umpan balik yang jelas setiap kali ada perubahan, dan sediakan pratinjau sebelum terbit. Kesalahan yang sering terjadi adalah tidak adanya cara membatalkan tindakan.

Setelah rilis, dampingi tim saat pertama kali memakai. Catat bagian yang membuat mereka bertanya, lalu perbaiki. Panel admin ikut berkembang bersama situsnya.`,
  },
];

const faqs = [
  {
    question: "Berapa lama pengerjaan sebuah proyek?",
    answer:
      "Tergantung ukurannya. Landing page bisa selesai dalam beberapa hari. Sistem dengan fitur khusus butuh jadwal sendiri, kami susun setelah diskusi awal.",
  },
  {
    question: "Apakah domain dan hosting sudah termasuk dalam biaya?",
    answer:
      "Tergantung paket. Rincian domain, hosting, dan biaya tahunan kami tulis di penawaran sebelum Anda setuju.",
  },
  {
    question: "Bisakah saya memperbarui konten situs tanpa menulis kode?",
    answer:
      "Bisa. Kami siapkan panel admin supaya Anda bisa mengubah teks, gambar, dan produk tanpa menyentuh kode.",
  },
  {
    question: "Apakah tersedia masa revisi setelah situs selesai dikerjakan?",
    answer:
      "Ada. Jumlah putaran revisi disepakati di penawaran, dan perbaikan bug dalam ruang lingkup mendapat garansi sesuai periode yang tertulis.",
  },
  {
    question: "Apakah situs tetap nyaman dibuka di ponsel dan tablet?",
    answer: "Ya. Semua halaman dirancang responsif dan diuji di berbagai ukuran layar.",
  },
  {
    question: "Bagaimana skema pembayaran proyeknya?",
    answer:
      "Pembayaran dibagi per tahap pekerjaan dan disepakati tertulis sebelum proyek dimulai.",
  },
  {
    question: "Bisakah tampilan disesuaikan dengan identitas brand kami?",
    answer: "Bisa. Warna, logo, huruf, dan gaya visual mengikuti panduan brand Anda.",
  },
  {
    question: "Apakah situs tetap bisa dirawat setelah tayang?",
    answer:
      "Ada. Kami menyediakan paket pemeliharaan untuk pembaruan, backup, pemantauan keamanan, dan perbaikan bug.",
  },
];

const client = new Client({
  connectionString:
    process.env.DATABASE_URL || "postgresql://postgres@127.0.0.1:5433/growtech",
});

try {
  await client.connect();
  await client.query("begin");
  await client.query("truncate services, plans, posts, faqs restart identity");

  for (const [index, item] of services.entries()) {
    await client.query(
      "insert into services (icon, title, description, tags, category, sort_order) values ($1,$2,$3,$4,$5,$6)",
      [item.icon, item.title, item.description, item.tags, item.category, index]
    );
  }

  for (const [index, item] of plans.entries()) {
    await client.query(
      `insert into plans (name, audience, price, price_note, features, highlighted, cta_label, sort_order)
       values ($1,$2,$3,$4,$5,$6,$7,$8)`,
      [
        item.name,
        item.audience,
        item.price,
        item.price_note,
        item.features,
        item.highlighted,
        item.cta_label,
        index,
      ]
    );
  }

  for (const post of posts) {
    await client.query(
      `insert into posts (slug, title, excerpt, body, category, cover, published_at)
       values ($1,$2,$3,$4,$5,$6,$7)`,
      [
        post.slug,
        post.title,
        post.excerpt,
        post.body,
        post.category,
        post.cover,
        post.published_at,
      ]
    );
  }

  for (const [index, item] of faqs.entries()) {
    await client.query(
      "insert into faqs (question, answer, sort_order) values ($1,$2,$3)",
      [item.question, item.answer, index]
    );
  }

  await client.query("commit");
  console.log(
    `✓ seed selesai: ${services.length} layanan, ${plans.length} paket, ${posts.length} artikel, ${faqs.length} FAQ`
  );
} catch (error) {
  await client.query("rollback").catch(() => {});
  console.error("✗ seed gagal:", error.message);
  process.exitCode = 1;
} finally {
  await client.end().catch(() => {});
}
