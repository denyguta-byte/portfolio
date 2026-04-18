import { defaultCaseStudy, defaultWorks, type CaseStudyRecord, type WorkRecord } from "@/lib/portfolio-content";
import { createServerSupabaseClient, isSupabaseConfigured } from "@/lib/supabase-server";

function normalizeWork(work: Partial<WorkRecord>): WorkRecord {
  return {
    id: work.id ?? crypto.randomUUID(),
    title: work.title ?? "",
    subtitle: work.subtitle ?? "",
    image_url: work.image_url ?? "",
    tags: Array.isArray(work.tags) ? work.tags.filter(Boolean) : [],
    is_featured_tab: work.is_featured_tab ?? "All",
    sort_order: work.sort_order ?? 0,
    created_at: work.created_at,
  };
}

function normalizeCaseStudy(caseStudy: Partial<CaseStudyRecord> | null): CaseStudyRecord {
  if (!caseStudy) return defaultCaseStudy;

  return {
    ...defaultCaseStudy,
    ...caseStudy,
    objectives: Array.isArray(caseStudy.objectives)
      ? caseStudy.objectives.filter(Boolean)
      : defaultCaseStudy.objectives,
  };
}

export async function getWorks(): Promise<WorkRecord[]> {
  if (!isSupabaseConfigured()) {
    return defaultWorks;
  }

  const supabase = await createServerSupabaseClient();

  const { data, error } = await supabase
    .from("works")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error || !data) {
    return defaultWorks;
  }

  return data.map(normalizeWork);
}

export async function getCaseStudy(): Promise<CaseStudyRecord> {
  if (!isSupabaseConfigured()) {
    return defaultCaseStudy;
  }

  const supabase = await createServerSupabaseClient();

  const { data, error } = await supabase
    .from("case_study")
    .select("*")
    .eq("id", 1)
    .single();

  if (error) {
    return defaultCaseStudy;
  }

  return normalizeCaseStudy(data);
}
