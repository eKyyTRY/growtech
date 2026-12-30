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
    slug: "landing-page",
    name: "Landing Page",
    category: "project",
    audience: "Untuk promosi dan penjualan",
    price: "Rp100.000 – Rp200.000",
    price_note: "/proyek",
    features: ["1 halaman fokus", "CTA WhatsApp", "Responsif", "SEO dasar", "Copywriting"],
    highlighted: false,
    cta_label: "Lihat paket Landing Page",
  },
  {
    slug: "company-profile",
    name: "Company Profile",
    category: "project",
    audience: "Untuk membangun kepercayaan",
    price: "Rp250.000 – Rp650.000",
    price_note: "/proyek",
    features: ["4–6 halaman", "Panel admin/CMS", "Blog & artikel", "Integrasi WhatsApp", "SEO on-page"],
    highlighted: false,
    cta_label: "Lihat paket Company Profile",
  },
  {
    slug: "sistem-internal",
    name: "Sistem Internal",
    category: "project",
    audience: "Untuk mengelola operasional",
    price: "Rp700.000 – Rp1.500.000",
    price_note: "/proyek",
    features: ["Dashboard", "Database", "Multi-user", "Laporan", "Integrasi API"],
    highlighted: false,
    cta_label: "Lihat paket Sistem Internal",
  },
  {
    slug: "custom",
    name: "Custom",
    category: "project",
    audience: "Untuk bisnis besar dan kebutuhan khusus",
    price: "Custom",
    price_note: "sesuai ruang lingkup",
    features: ["Kebutuhan khusus", "Prioritas pengerjaan", "Kontrak & SLA", "Pemeliharaan", "Konsultasi langsung"],
    highlighted: false,
    cta_label: "Lihat paket Custom",
  },
  {
    slug: "maintenance-dasar",
    name: "Maintenance Dasar",
    category: "maintenance",
    audience: "Untuk website yang jarang berubah",
    price: "Rp300.000",
    price_note: "/bulan",
    features: ["Update keamanan", "Backup mingguan", "Cek uptime bulanan", "Perbaikan bug minor", "Laporan bulanan"],
    highlighted: false,
    cta_label: "Pilih Maintenance Dasar",
  },
  {
    slug: "maintenance-bisnis",
    name: "Maintenance Bisnis",
    category: "maintenance",
    audience: "Untuk website dan toko online aktif",
    price: "Rp750.000",
    price_note: "/bulan",
    features: ["Update keamanan", "Backup harian", "Monitoring uptime", "Perbaikan bug prioritas", "Update konten terbatas", "Laporan bulanan"],
    highlighted: true,
    cta_label: "Pilih Maintenance Bisnis",
  },
  {
    slug: "maintenance-prioritas",
    name: "Maintenance Prioritas",
    category: "maintenance",
    audience: "Untuk sistem dan bisnis dengan trafik tinggi",
    price: "Rp1.500.000",
    price_note: "/bulan",
    features: ["Semua di paket Bisnis", "Respon lebih cepat di jam kerja", "Optimasi performa berkala", "Penguatan keamanan", "Konsultasi teknologi bulanan", "Prioritas pengerjaan perubahan"],
    highlighted: false,
    cta_label: "Pilih Maintenance Prioritas",
  },
];

