import Link from "next/link";
import { savePostAction } from "@/app/admin/actions";
import { Field, FormGrid, SelectField, TextareaField } from "@/components/admin/Fields";
import { COVERS, type PostInput } from "@/lib/admin";

type Props = { post?: PostInput & { id: number } };

export function PostForm({ post }: Props) {
  const today = new Date().toISOString().slice(0, 10);

  return (
    <form action={savePostAction} className="card p-6 md:p-8">
      {post && <input type="hidden" name="id" value={post.id} />}

      <div className="grid gap-5">
        <Field
          label="Judul"
          name="title"
          defaultValue={post?.title}
          required
          placeholder="Judul artikel"
        />
      </div>

      <div className="mt-5">
        <FormGrid>
          <Field
            label="Slug"
            name="slug"
            defaultValue={post?.slug}
            placeholder="otomatis-dari-judul"
            hint="Kosongkan untuk dibuat otomatis dari judul."
          />
          <Field
            label="Kategori"
            name="category"
            defaultValue={post?.category}
            required
            placeholder="Website, Pemrograman"
          />
        </FormGrid>
      </div>

      <div className="mt-5">
        <TextareaField
          label="Ringkasan"
          name="excerpt"
          defaultValue={post?.excerpt}
          rows={3}
          required
          placeholder="Satu atau dua kalimat untuk kartu artikel dan meta description."
        />
      </div>

      <div className="mt-5">
        <TextareaField
          label="Isi artikel"
          name="body"
          defaultValue={post?.body}
          rows={14}
          required
          hint="Pisahkan paragraf dengan satu baris kosong."
        />
      </div>

      <div className="mt-5">
        <FormGrid>
          <SelectField
            label="Cover"
            name="cover"
            defaultValue={post?.cover ?? COVERS[0]}
            options={COVERS}
          />
          <Field
            label="Tanggal terbit"
            name="published_at"
            type="date"
            defaultValue={post?.published_at ?? today}
          />
        </FormGrid>
      </div>

      <div className="mt-7 flex flex-wrap gap-2.5">
        <button type="submit" className="btn">
          Simpan artikel
        </button>
        <Link href="/admin/posts" className="btn btn-ghost">
          Batal
        </Link>
      </div>
    </form>
  );
}
