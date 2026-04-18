import CaseStudyEditor from "@/components/admin/CaseStudyEditor";
import { getCaseStudy } from "@/lib/portfolio-data";
import { isSupabaseConfigured } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

export default async function AdminCaseStudyPage() {
  const caseStudy = await getCaseStudy();

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-3xl font-semibold text-white">Edit Case Study</h2>
        <p className="mt-2 text-white/60">
          Single-record editor. Saves by upserting `id = 1`.
        </p>
        {!isSupabaseConfigured() ? (
          <p className="mt-3 rounded border border-yellow-500/40 bg-yellow-500/10 px-4 py-3 text-sm text-yellow-100">
            Supabase env vars are missing. Saving and uploads require the Supabase keys from
            `.env.local`.
          </p>
        ) : null}
      </div>
      <CaseStudyEditor initialCaseStudy={caseStudy} />
    </div>
  );
}
