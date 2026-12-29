"use client";

import { useState } from "react";
import { Icon } from "./Icon";

type ServiceOption = { id: number; title: string };

type Status = "idle" | "sending" | "ok" | "error";

const inputClass =
  "h-11 w-full rounded-lg border border-line bg-soft/60 px-3.5 text-[16px] text-ink outline-none transition placeholder:text-faint hover:border-strong focus:border-accent focus:bg-surface focus:ring-4 focus:ring-[color-mix(in_srgb,var(--accent)_14%,transparent)] sm:text-[14px]";

export function ContactForm({ services }: { services: ServiceOption[] }) {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok) throw new Error(result.error || "Gagal mengirim pesan.");
      setStatus("ok");
      form.reset();
    } catch (caught) {
      setStatus("error");
      setError(caught instanceof Error ? caught.message : "Terjadi kesalahan.");
    }
  }

  if (status === "ok") {
    return (
      <div className="flex h-full min-h-[380px] flex-col items-center justify-center gap-3 rounded-2xl border border-line bg-card p-6 text-center">
        <span className="grid size-12 place-items-center rounded-2xl bg-accent-soft text-accent">
          <Icon name="check" size={24} />
        </span>
        <h3 className="text-[20px] font-bold tracking-[-0.025em]">Pesan Anda sudah masuk</h3>
        <p className="max-w-[36ch] text-[14px] leading-relaxed text-muted">
          Kami akan membalas lewat email atau WhatsApp di hari kerja.
        </p>
        <button type="button" className="btn btn-ghost mt-2" onClick={() => setStatus("idle")}>
          Kirim pesan lain
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={submit}
      className="relative overflow-hidden rounded-2xl border border-line bg-card p-4 sm:p-5 md:p-6"
    >
      <div className="mb-4 flex items-baseline justify-between gap-3">
        <h3 className="text-[17px] font-bold tracking-[-0.025em]">Isi formulir singkat</h3>
        <span className="text-[12px] text-muted">Balasan di hari kerja</span>
      </div>

      <div className="grid gap-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="grid gap-1.5 text-[13px] font-semibold text-muted">
            Nama
            <input
              name="name"
              required
              minLength={2}
              maxLength={80}
              autoComplete="name"
              placeholder="Nama lengkap"
              className={inputClass}
            />
          </label>
          <label className="grid gap-1.5 text-[13px] font-semibold text-muted">
            Email
            <input
              name="email"
              type="email"
              required
              maxLength={120}
              autoComplete="email"
              placeholder="nama@perusahaan.com"
              className={inputClass}
            />
          </label>
        </div>

        <label className="grid gap-1.5 text-[13px] font-semibold text-muted">
          Kebutuhan proyek
          <textarea
            name="message"
            required
            minLength={10}
            maxLength={2000}
            rows={3}
            placeholder="Ceritakan kebutuhan proyek Anda secara singkat."
            className="w-full resize-y rounded-lg border border-line bg-soft/60 px-3.5 py-2.5 text-[16px] text-ink outline-none transition placeholder:text-faint hover:border-strong focus:border-accent focus:bg-surface focus:ring-4 focus:ring-[color-mix(in_srgb,var(--accent)_14%,transparent)] sm:text-[14px]"
          />
        </label>

        <details className="group rounded-xl border border-line bg-soft/40">
          <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 px-3.5 text-[13px] font-semibold text-muted transition-colors hover:text-ink [&::-webkit-details-marker]:hidden">
            Tambah WhatsApp &amp; layanan
            <span className="text-[12px] font-medium text-faint">Opsional</span>
            <Icon
              name="chev"
              size={15}
              className="ml-auto flex-none transition-transform group-open:rotate-180"
            />
          </summary>
          <div className="grid gap-3 px-3.5 pb-3.5 sm:grid-cols-2">
            <label className="grid gap-1.5 text-[13px] font-semibold text-muted">
              WhatsApp
              <input
                name="phone"
                maxLength={30}
                autoComplete="tel"
                placeholder="08xx xxxx xxxx"
                className={inputClass}
              />
            </label>
            <label className="grid gap-1.5 text-[13px] font-semibold text-muted">
              Layanan
              <select name="service" className={inputClass} defaultValue="">
                <option value="">Belum tahu / lainnya</option>
                {services.map((service) => (
                  <option key={service.id} value={service.title}>
                    {service.title}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </details>

        {status === "error" && (
          <p
            role="alert"
            className="rounded-lg border border-strong bg-soft px-3.5 py-2.5 text-[13px] font-medium text-ink"
          >
            {error}
          </p>
        )}

        <button type="submit" className="btn mt-1 w-full" disabled={status === "sending"}>
          <Icon name="chat" size={16} />
          <span>{status === "sending" ? "Mengirim..." : "Kirim pesan"}</span>
        </button>
        <p className="text-center text-[12px] text-faint">
          Data hanya dipakai untuk membalas kebutuhan Anda.
        </p>
      </div>
    </form>
  );
}
