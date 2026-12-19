import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/CtaBand";
import { FaqSection } from "@/components/FaqSection";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { getFaqs } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Pertanyaan yang sering diajukan seputar pengerjaan website, aplikasi, harga, dan dukungan GrowTech.",
};

export default async function FaqPage() {
  const faqs = await getFaqs();

  return (
    <main>
      <PageHero
        eyebrow="FAQ"
        title={
          <>
            Jawaban cepat untuk <span className="grad-text">pertanyaan umum</span>.
          </>
        }
        description="Kami rangkum hal yang paling sering ditanyakan sebelum memulai proyek. Kalau belum terjawab, tim kami siap membantu lewat WhatsApp atau email."
        crumbs={[{ label: "Beranda", href: "/" }, { label: "FAQ" }]}
        actions={
          <Link href="/kontak" className="btn group">
            Ajukan pertanyaan
            <Icon name="arrow" size={17} className="transition-transform group-hover:translate-x-1" />
          </Link>
        }
      />

      <FaqSection faqs={faqs} showIntro={false} />
      <CtaBand />
    </main>
  );
}
