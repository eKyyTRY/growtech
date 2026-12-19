import Link from "next/link";
import { deletePlanAction } from "@/app/admin/actions";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { Flash } from "@/components/admin/Flash";
import { getPlans } from "@/lib/content";

export const dynamic = "force-dynamic";

type PageProps = { searchParams: Promise<{ saved?: string; error?: string }> };

export default async function AdminPlansPage({ searchParams }: PageProps) {
  const [plans, params] = await Promise.all([getPlans(), searchParams]);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[26px] font-extrabold tracking-[-0.035em]">Paket harga</h1>
          <p className="mt-1 text-[13.5px] text-muted">{plans.length} paket ditampilkan.</p>
        </div>
        <Link href="/admin/plans/new" className="btn btn-sm">
          Tambah paket
        </Link>
      </div>

      <Flash saved={params.saved} error={params.error} />

      {plans.length === 0 ? (
        <p className="card mt-6 p-6 text-[13px] text-muted">
          Belum ada paket harga. Tambahkan paket pertama untuk menampilkannya di situs.
        </p>
      ) : (
        <div className="card mt-6 overflow-x-auto">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Paket</th>
                <th>Harga</th>
                <th>Fitur</th>
                <th className="text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {plans.map((plan) => (
                <tr key={plan.id}>
                  <td>
                    <p className="font-semibold">
                      {plan.name}
                      {plan.highlighted && (
                        <span className="ml-2 rounded-full bg-accent-soft px-2 py-0.5 font-mono text-[12px] font-bold uppercase tracking-[0.08em] text-accent">
                          sorot
                        </span>
                      )}
                    </p>
                    <p className="text-[12px] text-muted">{plan.audience}</p>
                  </td>
                  <td className="whitespace-nowrap text-muted">
                    {plan.price}
                    {plan.price_note && (
                      <span className="block text-[12px] text-faint">{plan.price_note}</span>
                    )}
                  </td>
                  <td className="text-[12px] text-muted">{plan.features.length} fitur</td>
                  <td>
                    <div className="flex items-center justify-end gap-2">
                      <Link href={`/admin/plans/${plan.id}`} className="admin-btn">
                        Edit
                      </Link>
                      <DeleteButton action={deletePlanAction} id={plan.id} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
