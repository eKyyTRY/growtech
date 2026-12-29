"use client";

import Link from "next/link";
import { useState } from "react";
import { loginAction } from "@/app/admin/actions";
import { Icon } from "@/components/Icon";

type LoginFormProps = {
  error?: string;
  saved?: string;
};

export function LoginForm({ error, saved }: LoginFormProps) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="card p-7 md:p-9">
      <div className="mx-auto grid size-12 place-items-center rounded-2xl border border-line bg-soft text-ink">
        <Icon name="lock" size={22} />
      </div>

      <div className="mt-5 text-center">
        <h1 className="text-[24px] font-extrabold tracking-[-0.035em] text-ink">
          Selamat datang kembali
        </h1>
        <p className="mt-2 text-[13px] leading-relaxed text-muted">
          Gunakan email dan password Anda untuk melanjutkan.
        </p>
      </div>

      {saved && (
        <p className="admin-flash admin-flash-ok mt-6" role="status">
          {saved}
        </p>
      )}
      {error && (
        <p className="admin-flash admin-flash-error mt-6" role="alert">
          {error}
        </p>
      )}

      <form action={loginAction} className="mt-7">
        <label className="admin-label" htmlFor="email">
          Email <span className="text-accent" aria-hidden="true">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          required
          autoFocus
          maxLength={160}
          className="admin-input"
          placeholder="nama@gmail.com"
        />

        <div className="mt-4 flex items-center justify-between gap-3">
          <label className="admin-label mb-0" htmlFor="password">
            Password
          </label>
          <Link
            href="/forgot-password"
            className="inline-flex min-h-11 items-center text-[12px] font-semibold text-accent underline-offset-4 hover:underline"
          >
            Lupa password?
          </Link>
        </div>
        <div className="relative">
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            required
            className="admin-input pr-24"
            placeholder="Masukkan password"
          />
          <button
            type="button"
            onClick={() => setShowPassword((value) => !value)}
            aria-pressed={showPassword}
            className="absolute right-1 top-1/2 inline-flex min-h-11 -translate-y-1/2 items-center rounded-[8px] px-3 text-[12px] font-semibold text-muted transition hover:bg-soft hover:text-ink"
          >
            {showPassword ? "Sembunyikan" : "Tampilkan"}
          </button>
        </div>

        <label className="mt-4 flex min-h-11 cursor-pointer items-center gap-2.5 text-[13px] text-muted">
          <input
            type="checkbox"
            name="remember"
            defaultChecked
            className="size-4 accent-[var(--accent-2)]"
          />
          Ingat saya di perangkat ini
        </label>

        <button type="submit" className="btn mt-5 h-12 w-full">
          Masuk
        </button>
      </form>

      <p className="mt-6 text-center text-[12px] leading-relaxed text-faint">
        Dengan masuk, Anda menyetujui{" "}
        <Link
          href="/syarat-ketentuan"
          className="font-semibold text-muted underline-offset-4 hover:text-ink hover:underline"
        >
          Syarat &amp; Ketentuan
        </Link>
        .
      </p>
    </div>
  );
}