const projects = [
  {
    slug: "pantauduit",
    title: "PantauDuit",
    client: "PantauDuit",
    category: "Keuangan pribadi",
    year: "2026",
    summary:
      "Catat pemasukan, pengeluaran, dan transfer. Pantau dompet, aset, tabungan, dan portofolio saham IDX dari satu dashboard.",
    problem:
      "Pencatatan keuangan pribadi sering tercecer di beberapa aplikasi dan buku catatan. Sulit melihat posisi total dompet, aset, tabungan, dan portofolio saham dalam satu tampilan.",
    solution:
      "Dashboard keuangan pribadi yang mencatat pemasukan, pengeluaran, dan transfer, lalu merangkum dompet, aset, tabungan, serta portofolio saham IDX. Ada mode privasi agar nominal bisa disembunyikan saat layar dibuka di tempat umum.",
    result:
      "Pengguna bisa melihat posisi keuangan menyeluruh dari satu dashboard dan mencatat transaksi harian tanpa berpindah aplikasi.",
    services: ["Pengembangan Website", "MVP Aplikasi", "Data & Analytics"],
    stack: ["Next.js", "Supabase", "PostgreSQL"],
    cover: "",
    logo: "/products/pantauduit-logo.png",
    url: "https://pantauduit.web.id",
    published_at: "2026-11-10",
  },
  {
    slug: "kzstore",
    title: "KZStore",
    client: "KZStore",
    category: "Top-up game & voucher",
    year: "2026",
    summary:
      "Toko top-up game dan voucher digital dengan checkout otomatis, pembayaran QRIS dan e-wallet, serta pesanan yang diproses langsung ke provider.",
    problem:
      "Pesanan top-up game dan voucher masuk lewat chat, lalu diproses manual satu per satu. Saat ramai, pesanan mudah terlewat dan pelanggan harus menunggu konfirmasi.",
    solution:
      "Toko online dengan katalog produk, checkout otomatis, pembayaran QRIS dan e-wallet, serta penerusan pesanan langsung ke provider. Status pesanan bisa dipantau pelanggan setelah pembayaran.",
    result:
      "Pelanggan bisa menyelesaikan pembelian sendiri tanpa menunggu balasan admin, dan pesanan tercatat rapi di sistem.",
    services: ["Pengembangan Website", "Integrasi Pembayaran & WhatsApp"],
    stack: ["Next.js", "Express", "PostgreSQL"],
    cover: "",
    logo: "/products/kzstore-logo.png",
    url: "https://kzstoreid.com",
    published_at: "2026-10-02",
  },
  {
    slug: "posyanduone",
    title: "PosyanduOne",
    client: "PosyanduOne",
    category: "Kesehatan ibu & anak",
    year: "2026",
    summary:
      "Rekam kesehatan digital untuk kader dan Puskesmas, dengan portal mandiri untuk orang tua, grafik pertumbuhan WHO, dan pengingat jadwal Posyandu.",
    problem:
      "Pencatatan tumbuh kembang anak di Posyandu masih banyak memakai buku dan formulir kertas. Rekap ke Puskesmas memakan waktu, dan orang tua sulit memantau riwayat kunjungan anak.",
    solution:
      "Aplikasi web untuk kader dan Puskesmas mencatat data balita, imunisasi, dan pengukuran pertumbuhan dengan grafik standar WHO. Orang tua mendapat portal mandiri untuk melihat riwayat dan pengingat jadwal Posyandu.",
    result:
      "Data kunjungan tersimpan digital dan mudah direkap, sementara orang tua bisa memantau perkembangan anak tanpa harus menunggu buku catatan dibawa pulang.",
    services: ["Pengembangan Website", "Sistem Internal", "UI/UX Audit"],
    stack: ["Laravel", "Filament", "MySQL"],
    cover: "",
    logo: "/products/posyanduone-logo.png",
    url: "https://posyanduone.web.id",
    published_at: "2026-08-19",
  },
];

