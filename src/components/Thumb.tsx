import Image from "next/image";

const covers: Record<string, string> = {
  code: "/blog/teknologi-website.jpg",
  phone: "/blog/aplikasi-mobile.jpg",
  cloud: "/blog/cloud-server.jpg",
  layers: "/blog/dashboard-admin.jpg",
};

export function Thumb({ cover }: { cover: string }) {
  const src =
    covers[cover] ??
    (cover.startsWith("/") && !cover.startsWith("//") ? cover : covers.code);

  return (
    <div className="thumb-dark group/thumb relative aspect-[16/10] overflow-hidden rounded-2xl border border-line">
      <Image
        src={src}
        alt=""
        fill
        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/thumb:scale-[1.06]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.62)_0%,rgba(0,0,0,0.12)_46%,rgba(0,0,0,0.78)_100%)] transition-opacity duration-500 group-hover/thumb:opacity-85"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,transparent_45%,rgba(0,0,0,0.35)_100%)] opacity-0 transition-opacity duration-500 group-hover/thumb:opacity-100"
      />
      <span
        aria-hidden="true"
        className="thumb-glow pointer-events-none absolute inset-0 opacity-80 transition-opacity duration-500 group-hover/thumb:opacity-100"
      />

      <span className="absolute left-4 top-3.5 z-10 text-[12px] font-semibold text-white/85">
        growtech.id
      </span>

      <span className="absolute bottom-3 left-4 z-10 inline-flex items-center gap-1.5 text-[12px] font-medium text-white/85">
        <span className="size-1 rounded-full bg-white/60" />
        GrowTech Journal
      </span>
    </div>
  );
}
