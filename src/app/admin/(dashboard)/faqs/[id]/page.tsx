import Link from "next/link";
import { notFound } from "next/navigation";
import { FaqForm } from "@/components/admin/FaqForm";
import { getAdminFaq } from "@/lib/admin";

export const dynamic = "force-dynamic";

type PageProps = { params: Promise<{ id: string }> };

export default async function EditFaqPage({ params }: PageProps) {
  const { id } = await params;
  const faq = await getAdminFaq(Number(id));
  if (!faq) notFound();

  return (
    <div>
      <Link href="/admin/faqs" className="inline-flex min-h-11 items-center text-[12px] font-semibold text-muted hover:text-ink">
        ← Semua FAQ
      </Link>
      <h1 className="mt-2 text-[26px] font-extrabold tracking-[-0.035em]">Edit FAQ</h1>
      <p className="mt-1 line-clamp-1 text-[13.5px] text-muted">{faq.question}</p>
      <div className="mt-6">
        <FaqForm faq={faq} />
      </div>
    </div>
  );
}
