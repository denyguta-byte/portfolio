"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { createBrowserSupabaseClient } from "@/lib/supabase";

export default function SignOutButton() {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  return (
    <button
      className="rounded border border-white/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-white transition hover:bg-white hover:text-black"
      onClick={() =>
        startTransition(async () => {
          const supabase = createBrowserSupabaseClient();
          await supabase.auth.signOut();
          router.push("/admin/login");
          router.refresh();
        })
      }
      type="button"
    >
      {isPending ? "Signing Out..." : "Logout"}
    </button>
  );
}
