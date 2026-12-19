"use client";

import Link from "next/link";

export default function AdminError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div>
      <div className="card max-w-[620px] p-6 md:p-8">
        <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-faint">
          Panel admin
        </p>
        <h1 className="mt-3 text-[24px] font-extrabold tracking-[-0.035em]">
          Data gagal dimuat.
        </h1>
        <p className="mt-2 text-[14px] leading-[1.7] text-muted">
          Coba muat ulang bagian ini. Jika masalah berlanjut, periksa koneksi database.
        </p>
        <div className="mt-6 flex flex-wrap gap-2.5">
          <button type="button" onClick={reset} className="btn">
            Coba lagi
          </button>
          <Link href="/admin" className="btn btn-ghost">
            Ke ringkasan
          </Link>
        </div>
      </div>
    </div>
  );
}
