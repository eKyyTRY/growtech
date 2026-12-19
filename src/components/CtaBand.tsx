import Link from "next/link";
import { Icon } from "./Icon";

export function CtaBand() {
  return (
    <section className="pb-4 pt-2">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[32px] bg-[linear-gradient(125deg,#0c0c0c,#262626_52%,#080808)] px-6 py-12 text-white sm:px-10 md:py-16 lg:px-16">
          <div className="relative grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="max-w-[640px]">
              <h2 className="text-[clamp(28px,3.6vw,44px)] font-extrabold leading-[1.08] tracking-[-0.04em] text-balance">
                Punya proyek di depan mata? Mari kita mulai.
              </h2>
              <p className="mt-3 max-w-[52ch] text-[15.5px] leading-[1.7] text-white/75">
                Ceritakan kebutuhan Anda. Kami balas dengan langkah, estimasi waktu, dan
                perkiraan biaya, tanpa biaya konsultasi.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link href="/kontak" className="btn btn-lg group">
                Ceritakan kebutuhan proyek
                <Icon name="arrow" size={17} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href="/harga" className="btn btn-outline-light btn-lg">
                Lihat paket &amp; harga
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
