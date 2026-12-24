"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Upload } from "lucide-react";

export interface CategoryOption {
  id: string;
  name: string;
}

export interface ApplicationFormValues {
  id?: string;
  name: string;
  slug: string;
  short_description: string;
  full_description: string;
  category_id: string;
  icon_url: string;
  hero_image_url: string;
  status: "available" | "in_development" | "unavailable";
  platform: string;
  minimum_os: string;
  release_year: number;
  store_url: string;
  is_featured: boolean;
  is_published: boolean;
  sort_order: number;
  seo_title: string;
  seo_description: string;
}

export function ApplicationForm({
  categories,
  initial,
}: {
  categories: CategoryOption[];
  initial?: Partial<ApplicationFormValues>;
}) {
  const router = useRouter();
  const isEdit = Boolean(initial?.id);

  const [form, setForm] = useState<ApplicationFormValues>({
    id: initial?.id,
    name: initial?.name ?? "",
    slug: initial?.slug ?? "",
    short_description: initial?.short_description ?? "",
    full_description: initial?.full_description ?? "",
    category_id: initial?.category_id ?? (categories[0]?.id || ""),
    icon_url: initial?.icon_url ?? "",
    hero_image_url: initial?.hero_image_url ?? "",
    status: initial?.status ?? "in_development",
    platform: initial?.platform ?? "Android",
    minimum_os: initial?.minimum_os ?? "Android 8.0+",
    release_year: initial?.release_year ?? 2026,
    store_url: initial?.store_url ?? "",
    is_featured: initial?.is_featured ?? false,
    is_published: initial?.is_published ?? false,
    sort_order: initial?.sort_order ?? 0,
    seo_title: initial?.seo_title ?? "",
    seo_description: initial?.seo_description ?? "",
  });

  const [saving, setSaving] = useState(false);
  const [uploadingField, setUploadingField] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleUpload = async (
    e: ChangeEvent<HTMLInputElement>,
    field: "icon_url" | "hero_image_url"
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    setUploadingField(field);

    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("kind", "image");
      fd.append("folder", form.slug || "apps");

      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Upload failed");
      } else {
        setForm((prev) => ({ ...prev, [field]: json.publicUrl }));
      }
    } catch {
      setError("Failed to upload file");
    } finally {
      setUploadingField(null);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSaving(true);

    try {
      const endpoint = isEdit
        ? `/api/admin/applications/${form.id}`
        : "/api/admin/applications";
      const method = isEdit ? "PATCH" : "POST";

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          category_id: form.category_id || null,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Save failed");
        setSaving(false);
        return;
      }
      if (!isEdit && json.data?.id) {
        router.push(`/admin/applications/${json.data.id}`);
      } else {
        router.push("/admin/applications");
      }
      router.refresh();
    } catch {
      setError("Network error while saving");
      setSaving(false);
    }
  };

  const inputCls =
    "h-[42px] w-full rounded-[8px] border border-white/[0.1] bg-[#080808] px-[12px] font-sans text-[14px] text-text-primary focus:border-[#4263EB] focus:outline-none";

  return (
    <form onSubmit={handleSubmit} className="space-y-[24px] max-w-[820px]">
      {/* GENERAL */}
      <div className="surface-card space-y-[16px] rounded-[12px] p-[22px]">
        <p className="type-technical text-text-muted">GENERAL</p>
        <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2">
          <div>
            <label className="mb-[6px] block text-[13px] text-text-secondary">
              Product Name
            </label>
            <input
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className="mb-[6px] block text-[13px] text-text-secondary">
              Slug
            </label>
            <input
              required
              value={form.slug}
              onChange={(e) => setForm({ ...form, slug: e.target.value })}
              placeholder="nex-keyboard"
              className={inputCls}
            />
          </div>
        </div>

        <div>
          <label className="mb-[6px] block text-[13px] text-text-secondary">
            Short Description
          </label>
          <input
            required
            value={form.short_description}
            onChange={(e) =>
              setForm({ ...form, short_description: e.target.value })
            }
            className={inputCls}
          />
        </div>

        <div>
          <label className="mb-[6px] block text-[13px] text-text-secondary">
            Full Description
          </label>
          <textarea
            rows={4}
            value={form.full_description}
            onChange={(e) =>
              setForm({ ...form, full_description: e.target.value })
            }
            className="w-full rounded-[8px] border border-white/[0.1] bg-[#080808] p-[12px] font-sans text-[14px] text-text-primary focus:border-[#4263EB] focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-3">
          <div>
            <label className="mb-[6px] block text-[13px] text-text-secondary">
              Category
            </label>
            <select
              value={form.category_id}
              onChange={(e) =>
                setForm({ ...form, category_id: e.target.value })
              }
              className={inputCls}
            >
              <option value="">Uncategorized</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-[6px] block text-[13px] text-text-secondary">
              Status
            </label>
            <select
              value={form.status}
              onChange={(e) =>
                setForm({
                  ...form,
                  status: e.target.value as ApplicationFormValues["status"],
                })
              }
              className={inputCls}
            >
              <option value="available">Available</option>
              <option value="in_development">In Development</option>
              <option value="unavailable">Unavailable</option>
            </select>
          </div>
          <div>
            <label className="mb-[6px] block text-[13px] text-text-secondary">
              Sort Order
            </label>
            <input
              type="number"
              value={form.sort_order}
              onChange={(e) =>
                setForm({ ...form, sort_order: Number(e.target.value) })
              }
              className={inputCls}
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-[24px] pt-[6px]">
          <label className="inline-flex items-center gap-[8px] text-[13px] text-text-primary">
            <input
              type="checkbox"
              checked={form.is_published}
              onChange={(e) =>
                setForm({ ...form, is_published: e.target.checked })
              }
            />
            <span>Published</span>
          </label>
          <label className="inline-flex items-center gap-[8px] text-[13px] text-text-primary">
            <input
              type="checkbox"
              checked={form.is_featured}
              onChange={(e) =>
                setForm({ ...form, is_featured: e.target.checked })
              }
            />
            <span>Featured on Homepage</span>
          </label>
        </div>
      </div>

      {/* VISUAL & TECHNICAL */}
      <div className="surface-card space-y-[16px] rounded-[12px] p-[22px]">
        <p className="type-technical text-text-muted">VISUAL &amp; TECHNICAL</p>
        <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2">
          <div>
            <label className="mb-[6px] block text-[13px] text-text-secondary">
              Product Icon URL
            </label>
            <div className="flex gap-[8px]">
              <input
                value={form.icon_url}
                onChange={(e) => setForm({ ...form, icon_url: e.target.value })}
                placeholder="https://..."
                className={inputCls}
              />
              <label className="inline-flex h-[42px] shrink-0 cursor-pointer items-center gap-[6px] rounded-[8px] border border-white/[0.12] px-[12px] text-[12px] text-text-primary hover:bg-white/[0.06]">
                <Upload className="h-[14px] w-[14px]" />
                <span>{uploadingField === "icon_url" ? "..." : "Upload"}</span>
                <input
                  type="file"
                  accept="image/png,image/webp,image/jpeg"
                  className="hidden"
                  onChange={(e) => handleUpload(e, "icon_url")}
                />
              </label>
            </div>
          </div>

          <div>
            <label className="mb-[6px] block text-[13px] text-text-secondary">
              Horizontal Banner (16:9 Landscape)
            </label>
            <div className="flex gap-[8px]">
              <input
                value={form.hero_image_url}
                onChange={(e) =>
                  setForm({ ...form, hero_image_url: e.target.value })
                }
                placeholder="https://..."
                className={inputCls}
              />
              <label className="inline-flex h-[42px] shrink-0 cursor-pointer items-center gap-[6px] rounded-[8px] border border-white/[0.12] px-[12px] text-[12px] text-text-primary hover:bg-white/[0.06]">
                <Upload className="h-[14px] w-[14px]" />
                <span>
                  {uploadingField === "hero_image_url" ? "..." : "Upload"}
                </span>
                <input
                  type="file"
                  accept="image/png,image/webp,image/jpeg"
                  className="hidden"
                  onChange={(e) => handleUpload(e, "hero_image_url")}
                />
              </label>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-3">
          <div>
            <label className="mb-[6px] block text-[13px] text-text-secondary">
              Platform
            </label>
            <input
              value={form.platform}
              onChange={(e) => setForm({ ...form, platform: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className="mb-[6px] block text-[13px] text-text-secondary">
              Minimum OS
            </label>
            <input
              value={form.minimum_os}
              onChange={(e) => setForm({ ...form, minimum_os: e.target.value })}
              className={inputCls}
            />
          </div>
          <div>
            <label className="mb-[6px] block text-[13px] text-text-secondary">
              Release Year
            </label>
            <input
              type="number"
              value={form.release_year}
              onChange={(e) =>
                setForm({ ...form, release_year: Number(e.target.value) })
              }
              className={inputCls}
            />
          </div>
        </div>
      </div>

      {/* SEO */}
      <div className="surface-card space-y-[16px] rounded-[12px] p-[22px]">
        <p className="type-technical text-text-muted">SEO</p>
        <div>
          <label className="mb-[6px] block text-[13px] text-text-secondary">
            SEO Title
          </label>
          <input
            value={form.seo_title}
            onChange={(e) => setForm({ ...form, seo_title: e.target.value })}
            className={inputCls}
          />
        </div>
        <div>
          <label className="mb-[6px] block text-[13px] text-text-secondary">
            Meta Description
          </label>
          <input
            value={form.seo_description}
            onChange={(e) =>
              setForm({ ...form, seo_description: e.target.value })
            }
            className={inputCls}
          />
        </div>
      </div>

      {error && (
        <p role="alert" className="text-[13px] text-status-unavailable">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={saving}
        className="btn-pill-primary h-[46px] rounded-[8px] px-[24px] font-sans text-[14px] font-semibold text-white disabled:opacity-60"
      >
        {saving ? "Saving..." : isEdit ? "Save Changes" : "Create Application"}
      </button>
    </form>
  );
}
