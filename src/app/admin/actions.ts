"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  clearAttempts,
  clearResetAttempts,
  createPasswordResetToken,
  createSession,
  destroySession,
  isAdmin,
  recordFailedAttempt,
  recordForgotAttempt,
  recordResetAttempt,
  resetPasswordWithToken,
  tooManyAttempts,
  tooManyForgotAttempts,
  tooManyResetAttempts,
  updateAdminPassword,
  validateNewPassword,
  verifyLogin,
  verifyPassword,
} from "@/lib/auth";
import { sendPasswordResetEmail } from "@/lib/mail";
import {
  createCareer,
  createFaq,
  createPlan,
  createPost,
  createProject,
  createService,
  deleteCareer,
  deleteFaq,
  deleteLead,
  deletePartnerApplication,
  deletePlan,
  deletePost,
  deleteProject,
  deleteService,
  formBool,
  formInt,
  formLines,
  formText,
  updateCareer,
  updateFaq,
  updateLeadStatus,
  updatePartnerStatus,
  updatePlan,
  updatePost,
  updateProject,
  updateService,
} from "@/lib/admin";

const POSTS = "/admin/posts";
const SERVICES = "/admin/services";
const PLANS = "/admin/plans";
const FAQS = "/admin/faqs";
const LEADS = "/admin/leads";
const PROJECTS = "/admin/projects";
const CAREERS = "/admin/careers";
const PARTNERS = "/admin/partners";

function message(error: unknown): string {
  if (error instanceof Error) {
    if ((error as { code?: string }).code === "23505") {
      return "Slug sudah dipakai data lain.";
    }
    return error.message;
  }
  return "Terjadi kesalahan tak terduga.";
}

function back(path: string, key: "saved" | "error", text: string): never {
  redirect(`${path}?${key}=${encodeURIComponent(text)}`);
}

async function guard(): Promise<void> {
  if (!(await isAdmin())) redirect("/login");
}

/* ------------------------------------------------------------------ */
/* Sesi                                                                */
/* ------------------------------------------------------------------ */

export async function loginAction(formData: FormData): Promise<void> {
  const email = formText(formData, "email", 160);
  const password = String(formData.get("password") ?? "");

  if (await tooManyAttempts()) {
    back("/login", "error", "Terlalu banyak percobaan. Coba lagi dalam satu menit.");
  }
  if (!(await verifyLogin(email, password))) {
    await recordFailedAttempt();
    back("/login", "error", "Email atau password salah.");
  }

  await clearAttempts();
  await createSession(undefined, formBool(formData, "remember"));
  redirect("/admin");
}

export async function logoutAction(): Promise<void> {
  await destroySession();
  redirect("/login");
}

export async function forgotPasswordAction(formData: FormData): Promise<void> {
  const email = formText(formData, "email", 160);
  if (await tooManyForgotAttempts()) {
    back(
      "/forgot-password",
      "error",
      "Terlalu banyak permintaan reset. Coba lagi beberapa menit lagi."
    );
  }
  await recordForgotAttempt();

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    back("/forgot-password", "error", "Masukkan alamat email yang valid.");
  }

  const reset = await createPasswordResetToken(email);
  if (reset) {
    await sendPasswordResetEmail(reset.email, reset.token).catch(() => {
      console.error("[auth] Permintaan email reset password gagal diproses.");
    });
  }

  back(
    "/forgot-password",
    "saved",
    "Jika email tersebut terdaftar, tautan reset password sudah dibuat. Periksa email Anda, atau log server saat mode pengembangan."
  );
}

export async function resetPasswordAction(formData: FormData): Promise<void> {
  const token = formText(formData, "token", 200);
  const password = String(formData.get("password") ?? "");
  const confirm = String(formData.get("confirm_password") ?? "");
  const target = `/reset-password?token=${encodeURIComponent(token)}`;

  if (await tooManyResetAttempts()) {
    back(target, "error", "Terlalu banyak percobaan. Coba lagi beberapa menit lagi.");
  }

  const policyError = validateNewPassword(password, confirm);
  if (policyError) back(target, "error", policyError);

  const ok = await resetPasswordWithToken(token, password);
  if (!ok) {
    await recordResetAttempt();
    back(target, "error", "Tautan reset tidak valid atau sudah kedaluwarsa.");
  }

  await clearResetAttempts();
  await destroySession();
  back("/login", "saved", "Password berhasil diubah. Silakan masuk dengan password baru.");
}

export async function changePasswordAction(formData: FormData): Promise<void> {
  await guard();
  const current = String(formData.get("current_password") ?? "");
  const password = String(formData.get("new_password") ?? "");
  const confirm = String(formData.get("confirm_password") ?? "");

  if (await tooManyAttempts()) {
    back(
      "/admin/change-password",
      "error",
      "Terlalu banyak percobaan. Coba lagi dalam satu menit."
    );
  }

  const policyError = validateNewPassword(password, confirm, current);
  if (policyError) back("/admin/change-password", "error", policyError);

  if (!(await verifyPassword(current))) {
    await recordFailedAttempt();
    back("/admin/change-password", "error", "Password saat ini salah.");
  }

  await clearAttempts();
  const version = await updateAdminPassword(password);
  await createSession(version);
  back("/admin/change-password", "saved", "Password berhasil diubah. Sesi lain telah dikeluarkan.");
}

