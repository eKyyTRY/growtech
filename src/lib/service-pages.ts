export type ServicePhase = { title: string; desc: string };
export type ServiceOption = {
  category: string;
  title: string;
  desc: string;
  features: string[];
  duration: string;
};
export type ServiceSpec = { title: string; desc: string };
export type ServiceStandard = { title: string; desc: string };

export type ServicePageData = {
  slug: string;
  name: string;
  icon: string;
  eyebrow: string;
  badge: string;
  titleLead: string;
  titleAccent: string;
  titleTail: string;
  description: string;
  meta: string[];
  specs: ServiceSpec[];
  ecosystem: string[];
  phases: ServicePhase[];
  options: ServiceOption[];
  standards: ServiceStandard[];
  cta: {
    titleLead: string;
    titleMuted: string;
    desc: string;
    aside: string;
  };
  hero: {
    address: string;
    backLabel: string;
    frontTitle: string;
    message: string;
  };
  extra?: "app" | "video";
};

export const servicePages: ServicePageData[] = [
  {
    slug: "pengembangan-website",
    name: "Pengembangan Website",
    icon: "globe",
    eyebrow: "Layanan Website",
    badge: "Siap SEO",
    titleLead: "Website untuk",
    titleAccent: "profil bisnis, toko online,",
    titleTail: "dan sistem internal.",
    description:
      "Kami buat company profile, landing page, toko online, dan dashboard admin. Struktur dan tampilan disusun supaya mudah dirawat dan cepat diakses di HP maupun komputer.",
    meta: ["Tampil baik di HP dan komputer", "SEO dasar sudah disiapkan", "Kode dan akses diserahkan"],
    specs: [
      {
        title: "Company Profile",
        desc: "Halaman profil bisnis: layanan, portofolio, tim, dan kontak.",
      },
      {
        title: "Landing Page",
        desc: "Satu halaman untuk kampanye atau promosi, diarahkan ke satu tindakan.",
      },
      {
        title: "Toko Online",
        desc: "Katalog, keranjang, dan pembayaran yang tersambung ke WhatsApp atau payment gateway.",
      },
      {
        title: "Dashboard Admin",
        desc: "Panel untuk mengubah konten, memantau pesanan, dan melihat laporan.",
      },
      {
        title: "CMS & Blog",
        desc: "Tambah atau ubah artikel dan halaman sendiri lewat editor.",
      },
      {
        title: "Optimasi Performa",
        desc: "Gambar dikompres, kode dirapikan, dan skor kecepatan dicek.",
      },
    ],
    ecosystem: ["Next.js", "React", "Laravel", "PostgreSQL", "Tailwind CSS", "WordPress", "Vercel", "Cloudflare"],
    phases: [
      {
        title: "Riset & struktur",
        desc: "Kami tanyakan tujuan bisnis, audiens, dan susunan halaman sebelum desain dimulai.",
      },
      {
        title: "Desain antarmuka",
        desc: "Wireframe lalu tampilan akhir dengan komponen yang konsisten.",
      },
      {
        title: "Pengembangan",
        desc: "Kode rapi dan responsif, tersambung ke CMS atau database yang dibutuhkan.",
      },
      {
        title: "Rilis & optimasi",
        desc: "Uji di berbagai perangkat, publikasi, lalu setel kecepatan dan SEO.",
      },
    ],
    options: [
      {
        category: "Promosi",
        title: "Landing Page Fokus",
        desc: "Satu halaman untuk kampanye, iklan, atau peluncuran produk dengan alur yang jelas.",
        features: ["1 halaman fokus", "CTA WhatsApp", "Teks singkat dan jelas", "Responsif & cepat"],
        duration: "3 – 5 hari kerja",
      },
      {
        category: "Profil",
        title: "Corporate & Portfolio",
        desc: "Website profil perusahaan untuk membangun kepercayaan calon pelanggan dan mitra.",
        features: ["4 – 6 halaman", "Panel admin/CMS", "Blog & artikel", "SEO on-page"],
        duration: "1 – 2 minggu",
      },
      {
        category: "Sistem",
        title: "Toko Online & Sistem Internal",
        desc: "Aplikasi web dengan database, akun pengguna, dan alur kerja khusus bisnis Anda.",
        features: ["Database & multi-user", "Integrasi pembayaran", "Dashboard laporan", "Integrasi API"],
        duration: "3 – 6 minggu",
      },
    ],
    standards: [
      {
        title: "Halaman ringan",
        desc: "Aset dioptimasi dan kode tidak berlebihan, jadi halaman cepat dibuka.",
      },
      {
        title: "SEO teknis",
        desc: "Metadata, sitemap, struktur heading, dan kecepatan disiapkan sejak awal.",
      },
      {
        title: "Aman & terawat",
        desc: "Validasi input, HTTPS, dan pembaruan berkala untuk menutup celah umum.",
      },
      {
        title: "Serah terima jelas",
        desc: "Kode, akun, dan dokumentasi diserahkan sepenuhnya kepada Anda.",
      },
    ],
    cta: {
      titleLead: "Butuh website untuk bisnis Anda?",
      titleMuted: "Mulai dari diskusi singkat.",
      desc: "Ceritakan kebutuhan dan tujuan website Anda. Kami bantu tentukan halaman, fitur, dan perkiraan biaya.",
      aside: "Kalau kebutuhannya lebih besar, kami juga mengerjakan integrasi API, dashboard internal, dan pengembangan bertahap.",
    },
    hero: {
      address: "growtech.id/website",
      backLabel: "website aktif",
      frontTitle: "Agent",
      message: "Susun halaman, kode, dan konten yang siap tayang.",
    },
  },
  {
    slug: "aplikasi-mobile",
    name: "Aplikasi Mobile",
    icon: "phone",
    eyebrow: "Layanan Mobile",
    badge: "Android & iOS",
    titleLead: "Aplikasi Android dan iOS yang",
    titleAccent: "mudah dipakai.",
    titleTail: "",
    description:
      "Kami susun alur aplikasi sesederhana mungkin, lalu menghubungkannya ke sistem Anda. Kami juga mendampingi proses rilis ke Play Store dan App Store.",
    meta: ["Android & iOS", "Integrasi API", "Pendampingan rilis"],
    specs: [
      {
        title: "Alur fitur",
        desc: "Alur disusun dari kebiasaan pengguna dan kebutuhan bisnis, bukan asumsi.",
      },
      {
        title: "Tampilan",
        desc: "Antarmuka rapi, konsisten, dan mudah dipelajari.",
      },
      {
        title: "Integrasi API",
        desc: "Terhubung ke database, pembayaran, notifikasi, dan sistem internal Anda.",
      },
      {
        title: "Notifikasi",
        desc: "Push notification dan data terbaru tanpa membebani baterai.",
      },
      {
        title: "Rilis toko aplikasi",
        desc: "Kami dampingi publikasi ke Play Store dan App Store sampai aplikasi tersedia.",
      },
      {
        title: "Pemeliharaan",
        desc: "Perbaikan bug, pembaruan SDK, dan penambahan fitur setelah rilis.",
      },
    ],
    ecosystem: ["Flutter", "React Native", "Kotlin", "Swift", "Firebase", "REST API", "PostgreSQL", "Play Store"],
    phases: [
      {
        title: "Discovery & alur",
        desc: "Menentukan fitur inti, peran pengguna, dan alur utama sebelum desain.",
      },
      {
        title: "Desain UI/UX",
        desc: "Prototipe yang bisa Anda coba sebelum masuk ke pengembangan.",
      },
      {
        title: "Pengembangan & integrasi",
        desc: "Fitur dibangun, API disambungkan, lalu diuji di perangkat nyata.",
      },
      {
        title: "Rilis & pendampingan",
        desc: "Publikasi ke toko aplikasi, pelatihan tim, dan pemantauan setelah rilis.",
      },
    ],
    options: [
      {
        category: "Validasi",
        title: "MVP Aplikasi",
        desc: "Satu alur inti yang berfungsi penuh untuk menguji pasar dengan cepat.",
        features: ["1 alur utama", "Android & iOS", "Login dasar", "Siap uji pengguna"],
        duration: "4 – 6 minggu",
      },
      {
        category: "Operasional",
        title: "Aplikasi Bisnis",
        desc: "Aplikasi internal atau untuk mitra, dengan peran pengguna dan integrasi sistem.",
        features: ["Multi-user & peran", "Integrasi API", "Notifikasi", "Dashboard admin"],
        duration: "6 – 10 minggu",
      },
      {
        category: "Pelanggan",
        title: "Aplikasi Pelanggan",
        desc: "Aplikasi untuk pelanggan dengan transaksi, pembayaran, dan program loyalitas.",
        features: ["Katalog & transaksi", "Payment gateway", "Push notification", "Analitik penggunaan"],
        duration: "8 – 12 minggu",
      },
    ],
    standards: [
      {
        title: "Alur jelas",
        desc: "Setiap layar punya tujuan dan langkah berikutnya yang mudah dipahami.",
      },
      {
        title: "Tampilan konsisten",
        desc: "Komponen dan gaya visual seragam di semua perangkat dan ukuran layar.",
      },
      {
        title: "Ringan",
        desc: "Ukuran aplikasi terkendali dan waktu buka layar tetap cepat.",
      },
      {
        title: "Siap dikembangkan",
        desc: "Struktur kode modular supaya fitur baru mudah ditambahkan.",
      },
    ],
    cta: {
      titleLead: "Punya rencana aplikasi?",
      titleMuted: "Mulai dari diskusi alurnya.",
      desc: "Ceritakan fitur yang paling penting. Kami bantu pilih cakupan awal dan perkiraan waktu.",
      aside: "Kalau sudah ada aplikasi lama, kami bisa bantu audit, perbaikan, dan pengembangan lanjutan.",
    },
    hero: {
      address: "growtech.id/mobile",
      backLabel: "aplikasi berjalan",
      frontTitle: "Agent",
      message: "Susun alur, desain layar, dan sambungkan ke API.",
    },
    extra: "app",
  },
  {
    slug: "cloud-infrastruktur",
    name: "Cloud & Infrastruktur",
    icon: "cloud",
    eyebrow: "Layanan Cloud",
    badge: "Server & backup",
    titleLead: "Server dan domain yang",
    titleAccent: "siap dipakai,",
    titleTail: "aman, dan terpantau.",
    description:
      "Kami siapkan hosting, domain, SSL, backup, dan monitoring. Kalau Anda pindah dari server lama, kami bantu migrasi tanpa menghentikan layanan.",
    meta: ["Setup & migrasi", "Backup terjadwal", "Monitoring berkala"],
    specs: [
      {
        title: "Hosting & publikasi",
        desc: "Pemilihan server dan proses publikasi yang sesuai beban aplikasi Anda.",
      },
      {
        title: "Domain & SSL",
        desc: "Konfigurasi domain, subdomain, dan sertifikat SSL otomatis tanpa downtime.",
      },
      {
        title: "Backup terjadwal",
        desc: "Cadangan database dan berkas secara berkala, lengkap dengan uji restore.",
      },
      {
        title: "Monitoring",
        desc: "Pemantauan uptime, resource, dan error supaya masalah cepat terdeteksi.",
      },
      {
        title: "Migrasi server",
        desc: "Pindah aplikasi dan data dari server lama dengan gangguan seminimal mungkin.",
      },
      {
        title: "Pengamanan server",
        desc: "Firewall, pembatasan akses, dan pembaruan rutin untuk menutup celah umum.",
      },
    ],
    ecosystem: ["VPS", "Docker", "Nginx", "PostgreSQL", "Cloudflare", "GitHub Actions", "Object Storage", "Monitoring"],
    phases: [
      {
        title: "Audit & rencana",
        desc: "Kami cek kebutuhan resource, risiko, dan target ketersediaan layanan.",
      },
      {
        title: "Setup & migrasi",
        desc: "Server, domain, dan SSL disiapkan, lalu aplikasi dan data dipindahkan.",
      },
      {
        title: "Backup & monitoring",
        desc: "Pencadangan terjadwal diaktifkan dan kondisi server dipantau.",
      },
      {
        title: "Optimasi berkala",
        desc: "Kapasitas dan biaya disesuaikan seiring pertumbuhan trafik.",
      },
    ],
    options: [
      {
        category: "Dasar",
        title: "Setup Awal",
        desc: "Fondasi server siap pakai untuk website atau aplikasi yang baru diluncurkan.",
        features: ["Server & domain", "SSL otomatis", "Publikasi aplikasi", "Dokumentasi akses"],
        duration: "2 – 4 hari kerja",
      },
      {
        category: "Perpindahan",
        title: "Migrasi Server",
        desc: "Pindah ke server baru tanpa kehilangan data dan dengan gangguan seminimal mungkin.",
        features: ["Audit server lama", "Pemindahan data", "Uji fungsi", "Rencana rollback"],
        duration: "3 – 7 hari kerja",
      },
      {
        category: "Perawatan",
        title: "Perawatan Bulanan",
        desc: "Pengelolaan rutin supaya server tetap sehat, aman, dan terpantau.",
        features: ["Backup berkala", "Monitoring uptime", "Pembaruan keamanan", "Laporan bulanan"],
        duration: "Berkelanjutan",
      },
    ],
    standards: [
      {
        title: "Backup teruji",
        desc: "Cadangan dibuat, lalu dicek supaya bisa dipulihkan.",
      },
      {
        title: "Akses terkendali",
        desc: "Hak akses dibatasi dan kredensial dikelola dengan aman.",
      },
      {
        title: "SSL & HTTPS",
        desc: "Semua koneksi terenkripsi dan sertifikat diperbarui otomatis.",
      },
      {
        title: "Dokumentasi serah terima",
        desc: "Catatan konfigurasi dan akses diberikan kepada tim Anda.",
      },
    ],
    cta: {
      titleLead: "Server bermasalah atau sulit dirawat?",
      titleMuted: "Kami bantu periksa dan rapikan.",
      desc: "Kami cek kondisi server Anda, beri rekomendasi, lalu bantu perbaiki tanpa mengganggu operasional.",
      aside: "Butuh arsitektur yang lebih besar, misalnya beberapa server atau container? Kami bisa siapkan dan dampingi tim Anda.",
    },
    hero: {
      address: "growtech.id/cloud",
      backLabel: "server online",
      frontTitle: "Agent",
      message: "Pasang server, jadwalkan backup, dan pantau dari awal.",
    },
  },
  {
    slug: "konsultasi-teknologi",
    name: "Konsultasi Teknologi",
    icon: "chart",
    eyebrow: "Konsultasi Teknologi",
    badge: "Audit & rencana",
    titleLead: "Tentukan teknologi",
    titleAccent: "sebelum mulai",
    titleTail: "membangun.",
    description:
      "Kami bantu petakan kebutuhan, menilai sistem yang sedang berjalan, dan menyusun rencana bertahap. Hasilnya rekomendasi praktis yang bisa dipakai tim Anda.",
    meta: ["Audit sistem", "Rencana bertahap", "Rekomendasi praktis"],
    specs: [
      {
        title: "Audit sistem",
        desc: "Menilai kondisi aplikasi, server, dan proses kerja yang sedang berjalan.",
      },
      {
        title: "Rancangan teknis",
        desc: "Menyusun struktur aplikasi yang sesuai skala dan anggaran bisnis Anda.",
      },
      {
        title: "Rencana produk",
        desc: "Menyusun urutan fitur dan tahapan pengembangan yang realistis.",
      },
      {
        title: "Pilihan teknologi",
        desc: "Rekomendasi stack yang sesuai kebutuhan tim, biaya, dan jangka panjang.",
      },
      {
        title: "Perkiraan biaya",
        desc: "Perkiraan ruang lingkup, waktu, dan anggaran sebelum keputusan dibuat.",
      },
      {
        title: "Pendampingan tim",
        desc: "Diskusi teknis berkala untuk membantu tim internal mengambil keputusan.",
      },
    ],
    ecosystem: ["Next.js", "Laravel", "PostgreSQL", "Docker", "REST API", "Analytics", "Cloud", "AI"],
    phases: [
      {
        title: "Pemetaan kebutuhan",
        desc: "Diskusi awal untuk memahami tujuan bisnis, kendala, dan batasan yang ada.",
      },
      {
        title: "Audit & analisis",
        desc: "Kami tinjau sistem, proses, dan risiko untuk menemukan titik perbaikan.",
      },
      {
        title: "Rekomendasi & rencana",
        desc: "Prioritas, pilihan teknis, dan estimasi disusun supaya bisa ditindaklanjuti.",
      },
      {
        title: "Pendampingan eksekusi",
        desc: "Kami bantu tim Anda menjalankan rencana dan mengevaluasi hasilnya.",
      },
    ],
    options: [
      {
        category: "Cepat",
        title: "Audit Singkat",
        desc: "Tinjauan singkat untuk mengetahui kondisi sistem dan perbaikan prioritas.",
        features: ["Sesi diskusi", "Tinjauan sistem", "Daftar temuan", "Rekomendasi awal"],
        duration: "1 – 2 minggu",
      },
      {
        category: "Rancangan",
        title: "Konsultasi Arsitektur",
        desc: "Rancangan teknis lengkap dengan pilihan teknologi dan estimasi.",
        features: ["Peta arsitektur", "Pilihan teknologi", "Estimasi biaya", "Rencana tahapan"],
        duration: "2 – 4 minggu",
      },
      {
        category: "Pendampingan",
        title: "Pendampingan Proyek",
        desc: "Dukungan teknis berkala saat tim Anda membangun atau mengembangkan produk.",
        features: ["Review berkala", "Sesi teknis", "Evaluasi progres", "Rekomendasi lanjutan"],
        duration: "Berkelanjutan",
      },
    ],
    standards: [
      {
        title: "Rekomendasi praktis",
        desc: "Saran yang bisa dijalankan tim Anda, bukan hanya teori.",
      },
      {
        title: "Tanpa jargon",
        desc: "Penjelasan teknis disampaikan dengan bahasa yang mudah dipahami.",
      },
      {
        title: "Prioritas jelas",
        desc: "Urutan pekerjaan disusun berdasarkan dampak dan kesiapan tim.",
      },
      {
        title: "Dokumen serah terima",
        desc: "Hasil audit dan rencana diserahkan dalam format yang rapi.",
      },
    ],
    cta: {
      titleLead: "Belum yakin teknologi apa yang dipakai?",
      titleMuted: "Diskusikan dulu sebelum mulai.",
      desc: "Satu sesi diskusi bisa menghemat biaya pengembangan. Ceritakan kondisi Anda, kami beri gambaran arahnya.",
      aside: "Konsultasi bisa berlanjut jadi proyek pengembangan, migrasi, atau pendampingan tim.",
    },
    hero: {
      address: "growtech.id/konsultasi",
      backLabel: "audit berjalan",
      frontTitle: "Agent",
      message: "Petakan kebutuhan, risiko, dan prioritas.",
    },
  },
  {
    slug: "video-company-profile",
    name: "Video Company Profile",
    icon: "film",
    eyebrow: "Layanan Video",
    badge: "Produksi & motion",
    titleLead: "Video company profile untuk",
    titleAccent: "profil bisnis,",
    titleTail: "pitch, dan media sosial.",
    description:
      "Kami kerjakan dari naskah dan storyboard sampai motion graphics dan master 4K. Timnya sama dengan yang mengerjakan website dan aplikasi Anda, jadi pesan brand tetap konsisten.",
    meta: ["Naskah & storyboard", "Motion graphics", "Master 4K"],
    specs: [
      {
        title: "Naskah & storyboard",
        desc: "Alur cerita disusun dari tujuan bisnis, bukan cuma kumpulan footage.",
      },
      {
        title: "Produksi footage",
        desc: "Pengambilan gambar tim, produk, dan fasilitas dengan arahan visual yang konsisten.",
      },
      {
        title: "Motion graphics",
        desc: "Animasi data, logo reveal, dan transisi yang memperkuat pesan utama.",
      },
      {
        title: "Editing & grading",
        desc: "Penyuntingan rapi, koreksi warna, dan subtitle Bahasa Indonesia atau Inggris.",
      },
      {
        title: "Master 4K",
        desc: "Kualitas tinggi untuk presentasi, pameran, dan layar besar.",
      },
      {
        title: "Versi sosial",
        desc: "Potongan vertikal untuk Reels, TikTok, dan YouTube Shorts.",
      },
    ],
    ecosystem: ["Remotion", "4K", "Motion Graphics", "Color Grading", "Sound Design", "Reels", "YouTube", "Subtitle"],
    phases: [
      {
        title: "Brief & riset",
        desc: "Kami pelajari bisnis, audiens, dan pesan yang harus tersampaikan.",
      },
      {
        title: "Naskah & storyboard",
        desc: "Anda menyetujui alur, durasi, dan gaya visual sebelum produksi.",
      },
      {
        title: "Produksi & animasi",
        desc: "Pengambilan gambar dan motion graphics dikerjakan paralel.",
      },
      {
        title: "Review & rilis",
        desc: "Dua putaran revisi, lalu master dan versi sosial siap tayang.",
      },
    ],
    options: [
      {
        category: "Singkat",
        title: "Video Profil Singkat",
        desc: "Video ringkas untuk intro perusahaan, pitch, atau halaman beranda.",
        features: ["Durasi 30–60 detik", "Naskah & storyboard", "Motion graphics", "Versi sosial"],
        duration: "1 – 2 minggu",
      },
      {
        category: "Lengkap",
        title: "Company Profile Lengkap",
        desc: "Video profil menyeluruh tentang layanan, proses, tim, dan fasilitas.",
        features: ["Durasi 2–3 menit", "Produksi footage", "Color grading", "Master 4K"],
        duration: "3 – 5 minggu",
      },
      {
        category: "Berkala",
        title: "Paket Sosial Media",
        desc: "Rangkaian video pendek supaya brand tetap aktif di kanal sosial.",
        features: ["Beberapa video pendek", "Template konsisten", "Subtitle", "Format vertikal"],
        duration: "Berkelanjutan",
      },
    ],
    standards: [
      {
        title: "Pesan jelas",
        desc: "Setiap video punya pesan utama yang mudah diingat penonton.",
      },
      {
        title: "Visual konsisten",
        desc: "Warna, tipografi, dan gerak mengikuti identitas brand Anda.",
      },
      {
        title: "Suara rapi",
        desc: "Musik berlisensi dan tata suara yang mendukung suasana video.",
      },
      {
        title: "Banyak format",
        desc: "Satu produksi menghasilkan versi untuk berbagai kanal.",
      },
    ],
    cta: {
      titleLead: "Butuh video profil untuk perusahaan?",
      titleMuted: "Kami bantu susun naskah dan konsepnya.",
      desc: "Ceritakan tujuan video dan kanal yang akan dipakai. Kami bantu tentukan durasi, gaya, dan paketnya.",
      aside: "Video bisa dipadukan dengan website dan company profile digital supaya pesan brand Anda seragam.",
    },
    hero: {
      address: "growtech.id/video",
      backLabel: "render selesai",
      frontTitle: "Agent",
      message: "Tulis naskah, buat animasi, dan siapkan master 4K.",
    },
    extra: "video",
  },
];

export function getServicePage(slug: string) {
  return servicePages.find((service) => service.slug === slug);
}
