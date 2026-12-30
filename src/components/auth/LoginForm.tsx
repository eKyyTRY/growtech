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
    <div className="rounded-[26px] border border-line bg-card p-6 shadow-[0_34px_80px_-58px_rgba(0,0,0,0.5)] sm:p-8">
      <div className="flex items-center gap-3">
        <span className="grid size-11 flex-none place-items-center rounded-2xl bg-accent text-accent-fg">
          <Icon name="lock" size={20} />
        </span>
        <div>
          <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-faint">
            Panel Admin
          </p>
          <h1 className="mt-0.5 text-[23px] font-extrabold leading-tight tracking-[-0.035em] text-ink">
            Selamat datang kembali
          </h1>
        </div>
      </div>

      <p className="mt-4 text-[13.5px] leading-relaxed text-muted">
        Masuk dengan email dan password tim untuk melanjutkan ke ruang kerja.
      </p>

      {saved && (
        <p className="admin-flash admin-flash-ok" role="status">
          {saved}
        </p>
      )}
      {error && (
        <p className="admin-flash admin-flash-error" role="alert">
          {error}
        </p>
      )}

      <form action={loginAction} className="mt-6">
        <label className="admin-label" htmlFor="email">
          Email <span className="text-accent" aria-hidden="true">*</span>
        </label>
        <div className="relative">
          <Icon
            name="mail"
            size={16}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-faint"
          />
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="username"
            required
            autoFocus
            maxLength={160}
            className="auth-field pl-10"
            placeholder="nama@email.com"
          />
        </div>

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
          <Icon
            name="lock"
            size={16}
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-faint"
          />
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            required
            className="auth-field pl-10 pr-24"
            placeholder="Masukkan password"
          />
          <button
            type="button"
            onClick={() => setShowPassword((value) => !value)}
            aria-pressed={showPassword}
            className="absolute right-1.5 top-1/2 inline-flex min-h-11 -translate-y-1/2 items-center rounded-[10px] px-3 text-[12px] font-semibold text-muted transition hover:bg-soft hover:text-ink"
          >
            {showPassword ? "Sembunyikan" : "Tampilkan"}
          </button>
        </div>

        <label className="mt-3 flex min-h-11 cursor-pointer items-center gap-2.5 text-[13px] text-muted">
          <input
            type="checkbox"
            name="remember"
            defaultChecked
            className="size-4 accent-[var(--accent-2)]"
          />
          Ingat saya di perangkat ini
        </label>

        <button type="submit" className="btn btn-lg mt-4 w-full">
          Masuk ke dashboard
          <Icon name="arrow" size={16} />
        </button>
      </form>

      <div className="mt-6 flex items-start gap-2.5 border-t border-line pt-4 text-[12px] leading-relaxed text-faint">
        <Icon name="shield" size={14} className="mt-0.5 flex-none" />
        <p>
          Dengan masuk, Anda menyetujui{" "}
          <Link
            href="/syarat-ketentuan"
            className="font-semibold text-muted underline-offset-4 hover:text-ink hover:underline"
          >
            Syarat &amp; Ketentuan
          </Link>
          . Sesi hanya tersimpan di perangkat ini.
        </p>
      </div>
    </div>
  );
}
