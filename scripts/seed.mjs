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
      "Company profile, landing page, toko online, hingga dashboard admin. Responsif di semua layar dan disiapkan untuk SEO sejak awal.",
    tags: ["Next.js", "Laravel", "CMS"],
    category: "Build",
  },
  {
    icon: "phone",
    title: "Aplikasi Mobile",
    description:
      "Aplikasi Android dan iOS dengan alur yang jelas, terhubung ke API dan database Anda, siap dipublikasikan ke toko aplikasi.",
    tags: ["Android", "iOS", "Flutter"],
    category: "Build",
  },
  {
    icon: "film",
    title: "Video Company Profile",
    description:
      "Video profil perusahaan dengan naskah, storyboard, produksi, dan motion graphics. Cocok untuk pitch, pameran, dan kanal sosial.",
    tags: ["Video", "Company Profile", "Motion"],
    category: "Build",
  },
  {
    icon: "rocket",
    title: "Landing Page Sprint",
    description:
      "Satu halaman fokus konversi yang siap dalam 5–7 hari. Riset kata kunci, copy persuasif, dan desain yang mengonversi pengunjung jadi prospek.",
    tags: ["Landing Page", "Copywriting", "CRO"],
    category: "Build",
  },
  {
    icon: "dashboard",
    title: "Dashboard Internal",
    description:
      "Laporan penjualan, stok, dan KPI tim dalam satu layar. Visualisasi data real-time yang membantu keputusan lebih cepat dan akurat.",
    tags: ["Dashboard", "Reporting", "Visualisasi"],
    category: "Build",
  },
  {
    icon: "zap",
    title: "MVP Aplikasi",
    description:
      "Bangun produk minimum yang bisa divalidasi dalam 4–6 minggu. Satu alur inti yang berfungsi penuh, siap diuji ke pasar.",
    tags: ["MVP", "Validasi", "Startup"],
    category: "Build",
  },
  // ── Grow ──
  {
    icon: "trend",
    title: "SEO & Content",
    description:
      "Riset kata kunci, optimasi teknis, dan produksi artikel yang membuat situs Anda muncul di halaman pertama pencarian.",
    tags: ["SEO", "Konten", "Analitik"],
    category: "Grow",
  },
  {
    icon: "card",
    title: "Integrasi Pembayaran & WhatsApp",
    description:
      "Pasang gateway pembayaran, otomatisasi WhatsApp, dan sinkronisasi pesanan. Sistem yang menghemat waktu tim Anda setiap hari.",
    tags: ["Payment Gateway", "WhatsApp API", "Otomasi"],
    category: "Grow",
  },
  {
    icon: "palette",
    title: "UI/UX Audit",
    description:
      "Evaluasi menyeluruh antarmuka produk Anda dengan rekomendasi prioritas. Bisa dikonversi jadi kredit proyek pengembangan.",
    tags: ["Audit", "UX Research", "Desain"],
    category: "Grow",
  },
  {
    icon: "bot",
    title: "Otomasi & AI",
    description:
      "Chatbot WhatsApp, ringkasan dokumen otomatis, dan alur kerja internal yang ditenagai AI. Kurangi pekerjaan repetitif tim Anda.",
    tags: ["AI", "Chatbot", "Otomasi"],
    category: "Grow",
  },
  {
    icon: "chart",
    title: "Data & Analytics",
    description:
      "Dashboard KPI, pelacakan konversi, dan laporan bulanan yang membaca perilaku pengguna. Data yang mendorong keputusan tepat.",
    tags: ["Analytics", "KPI", "Laporan"],
    category: "Grow",
  },
  // ── Run ──
  {
    icon: "cloud",
    title: "Cloud & Infrastruktur",
    description:
      "Setup hosting, domain, SSL, backup, dan monitoring. Kami memindahkan dan mengamankan sistem Anda tanpa membuat layanan berhenti.",
    tags: ["VPS", "CI/CD", "Backup"],
    category: "Run",
  },
  {
    icon: "wrench",
    title: "Pemeliharaan & Monitoring",
    description:
      "Paket bulanan untuk update, backup berkala, cek keamanan, dan laporan kesehatan sistem. Tenang setelah rilis, tanpa kejutan.",
    tags: ["Maintenance", "Monitoring", "Support"],
    category: "Run",
  },
  {
    icon: "shield",
    title: "Keamanan & Kepatuhan",
    description:
      "Audit akses, hardening server, dan kebijakan perlindungan data. Pastikan sistem Anda memenuhi standar keamanan dan regulasi.",
    tags: ["Security", "Hardening", "Compliance"],
    category: "Run",
  },
  {
    icon: "refresh",
    title: "Konsultasi Teknologi",
    description:
      "Pilih teknologi yang tepat, rapikan arsitektur, dan susun rencana pengembangan yang sesuai anggaran dan target bisnis Anda.",
    tags: ["Arsitektur", "Audit Teknis", "Roadmap"],
    category: "Run",
  },
];

