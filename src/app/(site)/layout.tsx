import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { RevealObserver } from "@/components/RevealObserver";
import { SiteBackdrop } from "@/components/SiteBackdrop";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { getSiteSettings } from "@/lib/settings";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSiteSettings();

  return (
    <div className="site-shell">
      <SiteBackdrop />
      <RevealObserver />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-xl focus:bg-ink focus:px-5 focus:text-sm focus:font-semibold focus:text-surface"
      >
        Lewati ke konten
      </a>
      <SiteHeader settings={settings} />
      <div id="main" className="relative z-10">{children}</div>
      <SiteFooter settings={settings} />
      <FloatingWhatsApp settings={settings} />
    </div>
  );
}
