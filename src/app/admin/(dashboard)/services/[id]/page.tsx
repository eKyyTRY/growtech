import Link from "next/link";
import { notFound } from "next/navigation";
import { ServiceForm } from "@/components/admin/ServiceForm";
import { getAdminService } from "@/lib/admin";

export const dynamic = "force-dynamic";

type PageProps = { params: Promise<{ id: string }> };

export default async function EditServicePage({ params }: PageProps) {
  const { id } = await params;
  const service = await getAdminService(Number(id));
  if (!service) notFound();

  return (
    <div>
      <Link href="/admin/services" className="inline-flex min-h-11 items-center text-[12px] font-semibold text-muted hover:text-ink">
        ← Semua layanan
      </Link>
      <h1 className="mt-2 text-[26px] font-extrabold tracking-[-0.035em]">Edit layanan</h1>
      <p className="mt-1 text-[13.5px] text-muted">{service.title}</p>
      <div className="mt-6">
        <ServiceForm service={service} />
      </div>
    </div>
  );
}
