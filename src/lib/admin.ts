import { query } from "@/lib/db";

/* ------------------------------------------------------------------ */
/* Tipe masukan                                                        */
/* ------------------------------------------------------------------ */

export type PostInput = {
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  category: string;
  cover: string;
  published_at: string;
};

export type ServiceInput = {
  icon: string;
  title: string;
  description: string;
  tags: string[];
  category: string;
  sort_order: number;
};

export type PlanInput = {
  name: string;
  audience: string;
  price: string;
  price_note: string;
  features: string[];
  highlighted: boolean;
  cta_label: string;
  sort_order: number;
};

export type FaqInput = {
  question: string;
  answer: string;
  sort_order: number;
};

export type Lead = {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  service: string | null;
  message: string;
  status: string;
  created_at: string;
};

export const COVERS = ["code", "phone", "cloud", "layers"] as const;
export const LEAD_STATUS = ["baru", "diproses", "selesai"] as const;

/* ------------------------------------------------------------------ */
/* Pembacaan FormData                                                  */
/* ------------------------------------------------------------------ */

export function formText(form: FormData, key: string, max: number): string {
  const value = form.get(key);
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export function formInt(form: FormData, key: string, fallback = 0): number {
  const value = Number(formText(form, key, 10));
  return Number.isInteger(value) && value >= 0 ? value : fallback;
}

export function formBool(form: FormData, key: string): boolean {
  return form.get(key) === "on" || form.get(key) === "true";
}

export function formLines(form: FormData, key: string, maxItems = 30): string[] {
  return formText(form, key, 4000)
    .split(/\r?\n|,/)
    .map((item) => item.trim())
    .filter(Boolean)
    .slice(0, maxItems);
}

/* ------------------------------------------------------------------ */
/* Validasi                                                            */
/* ------------------------------------------------------------------ */

function required(value: string, label: string, min = 1): string {
  const trimmed = value.trim();
  if (trimmed.length < min) throw new Error(`${label} minimal ${min} karakter.`);
  return trimmed;
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function postSlug(input: PostInput): string {
  const slug = input.slug.trim() || slugify(input.title);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error("Slug hanya boleh huruf kecil, angka, dan tanda hubung.");
  }
  return slug;
}

function isoDate(value: string): string {
  return /^\d{4}-\d{2}-\d{2}$/.test(value)
    ? value
    : new Date().toISOString().slice(0, 10);
}

function cover(value: string): string {
  return (COVERS as readonly string[]).includes(value) ? value : COVERS[0];
}

/* ------------------------------------------------------------------ */
/* Statistik                                                           */
/* ------------------------------------------------------------------ */

export type AdminStats = {
  services: number;
  plans: number;
  posts: number;
  faqs: number;
  leads: number;
  new_leads: number;
};

export async function getAdminStats(): Promise<AdminStats> {
  const rows = await query<AdminStats>(
    `select
       (select count(*) from services)::int as services,
       (select count(*) from plans)::int as plans,
       (select count(*) from posts)::int as posts,
       (select count(*) from faqs)::int as faqs,
       (select count(*) from leads)::int as leads,
       (select count(*) from leads where status = 'baru')::int as new_leads`
  );
  return rows[0];
}

/* ------------------------------------------------------------------ */
/* Artikel                                                             */
/* ------------------------------------------------------------------ */

export async function getAdminPost(id: number) {
  const rows = await query<PostInput & { id: number }>(
    `select id, slug, title, excerpt, body, category, cover,
            to_char(published_at, 'YYYY-MM-DD') as published_at
     from posts where id = $1`,
    [id]
  );
  return rows[0] ?? null;
}

export async function createPost(input: PostInput): Promise<number> {
  const title = required(input.title, "Judul", 3);
  const body = required(input.body, "Isi artikel", 20);
  const excerpt = required(input.excerpt, "Ringkasan", 10);
  const rows = await query<{ id: number }>(
    `insert into posts (slug, title, excerpt, body, category, cover, published_at)
     values ($1, $2, $3, $4, $5, $6, $7)
     returning id`,
    [
      postSlug(input),
      title,
      excerpt,
      body,
      required(input.category, "Kategori"),
      cover(input.cover),
      isoDate(input.published_at),
    ]
  );
  return rows[0].id;
}

export async function updatePost(id: number, input: PostInput): Promise<void> {
  const title = required(input.title, "Judul", 3);
  const body = required(input.body, "Isi artikel", 20);
  const excerpt = required(input.excerpt, "Ringkasan", 10);
  const rows = await query<{ id: number }>(
    `update posts
     set slug = $1, title = $2, excerpt = $3, body = $4, category = $5,
         cover = $6, published_at = $7, updated_at = now()
     where id = $8
     returning id`,
    [
      postSlug(input),
      title,
      excerpt,
      body,
      required(input.category, "Kategori"),
      cover(input.cover),
      isoDate(input.published_at),
      id,
    ]
  );
  if (rows.length === 0) throw new Error("Artikel tidak ditemukan.");
}

export async function deletePost(id: number): Promise<void> {
  await query("delete from posts where id = $1", [id]);
}

/* ------------------------------------------------------------------ */
/* Layanan                                                             */
/* ------------------------------------------------------------------ */

export async function getAdminService(id: number) {
  const rows = await query<ServiceInput & { id: number }>(
    "select id, icon, title, description, tags, category, sort_order from services where id = $1",
    [id]
  );
  return rows[0] ?? null;
}

export async function createService(input: ServiceInput): Promise<number> {
  const rows = await query<{ id: number }>(
    `insert into services (icon, title, description, tags, category, sort_order)
     values ($1, $2, $3, $4, $5, $6)
     returning id`,
    [
      input.icon.trim() || "globe",
      required(input.title, "Judul", 3),
      required(input.description, "Deskripsi", 10),
      input.tags,
      input.category || "Build",
      input.sort_order,
    ]
  );
  return rows[0].id;
}

export async function updateService(id: number, input: ServiceInput): Promise<void> {
  const rows = await query<{ id: number }>(
    `update services
     set icon = $1, title = $2, description = $3, tags = $4,
         category = $5, sort_order = $6, updated_at = now()
     where id = $7
     returning id`,
    [
      input.icon.trim() || "globe",
      required(input.title, "Judul", 3),
      required(input.description, "Deskripsi", 10),
      input.tags,
      input.category || "Build",
      input.sort_order,
      id,
    ]
  );
  if (rows.length === 0) throw new Error("Layanan tidak ditemukan.");
}

export async function deleteService(id: number): Promise<void> {
  await query("delete from services where id = $1", [id]);
}

/* ------------------------------------------------------------------ */
/* Paket harga                                                         */
/* ------------------------------------------------------------------ */

export async function getAdminPlan(id: number) {
  const rows = await query<PlanInput & { id: number }>(
    `select id, name, audience, price, price_note, features, highlighted,
            cta_label, sort_order
     from plans where id = $1`,
    [id]
  );
  return rows[0] ?? null;
}

export async function createPlan(input: PlanInput): Promise<number> {
  const rows = await query<{ id: number }>(
    `insert into plans (name, audience, price, price_note, features, highlighted, cta_label, sort_order)
     values ($1, $2, $3, $4, $5, $6, $7, $8)
     returning id`,
    [
      required(input.name, "Nama paket", 2),
      required(input.audience, "Target pengguna", 5),
      required(input.price, "Harga"),
      input.price_note,
      input.features,
      input.highlighted,
      input.cta_label || "Pilih paket",
      input.sort_order,
    ]
  );
  return rows[0].id;
}

export async function updatePlan(id: number, input: PlanInput): Promise<void> {
  const rows = await query<{ id: number }>(
    `update plans
     set name = $1, audience = $2, price = $3, price_note = $4, features = $5,
         highlighted = $6, cta_label = $7, sort_order = $8, updated_at = now()
     where id = $9
     returning id`,
    [
      required(input.name, "Nama paket", 2),
      required(input.audience, "Target pengguna", 5),
      required(input.price, "Harga"),
      input.price_note,
      input.features,
      input.highlighted,
      input.cta_label || "Pilih paket",
      input.sort_order,
      id,
    ]
  );
  if (rows.length === 0) throw new Error("Paket tidak ditemukan.");
}

export async function deletePlan(id: number): Promise<void> {
  await query("delete from plans where id = $1", [id]);
}

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

export async function getAdminFaq(id: number) {
  const rows = await query<FaqInput & { id: number }>(
    "select id, question, answer, sort_order from faqs where id = $1",
    [id]
  );
  return rows[0] ?? null;
}

export async function createFaq(input: FaqInput): Promise<number> {
  const rows = await query<{ id: number }>(
    `insert into faqs (question, answer, sort_order)
     values ($1, $2, $3)
     returning id`,
    [
      required(input.question, "Pertanyaan", 8),
      required(input.answer, "Jawaban", 10),
      input.sort_order,
    ]
  );
  return rows[0].id;
}

export async function updateFaq(id: number, input: FaqInput): Promise<void> {
  const rows = await query<{ id: number }>(
    `update faqs
     set question = $1, answer = $2, sort_order = $3, updated_at = now()
     where id = $4
     returning id`,
    [
      required(input.question, "Pertanyaan", 8),
      required(input.answer, "Jawaban", 10),
      input.sort_order,
      id,
    ]
  );
  if (rows.length === 0) throw new Error("FAQ tidak ditemukan.");
}

export async function deleteFaq(id: number): Promise<void> {
  await query("delete from faqs where id = $1", [id]);
}

/* ------------------------------------------------------------------ */
/* Pesan masuk                                                         */
/* ------------------------------------------------------------------ */

export async function getLeads(): Promise<Lead[]> {
  return query<Lead>(
    `select id, name, email, phone, service, message, status,
            to_char(created_at, 'YYYY-MM-DD HH24:MI') as created_at
     from leads order by created_at desc, id desc`
  );
}

export async function updateLeadStatus(id: number, status: string): Promise<void> {
  if (!(LEAD_STATUS as readonly string[]).includes(status)) {
    throw new Error("Status tidak dikenal.");
  }
  await query("update leads set status = $1, updated_at = now() where id = $2", [status, id]);
}

export async function deleteLead(id: number): Promise<void> {
  await query("delete from leads where id = $1", [id]);
}
