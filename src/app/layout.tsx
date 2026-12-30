import type { Metadata, Viewport } from "next";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: {
    default: "GrowTech Innovation | Jasa Pembuatan Website, Aplikasi & Cloud",
    template: "%s | GrowTech Innovation",
  },
  description:
    "GrowTech membantu bisnis tumbuh lewat website, aplikasi mobile, dan infrastruktur cloud yang cepat, rapi, dan siap berkembang.",
  metadataBase: new URL("https://growtech.id"),
  openGraph: {
    title: "GrowTech Innovation | Studio Digital untuk Bisnis yang Tumbuh",
    description:
      "Website, aplikasi mobile, dan infrastruktur cloud dalam satu tim yang berpengalaman.",
    type: "website",
    locale: "id_ID",
  },
};

const themeScript = `try{var t=localStorage.getItem("gt-theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.setAttribute("data-theme","dark")}catch(e){}`;

const revealScript = `try{var p=location.pathname;if(!/^\\/(admin|login|forgot-password|reset-password)(\\/|$)/.test(p)&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.reveal="on"}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script dangerouslySetInnerHTML={{ __html: revealScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
