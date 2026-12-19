import { PostForm } from "@/components/admin/PostForm";

export default function NewPostPage() {
  return (
    <div>
      <h1 className="text-[26px] font-extrabold tracking-[-0.035em]">Artikel baru</h1>
      <p className="mt-1 text-[13.5px] text-muted">
        Setelah disimpan, artikel langsung tampil di halaman blog.
      </p>
      <div className="mt-6">
        <PostForm />
      </div>
    </div>
  );
}
