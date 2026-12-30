import { PageHero } from "./PageHero";
import { getSiteSettings } from "@/lib/settings";

type Section = { heading: string; paragraphs: string[] };

export async function LegalDoc({
  eyebrow,
  title,
  description,
  updated,
  sections,
}: {
  eyebrow: string;
  title: string;
  description: string;
  updated: string;
  sections: Section[];
}) {
  const settings = await getSiteSettings();

  return (
    <main>
      <PageHero
        eyebrow={eyebrow}
        title={title}
        description={description}
        crumbs={[{ label: "Beranda", href: "/" }, { label: eyebrow }]}
      />

      <article className="container-x section-y">
        <div className="mx-auto max-w-[760px]">
          <p className="text-[12.5px] text-faint">Terakhir diperbarui: {updated}</p>

          <div className="mt-8 grid gap-8">
            {sections.map((section, index) => (
              <section key={section.heading}>
                <h2 className="text-[20px] font-bold tracking-[-0.03em]">
                  {index + 1}. {section.heading}
                </h2>
                <div className="prose-copy mt-3 text-[15px] leading-[1.8] text-muted">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          <p className="mt-10 rounded-2xl border border-line bg-soft px-5 py-4 text-[13.5px] leading-[1.7] text-muted">
            Pertanyaan tentang dokumen ini? Hubungi kami di{" "}
            <a href={`mailto:${settings.email}`} className="inline-flex min-h-11 items-center font-semibold text-ink underline underline-offset-4">
              {settings.email}
            </a>
            .
          </p>
        </div>
      </article>
    </main>
  );
}
