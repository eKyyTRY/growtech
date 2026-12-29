import Link from "next/link";
import { Icon } from "@/components/Icon";

export function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <main className="auth-shell relative grid min-h-screen place-items-center bg-page px-5 py-16">
      <Link
        href="/"
        aria-label="Kembali ke situs"
        className="absolute left-5 top-5 inline-flex size-11 items-center justify-center rounded-full border border-line bg-card text-muted transition hover:border-accent-2 hover:text-ink md:left-8 md:top-8"
      >
        <Icon name="arrow-left" size={18} />
      </Link>

      <div className="w-full max-w-[420px]">
        <div className="mb-6 text-center">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center text-[16px] font-extrabold tracking-[-0.03em] text-ink"
          >
            GrowTech<span className="text-accent">.</span>
          </Link>
          <p className="mt-1 text-[12px] font-medium text-faint">Ruang Kerja GrowTech</p>
        </div>

        {children}
      </div>
    </main>
  );
}
