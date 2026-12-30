import { NextResponse } from "next/server";
import { getMediaFile } from "@/lib/admin";

type Params = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Params) {
  const { id } = await params;
  const numeric = Number(id);
  if (!Number.isInteger(numeric) || numeric <= 0) {
    return NextResponse.json({ error: "Media tidak ditemukan." }, { status: 404 });
  }

  const file = await getMediaFile(numeric);
  if (!file) {
    return NextResponse.json({ error: "Media tidak ditemukan." }, { status: 404 });
  }

  return new NextResponse(new Uint8Array(file.data), {
    headers: {
      "Content-Type": file.mime,
      "Content-Length": String(file.size),
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
