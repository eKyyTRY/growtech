import type { Metadata } from "next";
import Link from "next/link";
import { FaqSection } from "@/components/FaqSection";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { JsonLd } from "@/components/JsonLd";
import { getFaqs } from "@/lib/content";
import { faqJsonLd } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Jawaban untuk pertanyaan umum seputar pengerjaan website, aplikasi, harga, dan dukungan GrowTech.",
  alternates: { canonical: "/faq" },
};

export default async function FaqPage() {
  const faqs = await getFaqs();

  return (
    <main>
      <JsonLd data={faqJsonLd(faqs)} />
      <PageHero
        eyebrow="FAQ"
        title={
          <>
            Pertanyaan yang sering <span className="text-accent">ditanyakan</span>.
          </>
        }
        description="Kami kumpulkan pertanyaan yang paling sering muncul sebelum proyek dimulai. Kalau belum terjawab, hubungi kami lewat WhatsApp atau email."
        crumbs={[{ label: "Beranda", href: "/" }, { label: "FAQ" }]}
        actions={
          <Link href="/kontak" className="btn group">
            Ajukan pertanyaan
            <Icon name="arrow" size={17} className="transition-transform group-hover:translate-x-1" />
          </Link>
        }
      />

      <FaqSection faqs={faqs} showIntro={false} />
    </main>
  );
}
