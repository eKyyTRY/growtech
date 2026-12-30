import { NextResponse } from "next/server";
import { pool } from "@/lib/db";
import { sendNewPartnerNotification } from "@/lib/mail";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Payload = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  company?: unknown;
  website?: unknown;
  message?: unknown;
};

function text(value: unknown, max: number): string {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ ok: false, error: "Format permintaan tidak valid." }, { status: 400 });
  }

  const name = text(body.name, 80);
  const email = text(body.email, 120);
  const phone = text(body.phone, 30);
  const company = text(body.company, 120);
  const website = text(body.website, 200);
  const message = text(body.message, 2000);

  if (name.length < 2) {
    return NextResponse.json({ ok: false, error: "Nama minimal 2 karakter." }, { status: 422 });
  }
  if (!EMAIL.test(email)) {
    return NextResponse.json({ ok: false, error: "Alamat email tidak valid." }, { status: 422 });
  }
  if (message.length < 10) {
    return NextResponse.json(
      { ok: false, error: "Ceritakan rencana kolaborasi minimal 10 karakter." },
      { status: 422 }
    );
  }

  try {
    const result = await pool.query<{ id: number }>(
      `insert into partner_applications (name, email, phone, company, website, message)
       values ($1, $2, $3, $4, $5, $6)
       returning id`,
      [name, email, phone || null, company || null, website || null, message]
    );
    await sendNewPartnerNotification({ name, email, phone, company, website, message }).catch(() => {});
    return NextResponse.json({ ok: true, id: result.rows[0].id }, { status: 201 });
  } catch (error) {
    console.error("gagal menyimpan pendaftaran partner:", error);
    return NextResponse.json(
      { ok: false, error: "Pendaftaran gagal disimpan. Coba lagi sebentar lagi." },
      { status: 500 }
    );
  }
}
