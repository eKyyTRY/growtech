import { query } from "@/lib/db";
import type { Faq, Plan, Post, Service } from "@/lib/types";

export async function getServices(): Promise<Service[]> {
  return query<Service>(
    "select id, icon, title, description, tags, category from services order by sort_order, id"
  );
}

export async function getPlans(): Promise<Plan[]> {
  return query<Plan>(
    `select id, name, audience, price, price_note, features, highlighted, cta_label
     from plans order by sort_order, id`
  );
}

export async function getFaqs(): Promise<Faq[]> {
  return query<Faq>(
    "select id, question, answer from faqs order by sort_order, id"
  );
}

export async function getPosts(limit?: number): Promise<Post[]> {
  return query<Post>(
    `select id, slug, title, excerpt, body, category, cover,
            to_char(published_at, 'YYYY-MM-DD') as published_at
     from posts order by published_at desc, id desc
     ${limit ? "limit $1" : ""}`,
    limit ? [limit] : []
  );
}

export async function getPost(slug: string): Promise<Post | null> {
  const rows = await query<Post>(
    `select id, slug, title, excerpt, body, category, cover,
            to_char(published_at, 'YYYY-MM-DD') as published_at
     from posts where slug = $1`,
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
