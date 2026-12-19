import Link from "next/link";
import { saveServiceAction } from "@/app/admin/actions";
import { Field, FormGrid, SelectField, TextareaField } from "@/components/admin/Fields";
import type { ServiceInput } from "@/lib/admin";

type Props = { service?: ServiceInput & { id: number } };

export function ServiceForm({ service }: Props) {
  return (
    <form action={saveServiceAction} className="card p-6 md:p-8">
      {service && <input type="hidden" name="id" value={service.id} />}

      <FormGrid>
        <Field
          label="Ikon"
          name="icon"
          defaultValue={service?.icon ?? "globe"}
          hint="Pilihan: globe, phone, cloud, chart, server, layers, code, pen, brief, users, life, cap, book, file, film, wrench, trend, card, palette, camera, zap, dashboard, bot, shield, rocket, refresh."
        />
        <SelectField
          label="Kategori"
          name="category"
          defaultValue={service?.category ?? "Build"}
          options={[
            { value: "Build", label: "Build: membangun produk" },
            { value: "Grow", label: "Grow: menumbuhkan & memasarkan" },
            { value: "Run", label: "Run: menjaga & memelihara" },
          ]}
        />
      </FormGrid>

      <div className="mt-5">
        <Field
          label="Judul layanan"
          name="title"
          defaultValue={service?.title}
          required
          placeholder="Pengembangan Website"
        />
      </div>

      <div className="mt-5">
        <TextareaField
          label="Deskripsi"
          name="description"
          defaultValue={service?.description}
          rows={4}
          required
        />
      </div>

      <div className="mt-5">
        <FormGrid>
          <TextareaField
            label="Tag"
            name="tags"
            defaultValue={service?.tags?.join("\n")}
            rows={4}
            hint="Satu tag per baris."
          />
          <Field
            label="Urutan tampil"
            name="sort_order"
            type="number"
            defaultValue={service?.sort_order ?? 0}
            hint="Angka kecil tampil lebih dulu."
          />
        </FormGrid>
      </div>

      <div className="mt-7 flex flex-wrap gap-2.5">
        <button type="submit" className="btn">
          Simpan layanan
        </button>
        <Link href="/admin/services" className="btn btn-ghost">
          Batal
        </Link>
      </div>
    </form>
  );
}
