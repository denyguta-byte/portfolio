"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { createBrowserSupabaseClient, isSupabaseBrowserConfigured } from "@/lib/supabase";

export default function AdminLoginForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  async function handleSubmit(formData: FormData) {
    setError(null);

    if (!isSupabaseBrowserConfigured()) {
      setError("Missing Supabase environment variables.");
      return;
    }

    const email = String(formData.get("email") || "");
    const password = String(formData.get("password") || "");

    startTransition(async () => {
      const supabase = createBrowserSupabaseClient();
      const { error: signInError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (signInError) {
        setError(signInError.message);
        return;
      }

      router.push("/admin/works");
      router.refresh();
    });
  }

  return (
    <form action={handleSubmit} className="space-y-5">
      <div>
        <label className="mb-2 block text-sm text-white/70" htmlFor="email">
          Email
        </label>
        <input
          className="w-full rounded border border-white/15 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-white/30"
          id="email"
          name="email"
          placeholder="admin@example.com"
          required
          type="email"
        />
      </div>

      <div>
        <label className="mb-2 block text-sm text-white/70" htmlFor="password">
          Password
        </label>
        <input
          className="w-full rounded border border-white/15 bg-white/5 px-4 py-3 text-white outline-none placeholder:text-white/30"
          id="password"
          name="password"
          required
          type="password"
        />
      </div>

      {error ? (
        <p className="rounded border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {error}
        </p>
      ) : null}

      <button
        className="w-full rounded bg-[var(--color-accent)] px-4 py-3 text-sm font-semibold uppercase tracking-[0.24em] text-white disabled:opacity-60"
        disabled={isPending}
        type="submit"
      >
        {isPending ? "Signing In..." : "Login"}
      </button>
    </form>
  );
}
