const themes: Record<string, string> = {
  code: "radial-gradient(120% 120% at 12% 0%, rgba(255,255,255,.24), transparent 55%), radial-gradient(100% 100% at 100% 100%, rgba(255,255,255,.08), transparent 60%)",
  phone:
    "radial-gradient(120% 120% at 88% 0%, rgba(255,255,255,.22), transparent 55%), radial-gradient(100% 100% at 0% 100%, rgba(255,255,255,.1), transparent 60%)",
  cloud:
    "radial-gradient(120% 120% at 18% 8%, rgba(255,255,255,.2), transparent 55%), radial-gradient(100% 100% at 100% 92%, rgba(255,255,255,.1), transparent 60%)",
  layers:
    "radial-gradient(120% 120% at 82% 8%, rgba(255,255,255,.22), transparent 55%), radial-gradient(100% 100% at 8% 100%, rgba(255,255,255,.08), transparent 60%)",
};

export function Thumb({ cover }: { cover: string }) {
  return (
    <div className="thumb-dark group/thumb relative grid aspect-[16/10] place-items-center overflow-hidden rounded-2xl border border-line">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-80 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: themes[cover] ?? themes.code }}
      />
      <div aria-hidden="true" className="absolute inset-0 grid-bg opacity-[0.08]" />
      <span className="absolute left-4 top-3.5 z-10 text-[10px] font-semibold tracking-[0.06em] text-white/50">
        growtech.id
      </span>

      <span className="relative z-10 grid size-[68px] place-items-center rounded-2xl border border-white/20 bg-white/10 text-white shadow-[0_20px_40px_-20px_rgba(0,0,0,0.5)] backdrop-blur-sm transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3">
        {cover === "code" && (
          <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" />
          </svg>
        )}
        {cover === "phone" && (
          <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
            <path d="M11 18.5h2" />
          </svg>
        )}
        {cover === "cloud" && (
          <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M7 18a4.5 4.5 0 0 1-.5-9A6 6 0 0 1 18 10a4 4 0 0 1-.5 8H7z" />
          </svg>
        )}
        {cover === "layers" && (
          <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 3l9 5-9 5-9-5 9-5z" />
            <path d="M3 13l9 5 9-5" />
          </svg>
        )}
      </span>

      <span className="absolute bottom-3 left-4 z-10 inline-flex items-center gap-1.5 text-[10px] font-medium text-white/60">
        <span className="size-1 rounded-full bg-white/50" />
        GrowTech Journal
      </span>
    </div>
  );
}
