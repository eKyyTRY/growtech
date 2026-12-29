import Image from "next/image";
import Link from "next/link";
import { Icon } from "./Icon";

const products = [
  {
    name: "PantauDuit",
    category: "Keuangan pribadi",
    logo: "/products/pantauduit-logo.png",
    logoClass: "size-16",
    domain: "pantauduit.web.id",
    tagline: "Keuangan pribadi",
    chips: [
      { icon: "trend", label: "Dashboard", className: "left-[7%] top-[16%] -rotate-3" },
      { icon: "shield", label: "Mode privasi", className: "right-[6%] bottom-[18%] rotate-2" },
    ],
    description:
      "Catat pemasukan, pengeluaran, dan transfer. Pantau dompet, aset, tabungan, dan portofolio saham IDX dari satu dashboard.",
    stack: ["Next.js", "Supabase", "PostgreSQL"],
    href: "https://pantauduit.web.id",
    action: "Kunjungi pantauduit.web.id",
  },
  {
    name: "KZStore",
    category: "Top-up game & voucher",
    logo: "/products/kzstore-logo.png",
    logoClass: "h-10 w-auto brightness-0 invert",
    domain: "kzstoreid.com",
    tagline: "Top-up game & voucher",
    chips: [
      { icon: "zap", label: "Checkout otomatis", className: "left-[6%] top-[18%] -rotate-2" },
      { icon: "card", label: "QRIS & e-wallet", className: "right-[6%] bottom-[18%] rotate-2" },
    ],
    description:
      "Toko top-up game dan voucher digital. Checkout otomatis, pembayaran QRIS dan e-wallet, pesanan diproses langsung ke provider.",
    stack: ["Next.js", "Express", "PostgreSQL"],
    href: "https://kzstoreid.com",
    action: "Kunjungi kzstoreid.com",
  },
  {
    name: "PosyanduOne",
    category: "Kesehatan ibu & anak",
    logo: "/products/posyanduone-logo.png",
    logoClass: "size-16",
    domain: "posyanduone.web.id",
    tagline: "Posyandu digital",
    chips: [
      { icon: "chart", label: "Grafik WHO", className: "left-[7%] top-[18%] -rotate-2" },
      { icon: "users", label: "Portal orang tua", className: "right-[5%] bottom-[18%] rotate-2" },
    ],
    description:
      "Rekam kesehatan digital untuk kader dan Puskesmas, dengan portal mandiri untuk orang tua. Grafik pertumbuhan WHO dan pengingat jadwal Posyandu.",
    stack: ["Laravel", "Filament", "MySQL"],
    href: "https://posyanduone.web.id",
    action: "Kunjungi posyanduone.web.id",
  },
] as const;

function ProductBanner({ product }: { product: (typeof products)[number] }) {
  return (
    <div
      aria-hidden="true"
      className="relative flex aspect-[16/9] items-center justify-center overflow-hidden rounded-[14px] border border-white/10 bg-[#0b0b0b]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_75%)]" />
      <div className="pointer-events-none absolute -left-10 -top-14 size-48 rounded-full bg-emerald-400/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-14 -right-8 size-44 rounded-full bg-teal-400/20 blur-3xl" />

      <span className="absolute left-3 top-3 text-[12px] font-medium tracking-[-0.01em] text-white/55">
        {product.domain}
      </span>
      <span className="absolute bottom-3 right-3 text-[12px] font-medium tracking-[-0.01em] text-white/45">
        {product.tagline}
      </span>

      <div className="relative flex items-center justify-center">
        <span className="absolute size-24 rounded-full border border-white/[0.07]" />
        <span className="absolute size-36 rounded-full border border-white/[0.04]" />
        <span className="absolute size-16 rounded-full bg-emerald-400/25 blur-2xl" />
        <Image
          src={product.logo}
          alt=""
          width={160}
          height={160}
          className={`relative transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 ${product.logoClass}`}
        />
      </div>

      {product.chips.map((chip) => (
        <span
          key={chip.label}
          className={`absolute hidden items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.06] px-2 py-1 text-[12px] font-medium text-white/80 backdrop-blur-sm sm:inline-flex ${chip.className}`}
        >
          <Icon name={chip.icon} size={11} className="text-emerald-300" />
          {chip.label}
        </span>
      ))}
    </div>
  );
}

