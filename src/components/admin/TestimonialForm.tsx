import Link from "next/link";
import { saveTestimonialAction } from "@/app/admin/actions";
import { CheckboxField, Field, FormGrid, TextareaField } from "@/components/admin/Fields";
import type { TestimonialInput } from "@/lib/admin";

type Props = { testimonial?: TestimonialInput & { id: number } };

export function TestimonialForm({ testimonial }: Props) {
  return (
    <form action={saveTestimonialAction} className="card p-6 md:p-8">
      {testimonial && <input type="hidden" name="id" value={testimonial.id} />}

      <div className="mt-0">
        <TextareaField
          label="Ulasan klien"
          name="quote"
          defaultValue={testimonial?.quote}
          rows={5}
          required
          placeholder="Ceritakan pengalaman klien dengan bahasa yang natural."
          hint="Tulis sesuai ucapan klien. Hindari klaim berlebihan."
        />
      </div>

      <div className="mt-5">
        <FormGrid>
          <Field
            label="Nama klien"
            name="name"
            defaultValue={testimonial?.name}
            required
            placeholder="Nama lengkap"
          />
          <Field
            label="Peran / bisnis"
            name="role"
            defaultValue={testimonial?.role}
            required
            placeholder="Owner Kopi Senja"
          />
        </FormGrid>
      </div>

      <div className="mt-5">
        <FormGrid>
          <Field
            label="Inisial avatar"
            name="initials"
            defaultValue={testimonial?.initials}
            placeholder="otomatis dari nama"
            hint="Maksimal 3 huruf. Kosongkan untuk dibuat otomatis."
          />
          <Field
            label="Urutan tampil"
            name="sort_order"
            type="number"
            defaultValue={testimonial?.sort_order ?? 0}
            hint="Angka kecil tampil lebih dulu."
          />
        </FormGrid>
      </div>

      <div className="mt-5">
        <CheckboxField
          label="Tampilkan di halaman testimoni"
          name="is_published"
          defaultChecked={testimonial?.is_published ?? true}
          hint="Nonaktifkan untuk menyembunyikan testimoni tanpa menghapusnya."
        />
      </div>

      <div className="mt-7 flex flex-wrap gap-2.5">
        <button type="submit" className="btn">
          Simpan testimoni
        </button>
        <Link href="/admin/testimonials" className="btn btn-ghost">
          Batal
        </Link>
      </div>
    </form>
  );
}