const plans = [
  {
    name: "Starter",
    audience: "Landing page dan company profile",
    price: "Rp 3,5 jt",
    price_note: "mulai dari",
    features: ["Hingga 5 halaman", "Desain responsif", "Domain dan SSL", "1 kali revisi besar"],
    highlighted: false,
    cta_label: "Pilih Starter",
  },
  {
    name: "Pro",
    audience: "Website dinamis dengan panel admin",
    price: "Rp 9 jt",
    price_note: "mulai dari",
    features: [
      "Panel admin dan CMS",
      "Optimasi SEO dasar",
      "Integrasi formulir dan WhatsApp",
      "Pemeliharaan 3 bulan",
    ],
    highlighted: true,
    cta_label: "Pilih Pro",
  },
  {
    name: "Bisnis",
    audience: "Toko online dan aplikasi mobile",
    price: "Rp 25 jt",
    price_note: "mulai dari",
    features: [
      "Pembayaran online",
      "Aplikasi Android atau iOS",
      "Integrasi API dan database",
      "Dukungan prioritas",
    ],
    highlighted: false,
    cta_label: "Pilih Bisnis",
  },
  {
    name: "Kustom",
    audience: "Sistem skala besar",
    price: "Hubungi kami",
    price_note: "",
    features: [
      "Arsitektur khusus",
      "Tim khusus proyek",
      "Perjanjian layanan tertulis",
      "Pemeliharaan berkelanjutan",
    ],
    highlighted: false,
    cta_label: "Minta Penawaran",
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
    body: `Banyak bisnis memilih teknologi karena sedang populer, lalu menyesal ketika biaya perawatan membengkak. Cara yang lebih aman adalah mulai dari kebutuhan: siapa yang akan mengelola konten, seberapa sering konten berubah, dan fitur apa yang harus berjalan sejak hari pertama.

Untuk company profile yang jarang berubah, CMS ringan atau situs statis sudah lebih dari cukup. Untuk toko online, Anda butuh keranjang, pembayaran, dan manajemen stok yang rapi. Untuk dashboard internal, framework penuh seperti Next.js atau Laravel memberi ruang tumbuh yang lebih luas.

Hal yang sering terlewat adalah biaya jangka panjang. Tanyakan siapa yang akan merawat situs setelah rilis, bagaimana cara backup, dan apakah tim Anda bisa mengubah konten tanpa bantuan developer. Teknologi terbaik adalah yang bisa dirawat oleh tim Anda sendiri.

Terakhir, jangan lupa kecepatan dan SEO. Pilih hosting yang dekat dengan pengguna, aktifkan kompresi dan cache, serta pastikan struktur halaman mudah dibaca mesin pencari. Tren bisa berubah, kebutuhan bisnis jauh lebih stabil.`,
  },
  {
    slug: "checklist-sebelum-merilis-aplikasi-mobile",
    title: "Daftar periksa sebelum merilis aplikasi mobile",
    excerpt:
      "Dari pengujian perangkat sampai kelengkapan toko aplikasi, ini yang perlu siap.",
    category: "Mobile, Rilis",
    cover: "phone",
    published_at: "2026-11-04",
    body: `Rilis pertama selalu terasa menegangkan. Supaya tidak ada kejutan, siapkan daftar periksa sederhana dan jalankan berurutan.

Mulai dari pengujian di perangkat nyata, bukan hanya emulator. Uji layar kecil, koneksi lambat, dan mode gelap. Periksa juga alur yang paling sering dipakai: masuk, mencari, dan menyelesaikan transaksi.

Lalu lengkapi materi toko aplikasi: ikon, tangkapan layar, deskripsi, kebijakan privasi, dan alamat dukungan. Banyak rilis tertunda hanya karena dokumen ini belum siap.

Siapkan juga rencana pemantauan setelah rilis. Pasang pelaporan crash, pantau ulasan pengguna, dan sediakan kanal bantuan. Rilis bukan garis akhir, melainkan awal dari siklus perbaikan.`,
  },
  {
    slug: "website-cepat-membantu-penjualan",
    title: "Mengapa website yang cepat membantu penjualan",
    excerpt:
      "Kecepatan memuat halaman memengaruhi pengunjung dan peringkat pencarian.",
    category: "Infrastruktur, Cloud",
    cover: "cloud",
    published_at: "2026-10-21",
    body: `Setiap detik tambahan waktu muat membuat sebagian pengunjung pergi. Di halaman produk, perbedaan satu detik bisa terasa langsung pada jumlah orang yang menyelesaikan pembelian.

Kecepatan dipengaruhi banyak hal: ukuran gambar, jumlah skrip, kualitas hosting, dan jarak server ke pengguna. Perbaikan paling murah biasanya ada di gambar dan font yang tidak dikompresi.

Gunakan pengukuran, bukan perasaan. Catat waktu muat sebelum perubahan, perbaiki satu hal, lalu ukur lagi. Fokus pada halaman yang paling penting bagi bisnis Anda, bukan seluruh situs sekaligus.

Hosting yang tepat juga berperan besar. Server yang dekat dengan pengguna, CDN untuk aset statis, dan cache yang benar bisa memotong waktu muat secara signifikan tanpa mengubah desain.`,
  },
  {
    slug: "panel-admin-yang-mudah-dipakai",
    title: "Membuat panel admin yang benar-benar dipakai tim",
    excerpt:
      "Fitur lengkap tidak berguna kalau tim Anda memilih mengirim file lewat chat.",
    category: "Produk, Desain",
    cover: "layers",
    published_at: "2026-10-09",
    body: `Panel admin yang baik bukan yang punya paling banyak menu, melainkan yang membuat pekerjaan harian selesai dalam beberapa klik.

Mulai dari tugas yang paling sering dilakukan. Kalau tim hanya perlu mengganti teks dan menambah produk, jangan paksa mereka memahami struktur database atau istilah teknis.

Beri umpan balik yang jelas setiap kali ada perubahan, dan sediakan pratinjau sebelum terbit. Kesalahan paling umum di panel admin adalah tidak adanya cara membatalkan tindakan.

Setelah rilis, dampingi tim saat pertama kali memakai. Catat bagian yang membuat mereka bertanya, lalu perbaiki. Panel admin adalah produk yang terus berkembang, sama seperti situsnya.`,
  },
];

