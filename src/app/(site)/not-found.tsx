import Link from "next/link";

export default function SiteNotFound() {
  return (
    <main className="container-x section-y">
      <div className="card mx-auto max-w-[620px] p-8 text-center md:p-12">
        <p className="eyebrow justify-center">404</p>
        <h1 className="mt-4 text-[clamp(26px,3.4vw,40px)] font-extrabold leading-[1.1] tracking-[-0.04em]">
          Halaman tidak ditemukan.
        </h1>
        <p className="mx-auto mt-3 max-w-[46ch] text-[15px] leading-[1.7] text-muted">
          Alamat yang Anda buka mungkin sudah berubah atau tidak tersedia. Silakan kembali
          ke beranda atau lihat halaman layanan.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn">
            Kembali ke beranda
          </Link>
          <Link href="/layanan" className="btn btn-ghost">
            Lihat layanan
          </Link>
        </div>
      </div>
    </main>
  );
}
