"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./Icon";

type Tech = { name: string; slug: string };

type Member = {
  name: string;
  initials: string;
  role: string;
  tagline: string;
  bio: string;
  stack: Tech[];
};

const team: Member[] = [
  {
    name: "Moh. Febri Nurdiansyah",
    initials: "MF",
    role: "Founder & Chief Marketing Officer",
    tagline: "Strategi & pertumbuhan",
    bio: "Mengatur strategi pemasaran, konten, dan cara GrowTech memperkenalkan layanan ke calon klien. Fokusnya memastikan pesan yang disampaikan sesuai kebutuhan bisnis dan mudah dipahami.",
    stack: [
      { name: "Meta Ads", slug: "meta" },
      { name: "Google Ads", slug: "googleads" },
      { name: "Google Analytics", slug: "googleanalytics" },
      { name: "Semrush", slug: "semrush" },
      { name: "Mailchimp", slug: "mailchimp" },
      { name: "Buffer", slug: "buffer" },
      { name: "Canva", slug: "canva" },
      { name: "Notion", slug: "notion" },
    ],
  },
  {
    name: "Muhamad Rezky Ananda Putra",
    initials: "RA",
    role: "Founder & Chief Technology Officer",
    tagline: "Kode & arsitektur",
    bio: "Mengarahkan pilihan teknologi dan mutu pengerjaan proyek. Ikut meninjau struktur aplikasi, keamanan, dan kesiapan sistem sebelum dirilis ke pengguna.",
    stack: [
      { name: "TypeScript", slug: "ts" },
      { name: "JavaScript", slug: "js" },
      { name: "React", slug: "react" },
      { name: "Next.js", slug: "nextjs" },
      { name: "Node.js", slug: "nodejs" },
      { name: "NestJS", slug: "nestjs" },
      { name: "PostgreSQL", slug: "postgres" },
      { name: "Prisma", slug: "prisma" },
      { name: "Redis", slug: "redis" },
      { name: "Docker", slug: "docker" },
      { name: "Cloudflare", slug: "cloudflare" },
      { name: "Git", slug: "git" },
    ],
  },
  {
    name: "Muhammad Fikri Sabilillah",
    initials: "FS",
    role: "Founder & Chief Financial Officer",
    tagline: "Biaya & penawaran",
    bio: "Mengatur perhitungan biaya proyek, penawaran, dan alur pembayaran. Memastikan rincian biaya ditulis jelas dan disepakati sebelum pekerjaan dimulai.",
    stack: [
      { name: "Excel", slug: "excel" },
      { name: "Google Sheets", slug: "sheets" },
      { name: "QuickBooks", slug: "quickbooks" },
      { name: "Xero", slug: "xero" },
      { name: "Stripe", slug: "stripe" },
      { name: "Wise", slug: "wise" },
      { name: "Airtable", slug: "airtable" },
      { name: "Notion", slug: "notion" },
    ],
  },
  {
    name: "Aswin Bagas Dewa Nala",
    initials: "AB",
    role: "Leader of Social Media Specialist",
    tagline: "Konten & media sosial",
    bio: "Memimpin tim konten media sosial untuk klien. Menyusun jadwal unggahan, gaya visual, dan laporan performa supaya brand tetap aktif dan konsisten.",
    stack: [
      { name: "TikTok", slug: "tiktok" },
      { name: "Instagram", slug: "instagram" },
      { name: "Meta Ads", slug: "meta" },
      { name: "YouTube", slug: "youtube" },
      { name: "CapCut", slug: "capcut" },
      { name: "Canva", slug: "canva" },
      { name: "Buffer", slug: "buffer" },
      { name: "Hootsuite", slug: "hootsuite" },
    ],
  },
  {
    name: "M. Hanif Fadlurrohman Hidayatullah",
    initials: "MH",
    role: "Leader of UI/UX Designer",
    tagline: "Antarmuka & pengalaman",
    bio: "Memimpin proses desain antarmuka, dari wireframe sampai prototipe. Memastikan alur mudah dipahami dan tampilan konsisten di setiap halaman.",
    stack: [
      { name: "Figma", slug: "figma" },
      { name: "Sketch", slug: "sketch" },
      { name: "Framer", slug: "framer" },
      { name: "Webflow", slug: "webflow" },
      { name: "Photoshop", slug: "ps" },
      { name: "Illustrator", slug: "ai" },
      { name: "After Effects", slug: "ae" },
      { name: "Premiere Pro", slug: "pr" },
      { name: "Tailwind CSS", slug: "tailwind" },
    ],
  },
  {
    name: "Dhani Putra Setiyawan",
    initials: "DP",
    role: "Network System Administrator",
    tagline: "Server & jaringan",
    bio: "Membantu menyiapkan dan memantau server, domain, serta backup. Belajar langsung menangani konfigurasi jaringan dan keamanan dasar bersama tim.",
    stack: [
      { name: "Linux", slug: "linux" },
      { name: "Ubuntu", slug: "ubuntu" },
      { name: "Debian", slug: "debian" },
      { name: "Nginx", slug: "nginx" },
      { name: "Bash", slug: "bash" },
      { name: "Cloudflare", slug: "cloudflare" },
      { name: "Proxmox", slug: "proxmox" },
      { name: "Docker", slug: "docker" },
      { name: "Tailscale", slug: "tailscale" },
      { name: "Grafana", slug: "grafana" },
      { name: "Prometheus", slug: "prometheus" },
      { name: "Wireshark", slug: "wireshark" },
      { name: "Hetzner", slug: "hetzner" },
    ],
  },
];

