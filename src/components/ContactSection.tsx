import Link from "next/link";
import type { Service } from "@/lib/types";
import { ContactForm } from "./ContactForm";
import { Icon } from "./Icon";

const channels = [
  ["mail", "Email", "halo@growtech.id", "Balasan dalam 1×24 jam kerja"],
  ["chat", "WhatsApp", "+62 8xx-xxxx-xxxx", "Senin–Jumat, 09.00–18.00 WIB"],
  ["pin", "Lokasi", "Indonesia", "Melayani klien di seluruh nusantara"],
];

export function ContactSection({
  services,
  showIntro = true,
}: {
  services: Service[];
  showIntro?: boolean;
}) {
  return (
    <section id="kontak" className="section-y relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      </div>

      <div className="container-x grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
        <div>
          {showIntro && (
            <>
              <p className="eyebrow">Hubungi Kami</p>
              <h2 className="mt-4 text-[clamp(30px,3.9vw,48px)] font-extrabold leading-[1.08] tracking-[-0.04em] text-balance">
                Ceritakan kebutuhan Anda.
              </h2>
              <p className="mt-4 max-w-[48ch] text-[16.5px] leading-[1.75] text-muted">
                Konsultasi awal gratis. Isi formulir atau hubungi kami langsung — kami
                bantu memetakan langkah berikutnya tanpa komitmen.
              </p>
            </>
          )}

          <div className={`grid gap-3 ${showIntro ? "mt-8" : ""}`}>
            {channels.map(([icon, label, value, note]) => (
              <div
                key={label}
                className="group card card-hover flex items-center gap-4 p-4 md:p-5"
              >
                <span className="icon-tile">
                  <Icon name={icon} size={19} />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[9.5px] font-semibold uppercase tracking-[0.14em] text-faint">
                    {label}
                  </p>
                  <p className="truncate text-[15px] font-semibold">{value}</p>
                  <p className="font-mono text-[10px] text-muted">{note}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              {[
                ["chat", "WhatsApp"],
                ["instagram", "Instagram"],
                ["tiktok", "TikTok"],
                ["github", "GitHub"],
              ].map(([icon, label]) => (
                <Link
                  key={label}
                  href="/kontak"
                  aria-label={label}
                  className="grid size-9 place-items-center rounded-full border border-line bg-card text-muted transition hover:-translate-y-0.5 hover:border-transparent hover:bg-signal hover:text-[#0a0c05]"
                >
                  <Icon name={icon} size={15} />
                </Link>
              ))}
            </div>
            <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
              <i className="size-2 animate-pulse-dot rounded-full bg-signal" />
              Menerima proyek baru
            </span>
          </div>
        </div>

        <div className="relative">
          <div className="pointer-events-none absolute -inset-3 -z-10 rounded-[34px] bg-signal opacity-20 blur-2xl" />
          <ContactForm services={services.map(({ id, title }) => ({ id, title }))} />
        </div>
      </div>
    </section>
  );
}
