import { TestimonialForm } from "@/components/admin/TestimonialForm";

export default function NewTestimonialPage() {
  return (
    <div>
      <h1 className="text-[26px] font-extrabold tracking-[-0.035em]">Testimoni baru</h1>
      <p className="mt-1 text-[13.5px] text-muted">
        Testimoni tampil di halaman /testimoni sesuai urutan.
      </p>
      <div className="mt-6">
        <TestimonialForm />
      </div>
    </div>
  );
}
