"use client";

import { useState } from "react";
import { Icon } from "./Icon";

type ServiceOption = { id: number; title: string };

type Status = "idle" | "sending" | "ok" | "error";

const inputClass =
  "h-12 w-full rounded-xl border border-line bg-soft/60 px-4 font-mono text-[12.5px] text-ink outline-none transition placeholder:text-faint hover:border-strong focus:border-accent focus:bg-surface focus:ring-4 focus:ring-[color-mix(in_srgb,var(--accent)_14%,transparent)]";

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
      <div className="flex h-full min-h-[460px] flex-col items-center justify-center gap-4 rounded-3xl border border-line bg-card p-8 text-center">
        <span className="grid size-16 place-items-center rounded-full bg-signal text-[#0a0c05] shadow-[0_20px_40px_-20px_var(--glow)]">
          <Icon name="check" size={28} />
        </span>
        <h3 className="text-[22px] font-bold tracking-[-0.03em]">Pesan terkirim!</h3>
        <p className="max-w-[36ch] text-[14.5px] leading-relaxed text-muted">
          Terima kasih. Tim GrowTech akan menghubungi Anda melalui email atau WhatsApp
          dalam 1×24 jam kerja.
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
      className="relative overflow-hidden rounded-3xl border border-line bg-card p-6 shadow-[0_40px_80px_-60px_rgba(9,11,20,0.5)] md:p-8"
    >
      <span className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,var(--accent),var(--accent-2),var(--accent-3))]" />

      <div className="mb-6 flex items-start justify-between gap-4">
        <div>
          <h3 className="text-[19px] font-bold tracking-[-0.03em]">Kirim brief singkat</h3>
          <p className="mt-1 text-[13px] text-muted">
            Isi 2 menit, kami balas dengan langkah berikutnya.
          </p>
        </div>
        <span className="hidden items-center gap-1.5 rounded-full bg-soft px-2.5 py-1 font-mono text-[9.5px] font-semibold uppercase tracking-[0.08em] text-ink sm:inline-flex">
          <i className="size-1.5 animate-pulse-dot rounded-full bg-current" />
          Online
        </span>
      </div>

      <div className="grid gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-muted">
            Nama
            <input
              name="name"
              required
              minLength={2}
              maxLength={80}
              placeholder="Nama lengkap"
              className={inputClass}
            />
          </label>
          <label className="grid gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-muted">
            Email
            <input
              name="email"
              type="email"
              required
              maxLength={120}
              placeholder="nama@perusahaan.com"
              className={inputClass}
            />
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-muted">
            WhatsApp
            <input
              name="phone"
              maxLength={30}
              placeholder="08xx xxxx xxxx"
              className={inputClass}
            />
          </label>
          <label className="grid gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-muted">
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

        <label className="grid gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-muted">
          Ceritakan kebutuhan Anda
          <textarea
            name="message"
            required
            minLength={10}
            maxLength={2000}
            rows={5}
            placeholder="Misalnya: butuh company profile dan panel admin untuk 20 produk."
            className="w-full resize-y rounded-xl border border-line bg-soft/60 px-4 py-3 font-mono text-[12.5px] text-ink outline-none transition placeholder:text-faint hover:border-strong focus:border-accent focus:bg-surface focus:ring-4 focus:ring-[color-mix(in_srgb,var(--accent)_14%,transparent)]"
          />
        </label>

        {status === "error" && (
          <p className="rounded-xl border border-strong bg-soft px-3.5 py-2.5 font-mono text-[11px] font-medium text-ink">
            {error}
          </p>
        )}

        <button type="submit" className="btn mt-1 w-full" disabled={status === "sending"}>
          <Icon name="chat" size={17} />
          <span>{status === "sending" ? "Mengirim..." : "Kirim Pesan"}</span>
        </button>
        <p className="text-center font-mono text-[10px] text-faint">
          Data hanya dipakai untuk membalas kebutuhan Anda.
        </p>
      </div>
    </form>
  );
}
