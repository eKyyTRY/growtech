import Link from "next/link";
import { saveProjectAction } from "@/app/admin/actions";
import {
  Field,
  FormGrid,
  SelectField,
  TextareaField,
} from "@/components/admin/Fields";
import { COVERS, type ProjectInput } from "@/lib/admin";

type Props = { project?: ProjectInput & { id: number } };

export function ProjectForm({ project }: Props) {
  const today = new Date().toISOString().slice(0, 10);

  return (
    <form action={saveProjectAction} encType="multipart/form-data" className="card p-6 md:p-8">
      {project && <input type="hidden" name="id" value={project.id} />}

      <FormGrid>
        <Field
          label="Judul proyek"
          name="title"
          defaultValue={project?.title}
          required
          placeholder="Company profile klinik kesehatan"
        />
        <Field
          label="Klien"
          name="client"
          defaultValue={project?.client}
          placeholder="Nama klien atau bisnis"
        />
      </FormGrid>

      <div className="mt-5">
        <FormGrid>
          <Field
            label="Slug"
            name="slug"
            defaultValue={project?.slug}
            placeholder="otomatis-dari-judul"
            hint="Kosongkan untuk dibuat otomatis dari judul."
          />
          <Field
            label="Kategori"
            name="category"
            defaultValue={project?.category}
            placeholder="Keuangan pribadi"
          />
        </FormGrid>
      </div>

      <div className="mt-5">
        <FormGrid>
          <Field
            label="Tahun"
            name="year"
            defaultValue={project?.year}
            placeholder="2026"
          />
          <Field
            label="Logo produk"
            name="logo"
            defaultValue={project?.logo}
            placeholder="/products/nama-logo.png"
            hint="Path gambar di folder public atau URL dari menu Media."
          />
        </FormGrid>
      </div>

      <div className="mt-5">
        <label className="admin-label" htmlFor="logo_file">
          Atau unggah logo baru
        </label>
        <input
          id="logo_file"
          name="logo_file"
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          className="admin-input pt-[10px]"
        />
        <p className="admin-help">
          Opsional. Jika diisi, logo ini menggantikan path di atas. Maksimal 3 MB.
        </p>
      </div>

      <div className="mt-5">
        <TextareaField
          label="Ringkasan"
          name="summary"
          defaultValue={project?.summary}
          rows={3}
          required
          placeholder="Satu atau dua kalimat untuk kartu proyek dan meta description."
        />
      </div>

      <div className="mt-5 grid gap-5">
        <TextareaField
          label="Masalah"
          name="problem"
          defaultValue={project?.problem}
          rows={4}
          hint="Apa yang dihadapi klien sebelum proyek dikerjakan."
        />
        <TextareaField
          label="Solusi"
          name="solution"
          defaultValue={project?.solution}
          rows={4}
          hint="Apa yang GrowTech kerjakan."
        />
        <TextareaField
          label="Hasil"
          name="result"
          defaultValue={project?.result}
          rows={4}
          hint="Hasil yang terlihat setelah proyek berjalan. Tulis wajar dan bisa dipertanggungjawabkan."
        />
      </div>

      <div className="mt-5">
        <TextareaField
          label="Layanan terkait"
          name="services"
          defaultValue={project?.services.join("\n")}
          rows={3}
          hint="Satu layanan per baris."
        />
      </div>

      <div className="mt-5">
        <TextareaField
          label="Teknologi"
          name="stack"
          defaultValue={project?.stack.join("\n")}
          rows={3}
          hint="Satu teknologi per baris."
        />
      </div>

      <div className="mt-5">
        <FormGrid>
          <SelectField
            label="Cover"
            name="cover"
            defaultValue={project?.cover ?? COVERS[0]}
            options={COVERS}
          />
          <Field
            label="Tanggal selesai"
            name="published_at"
            type="date"
            defaultValue={project?.published_at ?? today}
          />
        </FormGrid>
      </div>

      <div className="mt-5">
        <label className="admin-label" htmlFor="cover_file">
          Atau unggah cover baru
        </label>
        <input
          id="cover_file"
          name="cover_file"
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          className="admin-input pt-[10px]"
        />
        <p className="admin-help">
          Opsional. Menggantikan pilihan cover di atas. Maksimal 3 MB.
        </p>
      </div>

      <div className="mt-5">
        <FormGrid>
          <Field
            label="URL proyek (opsional)"
            name="url"
            defaultValue={project?.url}
            placeholder="https://contoh.id"
          />
          <Field
            label="Urutan tampil"
            name="sort_order"
            type="number"
            defaultValue={project?.sort_order ?? 0}
          />
        </FormGrid>
      </div>

      <div className="mt-7 flex flex-wrap gap-2.5">
        <button type="submit" className="btn">
          Simpan proyek
        </button>
        <Link href="/admin/projects" className="btn btn-ghost">
          Batal
        </Link>
      </div>
    </form>
  );
}