const stackGroups: { label: string; items: Tech[] }[] = [
  {
    label: "Frontend",
    items: [
      { name: "TypeScript", slug: "ts" },
      { name: "JavaScript", slug: "js" },
      { name: "React", slug: "react" },
      { name: "Next.js", slug: "nextjs" },
      { name: "Vue", slug: "vue" },
      { name: "Angular", slug: "angular" },
      { name: "Nuxt", slug: "nuxt" },
      { name: "Svelte", slug: "svelte" },
      { name: "Astro", slug: "astro" },
      { name: "Vite", slug: "vite" },
      { name: "Tailwind CSS", slug: "tailwind" },
      { name: "Sass", slug: "sass" },
      { name: "HTML", slug: "html" },
      { name: "CSS", slug: "css" },
    ],
  },
  {
    label: "Backend & Data",
    items: [
      { name: "Node.js", slug: "nodejs" },
      { name: "NestJS", slug: "nestjs" },
      { name: "PHP", slug: "php" },
      { name: "Laravel", slug: "laravel" },
      { name: "Python", slug: "python" },
      { name: "Go", slug: "go" },
      { name: "Rust", slug: "rust" },
      { name: "Java", slug: "java" },
      { name: "PostgreSQL", slug: "postgres" },
      { name: "MySQL", slug: "mysql" },
      { name: "MongoDB", slug: "mongodb" },
      { name: "Redis", slug: "redis" },
      { name: "Prisma", slug: "prisma" },
      { name: "GraphQL", slug: "graphql" },
      { name: "Supabase", slug: "supabase" },
      { name: "Firebase", slug: "firebase" },
    ],
  },
  {
    label: "Mobile",
    items: [
      { name: "Flutter", slug: "flutter" },
      { name: "Dart", slug: "dart" },
      { name: "Kotlin", slug: "kotlin" },
      { name: "Swift", slug: "swift" },
      { name: "React Native", slug: "react" },
    ],
  },
  {
    label: "Cloud & DevOps",
    items: [
      { name: "Docker", slug: "docker" },
      { name: "Kubernetes", slug: "kubernetes" },
      { name: "Terraform", slug: "terraform" },
      { name: "AWS", slug: "aws" },
      { name: "Google Cloud", slug: "googlecloud" },
      { name: "Azure", slug: "azure" },
      { name: "Cloudflare", slug: "cloudflare" },
      { name: "Vercel", slug: "vercel" },
      { name: "Nginx", slug: "nginx" },
      { name: "Linux", slug: "linux" },
      { name: "Ubuntu", slug: "ubuntu" },
      { name: "Debian", slug: "debian" },
      { name: "Bash", slug: "bash" },
      { name: "Git", slug: "git" },
      { name: "GitHub", slug: "github" },
      { name: "Grafana", slug: "grafana" },
      { name: "Prometheus", slug: "prometheus" },
      { name: "Postman", slug: "postman" },
    ],
  },
  {
    label: "Desain & Konten",
    items: [
      { name: "Figma", slug: "figma" },
      { name: "Sketch", slug: "sketch" },
      { name: "Framer", slug: "framer" },
      { name: "Webflow", slug: "webflow" },
      { name: "Photoshop", slug: "ps" },
      { name: "Illustrator", slug: "ai" },
      { name: "After Effects", slug: "ae" },
      { name: "Premiere Pro", slug: "pr" },
      { name: "Canva", slug: "canva" },
      { name: "CapCut", slug: "capcut" },
    ],
  },
  {
    label: "Marketing & Bisnis",
    items: [
      { name: "Meta Ads", slug: "meta" },
      { name: "Google Ads", slug: "googleads" },
      { name: "Google Analytics", slug: "googleanalytics" },
      { name: "Semrush", slug: "semrush" },
      { name: "Mailchimp", slug: "mailchimp" },
      { name: "Buffer", slug: "buffer" },
      { name: "Hootsuite", slug: "hootsuite" },
      { name: "TikTok", slug: "tiktok" },
      { name: "Instagram", slug: "instagram" },
      { name: "YouTube", slug: "youtube" },
      { name: "Excel", slug: "excel" },
      { name: "Google Sheets", slug: "sheets" },
      { name: "QuickBooks", slug: "quickbooks" },
      { name: "Xero", slug: "xero" },
      { name: "Stripe", slug: "stripe" },
      { name: "Wise", slug: "wise" },
      { name: "Airtable", slug: "airtable" },
      { name: "Notion", slug: "notion" },
    ],
  },
];

