import type { MetadataRoute } from "next";
import { getCareers, getPlans, getPosts, getProjects } from "@/lib/content";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-dynamic";

const staticRoutes: { path: string; priority: number; changeFrequency: "daily" | "weekly" | "monthly" }[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/layanan", priority: 0.9, changeFrequency: "monthly" },
  { path: "/layanan/pengembangan-website", priority: 0.8, changeFrequency: "monthly" },
  { path: "/layanan/aplikasi-mobile", priority: 0.8, changeFrequency: "monthly" },
  { path: "/layanan/cloud-infrastruktur", priority: 0.8, changeFrequency: "monthly" },
  { path: "/layanan/video-company-profile", priority: 0.8, changeFrequency: "monthly" },
  { path: "/layanan/konsultasi-teknologi", priority: 0.8, changeFrequency: "monthly" },
  { path: "/harga", priority: 0.9, changeFrequency: "monthly" },
  { path: "/maintenance", priority: 0.9, changeFrequency: "monthly" },
  { path: "/proyek", priority: 0.8, changeFrequency: "weekly" },
  { path: "/proses", priority: 0.7, changeFrequency: "monthly" },
  { path: "/tentang", priority: 0.6, changeFrequency: "monthly" },
  { path: "/testimoni", priority: 0.6, changeFrequency: "monthly" },
  { path: "/blog", priority: 0.8, changeFrequency: "weekly" },
  { path: "/faq", priority: 0.7, changeFrequency: "monthly" },
  { path: "/panduan", priority: 0.6, changeFrequency: "monthly" },
  { path: "/karir", priority: 0.6, changeFrequency: "weekly" },
  { path: "/partner", priority: 0.6, changeFrequency: "monthly" },
  { path: "/kontak", priority: 0.8, changeFrequency: "monthly" },
  { path: "/kebijakan-privasi", priority: 0.3, changeFrequency: "monthly" },
  { path: "/syarat-ketentuan", priority: 0.3, changeFrequency: "monthly" },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const base = staticRoutes.map((route) => ({
    url: `${SITE_URL}${route.path}`,
    lastModified: now,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  try {
    const [plans, projects, posts, careers] = await Promise.all([
      getPlans("project"),
      getProjects(),
      getPosts(),
      getCareers(false),
    ]);
    const maintenance = await getPlans("maintenance");
    return [
      ...base,
      ...plans.map((plan) => ({
        url: `${SITE_URL}/harga/${plan.slug}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.8,
      })),
      ...maintenance.map((plan) => ({
        url: `${SITE_URL}/harga/${plan.slug}`,
        lastModified: now,
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
      ...projects.map((project) => ({
        url: `${SITE_URL}/proyek/${project.slug}`,
        lastModified: new Date(`${project.published_at}T00:00:00Z`),
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
      ...posts.map((post) => ({
        url: `${SITE_URL}/blog/${post.slug}`,
        lastModified: new Date(`${post.published_at}T00:00:00Z`),
        changeFrequency: "monthly" as const,
        priority: 0.6,
      })),
      ...careers.map((career) => ({
        url: `${SITE_URL}/karir/${career.slug}`,
        lastModified: now,
        changeFrequency: "weekly" as const,
        priority: 0.5,
      })),
    ];
  } catch {
    return base;
  }
}
