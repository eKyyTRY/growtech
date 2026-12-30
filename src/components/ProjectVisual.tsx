import Image from "next/image";
import type { Project } from "@/lib/types";

const logoClasses: Record<string, string> = {
  "/products/kzstore-logo.png": "h-10 w-auto brightness-0 invert",
};

export function ProjectVisual({
  project,
  size = "card",
}: {
  project: Pick<Project, "title" | "category" | "logo" | "url">;
  size?: "card" | "hero";
}) {
  const domain = project.url ? project.url.replace(/^https?:\/\//, "").replace(/\/$/, "") : "";
  const aspect = size === "hero" ? "aspect-[16/10]" : "aspect-[16/9]";

  return (
    <div
      aria-hidden="true"
      className={`relative flex ${aspect} items-center justify-center overflow-hidden rounded-[14px] border border-white/10 bg-[#0b0b0b]`}
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.045)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_75%)]" />
      <div className="pointer-events-none absolute -left-10 -top-14 size-48 rounded-full bg-emerald-400/25 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-14 -right-8 size-44 rounded-full bg-teal-400/20 blur-3xl" />

      {domain && (
        <span className="absolute left-3 top-3 text-[12px] font-medium tracking-[-0.01em] text-white/55">
          {domain}
        </span>
      )}
      {project.category && (
        <span className="absolute bottom-3 right-3 max-w-[65%] truncate text-[12px] font-medium tracking-[-0.01em] text-white/45">
          {project.category}
        </span>
      )}

      <div className="relative flex items-center justify-center">
        <span className="absolute size-24 rounded-full border border-white/[0.07]" />
        <span className="absolute size-36 rounded-full border border-white/[0.04]" />
        <span className="absolute size-16 rounded-full bg-emerald-400/25 blur-2xl" />
        {project.logo ? (
          <Image
            src={project.logo}
            alt=""
            width={160}
            height={160}
            className={`relative transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 ${
              logoClasses[project.logo] ?? "size-16 w-auto"
            }`}
          />
        ) : (
          <span className="relative text-[20px] font-extrabold tracking-[-0.03em] text-white">
            {project.title}
          </span>
        )}
      </div>
    </div>
  );
}
