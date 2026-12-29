import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AuthShell } from "@/components/auth/AuthShell";
import { LoginForm } from "@/components/auth/LoginForm";
import { isAdmin } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Masuk",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

type PageProps = { searchParams: Promise<{ error?: string; saved?: string }> };

export default async function LoginPage({ searchParams }: PageProps) {
  if (await isAdmin()) redirect("/admin");
  const { error, saved } = await searchParams;

  return (
    <AuthShell>
      <LoginForm error={error} saved={saved} />
    </AuthShell>
  );
}
