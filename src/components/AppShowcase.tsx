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
      <div className="container-x relative grid items-center gap-14 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16">
        <div>
          {showIntro ? (
            <div data-reveal="0" data-reveal-dir="left">
              <p className="eyebrow">Aplikasi Mobile</p>
              <h2 className="mt-4 text-[clamp(30px,3.9vw,48px)] font-extrabold leading-[1.08] tracking-[-0.04em] text-balance">
                Aplikasi mobile yang simpel, cepat, dan siap dipakai.
              </h2>
              <p className="mt-4 max-w-[52ch] text-[16.5px] leading-[1.75] text-muted">
                Kami fokus pada pengalaman yang jelas, dari layar pertama sampai transaksi
                terakhir, lalu menghubungkannya dengan sistem yang sudah Anda miliki.
              </p>
            </div>
          ) : (
            <p className="eyebrow" data-reveal="0">Kapabilitas Aplikasi</p>
          )}

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {cards.map(([title, description], index) => (
              <div
                key={title}
                className="group card card-hover p-5"
                data-reveal={index + 2}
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

          <div className="mt-8 flex flex-wrap items-center gap-4" data-reveal="6">
            <Link href="/kontak" className="btn">
              <Icon name="chat" size={17} />
              Diskusikan aplikasi Anda
            </Link>
            <Link href="/layanan" className="link-arrow group text-[13.5px]">
              Bandingkan layanan
              <span className="arrow-dot">
                <Icon name="arrow" size={14} />
              </span>
            </Link>
          </div>
        </div>

        {/* Mockup ponsel 3D */}
        <div className="relative mx-auto w-full max-w-[470px]" aria-hidden="true" data-reveal="1" data-reveal-dir="right">
          <div className="relative mx-auto w-full max-w-[330px] [perspective:1800px]">
            <div className="phone-tilt relative">
              <div className="relative rounded-[54px] bg-[conic-gradient(from_150deg,#5f5f5f,#101010_14%,#3f3f3f_28%,#0b0b0b_42%,#585858_56%,#141414_70%,#2b2b2b_84%,#5f5f5f)] p-[3px] shadow-[0_44px_80px_-34px_rgba(6,10,4,0.6),0_16px_28px_-18px_rgba(6,10,4,0.45)]">
                <span className="absolute -left-[3px] top-[126px] h-9 w-[3px] rounded-l-[2px] bg-[linear-gradient(180deg,#525252,#171717)]" />
                <span className="absolute -left-[3px] top-[174px] h-14 w-[3px] rounded-l-[2px] bg-[linear-gradient(180deg,#525252,#171717)]" />
                <span className="absolute -right-[3px] top-[162px] h-16 w-[3px] rounded-r-[2px] bg-[linear-gradient(180deg,#525252,#171717)]" />

                <div className="rounded-[51px] bg-[#080808] p-[8px] shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]">
                  <div className="relative overflow-hidden rounded-[43px] bg-[#050505]">
                    <div className="relative bg-[radial-gradient(130%_85%_at_50%_-15%,#1a2416_0%,#0b0f08_42%,#050505_100%)] px-[18px] pb-3 pt-[13px] text-white">
                      <div className="relative flex items-center justify-between text-[12px] font-semibold text-white/80">
                        <span className="tabular-nums tracking-tight">9:41</span>
                        <span className="flex items-center gap-1.5">
                          <span className="flex items-end gap-[2px]">
                            {[4, 6, 8, 10].map((h) => (
                              <i
                                key={h}
                                className="w-[2.5px] rounded-full bg-white/55"
                                style={{ height: h }}
                              />
                            ))}
                          </span>
                          <svg viewBox="0 0 16 12" className="h-[10px] w-[13px] fill-white/55">
                            <path d="M8 11.2 5.7 8.9a3.3 3.3 0 0 1 4.6 0L8 11.2Zm0-4a6.3 6.3 0 0 0-4.5 1.9L2 7.7a8.6 8.6 0 0 1 12 0l-1.5 1.4A6.3 6.3 0 0 0 8 7.2Zm0-3.9a9.8 9.8 0 0 0-7 2.9L-.4 4.8a12 12 0 0 1 16.8 0l-1.4 1.4a9.8 9.8 0 0 0-7-2.9Z" />
                          </svg>
                          <span className="relative flex h-[11px] w-[21px] items-center rounded-[3.5px] border border-white/40 p-[1.5px]">
                            <i className="h-full w-[68%] rounded-[1.5px] bg-white/75" />
                            <i className="absolute -right-[3px] top-1/2 h-[4px] w-[2px] -translate-y-1/2 rounded-r-[1px] bg-white/40" />
                          </span>
                        </span>
                      </div>

                      <div className="absolute left-1/2 top-[8px] z-20 flex h-[27px] w-[96px] -translate-x-1/2 items-center justify-end rounded-full bg-black pr-2 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.07)]">
                        <span className="size-[9px] rounded-full bg-[radial-gradient(circle_at_35%_30%,#1f3f1b,#06120a)] shadow-[inset_0_0_2px_rgba(255,255,255,0.35)]" />
                      </div>

                      <div className="relative mt-6 flex items-center justify-between">
                        <div>
                          <p className="text-[12px] text-white/75">Selamat pagi,</p>
                          <b className="text-[15.5px] font-bold tracking-[-0.02em]">Rani</b>
                        </div>
                        <span className="grid size-8 place-items-center rounded-full bg-white/10 text-white/75 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.09)]">
                          <Icon name="smile" size={15} />
                        </span>
                      </div>

                      <div className="relative mt-4 overflow-hidden rounded-[22px] bg-[linear-gradient(150deg,#1e2c18_0%,#13200f_45%,#0b1308_100%)] p-4 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.11),inset_0_1px_0_rgba(255,255,255,0.18)]">
                        <div className="relative flex items-start justify-between">
                          <div>
                            <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-white/75">
                              Total saldo
                            </p>
                            <b className="mt-1.5 block text-[23px] font-extrabold leading-none tracking-[-0.035em]">
                              Rp 1.240.000
                            </b>
                          </div>
                          <span className="grid size-7 place-items-center rounded-full bg-white/10 text-white/70 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.1)]">
                            <Icon name="arrow-ur" size={12} />
                          </span>
                        </div>

                        <svg viewBox="0 0 200 46" className="relative mt-3 h-[42px] w-full" fill="none">
                          <defs>
                            <linearGradient id="gt-spark-fill" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="var(--accent-3)" stopOpacity="0.4" />
                              <stop offset="100%" stopColor="var(--accent-3)" stopOpacity="0" />
                            </linearGradient>
                          </defs>
                          <path
                            d="M0 36 22 29 44 33 66 21 88 25 110 14 132 19 154 9 176 14 200 5 200 46 0 46Z"
                            fill="url(#gt-spark-fill)"
                          />
                          <path
                            d="M0 36 22 29 44 33 66 21 88 25 110 14 132 19 154 9 176 14 200 5"
                            stroke="var(--accent-3)"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <circle cx="200" cy="5" r="3" fill="var(--accent-3)" />
                        </svg>

                        <div className="relative mt-1 flex items-center justify-between text-[12px] font-medium text-white/70">
                          <span>Sen</span>
                          <span>Rab</span>
                          <span>Jum</span>
                          <span>Min</span>
                        </div>
                      </div>

                      <div className="relative mt-4 grid grid-cols-4 gap-2">
                        {[
                          ["arrow-ur", "Kirim"],
                          ["layers", "Produk"],
                          ["file", "Tagihan"],
                          ["chart", "Statistik"],
                        ].map(([icon, label]) => (
                          <div key={label} className="grid justify-items-center gap-1.5">
                            <span className="grid size-10 place-items-center rounded-[14px] bg-white/[0.07] text-white/80 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]">
                              <Icon name={icon} size={16} />
                            </span>
                            <span className="text-[12px] font-medium text-white/75">{label}</span>
                          </div>
                        ))}
                      </div>

                      <div className="relative mt-4">
                        <div className="flex items-center justify-between">
                          <b className="text-[12px] font-semibold tracking-[-0.01em]">
                            Transaksi terakhir
                          </b>
                          <span className="text-[12px] font-medium text-white/75">Lihat semua</span>
                        </div>
                        <div className="mt-2 grid gap-1.5">
                          {[
                            ["Pembayaran", "Hari ini", "− Rp 240.000", "file", false],
                            ["Top up", "Kemarin", "+ Rp 1.500.000", "arrow-ur", true],
                            ["Langganan", "12 Des", "− Rp 89.000", "layers", false],
                          ].map(([title, time, amount, icon, positive]) => (
                            <div
                              key={title as string}
                              className="flex items-center gap-2.5 rounded-[14px] bg-white/[0.045] px-2.5 py-2 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.05)]"
                            >
                              <span className="grid size-7 flex-none place-items-center rounded-[9px] bg-white/[0.09] text-white/70 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.07)]">
                                <Icon name={icon as string} size={11} />
                              </span>
                              <span className="min-w-0 flex-1">
                                <b className="block text-[12px] font-semibold leading-tight">
                                  {title}
                                </b>
                                <small className="block text-[12px] text-white/70">{time}</small>
                              </span>
                              <span
                                className={`text-[12px] font-semibold tabular-nums ${
                                  positive ? "text-[var(--accent-3)]" : "text-white/75"
                                }`}
                              >
                                {amount}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="relative mt-4 flex items-center justify-around rounded-full bg-white/[0.06] px-2 py-2 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.07)]">
                        {["globe", "chart", "plus", "users"].map((icon, index) => (
                          <span
                            key={icon}
                            className={`grid size-7 place-items-center rounded-full ${
                              index === 0
                                ? "bg-[var(--accent-3)] text-[#06210a] shadow-[0_4px_12px_-2px_rgba(0,0,0,0.6)]"
                                : "text-white/70"
                            }`}
                          >
                            <Icon name={icon} size={13} />
                          </span>
                        ))}
                      </div>

                      <div className="mx-auto mt-3 h-1 w-24 rounded-full bg-white/25" />
                    </div>

                    {/* kilau kaca di atas layar */}
                    <div className="pointer-events-none absolute inset-0 rounded-[43px] bg-[linear-gradient(112deg,rgba(255,255,255,0.1)_0%,rgba(255,255,255,0.02)_26%,transparent_46%,rgba(255,255,255,0.03)_76%,rgba(255,255,255,0.07)_100%)]" />
                    <div className="pointer-events-none absolute inset-y-12 left-0 w-px bg-white/12" />
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        <p className="mt-6 text-center font-mono text-[12px] text-faint">
          Ilustrasi antarmuka aplikasi.
        </p>
      </div>
    </section>
  );
}
