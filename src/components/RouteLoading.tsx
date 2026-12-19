export function RouteLoading() {
  return (
    <main className="container-x section-y" aria-busy="true" aria-live="polite">
      <p className="sr-only">Memuat halaman...</p>
      <div className="mx-auto max-w-[820px]">
        <div className="h-4 w-28 rounded bg-soft" />
        <div className="mt-6 h-12 w-3/4 max-w-[560px] rounded-xl bg-soft" />
        <div className="mt-4 h-5 w-full max-w-[520px] rounded bg-soft" />
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {[0, 1, 2].map((item) => (
            <div key={item} className="card p-6" aria-hidden="true">
              <div className="size-12 rounded-2xl bg-soft" />
              <div className="mt-5 h-5 w-2/3 rounded bg-soft" />
              <div className="mt-3 h-4 w-full rounded bg-soft" />
              <div className="mt-2 h-4 w-4/5 rounded bg-soft" />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
