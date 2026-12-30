import Link from "next/link";
import { notFound } from "next/navigation";
import { CareerForm } from "@/components/admin/CareerForm";
import { getAdminCareer } from "@/lib/admin";

export const dynamic = "force-dynamic";

type PageProps = { params: Promise<{ id: string }> };

export default async function EditCareerPage({ params }: PageProps) {
  const { id } = await params;
  const career = await getAdminCareer(Number(id));
  if (!career) notFound();

  return (
    <div>
      <Link href="/admin/careers" className="inline-flex min-h-11 items-center text-[12px] font-semibold text-muted hover:text-ink">
        ← Semua lowongan
      </Link>
      <h1 className="mt-2 text-[26px] font-extrabold tracking-[-0.035em]">Edit lowongan</h1>
      <p className="mt-1 text-[13.5px] text-muted">{career.title}</p>
      <div className="mt-6">
        <CareerForm career={career} />
      </div>
    </div>
  );
}
