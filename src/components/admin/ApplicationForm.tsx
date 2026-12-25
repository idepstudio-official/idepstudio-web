"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Plus, Trash2, Upload } from "lucide-react";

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
  version_number?: string;
  file_size?: string;
  apk_file_path?: string;
  release_date?: string;
  features?: string[];
  highlights?: Array<{ title: string; caption: string }>;
  en?: {
    shortDescription?: string;
    fullDescription?: string;
    features?: string[];
    highlights?: Array<{ title: string; caption: string }>;
  };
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

  const [versionNumber, setVersionNumber] = useState(
    initial?.version_number || ""
  );
  const [fileSize, setFileSize] = useState(initial?.file_size || "");
  const [apkFilePath, setApkFilePath] = useState(initial?.apk_file_path || "");
  const [releaseDate, setReleaseDate] = useState(
    initial?.release_date || new Date().toISOString().slice(0, 10)
  );
  const [featuresText, setFeaturesText] = useState(
    (initial?.features ?? []).join("\n")
  );
  const [highlights, setHighlights] = useState<
    Array<{ title: string; caption: string }>
  >(initial?.highlights ?? []);
  const [enShortDescription, setEnShortDescription] = useState(
    initial?.en?.shortDescription ?? ""
  );
  const [enFullDescription, setEnFullDescription] = useState(
    initial?.en?.fullDescription ?? ""
  );
  const [enFeaturesText, setEnFeaturesText] = useState(
    (initial?.en?.features ?? []).join("\n")
  );
  const [enHighlights, setEnHighlights] = useState<
    Array<{ title: string; caption: string }>
  >(initial?.en?.highlights ?? []);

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

  const handleApkUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    setUploadingField("apk");

    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("kind", "apk");
      fd.append("folder", form.slug || "releases");

      const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "APK upload failed");
      } else {
        setApkFilePath(json.path);
        // Auto-detect file size
        const mb = json.sizeBytes / (1024 * 1024);
        setFileSize(
          mb >= 1
            ? `${mb.toFixed(1)} MB`
            : `${Math.max(1, Math.round(json.sizeBytes / 1024))} KB`
        );
        // Auto-detect today's release date
        setReleaseDate(new Date().toISOString().slice(0, 10));
        // Auto-detect version from filename (e.g. app-v1.2.0.apk -> 1.2.0)
        const match = file.name.match(/v?(\d+\.\d+(?:\.\d+)?)/i);
        if (match?.[1]) {
          setVersionNumber(match[1]);
        } else if (!versionNumber) {
          setVersionNumber("1.0.0");
        }
      }
    } catch {
      setError("Failed to upload APK file");
    } finally {
      setUploadingField(null);
      e.target.value = "";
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

      const parsedFeatures = featuresText
        .split(/\r?\n/)
        .map((s) => s.trim())
        .filter(Boolean);
      const parsedHighlights = highlights
        .map((h) => ({ title: h.title.trim(), caption: h.caption.trim() }))
        .filter((h) => h.title.length > 0);
      const parsedEnFeatures = enFeaturesText
        .split(/\r?\n/)
        .map((s) => s.trim())
        .filter(Boolean);
      const parsedEnHighlights = enHighlights
        .map((h) => ({ title: h.title.trim(), caption: h.caption.trim() }))
        .filter((h) => h.title.length > 0);

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          category_id: form.category_id || null,
          version_number: versionNumber,
          file_size: fileSize,
          apk_file_path: apkFilePath,
          release_date: releaseDate,
          features: parsedFeatures,
          highlights: parsedHighlights,
          en: {
            shortDescription: enShortDescription.trim(),
            fullDescription: enFullDescription.trim(),
            features: parsedEnFeatures,
            highlights: parsedEnHighlights,
          },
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

        <div>
          <label className="mb-[6px] block text-[13px] text-text-secondary">
            Google Play Store URL (Disarankan untuk Unduhan Resmi)
          </label>
          <input
            type="url"
            value={form.store_url}
            onChange={(e) => setForm({ ...form, store_url: e.target.value })}
            placeholder="https://play.google.com/store/apps/details?id=com.idepstudio.app"
            className={inputCls}
          />
          <p className="mt-[6px] font-sans text-[12px] text-text-muted">
            Jika diisi, tombol unduh di halaman publik akan langsung mengarahkan pengguna ke halaman resmi Google Play Store.
          </p>
        </div>

        <div className="space-y-[14px] border-t border-white/[0.07] pt-[16px]">
          <div className="flex flex-wrap items-center justify-between gap-[10px]">
            <div>
              <p className="text-[13px] font-medium text-text-primary">
                APK Release Package (Otomatis Deteksi Versi, Ukuran &amp; Tanggal)
              </p>
              <p className="font-mono text-[11px] text-text-muted">
                {apkFilePath ? `Private storage: ${apkFilePath}` : "Belum ada file .apk yang diunggah"}
              </p>
            </div>
            <label className="btn-pill-primary inline-flex h-[40px] cursor-pointer items-center gap-[8px] rounded-[8px] px-[16px] text-[13px] font-semibold text-white">
              <Upload className="h-[14px] w-[14px]" />
              <span>{uploadingField === "apk" ? "Uploading APK..." : "Upload APK"}</span>
              <input
                type="file"
                accept=".apk"
                className="hidden"
                onChange={handleApkUpload}
              />
            </label>
          </div>

          <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-3">
            <div>
              <label className="mb-[6px] block text-[13px] text-text-secondary">
                Version (auto / manual)
              </label>
              <input
                value={versionNumber}
                onChange={(e) => setVersionNumber(e.target.value)}
                placeholder="1.0.0"
                className={inputCls}
              />
            </div>
            <div>
              <label className="mb-[6px] block text-[13px] text-text-secondary">
                File Size (auto / manual)
              </label>
              <input
                value={fileSize}
                onChange={(e) => setFileSize(e.target.value)}
                placeholder="12.5 MB"
                className={inputCls}
              />
            </div>
            <div>
              <label className="mb-[6px] block text-[13px] text-text-secondary">
                Updated Date
              </label>
              <input
                type="date"
                value={releaseDate}
                onChange={(e) => setReleaseDate(e.target.value)}
                className={inputCls}
              />
            </div>
          </div>
        </div>
      </div>

      {/* FITUR & KEUNGGULAN */}
      <div className="surface-card space-y-[16px] rounded-[12px] p-[22px]">
        <p className="type-technical text-text-muted">FITUR &amp; KEUNGGULAN</p>

        <div>
          <label className="mb-[6px] block text-[13px] text-text-secondary">
            Daftar Fitur Utama (1 baris = 1 poin fitur)
          </label>
          <textarea
            rows={5}
            value={featuresText}
            onChange={(e) => setFeaturesText(e.target.value)}
            placeholder={"Atur Jam & Tanggal Manual (Live, Manual & Historical)\nPilih Lokasi Manual & Geser Pin Peta\nMap Studio (7 Gaya Peta Modern)\nLogo Studio Bebas Geser"}
            className="w-full rounded-[8px] border border-white/[0.1] bg-[#080808] p-[12px] font-sans text-[14px] text-text-primary focus:border-[#4263EB] focus:outline-none"
          />
        </div>

        <div className="space-y-[10px]">
          <div className="flex items-center justify-between">
            <label className="text-[13px] text-text-secondary">
              Keunggulan Utama
            </label>
            <button
              type="button"
              onClick={() =>
                setHighlights((prev) => [...prev, { title: "", caption: "" }])
              }
              className="inline-flex items-center gap-[6px] rounded-[6px] border border-white/[0.12] px-[10px] py-[5px] text-[12px] text-text-primary hover:bg-white/[0.06]"
            >
              <Plus className="h-[13px] w-[13px]" />
              <span>Tambah Keunggulan</span>
            </button>
          </div>

          {highlights.length === 0 ? (
            <p className="rounded-[8px] border border-dashed border-white/[0.1] py-[14px] text-center text-[12px] text-text-muted">
              Belum ada keunggulan. Klik &ldquo;Tambah Keunggulan&rdquo; untuk menambahkan.
            </p>
          ) : (
            <div className="space-y-[10px]">
              {highlights.map((item, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 gap-[8px] sm:grid-cols-12"
                >
                  <input
                    placeholder="Judul keunggulan (mis. 100% Gratis)"
                    value={item.title}
                    onChange={(e) => {
                      const next = highlights.slice();
                      next[idx] = { ...next[idx], title: e.target.value };
                      setHighlights(next);
                    }}
                    className={`${inputCls} sm:col-span-4`}
                  />
                  <input
                    placeholder="Penjelasan singkat (mis. Tanpa iklan & fitur terkunci)"
                    value={item.caption}
                    onChange={(e) => {
                      const next = highlights.slice();
                      next[idx] = { ...next[idx], caption: e.target.value };
                      setHighlights(next);
                    }}
                    className={`${inputCls} sm:col-span-7`}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setHighlights((prev) => prev.filter((_, i) => i !== idx))
                    }
                    aria-label="Hapus keunggulan"
                    className="inline-flex h-[42px] items-center justify-center rounded-[8px] border border-white/[0.1] text-text-muted hover:text-status-unavailable sm:col-span-1"
                  >
                    <Trash2 className="h-[15px] w-[15px]" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ENGLISH TRANSLATION (EN) */}
      <div className="surface-card space-y-[16px] rounded-[12px] p-[22px]">
        <div className="flex flex-wrap items-center justify-between gap-[8px]">
          <p className="type-technical text-text-muted">
            ENGLISH TRANSLATION (EN) — UNTUK MODE BAHASA INGGRIS
          </p>
          <span className="font-mono text-[11px] text-text-muted">
            Opsional — tampil saat toggle EN aktif
          </span>
        </div>

        <div>
          <label className="mb-[6px] block text-[13px] text-text-secondary">
            Short Description (EN)
          </label>
          <input
            value={enShortDescription}
            onChange={(e) => setEnShortDescription(e.target.value)}
            placeholder="Professional GPS & timestamp documentation camera with 7 modern map styles..."
            className={inputCls}
          />
        </div>

        <div>
          <label className="mb-[6px] block text-[13px] text-text-secondary">
            Full Description (EN)
          </label>
          <textarea
            rows={5}
            value={enFullDescription}
            onChange={(e) => setEnFullDescription(e.target.value)}
            placeholder="Write the full English product description here..."
            className="w-full rounded-[8px] border border-white/[0.1] bg-[#080808] p-[12px] font-sans text-[14px] text-text-primary focus:border-[#4263EB] focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-[6px] block text-[13px] text-text-secondary">
            Key Features (EN — 1 line = 1 feature)
          </label>
          <textarea
            rows={5}
            value={enFeaturesText}
            onChange={(e) => setEnFeaturesText(e.target.value)}
            placeholder={"Manual Time & Date Control (Live, Manual & Historical)\nManual Location Picker & Draggable Map Pin\nMap Studio (7 Modern Map Styles)\nFree Drag & Drop Studio Logo"}
            className="w-full rounded-[8px] border border-white/[0.1] bg-[#080808] p-[12px] font-sans text-[14px] text-text-primary focus:border-[#4263EB] focus:outline-none"
          />
        </div>

        <div className="space-y-[10px]">
          <div className="flex items-center justify-between">
            <label className="text-[13px] text-text-secondary">
              Advantages / Highlights (EN)
            </label>
            <button
              type="button"
              onClick={() =>
                setEnHighlights((prev) => [...prev, { title: "", caption: "" }])
              }
              className="inline-flex items-center gap-[6px] rounded-[6px] border border-white/[0.12] px-[10px] py-[5px] text-[12px] text-text-primary hover:bg-white/[0.06]"
            >
              <Plus className="h-[13px] w-[13px]" />
              <span>Add Highlight (EN)</span>
            </button>
          </div>

          {enHighlights.length === 0 ? (
            <p className="rounded-[8px] border border-dashed border-white/[0.1] py-[14px] text-center text-[12px] text-text-muted">
              No English highlights yet. Click &ldquo;Add Highlight (EN)&rdquo; to add.
            </p>
          ) : (
            <div className="space-y-[10px]">
              {enHighlights.map((item, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 gap-[8px] sm:grid-cols-12"
                >
                  <input
                    placeholder="Highlight title (e.g. 100% Free)"
                    value={item.title}
                    onChange={(e) => {
                      const next = enHighlights.slice();
                      next[idx] = { ...next[idx], title: e.target.value };
                      setEnHighlights(next);
                    }}
                    className={`${inputCls} sm:col-span-4`}
                  />
                  <input
                    placeholder="Short caption (e.g. No ads & no locked features)"
                    value={item.caption}
                    onChange={(e) => {
                      const next = enHighlights.slice();
                      next[idx] = { ...next[idx], caption: e.target.value };
                      setEnHighlights(next);
                    }}
                    className={`${inputCls} sm:col-span-7`}
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setEnHighlights((prev) => prev.filter((_, i) => i !== idx))
                    }
                    aria-label="Remove English highlight"
                    className="inline-flex h-[42px] items-center justify-center rounded-[8px] border border-white/[0.1] text-text-muted hover:text-status-unavailable sm:col-span-1"
                  >
                    <Trash2 className="h-[15px] w-[15px]" />
                  </button>
                </div>
              ))}
            </div>
          )}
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
