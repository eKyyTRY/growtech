import Link from "next/link";
import { SITE, whatsappLinkFor } from "@/lib/site";
import { getSiteSettings } from "@/lib/settings";
import type { Service } from "@/lib/types";
import { ContactForm } from "./ContactForm";
import { Icon } from "./Icon";
import { SectionGrid } from "./SiteBackdrop";



export async function ContactSection({
  services,
  showIntro = true,
}: {
  services: Service[];
  showIntro?: boolean;
}) {
  const settings = await getSiteSettings();
  const channels = [
    {
      icon: "mail",
      label: "Email",
      value: settings.email,
      note: "Balasan di hari kerja",
      href: `mailto:${settings.email}`,
    },
    {
      icon: "chat",
      label: "WhatsApp",
      value: "Chat WhatsApp",
      note: "Senin sampai Jumat, 09.00-18.00 WIB",
      href: whatsappLinkFor({ page: "kontak" }, settings.whatsapp),
    },
    {
      icon: "pin",
      label: "Lokasi",
      value: "Indonesia",
      note: "Klien bisa dari seluruh Indonesia",
    },
  ];

  return (
    <section id="kontak" className="section-y relative overflow-hidden">
      <SectionGrid />
      <div className="container-x relative">
        <div className="mx-auto grid max-w-[1000px] gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
          <div className="relative" data-reveal="0">
            {showIntro && (
              <>
                <p className="eyebrow">Hubungi Kami</p>
                <h2 className="mt-3 text-[clamp(28px,3.2vw,40px)] font-extrabold leading-[1.1] tracking-[-0.035em] text-balance">
                  Ceritakan kebutuhan Anda.
                </h2>
                <p className="mt-3 max-w-[44ch] text-[15px] leading-[1.7] text-muted">
                  Konsultasi awal gratis. Isi formulir atau hubungi kami langsung. Nanti
                  kami bantu tentukan langkah berikutnya. Tidak harus lanjut kerja sama.
                </p>
              </>
            )}

            <div className={`grid gap-2 ${showIntro ? "mt-6" : ""}`}>
              {channels.map((channel) => {
                const content = (
                  <>
                    <Icon name={channel.icon} size={18} className="flex-none text-accent" />
                    <div className="min-w-0">
                      <p className="text-[12px] font-medium text-faint">{channel.label}</p>
                      <p className="truncate text-[14px] font-semibold">{channel.value}</p>
                      <p className="text-[12px] text-muted">{channel.note}</p>
                    </div>
                  </>
                );
                if (!channel.href) {
                  return (
                    <div key={channel.label} className="flex items-center gap-3 rounded-xl border border-line bg-card px-4 py-3">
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
                    className="flex items-center gap-3 rounded-xl border border-line bg-card px-4 py-3 transition-colors hover:border-strong"
                  >
                    {content}
                  </a>
                );
              })}
            </div>

            <div className="mt-4">
              <Link
                href="/faq"
                className="inline-flex min-h-11 items-center text-[13px] font-semibold text-accent hover:underline"
              >
                Lihat pertanyaan umum
              </Link>
            </div>
          </div>

          <div className="relative" data-reveal="2">
            <ContactForm services={services.map(({ id, title }) => ({ id, title }))} />
          </div>
        </div>
      </div>
    </section>
  );
}
