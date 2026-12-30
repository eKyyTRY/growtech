import Link from "next/link";
import { notFound } from "next/navigation";
import { TestimonialForm } from "@/components/admin/TestimonialForm";
import { getAdminTestimonial } from "@/lib/admin";

export const dynamic = "force-dynamic";

type PageProps = { params: Promise<{ id: string }> };

export default async function EditTestimonialPage({ params }: PageProps) {
  const { id } = await params;
  const testimonial = await getAdminTestimonial(Number(id));
  if (!testimonial) notFound();

  return (
    <div>
      <Link
        href="/admin/testimonials"
        className="inline-flex min-h-11 items-center text-[12px] font-semibold text-muted hover:text-ink"
      >
        ← Semua testimoni
      </Link>
      <h1 className="mt-2 text-[26px] font-extrabold tracking-[-0.035em]">Edit testimoni</h1>
      <p className="mt-1 text-[13.5px] text-muted">{testimonial.name}</p>
      <div className="mt-6">
        <TestimonialForm testimonial={testimonial} />
      </div>
    </div>
  );
}