const AUTOPLAY_MS = 5000;

function TechChip({ tech }: { tech: Tech }) {
  return (
    <li
      title={tech.name}
      className="group/tech inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] py-1 pl-1 pr-2.5 text-[12px] font-medium text-white/85 transition-all duration-200 hover:-translate-y-0.5 hover:border-white/25 hover:bg-white/[0.08] sm:gap-2 sm:py-1.5 sm:pl-1.5 sm:pr-3 sm:text-[13px]"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/tech/${tech.slug}.svg`}
        alt=""
        width={22}
        height={22}
        loading="lazy"
        className="size-[18px] flex-none rounded-[5px] transition-transform duration-200 group-hover/tech:scale-110 sm:size-[22px]"
      />
      {tech.name}
    </li>
  );
}

export function TeamCarousel() {
  const [paused, setPaused] = useState(false);
  const [nav, setNav] = useState({ index: 0, prev: 0, dir: 1 });
  const { index, prev, dir } = nav;
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const go = (step: number) => {
    setNav((s) => ({
      prev: s.index,
      dir: step < 0 ? -1 : 1,
      index: (s.index + step + team.length) % team.length,
    }));
  };

  const jump = (target: number) => {
    setNav((s) => ({
      prev: s.index,
      dir: target >= s.index ? 1 : -1,
      index: target,
    }));
  };

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => {
      setNav((s) => ({
        prev: s.index,
        dir: 1,
        index: (s.index + 1) % team.length,
      }));
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(timer);
  }, [index, paused]);

  return (
    <section id="tim" className="min-w-0 scroll-mt-32 border-t border-line pt-12">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-md bg-accent-soft px-2.5 py-1 text-[12px] font-semibold text-accent">
              <Icon name="users" size={13} />
              Tim Kami
            </span>
            <span className="text-[12.5px] font-medium tabular-nums text-faint sm:hidden">
              {index + 1} / {team.length}
            </span>
          </div>
          <h2 className="mt-3 text-[clamp(26px,3vw,38px)] font-extrabold leading-[1.12] tracking-[-0.035em]">
            Tenaga Ahli
          </h2>
          <p className="mt-3 max-w-[56ch] text-[14.5px] leading-[1.75] text-muted">
            GrowTech punya tim kecil dengan peran masing-masing. Setiap proyek ditangani
            langsung oleh orang yang bertanggung jawab di bidangnya.
          </p>
        </div>

        <div className="flex flex-none items-center gap-2.5 max-sm:hidden">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Anggota sebelumnya"
            className="grid size-11 place-items-center rounded-full border border-line bg-card text-ink transition-colors hover:border-accent hover:text-accent"
          >
            <Icon name="arrow" size={16} className="rotate-180" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Anggota berikutnya"
            className="grid size-11 place-items-center rounded-full border border-line bg-card text-ink transition-colors hover:border-accent hover:text-accent"
          >
            <Icon name="arrow" size={16} />
          </button>
          <span className="ml-1 text-[12.5px] text-faint">
            {index + 1} / {team.length}
          </span>
        </div>
      </div>

      <div
        className="mt-6 touch-pan-y select-none sm:select-auto"
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") setPaused(true);
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") setPaused(false);
        }}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        onTouchStart={(e) => {
          const t = e.touches[0];
          touchStart.current = { x: t.clientX, y: t.clientY };
          setPaused(true);
        }}
        onTouchEnd={(e) => {
          const start = touchStart.current;
          touchStart.current = null;
          setPaused(false);
          if (!start) return;
          const t = e.changedTouches[0];
          const dx = t.clientX - start.x;
          const dy = t.clientY - start.y;
          if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) {
            go(dx < 0 ? 1 : -1);
          }
        }}
        onTouchCancel={() => {
          touchStart.current = null;
          setPaused(false);
        }}
      >
        <div className="overflow-hidden rounded-2xl">
          <div className="grid">
            {team.map((member, memberIndex) => {
              const isActive = memberIndex === index;
              const isLeaving = memberIndex === prev && prev !== index;
              const offset = isActive ? 0 : isLeaving ? -dir * 100 : dir * 100;
              return (
                <article
                  key={member.name}
                  aria-hidden={!isActive}
                  inert={!isActive}
                  className={`col-start-1 row-start-1 min-w-0 transition-[transform,opacity] duration-[900ms] ease-[cubic-bezier(0.22,0.61,0.36,1)] will-change-[transform,opacity] motion-reduce:transition-none ${
                    isActive
                      ? "z-10 opacity-100"
                      : "pointer-events-none opacity-0"
                  }`}
                  style={{
                    transform: `translate3d(${offset}%, 0, 0) scale(${isActive ? 1 : 0.97})`,
                  }}
                >
                  <div className="relative h-full overflow-hidden rounded-2xl border border-line bg-[#08090a] p-5 text-white sm:p-6 md:p-8">
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:44px_44px] [mask-image:radial-gradient(ellipse_at_top_left,black_10%,transparent_72%)]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full bg-emerald-400/10 blur-3xl"
                    />

                    <div className="relative">
                      <div className="flex items-center gap-3.5 sm:gap-4">
                        <span className="grid size-14 flex-none place-items-center rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.10] to-white/[0.02] text-[20px] font-bold tracking-[-0.03em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] sm:size-[72px] sm:text-[24px]">
                          {member.initials}
                        </span>
                        <div className="min-w-0 flex-1">
                          <h3 className="text-[20px] font-bold leading-tight tracking-[-0.03em] sm:text-[22px] md:text-[24px]">
                            {member.name}
                          </h3>
                          <p className="mt-1 text-[13px] leading-snug text-white/65 sm:text-[14px]">
                            {member.role}
                          </p>
                          <p className="mt-1.5 text-[12px] font-semibold uppercase leading-snug tracking-[0.12em] text-emerald-300/70 sm:tracking-[0.14em]">
                            {member.tagline}
                          </p>
                        </div>
                      </div>

                      <p className="mt-5 max-w-[70ch] text-[13.5px] leading-[1.7] text-white/70 sm:mt-6 sm:text-[15px] sm:leading-[1.85]">
                        {member.bio}
                      </p>

                      <div className="mt-5 border-t border-white/10 pt-4 sm:mt-6 sm:pt-5">
                        <div className="flex items-center justify-between gap-3">
                          <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-white/40">
                            Tech Stack
                          </p>
                          <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[12px] font-medium text-white/50">
                            {member.stack.length} tools
                          </span>
                        </div>
                        <ul className="mt-3 flex flex-wrap gap-1.5 sm:mt-4 sm:gap-2">
                          {member.stack.map((tech) => (
                            <TechChip key={tech.name} tech={tech} />
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="mt-4 hidden justify-center gap-1.5 sm:flex">
          {team.map((item, itemIndex) => (
            <button
              key={item.name}
              type="button"
              onClick={() => jump(itemIndex)}
              aria-label={`Tampilkan ${item.name}`}
              aria-current={itemIndex === index}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                itemIndex === index ? "w-8 bg-accent" : "w-4 bg-strong hover:bg-faint"
              }`}
            />
          ))}
        </div>

        <div className="mt-4 flex items-center gap-1.5 sm:hidden">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Anggota sebelumnya"
            className="grid size-11 flex-none place-items-center rounded-full border border-line bg-card text-ink transition-colors active:scale-95 hover:border-accent hover:text-accent"
          >
            <Icon name="arrow" size={16} className="rotate-180" />
          </button>
          <div className="flex min-w-0 flex-1 items-center justify-center">
            {team.map((item, itemIndex) => (
              <button
                key={item.name}
                type="button"
                onClick={() => jump(itemIndex)}
                aria-label={`Tampilkan ${item.name}`}
                aria-current={itemIndex === index}
                className="grid h-11 max-w-10 flex-1 place-items-center"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    itemIndex === index ? "w-7 bg-accent" : "w-3.5 bg-strong"
                  }`}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Anggota berikutnya"
            className="grid size-11 flex-none place-items-center rounded-full border border-line bg-card text-ink transition-colors active:scale-95 hover:border-accent hover:text-accent"
          >
            <Icon name="arrow" size={16} />
          </button>
        </div>
      </div>

      <div className="mt-14">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Teknologi</p>
            <h2 className="mt-2 text-[clamp(22px,2.6vw,30px)] font-extrabold leading-[1.15] tracking-[-0.03em]">
              Stack yang kami kuasai.
            </h2>
          </div>
          <p className="max-w-[42ch] text-[13.5px] leading-[1.65] text-muted">
            Dari frontend, backend, mobile, cloud, desain, sampai pemasaran. Kami pilih
            teknologi yang paling pas untuk kebutuhan tiap proyek.
          </p>
        </div>

        <div className="mt-7 grid gap-4">
          {stackGroups.map((group) => (
            <div
              key={group.label}
              className="rounded-2xl border border-line bg-card p-4 md:p-5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[13px] font-bold uppercase tracking-[0.12em] text-ink">
                  {group.label}
                </h3>
                <span className="text-[12px] text-faint">{group.items.length} teknologi</span>
              </div>
              <ul className="mt-3.5 flex flex-wrap gap-2">
                {group.items.map((tech) => (
                  <li
                    key={`${group.label}-${tech.name}`}
                    title={tech.name}
                    className="group/tech flex items-center gap-2 rounded-lg border border-line bg-page py-1.5 pl-1.5 pr-2.5 text-[12.5px] font-medium text-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-strong hover:text-ink"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/tech/${tech.slug}.svg`}
                      alt=""
                      width={20}
                      height={20}
                      loading="lazy"
                      className="size-5 flex-none rounded-[4px] transition-transform duration-200 group-hover/tech:scale-110"
                    />
                    {tech.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
