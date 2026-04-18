"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { CaseStudyRecord } from "@/lib/portfolio-content";
import { createBrowserSupabaseClient, isSupabaseBrowserConfigured } from "@/lib/supabase";
import { uploadImage } from "@/lib/upload-image";

type CaseStudyEditorProps = {
  initialCaseStudy: CaseStudyRecord;
};

export default function CaseStudyEditor({ initialCaseStudy }: CaseStudyEditorProps) {
  const router = useRouter();
  const [form, setForm] = useState(initialCaseStudy);
  const [heroFile, setHeroFile] = useState<File | null>(null);
  const [leftFile, setLeftFile] = useState<File | null>(null);
  const [rightFile, setRightFile] = useState<File | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function updateObjective(index: number, value: string) {
    setForm((current) => ({
      ...current,
      objectives: current.objectives.map((item, itemIndex) =>
        itemIndex === index ? value : item,
      ),
    }));
  }

  function addObjective() {
    setForm((current) => ({
      ...current,
      objectives: [...current.objectives, ""],
    }));
  }

  function removeObjective(index: number) {
    setForm((current) => ({
      ...current,
      objectives: current.objectives.filter((_, itemIndex) => itemIndex !== index),
    }));
  }

  async function handleSave() {
    setMessage(null);
    setError(null);

    if (!isSupabaseBrowserConfigured()) {
      setError("Missing Supabase environment variables.");
      return;
    }

    startTransition(async () => {
      try {
        const supabase = createBrowserSupabaseClient();

        const hero_image_url = heroFile
          ? await uploadImage(heroFile, "portfolio-assets", "case-study/hero-image")
          : form.hero_image_url;
        const image_mid_left_url = leftFile
          ? await uploadImage(leftFile, "portfolio-assets", "case-study/mid-left")
          : form.image_mid_left_url;
        const image_mid_right_url = rightFile
          ? await uploadImage(rightFile, "portfolio-assets", "case-study/mid-right")
          : form.image_mid_right_url;

        const payload = {
          ...form,
          hero_image_url,
          image_mid_left_url,
          image_mid_right_url,
          objectives: form.objectives.map((item) => item.trim()).filter(Boolean),
          updated_at: new Date().toISOString(),
        };

        const { error: saveError } = await supabase
          .from("case_study")
          .upsert(payload, { onConflict: "id" });

        if (saveError) throw saveError;

        setForm((current) => ({
          ...current,
          hero_image_url,
          image_mid_left_url,
          image_mid_right_url,
        }));
        setHeroFile(null);
        setLeftFile(null);
        setRightFile(null);
        setMessage("Case study saved.");
        router.refresh();
      } catch (caughtError) {
        setError(
          caughtError instanceof Error ? caughtError.message : "Failed to save case study.",
        );
      }
    });
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
      <div className="grid gap-6 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm text-white/70">Hero Title</label>
          <input
            className="w-full rounded border border-white/10 bg-black/20 px-4 py-3 text-white"
            onChange={(event) =>
              setForm((current) => ({ ...current, hero_title: event.target.value }))
            }
            value={form.hero_title}
          />
        </div>
        <div>
          <label className="mb-2 block text-sm text-white/70">Hero Subtitle</label>
          <textarea
            className="min-h-28 w-full rounded border border-white/10 bg-black/20 px-4 py-3 text-white"
            onChange={(event) =>
              setForm((current) => ({ ...current, hero_subtitle: event.target.value }))
            }
            value={form.hero_subtitle}
          />
        </div>
        <div>
          <label className="mb-2 block text-sm text-white/70">Category</label>
          <input
            className="w-full rounded border border-white/10 bg-black/20 px-4 py-3 text-white"
            onChange={(event) =>
              setForm((current) => ({ ...current, category: event.target.value }))
            }
            value={form.category}
          />
        </div>
        <div>
          <label className="mb-2 block text-sm text-white/70">Role</label>
          <input
            className="w-full rounded border border-white/10 bg-black/20 px-4 py-3 text-white"
            onChange={(event) => setForm((current) => ({ ...current, role: event.target.value }))}
            value={form.role}
          />
        </div>
        <div>
          <label className="mb-2 block text-sm text-white/70">Client</label>
          <input
            className="w-full rounded border border-white/10 bg-black/20 px-4 py-3 text-white"
            onChange={(event) =>
              setForm((current) => ({ ...current, client: event.target.value }))
            }
            value={form.client}
          />
        </div>
        <div>
          <label className="mb-2 block text-sm text-white/70">Hero Image</label>
          <input accept="image/*" onChange={(event) => setHeroFile(event.target.files?.[0] ?? null)} type="file" />
          <img alt="Hero" className="mt-3 h-32 w-full rounded object-cover" src={form.hero_image_url} />
        </div>
        <div>
          <label className="mb-2 block text-sm text-white/70">Project Overview</label>
          <textarea
            className="min-h-36 w-full rounded border border-white/10 bg-black/20 px-4 py-3 text-white"
            onChange={(event) =>
              setForm((current) => ({ ...current, overview_body: event.target.value }))
            }
            value={form.overview_body}
          />
        </div>
        <div>
          <label className="mb-2 block text-sm text-white/70">The Challenge</label>
          <textarea
            className="min-h-36 w-full rounded border border-white/10 bg-black/20 px-4 py-3 text-white"
            onChange={(event) =>
              setForm((current) => ({ ...current, challenge_body: event.target.value }))
            }
            value={form.challenge_body}
          />
        </div>
      </div>

      <div className="mt-8">
        <div className="mb-3 flex items-center justify-between">
          <label className="block text-sm text-white/70">Objectives</label>
          <button
            className="rounded border border-white/20 px-3 py-2 text-xs uppercase tracking-[0.22em] text-white hover:bg-white hover:text-black"
            onClick={addObjective}
            type="button"
          >
            Add Objective
          </button>
        </div>
        <div className="space-y-3">
          {form.objectives.map((objective, index) => (
            <div className="flex gap-3" key={`${index}-${objective}`}>
              <input
                className="flex-1 rounded border border-white/10 bg-black/20 px-4 py-3 text-white"
                onChange={(event) => updateObjective(index, event.target.value)}
                value={objective}
              />
              <button
                className="rounded border border-red-500/40 px-3 py-2 text-xs text-red-200"
                onClick={() => removeObjective(index)}
                type="button"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm text-white/70">My Role Description</label>
          <textarea
            className="min-h-36 w-full rounded border border-white/10 bg-black/20 px-4 py-3 text-white"
            onChange={(event) =>
              setForm((current) => ({ ...current, role_description: event.target.value }))
            }
            value={form.role_description}
          />
        </div>
        <div>
          <label className="mb-2 block text-sm text-white/70">Outcome Quote</label>
          <textarea
            className="min-h-36 w-full rounded border border-white/10 bg-black/20 px-4 py-3 text-white"
            onChange={(event) =>
              setForm((current) => ({ ...current, outcome_quote: event.target.value }))
            }
            value={form.outcome_quote}
          />
        </div>
        <div>
          <label className="mb-2 block text-sm text-white/70">Reflection</label>
          <textarea
            className="min-h-36 w-full rounded border border-white/10 bg-black/20 px-4 py-3 text-white"
            onChange={(event) =>
              setForm((current) => ({ ...current, reflection_body: event.target.value }))
            }
            value={form.reflection_body}
          />
        </div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm text-white/70">Mid Left Image</label>
          <input accept="image/*" onChange={(event) => setLeftFile(event.target.files?.[0] ?? null)} type="file" />
          <img
            alt="Mid left"
            className="mt-3 h-40 w-full rounded object-cover"
            src={form.image_mid_left_url}
          />
        </div>
        <div>
          <label className="mb-2 block text-sm text-white/70">Mid Right Image</label>
          <input accept="image/*" onChange={(event) => setRightFile(event.target.files?.[0] ?? null)} type="file" />
          <img
            alt="Mid right"
            className="mt-3 h-40 w-full rounded object-cover"
            src={form.image_mid_right_url}
          />
        </div>
      </div>

      {message ? (
        <p className="mt-6 rounded border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
          {message}
        </p>
      ) : null}
      {error ? (
        <p className="mt-6 rounded border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {error}
        </p>
      ) : null}

      <button
        className="mt-6 rounded bg-[var(--color-accent)] px-5 py-3 text-sm font-semibold uppercase tracking-[0.24em] text-white disabled:opacity-60"
        disabled={isPending}
        onClick={handleSave}
        type="button"
      >
        {isPending ? "Saving..." : "Save Case Study"}
      </button>
    </div>
  );
}
