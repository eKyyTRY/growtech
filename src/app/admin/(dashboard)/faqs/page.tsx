import Link from "next/link";
import { deleteFaqAction } from "@/app/admin/actions";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { Flash } from "@/components/admin/Flash";
import { getFaqs } from "@/lib/content";

export const dynamic = "force-dynamic";

type PageProps = { searchParams: Promise<{ saved?: string; error?: string }> };

export default async function AdminFaqsPage({ searchParams }: PageProps) {
  const [faqs, params] = await Promise.all([getFaqs(), searchParams]);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[26px] font-extrabold tracking-[-0.035em]">FAQ</h1>
          <p className="mt-1 text-[13.5px] text-muted">{faqs.length} pertanyaan.</p>
        </div>
        <Link href="/admin/faqs/new" className="btn btn-sm">
          Tambah FAQ
        </Link>
      </div>

      <Flash saved={params.saved} error={params.error} />

      {faqs.length === 0 ? (
        <p className="card mt-6 p-6 text-[13px] text-muted">
          Belum ada FAQ. Tambahkan pertanyaan pertama untuk menampilkannya di situs.
        </p>
      ) : (
        <div className="card mt-6 overflow-x-auto">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Pertanyaan</th>
                <th>Jawaban</th>
                <th className="text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {faqs.map((faq) => (
                <tr key={faq.id}>
                  <td className="max-w-[340px] font-semibold">{faq.question}</td>
                  <td className="max-w-[420px] text-[12px] text-muted">{faq.answer}</td>
                  <td>
                    <div className="flex items-center justify-end gap-2">
                      <Link href={`/admin/faqs/${faq.id}`} className="admin-btn">
                        Edit
                      </Link>
                      <DeleteButton action={deleteFaqAction} id={faq.id} />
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
