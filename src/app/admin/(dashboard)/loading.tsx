export default function AdminLoading() {
  return (
    <div aria-busy="true" aria-live="polite">
      <p className="sr-only">Memuat panel admin...</p>
      <div className="h-8 w-48 rounded bg-soft" />
      <div className="mt-3 h-4 w-72 rounded bg-soft" />
      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3" aria-hidden="true">
        {[0, 1, 2].map((item) => (
          <div key={item} className="card p-5">
            <div className="h-4 w-24 rounded bg-soft" />
            <div className="mt-4 h-8 w-16 rounded bg-soft" />
            <div className="mt-4 h-4 w-32 rounded bg-soft" />
          </div>
        ))}
      </div>
    </div>
  );
}
