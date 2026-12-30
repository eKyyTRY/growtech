import Link from "next/link";
import { savePlanAction } from "@/app/admin/actions";
import {
  CheckboxField,
  Field,
  FormGrid,
  SelectField,
  TextareaField,
} from "@/components/admin/Fields";
import { PLAN_CATEGORIES, type PlanInput } from "@/lib/admin";

type Props = { plan?: PlanInput & { id: number } };

export function PlanForm({ plan }: Props) {
  return (
    <form action={savePlanAction} className="card p-6 md:p-8">
      {plan && <input type="hidden" name="id" value={plan.id} />}

      <FormGrid>
        <Field label="Nama paket" name="name" defaultValue={plan?.name} required />
        <Field
          label="Target pengguna"
          name="audience"
          defaultValue={plan?.audience}
          required
          placeholder="Website dinamis dengan panel admin"
        />
      </FormGrid>

      <div className="mt-5">
        <FormGrid>
          <Field
            label="Slug"
            name="slug"
            defaultValue={plan?.slug}
            placeholder="otomatis-dari-nama"
            hint="Dipakai di URL /harga/slug. Kosongkan untuk dibuat otomatis."
          />
          <SelectField
            label="Kategori paket"
            name="category"
            defaultValue={plan?.category ?? "project"}
            options={[
              { value: "project", label: "Proyek (tampil di /harga)" },
              { value: "maintenance", label: "Maintenance (tampil di /maintenance)" },
            ]}
          />
        </FormGrid>
      </div>

      <div className="mt-5">
        <FormGrid>
          <Field label="Harga" name="price" defaultValue={plan?.price} required placeholder="Rp 9 jt" />
          <Field
            label="Catatan harga"
            name="price_note"
            defaultValue={plan?.price_note}
            placeholder="mulai dari"
          />
        </FormGrid>
      </div>

      <div className="mt-5">
        <TextareaField
          label="Fitur"
          name="features"
          defaultValue={plan?.features.join("\n")}
          rows={5}
          hint="Satu fitur per baris."
        />
      </div>

      <div className="mt-5">
        <FormGrid>
          <Field
            label="Label tombol"
            name="cta_label"
            defaultValue={plan?.cta_label ?? "Pilih paket"}
          />
          <Field
            label="Urutan tampil"
            name="sort_order"
            type="number"
            defaultValue={plan?.sort_order ?? 0}
            hint="Angka kecil tampil lebih dulu."
          />
        </FormGrid>
      </div>

      <div className="mt-5">
        <CheckboxField
          label="Sorot paket ini"
          name="highlighted"
          defaultChecked={plan?.highlighted}
          hint="Paket yang disorot tampil lebih menonjol di halaman harga."
        />
      </div>

      <div className="mt-7 flex flex-wrap gap-2.5">
        <button type="submit" className="btn">
          Simpan paket
        </button>
        <Link href="/admin/plans" className="btn btn-ghost">
          Batal
        </Link>
      </div>
    </form>
  );
}
