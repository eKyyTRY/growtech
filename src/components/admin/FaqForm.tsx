import Link from "next/link";
import { saveFaqAction } from "@/app/admin/actions";
import { Field, TextareaField } from "@/components/admin/Fields";
import type { FaqInput } from "@/lib/admin";

type Props = { faq?: FaqInput & { id: number } };

export function FaqForm({ faq }: Props) {
  return (
    <form action={saveFaqAction} className="card p-6 md:p-8">
      {faq && <input type="hidden" name="id" value={faq.id} />}

      <Field label="Pertanyaan" name="question" defaultValue={faq?.question} required />

      <div className="mt-5">
        <TextareaField
          label="Jawaban"
          name="answer"
          defaultValue={faq?.answer}
          rows={5}
          required
        />
      </div>

      <div className="mt-5 max-w-[240px]">
        <Field
          label="Urutan tampil"
          name="sort_order"
          type="number"
          defaultValue={faq?.sort_order ?? 0}
          hint="Angka kecil tampil lebih dulu."
        />
      </div>

      <div className="mt-7 flex flex-wrap gap-2.5">
        <button type="submit" className="btn">
          Simpan FAQ
        </button>
        <Link href="/admin/faqs" className="btn btn-ghost">
          Batal
        </Link>
      </div>
    </form>
  );
}
