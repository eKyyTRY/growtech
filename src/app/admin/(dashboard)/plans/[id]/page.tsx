import Link from "next/link";
import { notFound } from "next/navigation";
import { PlanForm } from "@/components/admin/PlanForm";
import { getAdminPlan } from "@/lib/admin";

export const dynamic = "force-dynamic";

type PageProps = { params: Promise<{ id: string }> };

export default async function EditPlanPage({ params }: PageProps) {
  const { id } = await params;
  const plan = await getAdminPlan(Number(id));
  if (!plan) notFound();

  return (
    <div>
      <Link href="/admin/plans" className="inline-flex min-h-11 items-center text-[12px] font-semibold text-muted hover:text-ink">
        ← Semua paket
      </Link>
      <h1 className="mt-2 text-[26px] font-extrabold tracking-[-0.035em]">Edit paket</h1>
      <p className="mt-1 text-[13.5px] text-muted">{plan.name}</p>
      <div className="mt-6">
        <PlanForm plan={plan} />
      </div>
    </div>
  );
}