export function Products() {
  return (
    <section id="produk" className="section-y relative overflow-hidden">
      <div aria-hidden="true" className="pattern-grid grid-fade-soft pointer-events-none absolute inset-0" />
      <span aria-hidden="true" className="spec-mark bottom-8 right-4 hidden xl:block" />

      <div className="container-x relative">
        <div
          className="relative mb-4 flex flex-col items-start justify-between gap-3 border-b border-line pb-4 sm:mb-6 sm:flex-row sm:items-end sm:gap-4 sm:pb-5"
          data-reveal="0"
          data-reveal-dir="left"
        >
          <div className="max-w-[620px]">
            <p className="eyebrow hidden md:inline-flex">Karya sendiri</p>
            <h2 className="text-[clamp(28px,3.6vw,46px)] font-extrabold leading-[1.1] tracking-[-0.035em] md:mt-3">
              Produk yang kami bangun sendiri.
            </h2>
            <p className="mt-3 hidden max-w-[54ch] text-[15.5px] leading-[1.7] text-muted md:block">
              Tiga produk ini kami rancang, bangun, dan rawat dengan standar yang sama
              seperti proyek klien.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="inline-flex flex-none items-center gap-2 rounded-full border border-line bg-card px-3.5 py-1.5 text-[12px] font-semibold text-muted"
              data-reveal="1"
            >
              <span className="size-1.5 rounded-full bg-accent" />
              3 produk aktif
            </span>
            <Link
              href="/testimoni"
              className="group/all inline-flex min-h-11 items-center gap-1.5 text-[12px] font-semibold uppercase tracking-[0.12em] text-muted transition-colors hover:text-ink"
            >
              Testimoni &amp; klien
              <Icon
                name="arrow-ur"
                size={14}
                className="transition-transform duration-300 group-hover/all:-translate-y-0.5 group-hover/all:translate-x-0.5"
              />
            </Link>
          </div>
          <span aria-hidden="true" className="spec-mark -bottom-[6px] -right-[6px] hidden xl:block" />
        </div>

        {/* Mobile: kartu ringkas yang bisa digeser. Desktop: grid 3 kolom. */}
        <div className="-mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain px-5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3">
          {products.map((product, index) => (
            <article
              key={product.name}
              className="group flex w-[74vw] max-w-[292px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-line bg-card p-2.5 transition duration-300 hover:border-strong md:w-auto md:max-w-none md:rounded-[26px] md:p-4"
              data-reveal={index + 1}
            >
              <ProductBanner product={product} />

              <div className="flex flex-1 flex-col px-1 pb-0.5 pt-3 md:px-1 md:pb-0 md:pt-4">
                <p className="line-clamp-1 text-[12px] font-medium uppercase tracking-[0.06em] text-faint md:line-clamp-none">
                  {product.category}
                  <span className="hidden md:inline">
                    <span className="mx-1 text-line">/</span>
                    {product.stack.join(", ")}
                  </span>
                </p>
                <h3 className="mt-1.5 text-[17px] font-bold leading-tight tracking-[-0.025em] md:mt-2 md:text-[19px]">
                  {product.name}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-[13px] leading-[1.55] text-muted md:mt-2 md:line-clamp-none md:text-[13.5px] md:leading-[1.65]">
                  {product.description}
                </p>

                <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-3 md:pt-4">
                  <span className="hidden items-center gap-1.5 text-[12px] font-medium text-faint sm:inline-flex">
                    <span className="size-1.5 rounded-full bg-accent" />
                    Produk aktif
                  </span>
                  <a
                    href={product.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-arrow group/link text-[12.5px] md:text-[13.5px]"
                  >
                    {product.action}
                    <span className="arrow-dot transition-transform duration-300 group-hover/link:translate-x-0.5">
                      <Icon name="arrow" size={13} className="-rotate-45" />
                    </span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
