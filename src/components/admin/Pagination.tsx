import Link from "next/link";

type Props = {
  basePath: string;
  page: number;
  totalPages: number;
  query?: Record<string, string | undefined>;
};

export function Pagination({ basePath, page, totalPages, query = {} }: Props) {
  if (totalPages <= 1) return null;

  function hrefFor(target: number) {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(query)) {
      if (value) params.set(key, value);
    }
    if (target > 1) params.set("page", String(target));
    const suffix = params.toString();
    return suffix ? `${basePath}?${suffix}` : basePath;
  }

  return (
    <nav
      aria-label="Halaman"
      className="mt-4 flex flex-wrap items-center justify-between gap-2"
    >
      <p className="text-[12.5px] text-muted">
        Halaman {page} dari {totalPages}
      </p>
      <div className="flex items-center gap-2">
        {page > 1 ? (
          <Link href={hrefFor(page - 1)} className="admin-btn admin-btn-ghost">
            Sebelumnya
          </Link>
        ) : (
          <span className="admin-btn admin-btn-ghost pointer-events-none opacity-40">
            Sebelumnya
          </span>
        )}
        {page < totalPages ? (
          <Link href={hrefFor(page + 1)} className="admin-btn">
            Berikutnya
          </Link>
        ) : (
          <span className="admin-btn pointer-events-none opacity-40">Berikutnya</span>
        )}
      </div>
    </nav>
  );
}
