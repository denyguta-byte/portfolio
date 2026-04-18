"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import type { WorkRecord } from "@/lib/portfolio-content";
import { createBrowserSupabaseClient, isSupabaseBrowserConfigured } from "@/lib/supabase";
import { getStoragePathFromPublicUrl, uploadImage } from "@/lib/upload-image";

type WorksManagerProps = {
  initialWorks: WorkRecord[];
};

type WorkFormState = {
  id?: string;
  title: string;
  subtitle: string;
  tags: string;
  is_featured_tab: string;
  sort_order: number;
  image_url: string;
};

const emptyForm: WorkFormState = {
  title: "",
  subtitle: "",
  tags: "",
  is_featured_tab: "",
  sort_order: 0,
  image_url: "",
};

function toFormState(work?: WorkRecord): WorkFormState {
  if (!work) return emptyForm;

  return {
    id: work.id,
    title: work.title,
    subtitle: work.subtitle,
    tags: work.tags.join(", "),
    is_featured_tab: work.is_featured_tab,
    sort_order: work.sort_order,
    image_url: work.image_url,
  };
}

export default function WorksManager({ initialWorks }: WorksManagerProps) {
  const router = useRouter();
  const [works, setWorks] = useState(initialWorks);
  const [form, setForm] = useState<WorkFormState>(emptyForm);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const orderedWorks = [...works].sort((a, b) => a.sort_order - b.sort_order);

  function resetForm() {
    setForm(emptyForm);
    setSelectedFile(null);
  }

  async function handleSave() {
    setMessage(null);
    setError(null);

    if (!isSupabaseBrowserConfigured()) {
      setError("Missing Supabase environment variables.");
      return;
    }

    if (!form.title || !form.subtitle || !form.is_featured_tab) {
      setError("Title, subtitle, and filter tab are required.");
      return;
    }

    startTransition(async () => {
      try {
        const supabase = createBrowserSupabaseClient();
        let imageUrl = form.image_url;

        if (selectedFile) {
          const safeName = selectedFile.name.replace(/\s+/g, "-").toLowerCase();
          imageUrl = await uploadImage(
            selectedFile,
            "portfolio-assets",
            `works/${crypto.randomUUID()}-${safeName}`,
          );
        }

        const payload = {
          title: form.title,
          subtitle: form.subtitle,
          image_url: imageUrl,
          tags: form.tags
            .split(",")
            .map((tag) => tag.trim())
            .filter(Boolean),
          is_featured_tab: form.is_featured_tab,
          sort_order: Number(form.sort_order),
        };

        const query = form.id
          ? supabase.from("works").update(payload).eq("id", form.id)
          : supabase.from("works").insert(payload);

        const { error: saveError } = await query;

        if (saveError) throw saveError;

        const { data, error: refetchError } = await supabase
          .from("works")
          .select("*")
          .order("sort_order", { ascending: true });

        if (refetchError) throw refetchError;

        setWorks((data as WorkRecord[]) || []);
        setMessage(form.id ? "Work updated." : "Work created.");
        resetForm();
        router.refresh();
      } catch (caughtError) {
        setError(caughtError instanceof Error ? caughtError.message : "Failed to save work.");
      }
    });
  }

  function handleEdit(work: WorkRecord) {
    setForm(toFormState(work));
    setSelectedFile(null);
    setMessage(null);
    setError(null);
  }

  function handleDelete(work: WorkRecord) {
    setMessage(null);
    setError(null);

    if (!window.confirm(`Delete "${work.title}"?`)) {
      return;
    }

    startTransition(async () => {
      try {
        const supabase = createBrowserSupabaseClient();
        const imagePath = getStoragePathFromPublicUrl(work.image_url, "portfolio-assets");

        if (imagePath) {
          await supabase.storage.from("portfolio-assets").remove([imagePath]);
        }

        const { error: deleteError } = await supabase.from("works").delete().eq("id", work.id);

        if (deleteError) throw deleteError;

        setWorks((current) => current.filter((item) => item.id !== work.id));
        if (form.id === work.id) {
          resetForm();
        }
        setMessage("Work deleted.");
        router.refresh();
      } catch (caughtError) {
        setError(caughtError instanceof Error ? caughtError.message : "Failed to delete work.");
      }
    });
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]">
      <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold text-white">Featured Works</h2>
            <p className="mt-2 text-sm text-white/60">
              Ordered by `sort_order`. Tabs are derived from `is_featured_tab`.
            </p>
          </div>
          <button
            className="rounded border border-white/20 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-white transition hover:bg-white hover:text-black"
            onClick={resetForm}
            type="button"
          >
            Add New Work
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-white/10 text-white/50">
                <th className="pb-3 pr-4 font-medium">Thumbnail</th>
                <th className="pb-3 pr-4 font-medium">Title</th>
                <th className="pb-3 pr-4 font-medium">Tags</th>
                <th className="pb-3 pr-4 font-medium">Tab</th>
                <th className="pb-3 pr-4 font-medium">Order</th>
                <th className="pb-3 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {orderedWorks.map((work) => (
                <tr className="border-b border-white/5 align-top" key={work.id}>
                  <td className="py-4 pr-4">
                    <img
                      alt={work.title}
                      className="h-16 w-16 rounded object-cover"
                      src={work.image_url}
                    />
                  </td>
                  <td className="py-4 pr-4">
                    <p className="font-medium text-white">{work.title}</p>
                    <p className="mt-1 max-w-sm text-white/60">{work.subtitle}</p>
                  </td>
                  <td className="py-4 pr-4 text-white/70">{work.tags.join(", ")}</td>
                  <td className="py-4 pr-4 text-white/70">{work.is_featured_tab}</td>
                  <td className="py-4 pr-4 text-white/70">{work.sort_order}</td>
                  <td className="py-4">
                    <div className="flex gap-2">
                      <button
                        className="rounded border border-white/20 px-3 py-2 text-xs text-white hover:bg-white hover:text-black"
                        onClick={() => handleEdit(work)}
                        type="button"
                      >
                        Edit
                      </button>
                      <button
                        className="rounded border border-red-500/40 px-3 py-2 text-xs text-red-200 hover:bg-red-500/20"
                        onClick={() => handleDelete(work)}
                        type="button"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-2xl border border-white/10 bg-white/5 p-6">
        <h2 className="text-2xl font-semibold text-white">
          {form.id ? "Edit Work" : "Add Work"}
        </h2>
        <div className="mt-6 space-y-4">
          <div>
            <label className="mb-2 block text-sm text-white/70">Title</label>
            <input
              className="w-full rounded border border-white/10 bg-black/20 px-4 py-3 text-white"
              onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))}
              value={form.title}
            />
          </div>
          <div>
            <label className="mb-2 block text-sm text-white/70">Subtitle</label>
            <textarea
              className="min-h-28 w-full rounded border border-white/10 bg-black/20 px-4 py-3 text-white"
              onChange={(event) =>
                setForm((current) => ({ ...current, subtitle: event.target.value }))
              }
              value={form.subtitle}
            />
          </div>
          <div>
            <label className="mb-2 block text-sm text-white/70">Image</label>
            <input
              accept="image/*"
              onChange={(event) => setSelectedFile(event.target.files?.[0] ?? null)}
              type="file"
            />
            {form.image_url ? (
              <img
                alt="Current work"
                className="mt-3 h-28 w-full rounded object-cover"
                src={form.image_url}
              />
            ) : null}
          </div>
          <div>
            <label className="mb-2 block text-sm text-white/70">Tags</label>
            <input
              className="w-full rounded border border-white/10 bg-black/20 px-4 py-3 text-white"
              onChange={(event) => setForm((current) => ({ ...current, tags: event.target.value }))}
              placeholder="SEO, Fintech"
              value={form.tags}
            />
          </div>
          <div>
            <label className="mb-2 block text-sm text-white/70">Filter Tab</label>
            <input
              className="w-full rounded border border-white/10 bg-black/20 px-4 py-3 text-white"
              onChange={(event) =>
                setForm((current) => ({ ...current, is_featured_tab: event.target.value }))
              }
              placeholder="Mobile App"
              value={form.is_featured_tab}
            />
          </div>
          <div>
            <label className="mb-2 block text-sm text-white/70">Sort Order</label>
            <input
              className="w-full rounded border border-white/10 bg-black/20 px-4 py-3 text-white"
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  sort_order: Number(event.target.value || 0),
                }))
              }
              type="number"
              value={form.sort_order}
            />
          </div>

          {message ? (
            <p className="rounded border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
              {message}
            </p>
          ) : null}
          {error ? (
            <p className="rounded border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-200">
              {error}
            </p>
          ) : null}

          <button
            className="w-full rounded bg-[var(--color-accent)] px-4 py-3 text-sm font-semibold uppercase tracking-[0.24em] text-white disabled:opacity-60"
            disabled={isPending}
            onClick={handleSave}
            type="button"
          >
            {isPending ? "Saving..." : form.id ? "Update Work" : "Create Work"}
          </button>
        </div>
      </section>
    </div>
  );
}
