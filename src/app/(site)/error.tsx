"use client";

import Link from "next/link";

export default function SiteError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="container-x section-y">
      <div className="card mx-auto max-w-[620px] p-8 text-center md:p-12">
        <p className="eyebrow justify-center">Terjadi kesalahan</p>
        <h1 className="mt-4 text-[clamp(26px,3.4vw,40px)] font-extrabold leading-[1.1] tracking-[-0.04em]">
          Halaman ini gagal dimuat.
        </h1>
        <p className="mx-auto mt-3 max-w-[46ch] text-[15px] leading-[1.7] text-muted">
          Coba muat ulang halaman. Jika masih gagal, hubungi kami dan sebutkan halaman
          yang sedang Anda buka.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button type="button" onClick={reset} className="btn">
            Coba lagi
          </button>
          <Link href="/kontak" className="btn btn-ghost">
            Hubungi kami
          </Link>
        </div>
      </div>
    </main>
  );
}
