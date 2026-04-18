import WorksManager from "@/components/admin/WorksManager";
import { getWorks } from "@/lib/portfolio-data";
import { isSupabaseConfigured } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

export default async function AdminWorksPage() {
  const works = await getWorks();

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-3xl font-semibold text-white">Manage Featured Work</h2>
        <p className="mt-2 text-white/60">
          Upload images, edit card content, and control homepage order.
        </p>
        {!isSupabaseConfigured() ? (
          <p className="mt-3 rounded border border-yellow-500/40 bg-yellow-500/10 px-4 py-3 text-sm text-yellow-100">
            Supabase env vars are missing. The form is present, but save/delete actions need
            `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
          </p>
        ) : null}
      </div>
      <WorksManager initialWorks={works} />
    </div>
  );
}