const careers = [
  {
    slug: "frontend-developer",
    title: "Frontend Developer",
    type: "Full-time",
    location: "Remote / Indonesia",
    summary: "Membangun antarmuka website dan aplikasi yang cepat, rapi, dan nyaman dipakai di HP maupun desktop.",
    description:
      "Anda akan bekerja bersama tim desain dan backend untuk mengubah kebutuhan klien menjadi halaman yang rapi dan mudah dipakai.\n\nKami memperhatikan kecepatan halaman, aksesibilitas, dan kerapian kode. Anda terbiasa menguji tampilan di layar kecil dan besar sebelum pekerjaan diserahkan.",
    requirements: [
      "Menguasai HTML, CSS, dan JavaScript modern",
      "Terbiasa dengan React atau Next.js dan TypeScript",
      "Paham dasar aksesibilitas dan tampilan responsif",
      "Bisa berkomunikasi jelas lewat tulisan di dalam tim",
      "Portofolio atau kode contoh yang bisa dibaca",
    ],
    is_open: true,
    sort_order: 0,
  },
  {
    slug: "ui-ux-designer",
    title: "UI/UX Designer",
    type: "Part-time",
    location: "Remote / Indonesia",
    summary: "Merancang alur dan tampilan yang membantu pengguna menyelesaikan tugasnya tanpa bingung.",
    description:
      "Anda akan membuat wireframe, purwarupa, dan panduan visual untuk proyek website maupun aplikasi. Pekerjaan ini dekat dengan pengembangan, jadi rancangan Anda perlu mempertimbangkan kemudahan implementasi.\n\nKami menggunakan sistem desain yang konsisten dan mengutamakan kejelasan di layar kecil.",
    requirements: [
      "Terbiasa membuat wireframe dan purwarupa di Figma",
      "Memahami prinsip hierarki, tipografi, dan kontras",
      "Bisa menjelaskan alasan desain kepada tim dan klien",
      "Teliti pada detail dan konsistensi komponen",
    ],
    is_open: true,
    sort_order: 1,
  },
  {
    slug: "writer-content-strategist",
    title: "Content Writer (Magang)",
    type: "Magang",
    location: "Remote / Indonesia",
    summary: "Menulis artikel dan materi halaman yang jelas, membantu, dan mudah dipahami calon klien.",
    description:
      "Anda akan membantu riset topik, menulis draf artikel, dan merapikan teks halaman layanan. Kami tidak mengejar kata kunci berlebihan; yang kami utamakan adalah tulisan yang menjawab pertanyaan pembaca dengan jujur.\n\nKami sediakan bimbingan dan umpan balik langsung dari tim.",
    requirements: [
      "Suka menulis dan mau menerima revisi",
      "Mampu menyusun tulisan yang runtut dalam bahasa Indonesia",
      "Bisa bekerja mandiri dengan tenggat mingguan",
      "Terbuka belajar dasar SEO untuk penulisan",
    ],
    is_open: true,
    sort_order: 2,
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
  {
    question: "Kapan proyek bisa mulai dikerjakan?",
    answer:
      "Setelah diskusi awal dan penawaran disetujui, kami kirim jadwal mulai. Untuk proyek kecil biasanya bisa langsung masuk antrean tim.",
  },
  {
    question: "Apa yang terjadi kalau ada perubahan di tengah pengerjaan?",
    answer:
      "Perubahan yang mengubah ruang lingkup akan dibahas dulu, termasuk dampak waktu dan biayanya. Perubahan kecil yang masih dalam cakupan bisa langsung dikerjakan.",
  },
  {
    question: "Apakah GrowTech bisa bekerja dengan tim internal kami?",
    answer:
      "Bisa. Kami sering bekerja bersama tim internal, memakai alur dan standar yang sudah ada, dengan satu titik kontak agar komunikasi tetap jelas.",
  },
  {
    question: "Apakah ada biaya berlangganan untuk aplikasi atau sistem?",
    answer:
      "Biaya bulanan atau tahunan untuk server, domain, dan layanan pihak ketiga ditulis di penawaran. Anda bisa menyediakan sendiri atau kami bantu kelola.",
  },
  {
    question: "Bagaimana keamanan situs dan data kami dijaga?",
    answer:
      "Kami menerapkan pembaruan berkala, kontrol akses, validasi input, backup, dan pengamanan server. Kebutuhan keamanan khusus dibahas di penawaran.",
  },
];

const testimonials = [
  {
    quote:
      "Awalnya cuma mau bikin landing page buat promo, tapi tim GrowTech ikut bantu rapihin alur order. Sekarang pesanan masuknya lebih rapi dan admin nggak perlu catat manual lagi.",
    name: "Rizky Pratama",
    role: "Owner Kopi Senja",
    initials: "RP",
  },
  {
    quote:
      "Dashboard internal kami jadi tepat waktu, dan yang paling ngebantu tuh laporan progres tiap minggu yang jelas. Pas serah terima, dokumentasinya juga lengkap banget.",
    name: "Dinda Maharani",
    role: "Manajer Operasional Aruna Studio",
    initials: "DM",
  },
  {
    quote:
      "Domain, server, sampai aplikasi diurus satu tim, jadi nggak ribet pindah-pindah vendor. Komunikasinya cepet dan kalau ada yang perlu dibenerin langsung ditangani.",
    name: "Bagas Nugroho",
    role: "Pendiri Nara Jasa",
    initials: "BN",
  },
];

function normalizeDatabaseUrl(value) {
  try {
    const url = new URL(value);
    url.searchParams.delete("channel_binding");
    return url.toString();
  } catch {
    return value;
  }
}

const connectionString = normalizeDatabaseUrl(
  process.env.DATABASE_URL || "postgresql://postgres@127.0.0.1:5433/growtech"
);

// `pg` mendahulukan env PG* di atas connection string. Saat memakai database
// eksternal, PGPORT dari .env.local tidak boleh menimpa port URL.
try {
  const host = new URL(connectionString).hostname;
  if (host !== "127.0.0.1" && host !== "localhost" && host !== "::1") {
    delete process.env.PGPORT;
    delete process.env.PGHOST;
    delete process.env.PGUSER;
    delete process.env.PGPASSWORD;
    delete process.env.PGDATABASE;
  }
} catch {}

const client = new Client({ connectionString });

try {
  await client.connect();
  await client.query("begin");
  await client.query(
    "truncate services, plans, posts, faqs, projects, careers, testimonials restart identity"
  );

  for (const [index, item] of services.entries()) {
    await client.query(
      "insert into services (icon, title, description, tags, category, sort_order) values ($1,$2,$3,$4,$5,$6)",
      [item.icon, item.title, item.description, item.tags, item.category, index]
    );
  }

  for (const [index, item] of plans.entries()) {
    await client.query(
      `insert into plans (slug, name, category, audience, price, price_note, features, highlighted, cta_label, sort_order)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)`,
      [
        item.slug,
        item.name,
        item.category,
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

  for (const [index, item] of projects.entries()) {
    await client.query(
      `insert into projects
         (slug, title, client, category, summary, problem, solution, result, services, stack, cover, logo, url, year, published_at, sort_order)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16)`,
      [
        item.slug,
        item.title,
        item.client,
        item.category,
        item.summary,
        item.problem,
        item.solution,
        item.result,
        item.services,
        item.stack,
        item.cover,
        item.logo,
        item.url,
        item.year,
        item.published_at,
        index,
      ]
    );
  }

  for (const [index, item] of careers.entries()) {
    await client.query(
      `insert into careers (slug, title, type, location, summary, description, requirements, is_open, sort_order)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
      [
        item.slug,
        item.title,
        item.type,
        item.location,
        item.summary,
        item.description,
        item.requirements,
        item.is_open,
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

  for (const [index, item] of testimonials.entries()) {
    await client.query(
      "insert into testimonials (quote, name, role, initials, sort_order) values ($1,$2,$3,$4,$5)",
      [item.quote, item.name, item.role, item.initials, index]
    );
  }

  await client.query("commit");
  console.log(
    `✓ seed selesai: ${services.length} layanan, ${plans.length} paket, ${posts.length} artikel, ${faqs.length} FAQ, ${projects.length} proyek, ${careers.length} lowongan, ${testimonials.length} testimoni`
  );
} catch (error) {
  await client.query("rollback").catch(() => {});
  console.error("✗ seed gagal:", error.message);
  process.exitCode = 1;
} finally {
  await client.end().catch(() => {});
}
