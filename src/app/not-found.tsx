import Link from "next/link";

export default function RootNotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-page px-5 py-16">
      <div className="card w-full max-w-[560px] p-8 text-center md:p-12">
        <p className="eyebrow justify-center">404</p>
        <h1 className="mt-4 text-[clamp(26px,3.4vw,40px)] font-extrabold leading-[1.1] tracking-[-0.04em]">
          Halaman tidak ditemukan.
        </h1>
        <p className="mx-auto mt-3 max-w-[44ch] text-[15px] leading-[1.7] text-muted">
          Alamat yang Anda buka tidak tersedia. Kembali ke beranda untuk melanjutkan.
        </p>
        <Link href="/" className="btn mt-7">
          Kembali ke beranda
        </Link>
      </div>
    </main>
  );
}