/* ------------------------------------------------------------------ */
/* Artikel                                                             */
/* ------------------------------------------------------------------ */

export async function savePostAction(formData: FormData): Promise<void> {
  await guard();
  const id = formInt(formData, "id");
  const input = {
    slug: formText(formData, "slug", 80),
    title: formText(formData, "title", 160),
    excerpt: formText(formData, "excerpt", 300),
    body: formText(formData, "body", 20000),
    category: formText(formData, "category", 80),
    cover: formText(formData, "cover", 20),
    published_at: formText(formData, "published_at", 10),
  };

  try {
    if (id) await updatePost(id, input);
    else await createPost(input);
  } catch (error) {
    back(POSTS, "error", message(error));
  }

  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath(POSTS);
  back(POSTS, "saved", id ? "Artikel diperbarui." : "Artikel dibuat.");
}

export async function deletePostAction(formData: FormData): Promise<void> {
  await guard();
  try {
    await deletePost(formInt(formData, "id"));
  } catch (error) {
    back(POSTS, "error", message(error));
  }
  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath(POSTS);
  back(POSTS, "saved", "Artikel dihapus.");
}

/* ------------------------------------------------------------------ */
/* Layanan                                                             */
/* ------------------------------------------------------------------ */

export async function saveServiceAction(formData: FormData): Promise<void> {
  await guard();
  const id = formInt(formData, "id");
  const input = {
    icon: formText(formData, "icon", 30),
    title: formText(formData, "title", 120),
    description: formText(formData, "description", 600),
    tags: formLines(formData, "tags", 8),
    category: formText(formData, "category", 20),
    sort_order: formInt(formData, "sort_order"),
  };

  try {
    if (id) await updateService(id, input);
    else await createService(input);
  } catch (error) {
    back(SERVICES, "error", message(error));
  }

  revalidatePath("/");
  revalidatePath("/layanan");
  revalidatePath(SERVICES);
  back(SERVICES, "saved", id ? "Layanan diperbarui." : "Layanan dibuat.");
}

export async function deleteServiceAction(formData: FormData): Promise<void> {
  await guard();
  try {
    await deleteService(formInt(formData, "id"));
  } catch (error) {
    back(SERVICES, "error", message(error));
  }
  revalidatePath("/");
  revalidatePath("/layanan");
  revalidatePath(SERVICES);
  back(SERVICES, "saved", "Layanan dihapus.");
}

/* ------------------------------------------------------------------ */
/* Paket harga                                                         */
/* ------------------------------------------------------------------ */

export async function savePlanAction(formData: FormData): Promise<void> {
  await guard();
  const id = formInt(formData, "id");
  const input = {
    slug: formText(formData, "slug", 80),
    name: formText(formData, "name", 80),
    audience: formText(formData, "audience", 160),
    price: formText(formData, "price", 60),
    price_note: formText(formData, "price_note", 60),
    features: formLines(formData, "features", 12),
    highlighted: formBool(formData, "highlighted"),
    cta_label: formText(formData, "cta_label", 60),
    category: formText(formData, "category", 20),
    sort_order: formInt(formData, "sort_order"),
  };

  try {
    if (id) await updatePlan(id, input);
    else await createPlan(input);
  } catch (error) {
    back(PLANS, "error", message(error));
  }

  revalidatePath("/");
  revalidatePath("/harga");
  revalidatePath("/maintenance");
  revalidatePath(PLANS);
  back(PLANS, "saved", id ? "Paket diperbarui." : "Paket dibuat.");
}

export async function deletePlanAction(formData: FormData): Promise<void> {
  await guard();
  try {
    await deletePlan(formInt(formData, "id"));
  } catch (error) {
    back(PLANS, "error", message(error));
  }
  revalidatePath("/");
  revalidatePath("/harga");
  revalidatePath("/maintenance");
  revalidatePath(PLANS);
  back(PLANS, "saved", "Paket dihapus.");
}

/* ------------------------------------------------------------------ */
/* Proyek / portofolio                                                 */
/* ------------------------------------------------------------------ */

export async function saveProjectAction(formData: FormData): Promise<void> {
  await guard();
  const id = formInt(formData, "id");
  const input = {
    slug: formText(formData, "slug", 80),
    title: formText(formData, "title", 160),
    client: formText(formData, "client", 120),
    category: formText(formData, "category", 120),
    summary: formText(formData, "summary", 400),
    problem: formText(formData, "problem", 3000),
    solution: formText(formData, "solution", 3000),
    result: formText(formData, "result", 3000),
    services: formLines(formData, "services", 12),
    stack: formLines(formData, "stack", 20),
    cover: formText(formData, "cover", 20),
    logo: formText(formData, "logo", 300),
    url: formText(formData, "url", 300),
    year: formText(formData, "year", 12),
    published_at: formText(formData, "published_at", 10),
    sort_order: formInt(formData, "sort_order"),
  };

  try {
    if (id) await updateProject(id, input);
    else await createProject(input);
  } catch (error) {
    back(PROJECTS, "error", message(error));
  }

  revalidatePath("/");
  revalidatePath("/proyek");
  revalidatePath(PROJECTS);
  back(PROJECTS, "saved", id ? "Proyek diperbarui." : "Proyek dibuat.");
}

