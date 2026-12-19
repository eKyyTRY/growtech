import Image from "next/image";

const covers: Record<string, string> = {
  code: "/blog/teknologi-website.jpg",
  phone: "/blog/aplikasi-mobile.jpg",
  cloud: "/blog/cloud-server.jpg",
  layers: "/blog/dashboard-admin.jpg",
};

export function Thumb({ cover }: { cover: string }) {
  const src = covers[cover] ?? covers.code;

  return (
    <div className="thumb-dark group/thumb relative aspect-[16/10] overflow-hidden rounded-2xl border border-line">
      <Image
        src={src}
        alt=""
        fill
        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
        className="object-cover transition-transform duration-700 group-hover/thumb:scale-[1.04]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(4,19,10,0.62)_0%,rgba(4,19,10,0.12)_46%,rgba(4,19,10,0.78)_100%)]"
      />

      <span className="absolute left-4 top-3.5 z-10 text-[12px] font-semibold tracking-[0.06em] text-white/85">
        growtech.id
      </span>

      <span className="absolute bottom-3 left-4 z-10 inline-flex items-center gap-1.5 text-[12px] font-medium text-white/85">
        <span className="size-1 rounded-full bg-white/60" />
        GrowTech Journal
      </span>
    </div>
  );
}
