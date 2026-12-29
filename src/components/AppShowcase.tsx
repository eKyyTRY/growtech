import Link from "next/link";
import { BrandLogo } from "./BrandLogo";
import { Icon } from "./Icon";

const capabilities = [
  ["Alur fitur", "Kami susun alur dari kebiasaan pengguna dan kebutuhan bisnis."],
  ["Tampilan", "Antarmuka rapi dan mudah dipelajari."],
  ["Integrasi", "Terhubung ke database, pembayaran, dan sistem yang sudah Anda pakai."],
  ["Siap rilis", "Kami dampingi publikasi ke Play Store dan App Store."],
];

const quickActions = [
  { icon: "globe", label: "Website", active: true },
  { icon: "phone", label: "Mobile", active: false },
  { icon: "cloud", label: "Cloud", active: false },
  { icon: "film", label: "Video", active: false },
];

export function AppShowcase({ showIntro = true }: { showIntro?: boolean }) {
  return (
    <section
      id="aplikasi"
      className="section-y relative overflow-hidden border-y border-line bg-soft"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="pattern-dots absolute inset-0 opacity-50" />
        <div className="hero-glow absolute inset-x-0 -top-24 h-80 opacity-60" />
        <svg
          className="absolute inset-y-0 right-0 h-full w-[62%] min-w-[520px]"
          viewBox="0 0 720 640"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <path d="M-40 560 L760 120" stroke="var(--strong)" strokeWidth="1" opacity="0.45" />
          <path d="M-40 620 L760 180" stroke="var(--strong)" strokeWidth="1" opacity="0.32" />
          <path d="M-40 680 L760 240" stroke="var(--strong)" strokeWidth="1" opacity="0.22" />
          <path d="M-40 740 L760 300" stroke="var(--strong)" strokeWidth="1" opacity="0.14" />
        </svg>
      </div>
      <span aria-hidden="true" className="spec-mark left-4 top-6 hidden xl:block" />
      <span aria-hidden="true" className="spec-mark bottom-6 right-4 hidden xl:block" />

      <div className="container-x relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
        <div>
          {showIntro ? (
            <div data-reveal="0" data-reveal-dir="left">
              <p className="eyebrow">Aplikasi Mobile</p>
              <h2 className="mt-3 text-[clamp(30px,3.9vw,46px)] font-extrabold leading-[1.1] tracking-[-0.035em] text-balance">
                Aplikasi Android dan iOS yang mudah dipakai.
              </h2>
              <p className="mt-4 max-w-[50ch] text-[16px] leading-[1.75] text-muted">
                Alur aplikasi kami susun sesederhana mungkin. Setelah itu, aplikasi
                dihubungkan ke sistem yang sudah Anda miliki.
              </p>
            </div>
          ) : (
            <p className="eyebrow" data-reveal="0">Kapabilitas Aplikasi</p>
          )}

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {capabilities.map(([title, description], index) => (
              <div
                key={title}
                className="group rounded-xl border border-line bg-card/80 p-4 backdrop-blur-sm transition duration-300 hover:-translate-y-0.5 hover:border-strong hover:bg-card"
                data-reveal={index + 1}
              >
                <div className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-accent" />
                  <h3 className="text-[15px] font-bold tracking-[-0.015em]">{title}</h3>
                </div>
                <p className="mt-1.5 text-[13.5px] leading-[1.6] text-muted">{description}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4" data-reveal="5">
            <Link href="/kontak" className="btn">
              <Icon name="chat" size={17} />
              Konsultasi
            </Link>
            <Link href="/layanan" className="link-arrow group">
              Bandingkan layanan
              <span className="arrow-dot">
                <Icon name="arrow" size={14} />
              </span>
            </Link>
          </div>
        </div>

        {/* Panggung gelap dengan aura cahaya dan mockup ponsel. */}
        <div
          className="relative mx-auto w-full max-w-[420px]"
          aria-hidden="true"
          data-reveal="2"
          data-reveal-dir="right"
        >
          <div className="relative overflow-hidden rounded-[32px] border border-line bg-[#050b07] px-4 pb-5 pt-9 sm:px-8 sm:pb-6 sm:pt-10">
            <div className="phone-aura pointer-events-none absolute inset-0" />
            <div className="pattern-dots pointer-events-none absolute inset-0 opacity-20" />
            <svg
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 420 580"
              preserveAspectRatio="xMidYMid slice"
              fill="none"
            >
              <path d="M-20 190 L440 80" stroke="white" strokeWidth="1" opacity="0.08" />
              <path d="M-20 250 L440 140" stroke="white" strokeWidth="1" opacity="0.06" />
              <path d="M-20 430 L440 320" stroke="white" strokeWidth="1" opacity="0.07" />
              <path d="M-20 490 L440 380" stroke="white" strokeWidth="1" opacity="0.05" />
            </svg>

            <span className="spec-mark bottom-5 left-5 opacity-30" />
            <span className="spec-mark bottom-5 right-5 opacity-30" />

            {/* Mockup ponsel */}
            <div className="relative mx-auto w-[272px] max-w-full rounded-[46px] border border-white/15 bg-[#0c120e] p-[10px] shadow-[0_40px_80px_-32px_rgba(0,0,0,0.85)]">
              <span className="absolute -left-[3px] top-24 h-9 w-[3px] rounded-l-full bg-white/20" />
              <span className="absolute -left-[3px] top-36 h-14 w-[3px] rounded-l-full bg-white/20" />
              <span className="absolute -right-[3px] top-32 h-16 w-[3px] rounded-r-full bg-white/20" />

              <div className="overflow-hidden rounded-[36px] border border-white/10 bg-[#070b08]">
                {/* Status bar */}
                <div className="relative flex items-center justify-between px-5 pb-2 pt-3.5 text-[12px] font-semibold text-white/90">
                  <span>9:41</span>
                  <span className="absolute left-1/2 top-2.5 h-5 w-[72px] -translate-x-1/2 rounded-full bg-black ring-1 ring-white/10" />
                  <span className="flex items-center gap-1.5">
                    <span className="flex items-end gap-[2px]">
                      <span className="h-1.5 w-[3px] rounded-sm bg-white/90" />
                      <span className="h-2 w-[3px] rounded-sm bg-white/90" />
                      <span className="h-2.5 w-[3px] rounded-sm bg-white/90" />
                    </span>
                    <span className="h-2.5 w-5 rounded-[3px] border border-white/50 p-[1.5px]">
                      <span className="block h-full w-3/4 rounded-[1px] bg-white/90" />
                    </span>
                  </span>
                </div>

                <div className="px-5 pb-4 pt-2">
                  {/* Baris merek */}
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2">
                      <BrandLogo size={36} />
                      <span className="grid leading-tight">
                        <b className="text-[13px] font-bold text-white">GrowTech</b>
                        <small className="text-[12px] text-white/45">Aplikasi bisnis</small>
                      </span>
                    </span>
                    <span className="grid size-8 place-items-center rounded-full border border-white/10 bg-white/[0.06] text-white/70">
                      <Icon name="chat" size={14} />
                    </span>
                  </div>

                  <h3 className="mt-5 text-[24px] font-extrabold leading-[1.06] tracking-[-0.035em] text-white">
                    Halo, selamat
                    <br />
                    datang.
                  </h3>
                  <p className="mt-2 text-[12px] leading-[1.5] text-white/55">
                    Pilih layanan atau cek proyek Anda.
                  </p>

                  {/* Kolom pencarian */}
                  <div className="mt-4 flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2.5">
                    <Icon name="search" size={13} className="text-white/40" />
                    <span className="text-[12px] text-white/45">Cari layanan...</span>
                  </div>

                  {/* Tombol utama bergradasi */}
                  <div className="mt-3 flex items-center justify-between rounded-xl bg-[linear-gradient(100deg,#0f8f3f_0%,#3dd67a_55%,#8bf0ac_100%)] px-4 py-3 text-[12px] font-bold text-[#04130a] shadow-[0_12px_24px_-12px_rgba(61,214,122,0.6)]">
                    Mulai proyek baru
                    <Icon name="arrow" size={14} />
                  </div>

                  {/* Layanan */}
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-[12px] font-semibold text-white/55">Layanan</span>
                    <span className="text-[12px] font-semibold text-[#8bf0ac]">Lihat semua</span>
                  </div>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {quickActions.map((action) => (
                      <div
                        key={action.icon}
                        className={`flex items-center gap-2 rounded-xl border px-2.5 py-2 ${
                          action.active
                            ? "border-[#6ee79a]/30 bg-[#6ee79a]/10"
                            : "border-white/10 bg-white/[0.04]"
                        }`}
                      >
                        <span
                          className={`grid size-7 flex-none place-items-center rounded-lg ${
                            action.active
                              ? "bg-[#6ee79a]/15 text-[#8bf0ac]"
                              : "bg-white/[0.06] text-white/55"
                          }`}
                        >
                          <Icon name={action.icon} size={13} />
                        </span>
                        <span className="text-[12px] font-semibold text-white/85">
                          {action.label}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Kartu bantuan */}
                  <div className="mt-3 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.05] p-3">
                    <span className="grid size-9 flex-none place-items-center rounded-xl bg-[#6ee79a]/15 text-[#8bf0ac]">
                      <Icon name="chat" size={15} />
                    </span>
                    <span className="min-w-0 flex-1 leading-snug">
                      <b className="block text-[12px] font-bold text-white">Butuh bantuan?</b>
                      <small className="block text-[12px] text-white/50">
                        Konsultasi gratis lewat WhatsApp
                      </small>
                    </span>
                    <Icon name="arrow" size={13} className="flex-none text-white/45" />
                  </div>
                </div>

                <div className="mx-auto mb-2 h-1 w-24 rounded-full bg-white/70" />
              </div>
            </div>

            <p className="relative mt-4 text-center text-[12px] text-white/45">
              Ilustrasi antarmuka aplikasi.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
