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
  is_published: boolean;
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
  slug: string;
  name: string;
  audience: string;
  price: string;
  price_note: string;
  features: string[];
  highlighted: boolean;
  cta_label: string;
  category: string;
  sort_order: number;
};

export type ProjectInput = {
  slug: string;
  title: string;
  client: string;
  category: string;
  summary: string;
  problem: string;
  solution: string;
  result: string;
  services: string[];
  stack: string[];
  cover: string;
  logo: string;
  url: string;
  year: string;
  published_at: string;
  sort_order: number;
};

export type CareerInput = {
  slug: string;
  title: string;
  type: string;
  location: string;
  summary: string;
  description: string;
  requirements: string[];
  is_open: boolean;
  sort_order: number;
};

export type PartnerApplication = {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  website: string | null;
  message: string;
  status: string;
  created_at: string;
};

export type FaqInput = {
  question: string;
  answer: string;
  sort_order: number;
};

export type TestimonialInput = {
  quote: string;
  name: string;
  role: string;
  initials: string;
  sort_order: number;
  is_published: boolean;
};

export type MediaItem = {
  id: number;
  filename: string;
  mime: string;
  size: number;
  created_at: string;
};

export type AdminActivity = {
  id: number;
  action: string;
  detail: string;
  created_at: string;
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
export const PLAN_CATEGORIES = ["project", "maintenance"] as const;
export const CAREER_TYPES = ["Full-time", "Part-time", "Magang", "Freelance"] as const;
export const PARTNER_STATUS = ["baru", "dihubungi", "diterima", "ditolak"] as const;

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

function uniqueSlug(value: string, fallback: string, label: string): string {
  const slug = value.trim() || slugify(fallback);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error(`${label} hanya boleh huruf kecil, angka, dan tanda hubung.`);
  }
  return slug;
}

function postSlug(input: PostInput): string {
  return uniqueSlug(input.slug, input.title, "Slug");
}

function isoDate(value: string): string {
  return /^\d{4}-\d{2}-\d{2}$/.test(value)
    ? value
    : new Date().toISOString().slice(0, 10);
}

function cover(value: string): string {
  const trimmed = value.trim();
  if ((COVERS as readonly string[]).includes(trimmed)) return trimmed;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return trimmed.slice(0, 300);
  return COVERS[0];
}

/* ------------------------------------------------------------------ */
/* Statistik                                                           */
/* ------------------------------------------------------------------ */

export type AdminStats = {
  services: number;
  plans: number;
  posts: number;
  drafts: number;
  faqs: number;
  leads: number;
  new_leads: number;
  projects: number;
  careers: number;
  partners: number;
  new_partners: number;
  testimonials: number;
  media: number;
};

export async function getAdminStats(): Promise<AdminStats> {
  const rows = await query<AdminStats>(
    `select
       (select count(*) from services)::int as services,
       (select count(*) from plans)::int as plans,
       (select count(*) from posts)::int as posts,
       (select count(*) from posts where is_published = false)::int as drafts,
       (select count(*) from faqs)::int as faqs,
       (select count(*) from leads)::int as leads,
       (select count(*) from leads where status = 'baru')::int as new_leads,
       (select count(*) from projects)::int as projects,
       (select count(*) from careers)::int as careers,
       (select count(*) from partner_applications)::int as partners,
       (select count(*) from partner_applications where status = 'baru')::int as new_partners,
       (select count(*) from testimonials)::int as testimonials,
       (select count(*) from media)::int as media`
  );
  return rows[0];
}

/* ------------------------------------------------------------------ */
/* Artikel                                                             */
/* ------------------------------------------------------------------ */