export async function deleteProjectAction(formData: FormData): Promise<void> {
  await guard();
  try {
    await deleteProject(formInt(formData, "id"));
  } catch (error) {
    back(PROJECTS, "error", message(error));
  }
  revalidatePath("/");
  revalidatePath("/proyek");
  revalidatePath(PROJECTS);
  back(PROJECTS, "saved", "Proyek dihapus.");
}

/* ------------------------------------------------------------------ */
/* Karir                                                               */
/* ------------------------------------------------------------------ */

export async function saveCareerAction(formData: FormData): Promise<void> {
  await guard();
  const id = formInt(formData, "id");
  const input = {
    slug: formText(formData, "slug", 80),
    title: formText(formData, "title", 160),
    type: formText(formData, "type", 40),
    location: formText(formData, "location", 120),
    summary: formText(formData, "summary", 400),
    description: formText(formData, "description", 8000),
    requirements: formLines(formData, "requirements", 20),
    is_open: formBool(formData, "is_open"),
    sort_order: formInt(formData, "sort_order"),
  };

  try {
    if (id) await updateCareer(id, input);
    else await createCareer(input);
  } catch (error) {
    back(CAREERS, "error", message(error));
  }

  revalidatePath("/karir");
  revalidatePath(CAREERS);
  back(CAREERS, "saved", id ? "Lowongan diperbarui." : "Lowongan dibuat.");
}

export async function deleteCareerAction(formData: FormData): Promise<void> {
  await guard();
  try {
    await deleteCareer(formInt(formData, "id"));
  } catch (error) {
    back(CAREERS, "error", message(error));
  }
  revalidatePath("/karir");
  revalidatePath(CAREERS);
  back(CAREERS, "saved", "Lowongan dihapus.");
}

/* ------------------------------------------------------------------ */
/* Pendaftaran partner                                                 */
/* ------------------------------------------------------------------ */

export async function updatePartnerAction(formData: FormData): Promise<void> {
  await guard();
  try {
    await updatePartnerStatus(
      formInt(formData, "id"),
      formText(formData, "status", 20)
    );
  } catch (error) {
    back(PARTNERS, "error", message(error));
  }
  revalidatePath(PARTNERS);
  back(PARTNERS, "saved", "Status pendaftar diperbarui.");
}

export async function deletePartnerAction(formData: FormData): Promise<void> {
  await guard();
  try {
    await deletePartnerApplication(formInt(formData, "id"));
  } catch (error) {
    back(PARTNERS, "error", message(error));
  }
  revalidatePath(PARTNERS);
  back(PARTNERS, "saved", "Pendaftar dihapus.");
}

/* ------------------------------------------------------------------ */
/* FAQ                                                                 */
/* ------------------------------------------------------------------ */

export async function saveFaqAction(formData: FormData): Promise<void> {
  await guard();
  const id = formInt(formData, "id");
  const input = {
    question: formText(formData, "question", 200),
    answer: formText(formData, "answer", 2000),
    sort_order: formInt(formData, "sort_order"),
  };

  try {
    if (id) await updateFaq(id, input);
    else await createFaq(input);
  } catch (error) {
    back(FAQS, "error", message(error));
  }

  revalidatePath("/");
  revalidatePath("/faq");
  revalidatePath(FAQS);
  back(FAQS, "saved", id ? "FAQ diperbarui." : "FAQ dibuat.");
}

export async function deleteFaqAction(formData: FormData): Promise<void> {
  await guard();
  try {
    await deleteFaq(formInt(formData, "id"));
  } catch (error) {
    back(FAQS, "error", message(error));
  }
  revalidatePath("/");
  revalidatePath("/faq");
  revalidatePath(FAQS);
  back(FAQS, "saved", "FAQ dihapus.");
}

/* ------------------------------------------------------------------ */
/* Pesan masuk                                                         */
/* ------------------------------------------------------------------ */

export async function updateLeadAction(formData: FormData): Promise<void> {
  await guard();
  try {
    await updateLeadStatus(
      formInt(formData, "id"),
      formText(formData, "status", 20)
    );
  } catch (error) {
    back(LEADS, "error", message(error));
  }
  revalidatePath(LEADS);
  back(LEADS, "saved", "Status pesan diperbarui.");
}

export async function deleteLeadAction(formData: FormData): Promise<void> {
  await guard();
  try {
    await deleteLead(formInt(formData, "id"));
  } catch (error) {
    back(LEADS, "error", message(error));
  }
  revalidatePath(LEADS);
  back(LEADS, "saved", "Pesan dihapus.");
}
