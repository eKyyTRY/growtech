import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectForm } from "@/components/admin/ProjectForm";
import { getAdminProject } from "@/lib/admin";

export const dynamic = "force-dynamic";

type PageProps = { params: Promise<{ id: string }> };

export default async function EditProjectPage({ params }: PageProps) {
  const { id } = await params;
  const project = await getAdminProject(Number(id));
  if (!project) notFound();

  return (
    <div>
      <Link href="/admin/projects" className="inline-flex min-h-11 items-center text-[12px] font-semibold text-muted hover:text-ink">
        ← Semua proyek
      </Link>
      <h1 className="mt-2 text-[26px] font-extrabold tracking-[-0.035em]">Edit proyek</h1>
      <p className="mt-1 text-[13.5px] text-muted">{project.title}</p>
      <div className="mt-6">
        <ProjectForm project={project} />
      </div>
    </div>
  );
}
