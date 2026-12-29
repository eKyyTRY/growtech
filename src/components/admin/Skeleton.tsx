export function AdminListSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div aria-busy="true" aria-live="polite">
      <p className="sr-only">Memuat data...</p>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="h-8 w-40 rounded bg-soft" />
          <div className="mt-2 h-4 w-52 rounded bg-soft" />
        </div>
        <div className="h-11 w-32 rounded-xl bg-soft" />
      </div>
      <div className="card mt-6 overflow-hidden" aria-hidden="true">
        <div className="h-12 border-b border-line bg-soft/60" />
        {Array.from({ length: rows }).map((_, index) => (
          <div
            key={index}
            className="flex items-center gap-4 border-b border-line px-4 py-4 last:border-b-0"
          >
            <div className="h-4 w-1/4 rounded bg-soft" />
            <div className="h-4 w-1/5 rounded bg-soft" />
            <div className="h-4 flex-1 rounded bg-soft" />
            <div className="h-11 w-16 rounded-xl bg-soft" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminFormSkeleton({ fields = 5 }: { fields?: number }) {
  return (
    <div aria-busy="true" aria-live="polite">
      <p className="sr-only">Memuat formulir...</p>
      <div className="h-8 w-48 rounded bg-soft" aria-hidden="true" />
      <div className="mt-2 h-4 w-72 max-w-full rounded bg-soft" aria-hidden="true" />
      <div className="card mt-6 p-6" aria-hidden="true">
        <div className="grid gap-5">
          {Array.from({ length: fields }).map((_, index) => (
            <div key={index}>
              <div className="h-3 w-28 rounded bg-soft" />
              <div className="mt-2 h-11 w-full rounded-xl bg-soft" />
            </div>
          ))}
        </div>
        <div className="mt-6 h-11 w-32 rounded-xl bg-soft" />
      </div>
    </div>
  );
}

export function AuthCardSkeleton({ fields = 1 }: { fields?: number }) {
  return (
    <main className="auth-shell grid min-h-screen place-items-center bg-page px-5 py-16">
      <div className="w-full max-w-[420px]" aria-busy="true" aria-live="polite">
        <p className="sr-only">Memuat halaman...</p>
        <div className="mb-6 flex flex-col items-center" aria-hidden="true">
          <div className="h-5 w-28 rounded bg-soft" />
          <div className="mt-2 h-3 w-24 rounded bg-soft" />
        </div>
        <div className="card p-7 md:p-9" aria-hidden="true">
          <div className="mx-auto size-12 rounded-2xl bg-soft" />
          <div className="mx-auto mt-5 h-7 w-48 rounded bg-soft" />
          <div className="mx-auto mt-3 h-4 w-64 max-w-full rounded bg-soft" />
          <div className="mt-7 grid gap-4">
            {Array.from({ length: fields }).map((_, index) => (
              <div key={index}>
                <div className="h-3 w-24 rounded bg-soft" />
                <div className="mt-2 h-11 w-full rounded-xl bg-soft" />
              </div>
            ))}
          </div>
          <div className="mt-6 h-12 w-full rounded-xl bg-soft" />
        </div>
      </div>
    </main>
  );
}