export async function getAdminPost(id: number) {
  const rows = await query<PostInput & { id: number }>(
    `select id, slug, title, excerpt, body, category, cover, is_published,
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
    `insert into posts (slug, title, excerpt, body, category, cover, published_at, is_published)
     values ($1, $2, $3, $4, $5, $6, $7, $8)
     returning id`,
    [
      postSlug(input),
      title,
      excerpt,
      body,
      required(input.category, "Kategori"),
      cover(input.cover),
      isoDate(input.published_at),
      input.is_published,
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
         cover = $6, published_at = $7, is_published = $8, updated_at = now()
     where id = $9
     returning id`,
    [
      postSlug(input),
      title,
      excerpt,
      body,
      required(input.category, "Kategori"),
      cover(input.cover),
      isoDate(input.published_at),
      input.is_published,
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
    `select id, coalesce(slug, id::text) as slug, name, audience, price, price_note,
            features, highlighted, cta_label, coalesce(nullif(category, ''), 'project') as category,
            sort_order
     from plans where id = $1`,
    [id]
  );
  return rows[0] ?? null;
}

export async function createPlan(input: PlanInput): Promise<number> {
  const rows = await query<{ id: number }>(
    `insert into plans (slug, name, audience, price, price_note, features, highlighted, cta_label, category, sort_order)
     values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
     returning id`,
    [
      uniqueSlug(input.slug, input.name, "Slug paket"),
      required(input.name, "Nama paket", 2),
      required(input.audience, "Target pengguna", 5),
      required(input.price, "Harga"),
      input.price_note,
      input.features,
      input.highlighted,
      input.cta_label || "Pilih paket",
      (PLAN_CATEGORIES as readonly string[]).includes(input.category) ? input.category : "project",
      input.sort_order,
    ]
  );
  return rows[0].id;
}

export async function updatePlan(id: number, input: PlanInput): Promise<void> {
  const rows = await query<{ id: number }>(
    `update plans
     set slug = $1, name = $2, audience = $3, price = $4, price_note = $5, features = $6,
         highlighted = $7, cta_label = $8, category = $9, sort_order = $10, updated_at = now()
     where id = $11
     returning id`,
    [
      uniqueSlug(input.slug, input.name, "Slug paket"),
      required(input.name, "Nama paket", 2),
      required(input.audience, "Target pengguna", 5),
      required(input.price, "Harga"),
      input.price_note,
      input.features,
      input.highlighted,
      input.cta_label || "Pilih paket",
      (PLAN_CATEGORIES as readonly string[]).includes(input.category) ? input.category : "project",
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
/* Proyek / portofolio                                                 */
/* ------------------------------------------------------------------ */

export async function getAdminProject(id: number) {
  const rows = await query<ProjectInput & { id: number }>(
    `select id, slug, title, client, category, summary, problem, solution, result,
            services, stack, cover, logo, url, year,
            to_char(published_at, 'YYYY-MM-DD') as published_at, sort_order
     from projects where id = $1`,
    [id]
  );
  return rows[0] ?? null;
}

export async function getAdminProjects(): Promise<(ProjectInput & { id: number })[]> {
  return query<ProjectInput & { id: number }>(
    `select id, slug, title, client, category, summary, problem, solution, result,
            services, stack, cover, logo, url, year,
            to_char(published_at, 'YYYY-MM-DD') as published_at, sort_order
     from projects order by sort_order, published_at desc, id desc`
  );
}

export async function createProject(input: ProjectInput): Promise<number> {
  const rows = await query<{ id: number }>(
    `insert into projects
       (slug, title, client, category, summary, problem, solution, result, services, stack, cover, logo, url, year, published_at, sort_order)
     values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16)
     returning id`,
    [
      uniqueSlug(input.slug, input.title, "Slug proyek"),
      required(input.title, "Judul proyek", 3),
      input.client,
      input.category,
      required(input.summary, "Ringkasan", 10),
      input.problem,
      input.solution,
      input.result,
      input.services,
      input.stack,
      cover(input.cover),
      input.logo,
      input.url,
      input.year,
      isoDate(input.published_at),
      input.sort_order,
    ]
  );
  return rows[0].id;
}

export async function updateProject(id: number, input: ProjectInput): Promise<void> {
  const rows = await query<{ id: number }>(
    `update projects
     set slug=$1, title=$2, client=$3, category=$4, summary=$5, problem=$6, solution=$7, result=$8,
         services=$9, stack=$10, cover=$11, logo=$12, url=$13, year=$14, published_at=$15,
         sort_order=$16, updated_at=now()
     where id=$17
     returning id`,
    [
      uniqueSlug(input.slug, input.title, "Slug proyek"),
      required(input.title, "Judul proyek", 3),
      input.client,
      input.category,
      required(input.summary, "Ringkasan", 10),
      input.problem,
      input.solution,
      input.result,
      input.services,
      input.stack,
      cover(input.cover),
      input.logo,
      input.url,
      input.year,
      isoDate(input.published_at),
      input.sort_order,
      id,
    ]
  );
  if (rows.length === 0) throw new Error("Proyek tidak ditemukan.");
}

export async function deleteProject(id: number): Promise<void> {
  await query("delete from projects where id = $1", [id]);
}

/* ------------------------------------------------------------------ */
/* Karir                                                               */
/* ------------------------------------------------------------------ */

export async function getAdminCareer(id: number) {
  const rows = await query<CareerInput & { id: number }>(
    `select id, slug, title, type, location, summary, description, requirements,
            is_open, sort_order
     from careers where id = $1`,
    [id]
  );
  return rows[0] ?? null;
}

export async function getAdminCareers(): Promise<(CareerInput & { id: number })[]> {
  return query<CareerInput & { id: number }>(
    `select id, slug, title, type, location, summary, description, requirements,
            is_open, sort_order
     from careers order by sort_order, id`
  );
}

export async function createCareer(input: CareerInput): Promise<number> {
  const rows = await query<{ id: number }>(
    `insert into careers (slug, title, type, location, summary, description, requirements, is_open, sort_order)
     values ($1,$2,$3,$4,$5,$6,$7,$8,$9)
     returning id`,
    [
      uniqueSlug(input.slug, input.title, "Slug lowongan"),
      required(input.title, "Nama posisi", 3),
      input.type || "Full-time",
      input.location || "Remote / Indonesia",
      required(input.summary, "Ringkasan", 10),
      required(input.description, "Deskripsi", 20),
      input.requirements,
      input.is_open,
      input.sort_order,
    ]
  );
  return rows[0].id;
}

export async function updateCareer(id: number, input: CareerInput): Promise<void> {
  const rows = await query<{ id: number }>(
    `update careers
     set slug=$1, title=$2, type=$3, location=$4, summary=$5, description=$6,
         requirements=$7, is_open=$8, sort_order=$9, updated_at=now()
     where id=$10
     returning id`,
    [
      uniqueSlug(input.slug, input.title, "Slug lowongan"),
      required(input.title, "Nama posisi", 3),
      input.type || "Full-time",
      input.location || "Remote / Indonesia",
      required(input.summary, "Ringkasan", 10),
      required(input.description, "Deskripsi", 20),
      input.requirements,
      input.is_open,
      input.sort_order,
      id,
    ]
  );
  if (rows.length === 0) throw new Error("Lowongan tidak ditemukan.");
}

export async function deleteCareer(id: number): Promise<void> {
  await query("delete from careers where id = $1", [id]);
}

/* ------------------------------------------------------------------ */
/* Pendaftaran partner                                                 */
/* ------------------------------------------------------------------ */

export async function getPartnerApplications(): Promise<PartnerApplication[]> {
  return query<PartnerApplication>(
    `select id, name, email, phone, company, website, message, status,
            to_char(created_at, 'YYYY-MM-DD HH24:MI') as created_at
     from partner_applications order by created_at desc, id desc`
  );
}

export async function updatePartnerStatus(id: number, status: string): Promise<void> {
  if (!(PARTNER_STATUS as readonly string[]).includes(status)) {
    throw new Error("Status tidak dikenal.");
  }
  await query(
    "update partner_applications set status = $1, updated_at = now() where id = $2",
    [status, id]
  );
}

export async function deletePartnerApplication(id: number): Promise<void> {
  await query("delete from partner_applications where id = $1", [id]);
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


/* ------------------------------------------------------------------ */
/* Testimoni                                                           */
/* ------------------------------------------------------------------ */

export async function getAdminTestimonial(id: number) {
  const rows = await query<TestimonialInput & { id: number }>(
    `select id, quote, name, role, initials, sort_order, is_published
     from testimonials where id = $1`,
    [id]
  );
  return rows[0] ?? null;
}

export async function getAdminTestimonials(): Promise<(TestimonialInput & { id: number })[]> {
  return query<TestimonialInput & { id: number }>(
    `select id, quote, name, role, initials, sort_order, is_published
     from testimonials order by sort_order, id`
  );
}

function defaultInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export async function createTestimonial(input: TestimonialInput): Promise<number> {
  const name = required(input.name, "Nama klien", 2);
  const rows = await query<{ id: number }>(
    `insert into testimonials (quote, name, role, initials, sort_order, is_published)
     values ($1, $2, $3, $4, $5, $6)
     returning id`,
    [
      required(input.quote, "Ulasan", 10),
      name,
      required(input.role, "Peran / bisnis", 2),
      input.initials.trim().slice(0, 3).toUpperCase() || defaultInitials(name),
      input.sort_order,
      input.is_published,
    ]
  );
  return rows[0].id;
}

export async function updateTestimonial(id: number, input: TestimonialInput): Promise<void> {
  const name = required(input.name, "Nama klien", 2);
  const rows = await query<{ id: number }>(
    `update testimonials
     set quote = $1, name = $2, role = $3, initials = $4, sort_order = $5,
         is_published = $6, updated_at = now()
     where id = $7
     returning id`,
    [
      required(input.quote, "Ulasan", 10),
      name,
      required(input.role, "Peran / bisnis", 2),
      input.initials.trim().slice(0, 3).toUpperCase() || defaultInitials(name),
      input.sort_order,
      input.is_published,
      id,
    ]
  );
  if (rows.length === 0) throw new Error("Testimoni tidak ditemukan.");
}

export async function deleteTestimonial(id: number): Promise<void> {
  await query("delete from testimonials where id = $1", [id]);
}

/* ------------------------------------------------------------------ */
/* Pengaturan situs                                                    */
/* ------------------------------------------------------------------ */

export async function updateSiteSettings(input: {
  email: string;
  whatsapp: string;
  instagram: string;
  tiktok: string;
  discord: string;
  github: string;
  consultation_url: string;
}): Promise<void> {
  const email = required(input.email, "Email", 5);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("Format email tidak valid.");
  }
  const whatsapp = input.whatsapp.replace(/[^0-9]/g, "");
  if (whatsapp.length < 8 || whatsapp.length > 15) {
    throw new Error("Nomor WhatsApp harus 8–15 digit angka.");
  }
  const urlFields = [
    ["Instagram", input.instagram],
    ["TikTok", input.tiktok],
    ["Discord", input.discord],
    ["GitHub", input.github],
    ["URL konsultasi", input.consultation_url],
  ] as const;
  for (const [label, value] of urlFields) {
    if (value && !/^https?:\/\//i.test(value)) {
      throw new Error(`${label} harus diawali http:// atau https://.`);
    }
  }
  await query(
    `insert into site_settings
       (id, email, whatsapp, instagram, tiktok, discord, github, consultation_url, updated_at)
     values (1, $1, $2, $3, $4, $5, $6, $7, now())
     on conflict (id) do update set
       email = excluded.email,
       whatsapp = excluded.whatsapp,
       instagram = excluded.instagram,
       tiktok = excluded.tiktok,
       discord = excluded.discord,
       github = excluded.github,
       consultation_url = excluded.consultation_url,
       updated_at = now()`,
    [
      email,
      whatsapp,
      input.instagram.trim(),
      input.tiktok.trim(),
      input.discord.trim(),
      input.github.trim(),
      input.consultation_url.trim(),
    ]
  );
}

/* ------------------------------------------------------------------ */
/* Media                                                               */
/* ------------------------------------------------------------------ */

const MEDIA_MIME = ["image/jpeg", "image/png", "image/webp", "image/gif"] as const;
const MEDIA_MAX_BYTES = 3 * 1024 * 1024;

export async function getMediaList(): Promise<MediaItem[]> {
  return query<MediaItem>(
    `select id, filename, mime, size,
            to_char(created_at, 'YYYY-MM-DD HH24:MI') as created_at
     from media order by created_at desc, id desc`
  );
}

export async function getMediaFile(id: number) {
  const rows = await query<{ filename: string; mime: string; size: number; data: Buffer }>(
    "select filename, mime, size, data from media where id = $1",
    [id]
  );
  return rows[0] ?? null;
}

export async function createMedia(file: {
  filename: string;
  mime: string;
  size: number;
  data: Buffer;
}): Promise<number> {
  if (!(MEDIA_MIME as readonly string[]).includes(file.mime)) {
    throw new Error("Format gambar harus JPG, PNG, WEBP, atau GIF.");
  }
  if (file.size <= 0) throw new Error("Berkas gambar kosong.");
  if (file.size > MEDIA_MAX_BYTES) throw new Error("Ukuran gambar maksimal 3 MB.");
  const rows = await query<{ id: number }>(
    `insert into media (filename, mime, size, data)
     values ($1, $2, $3, $4)
     returning id`,
    [
      file.filename.trim().slice(0, 160) || "gambar",
      file.mime,
      file.size,
      file.data,
    ]
  );
  return rows[0].id;
}

export async function uploadMediaFromForm(file: File): Promise<{ id: number; url: string }> {
  const buffer = Buffer.from(await file.arrayBuffer());
  const id = await createMedia({
    filename: file.name,
    mime: file.type,
    size: file.size,
    data: buffer,
  });
  return { id, url: `/api/media/${id}` };
}

export async function deleteMedia(id: number): Promise<void> {
  await query("delete from media where id = $1", [id]);
}

/* ------------------------------------------------------------------ */
/* Aktivitas admin                                                     */
/* ------------------------------------------------------------------ */

export async function logActivity(action: string, detail = ""): Promise<void> {
  try {
    await query(
      "insert into admin_activity (action, detail) values ($1, $2)",
      [action.slice(0, 120), detail.slice(0, 240)]
    );
  } catch (error) {
    console.error("[admin] gagal mencatat aktivitas:", error);
  }
}

export async function getAdminActivity(limit = 8): Promise<AdminActivity[]> {
  return query<AdminActivity>(
    `select id, action, detail,
            to_char(created_at, 'YYYY-MM-DD HH24:MI') as created_at
     from admin_activity order by created_at desc, id desc limit $1`,
    [limit]
  );
}
