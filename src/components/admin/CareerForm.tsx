import Link from "next/link";
import { saveCareerAction } from "@/app/admin/actions";
import {
  CheckboxField,
  Field,
  FormGrid,
  SelectField,
  TextareaField,
} from "@/components/admin/Fields";
import { CAREER_TYPES, type CareerInput } from "@/lib/admin";

type Props = { career?: CareerInput & { id: number } };

export function CareerForm({ career }: Props) {
  return (
    <form action={saveCareerAction} className="card p-6 md:p-8">
      {career && <input type="hidden" name="id" value={career.id} />}

      <FormGrid>
        <Field
          label="Nama posisi"
          name="title"
          defaultValue={career?.title}
          required
          placeholder="Frontend Developer"
        />
        <Field
          label="Slug"
          name="slug"
          defaultValue={career?.slug}
          placeholder="otomatis-dari-posisi"
          hint="Kosongkan untuk dibuat otomatis."
        />
      </FormGrid>

      <div className="mt-5">
        <FormGrid>
          <SelectField
            label="Tipe pekerjaan"
            name="type"
            defaultValue={career?.type ?? CAREER_TYPES[0]}
            options={CAREER_TYPES}
          />
          <Field
            label="Lokasi"
            name="location"
            defaultValue={career?.location}
            placeholder="Remote / Indonesia"
          />
        </FormGrid>
      </div>

      <div className="mt-5">
        <TextareaField
          label="Ringkasan"
          name="summary"
          defaultValue={career?.summary}
          rows={3}
          required
          placeholder="Satu atau dua kalimat untuk kartu lowongan."
        />
      </div>

      <div className="mt-5">
        <TextareaField
          label="Deskripsi pekerjaan"
          name="description"
          defaultValue={career?.description}
          rows={8}
          required
          hint="Pisahkan paragraf dengan satu baris kosong."
        />
      </div>

      <div className="mt-5">
        <TextareaField
          label="Kualifikasi"
          name="requirements"
          defaultValue={career?.requirements.join("\n")}
          rows={5}
          hint="Satu poin per baris."
        />
      </div>

      <div className="mt-5">
        <FormGrid>
          <Field
            label="Urutan tampil"
            name="sort_order"
            type="number"
            defaultValue={career?.sort_order ?? 0}
          />
          <div className="flex items-end">
            <CheckboxField
              label="Lowongan masih dibuka"
              name="is_open"
              defaultChecked={career?.is_open ?? true}
              hint="Nonaktifkan untuk menyembunyikan lowongan dari halaman karir."
            />
          </div>
        </FormGrid>
      </div>

      <div className="mt-7 flex flex-wrap gap-2.5">
        <button type="submit" className="btn">
          Simpan lowongan
        </button>
        <Link href="/admin/careers" className="btn btn-ghost">
          Batal
        </Link>
      </div>
    </form>
  );
}
