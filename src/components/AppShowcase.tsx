import Link from "next/link";
import { Icon } from "./Icon";

const cards = [
  ["Discovery & Flow", "Alur fitur disusun dari kebutuhan bisnis, bukan asumsi."],
  ["UI & UX", "Tampilan rapi, konsisten, dan nyaman dipakai harian."],
  ["Integrasi", "Terhubung ke API, database, pembayaran, dan sistem Anda."],
  ["Launch Ready", "Siap dirilis ke Play Store dan App Store, plus pendampingan."],
];

export function AppShowcase({ showIntro = true }: { showIntro?: boolean }) {
  return (
    <section
      id="aplikasi"
      className="section-y relative overflow-hidden border-y border-line bg-soft"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 dot-bg opacity-40" />
      </div>

      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
        <div>
          {showIntro ? (
            <>
              <p className="eyebrow">Aplikasi Mobile</p>
              <h2 className="mt-4 text-[clamp(30px,3.9vw,48px)] font-extrabold leading-[1.08] tracking-[-0.04em] text-balance">
                Aplikasi mobile yang simpel, cepat, dan siap dipakai.
              </h2>
              <p className="mt-4 max-w-[52ch] text-[16.5px] leading-[1.75] text-muted">
                Kami fokus pada pengalaman yang jelas — dari layar pertama sampai transaksi
                terakhir — lalu menghubungkannya dengan sistem yang sudah Anda miliki.
              </p>
            </>
          ) : (
            <p className="eyebrow">Kapabilitas Aplikasi</p>
          )}

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {cards.map(([title, description], index) => (
              <div
                key={title}
                className="group card card-hover p-5"
                style={{ animationDelay: `${index * 60}ms` }}
              >
                <div className="flex items-center gap-2.5">
                  <span className="grid size-6 place-items-center rounded-full bg-accent-soft text-accent">
                    <Icon name="check" size={12} />
                  </span>
                  <h3 className="text-[15px] font-bold tracking-[-0.02em]">{title}</h3>
                </div>
                <p className="mt-2 text-[13.5px] leading-[1.6] text-muted">{description}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link href="/kontak" className="btn">
              <Icon name="chat" size={17} />
              Diskusikan aplikasi Anda
            </Link>
            <Link href="/layanan" className="link-arrow group text-[13.5px]">
              Lihat layanan lain
              <span className="arrow-dot">
                <Icon name="arrow" size={14} />
              </span>
            </Link>
          </div>
        </div>

        {/* Mockup ponsel */}
        <div className="relative mx-auto w-full max-w-[420px]" aria-hidden="true">
          <div className="pointer-events-none absolute inset-x-10 top-10 bottom-10 -z-10 rounded-full bg-signal opacity-20 blur-3xl" />

          <div className="relative mx-auto w-[290px] rounded-[42px] border border-strong bg-[#0a0a0a] p-2 shadow-[0_50px_90px_-45px_rgba(9,11,20,0.65)]">
            <div className="relative overflow-hidden rounded-[34px] bg-[linear-gradient(180deg,#141414,#080808)]">
              <div className="absolute left-1/2 top-2.5 z-10 h-[22px] w-[76px] -translate-x-1/2 rounded-full bg-black" />

              <div className="px-5 pb-3 pt-10 text-white">
                <div className="flex items-center justify-between text-[10px] text-white/50">
                  <span>9:41</span>
                  <span className="flex items-center gap-1">
                    <i className="h-2 w-3 rounded-sm bg-white/40" />
                    <i className="h-2 w-2 rounded-sm bg-white/40" />
                    <i className="h-2 w-4 rounded-sm bg-white/70" />
                  </span>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-white/45">Selamat pagi,</p>
                    <b className="text-[15px] font-bold">Rani</b>
                  </div>
                  <span className="grid size-8 place-items-center rounded-full bg-white/10">
                    <Icon name="smile" size={15} />
                  </span>
                </div>

                <div className="relative mt-4 overflow-hidden rounded-2xl bg-[linear-gradient(135deg,#1f1f1f,#3a3a3a)] p-4">
                  <div className="pointer-events-none absolute -right-6 -top-8 size-24 rounded-full bg-white/20 blur-2xl" />
                  <p className="text-[9px] uppercase tracking-[0.14em] text-white/70">
                    Total saldo
                  </p>
                  <b className="mt-1 block text-[22px] font-extrabold tracking-[-0.03em]">
                    Rp 1.240.000
                  </b>
                  <div className="mt-3 flex gap-1.5">
                    {[0, 1, 2].map((index) => (
                      <span
                        key={index}
                        className="h-1 flex-1 rounded-full bg-white/35"
                        style={{ opacity: 1 - index * 0.28 }}
                      />
                    ))}
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-4 gap-2 text-center">
                  {[
                    ["arrow-ur", "Kirim"],
                    ["layers", "Produk"],
                    ["file", "Tagihan"],
                    ["chart", "Statistik"],
                  ].map(([icon, label]) => (
                    <div key={label} className="grid gap-1.5">
                      <span className="mx-auto grid size-9 place-items-center rounded-xl bg-white/8 text-white/80">
                        <Icon name={icon} size={15} />
                      </span>
                      <span className="text-[8px] text-white/50">{label}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-4">
                  <div className="flex items-center justify-between">
                    <b className="text-[11px] font-semibold">Transaksi terakhir</b>
                    <span className="text-[9px] text-white/40">Lihat semua</span>
                  </div>
                  <div className="mt-2 grid gap-2">
                    {[
                      ["Pembayaran", "Hari ini", "− Rp 240.000"],
                      ["Top up", "Kemarin", "+ Rp 1.500.000"],
                      ["Langganan", "12 Des", "− Rp 89.000"],
                    ].map(([title, time, amount]) => (
                      <div
                        key={title}
                        className="flex items-center gap-2.5 rounded-xl bg-white/[0.06] px-2.5 py-2"
                      >
                        <span className="grid size-6 flex-none place-items-center rounded-lg bg-white/10">
                          <Icon name="file" size={11} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <b className="block text-[9.5px] font-semibold">{title}</b>
                          <small className="block text-[8px] text-white/40">{time}</small>
                        </span>
                        <span className="text-[9px] font-semibold text-white/80">{amount}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-around rounded-full bg-white/[0.06] py-2.5">
                  {["globe", "chart", "plus", "users"].map((icon, index) => (
                    <span
                      key={icon}
                      className={`grid size-7 place-items-center rounded-full ${
                        index === 0
                          ? "bg-white text-black"
                          : "text-white/40"
                      }`}
                    >
                      <Icon name={icon} size={13} />
                    </span>
                  ))}
                </div>
                <div className="mx-auto mt-3 h-1 w-24 rounded-full bg-white/30" />
              </div>
            </div>
          </div>

          <div className="animate-float absolute -left-3 top-24 hidden items-center gap-2.5 rounded-2xl border border-line bg-card/90 px-3.5 py-2.5 shadow-[0_24px_50px_-30px_rgba(9,11,20,0.5)] backdrop-blur sm:flex">
            <span className="grid size-8 place-items-center rounded-xl bg-accent-soft text-accent">
              <Icon name="check" size={15} />
            </span>
            <span className="text-[11px] font-semibold">
              Rilis tepat waktu
              <b className="block text-[9.5px] font-medium text-faint">Play &amp; App Store</b>
            </span>
          </div>

          <div className="animate-float absolute -right-2 bottom-20 hidden items-center gap-2.5 rounded-2xl border border-line bg-card/90 px-3.5 py-2.5 shadow-[0_24px_50px_-30px_rgba(9,11,20,0.5)] backdrop-blur [animation-delay:-4s] sm:flex">
            <span className="grid size-8 place-items-center rounded-xl bg-soft text-ink">
              <Icon name="smile" size={15} />
            </span>
            <span className="text-[11px] font-semibold">
              4,9 / 5
              <b className="block text-[9.5px] font-medium text-faint">Penilaian pengguna</b>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
