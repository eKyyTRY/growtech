import { ProjectForm } from "@/components/admin/ProjectForm";

export default function NewProjectPage() {
  return (
    <div>
      <h1 className="text-[26px] font-extrabold tracking-[-0.035em]">Proyek baru</h1>
      <p className="mt-1 text-[13.5px] text-muted">Proyek tampil di halaman /proyek dan beranda.</p>
      <div className="mt-6">
        <ProjectForm />
      </div>
    </div>
  );
}
