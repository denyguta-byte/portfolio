import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import SignOutButton from "@/components/admin/SignOutButton";
import { createServerSupabaseClient, isSupabaseConfigured } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

export default async function ProtectedAdminLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    const { data } = await supabase.auth.getClaims();

    if (!data) {
      redirect("/admin/login");
    }
  }

  return (
    <div className="min-h-screen bg-[#111111] text-[#f2f2f2]">
      <header className="border-b border-white/10">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-white/60">Admin CMS</p>
            <h1 className="mt-2 text-xl font-semibold text-white">Deny Gutawan Portfolio</h1>
          </div>
          <nav className="flex items-center gap-3">
            <a className="text-sm text-white/75 hover:text-white" href="/admin/works">
              Works
            </a>
            <a className="text-sm text-white/75 hover:text-white" href="/admin/case-study">
              Case Study
            </a>
            <SignOutButton />
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl px-6 py-10">{children}</main>
    </div>
  );
}