const faqs = [
  {
    question: "Berapa lama pengerjaan sebuah proyek?",
    answer:
      "Tergantung cakupan. Landing page biasanya selesai dalam hitungan minggu, sedangkan sistem dengan fitur khusus membutuhkan jadwal yang kami susun bersama setelah tahap discovery.",
  },
  {
    question: "Apakah saya bisa mengelola kontennya sendiri?",
    answer:
      "Bisa. Kami menyiapkan panel admin agar Anda dapat mengubah teks, gambar, dan produk tanpa menyentuh kode.",
  },
  {
    question: "Apakah ada dukungan setelah rilis?",
    answer:
      "Ada. Kami menyediakan paket pemeliharaan untuk pembaruan, backup, pemantauan keamanan, dan perbaikan bug.",
  },
  {
    question: "Apakah harga sudah termasuk domain dan hosting?",
    answer:
      "Tergantung paket. Rincian domain, hosting, dan biaya tahunan kami tuliskan di penawaran sebelum Anda setuju.",
  },
  {
    question: "Apakah website akan tampil baik di HP dan tablet?",
    answer: "Ya. Semua halaman dirancang responsif dan diuji di berbagai ukuran layar.",
  },
  {
    question: "Apakah desain bisa disesuaikan dengan brand saya?",
    answer: "Bisa. Warna, logo, huruf, dan gaya visual mengikuti panduan brand Anda.",
  },
  {
    question: "Bagaimana sistem pembayarannya?",
    answer:
      "Pembayaran dibagi per tahap pekerjaan dan disepakati tertulis sebelum proyek dimulai.",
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
