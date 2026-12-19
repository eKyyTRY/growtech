import Link from "next/link";
import { SITE, whatsappLink } from "@/lib/site";
import type { Service } from "@/lib/types";
import { ContactForm } from "./ContactForm";
import { Icon } from "./Icon";

const channels = [
  {
    icon: "mail",
    label: "Email",
    value: SITE.email,
    note: "Balasan di hari kerja",
    href: `mailto:${SITE.email}`,
  },
  {
    icon: "chat",
    label: "WhatsApp",
    value: "Chat via WhatsApp",
    note: "Senin sampai Jumat, 09.00-18.00 WIB",
    href: whatsappLink,
  },
  {
    icon: "pin",
    label: "Lokasi",
    value: "Indonesia",
    note: "Melayani klien di seluruh nusantara",
  },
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
      <div className="container-x grid gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
        <div data-reveal="0" data-reveal-dir="left">
          {showIntro && (
            <>
              <p className="eyebrow">Hubungi Kami</p>
              <h2 className="mt-4 text-[clamp(30px,3.9vw,48px)] font-extrabold leading-[1.08] tracking-[-0.04em] text-balance">
                Ceritakan kebutuhan Anda.
              </h2>
              <p className="mt-4 max-w-[48ch] text-[16.5px] leading-[1.75] text-muted">
                Konsultasi awal gratis. Isi formulir atau hubungi kami langsung, kami
                bantu memetakan langkah berikutnya tanpa komitmen.
              </p>
            </>
          )}

          <div className={`grid gap-3 ${showIntro ? "mt-8" : ""}`}>
            {channels.map((channel) => {
              const content = (
                <>
                  <span className="icon-tile">
                    <Icon name={channel.icon} size={19} />
                  </span>
                  <div className="min-w-0">
                    <p className="font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-faint">
                      {channel.label}
                    </p>
                    <p className="truncate text-[15px] font-semibold">{channel.value}</p>
                    <p className="font-mono text-[12px] text-muted">{channel.note}</p>
                  </div>
                </>
              );
              if (!channel.href) {
                return (
                  <div key={channel.label} className="card flex items-center gap-4 p-4 md:p-5">
                    {content}
                  </div>
                );
              }
              return (
                <a
                  key={channel.label}
                  href={channel.href}
                  target={channel.href.startsWith("http") ? "_blank" : undefined}
                  rel={channel.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group card card-hover flex items-center gap-4 p-4 md:p-5"
                >
                  {content}
                </a>
              );
            })}
          </div>

          <div className="mt-6">
            <Link
              href="/faq"
              className="inline-flex min-h-11 items-center font-mono text-[12px] font-semibold uppercase tracking-[0.08em] text-accent hover:underline"
            >
              Lihat pertanyaan umum
            </Link>
          </div>
        </div>

        <div className="relative" data-reveal="2" data-reveal-dir="right">
          <ContactForm services={services.map(({ id, title }) => ({ id, title }))} />
        </div>
      </div>
    </section>
  );
}
