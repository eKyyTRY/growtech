import { query } from "@/lib/db";
import type { Career, Faq, Plan, Post, Project, Service, Testimonial } from "@/lib/types";

export async function getServices(): Promise<Service[]> {
  return query<Service>(
    "select id, icon, title, description, tags, category from services order by sort_order, id"
  );
}

export async function getPlans(category = "project"): Promise<Plan[]> {
  return query<Plan>(
    `select id, coalesce(slug, id::text) as slug, name, audience, price, price_note,
            features, highlighted, cta_label, category
     from plans where category = $1 order by sort_order, id`,
    [category]
  );
}

export async function getAllPlans(): Promise<Plan[]> {
  return query<Plan>(
    `select id, coalesce(slug, id::text) as slug, name, audience, price, price_note,
            features, highlighted, cta_label, category
     from plans order by category desc, sort_order, id`
  );
}

export async function getPlan(slug: string): Promise<Plan | null> {
  const rows = await query<Plan>(
    `select id, coalesce(slug, id::text) as slug, name, audience, price, price_note,
            features, highlighted, cta_label, category
     from plans where slug = $1`,
    [slug]
  );
  return rows[0] ?? null;
}

export async function getFaqs(): Promise<Faq[]> {
  return query<Faq>(
    "select id, question, answer from faqs order by sort_order, id"
  );
}

export async function getPosts(limit?: number, includeDrafts = false): Promise<Post[]> {
  const where = includeDrafts
    ? ""
    : "where is_published = true and published_at <= current_date";
  return query<Post>(
    `select id, slug, title, excerpt, body, category, cover, is_published,
            to_char(published_at, 'YYYY-MM-DD') as published_at
     from posts ${where}
     order by published_at desc, id desc
     ${limit ? "limit $1" : ""}`,
    limit ? [limit] : []
  );
}

export async function getPost(slug: string): Promise<Post | null> {
  const rows = await query<Post>(
    `select id, slug, title, excerpt, body, category, cover, is_published,
            to_char(published_at, 'YYYY-MM-DD') as published_at
     from posts where slug = $1 and is_published = true and published_at <= current_date`,
    [slug]
  );
  return rows[0] ?? null;
}

export async function getTestimonials(): Promise<Testimonial[]> {
  return query<Testimonial>(
    `select id, quote, name, role, initials
     from testimonials where is_published = true
     order by sort_order, id`
  );
}

export async function getProjects(limit?: number): Promise<Project[]> {
  return query<Project>(
    `select id, slug, title, client, category, summary, problem, solution, result,
            services, stack, cover, logo, url, year,
            to_char(published_at, 'YYYY-MM-DD') as published_at
     from projects order by sort_order, published_at desc, id desc
     ${limit ? "limit $1" : ""}`,
    limit ? [limit] : []
  );
}

export async function getProject(slug: string): Promise<Project | null> {
  const rows = await query<Project>(
    `select id, slug, title, client, category, summary, problem, solution, result,
            services, stack, cover, logo, url, year,
            to_char(published_at, 'YYYY-MM-DD') as published_at
     from projects where slug = $1`,
    [slug]
  );
  return rows[0] ?? null;
}

export async function getCareers(openOnly = true): Promise<Career[]> {
  return query<Career>(
    `select id, slug, title, type, location, summary, description, requirements, is_open
     from careers ${openOnly ? "where is_open = true" : ""}
     order by sort_order, id`
  );
}

export async function getCareer(slug: string): Promise<Career | null> {
  const rows = await query<Career>(
    `select id, slug, title, type, location, summary, description, requirements, is_open
     from careers where slug = $1`,
    [slug]
  );
  return rows[0] ?? null;
}

export function formatDate(value: string): string {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value}T00:00:00Z`));
}
