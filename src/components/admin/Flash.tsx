export function Flash({ saved, error }: { saved?: string; error?: string }) {
  if (!saved && !error) return null;

  return (
    <p
      className={`admin-flash ${error ? "admin-flash-error" : "admin-flash-ok"}`}
      role={error ? "alert" : "status"}
    >
      {error ?? saved}
    </p>
  );
}
