"use client";

import { useState, type ChangeEvent } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Monitor, Smartphone, Trash2, Upload } from "lucide-react";

export interface AdminScreenshotRow {
  id: string;
  image_url: string;
  alt_text: string;
  sort_order: number;
}

function parseMeta(alt: string) {
  if (alt.startsWith("horizontal|")) {
    return {
      orientation: "horizontal" as const,
      caption: alt.slice("horizontal|".length),
    };
  }
  if (alt.startsWith("vertical|")) {
    return {
      orientation: "vertical" as const,
      caption: alt.slice("vertical|".length),
    };
  }
  return { orientation: "vertical" as const, caption: alt };
}

export function ScreenshotsManager({
  applicationId,
  appSlug,
  screenshots,
}: {
  applicationId: string;
  appSlug: string;
  screenshots: AdminScreenshotRow[];
}) {
  const router = useRouter();
  const [orientation, setOrientation] = useState<"vertical" | "horizontal">(
    "vertical"
  );
  const [caption, setCaption] = useState("");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    setUploading(true);

    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("kind", "image");
      fd.append("folder", `${appSlug}/screenshots`);

      const uploadRes = await fetch("/api/admin/upload", {
        method: "POST",
        body: fd,
      });
      const uploadJson = await uploadRes.json();
      if (!uploadRes.ok) {
        setError(uploadJson.error || "Upload failed");
        setUploading(false);
        return;
      }

      const saveRes = await fetch("/api/admin/screenshots", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          application_id: applicationId,
          image_url: uploadJson.publicUrl,
          orientation,
          caption: caption.trim(),
          sort_order: screenshots.length,
        }),
      });
      const saveJson = await saveRes.json();
      if (!saveRes.ok) {
        setError(saveJson.error || "Failed to save screenshot");
      } else {
        setCaption("");
        router.refresh();
      }
    } catch {
      setError("Network error while uploading screenshot");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/admin/screenshots?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    router.refresh();
  };

  return (
    <div className="surface-card mt-[28px] max-w-[820px] space-y-[18px] rounded-[12px] p-[22px]">
      <div>
        <p className="type-technical text-text-muted">
          SCREENSHOTS &amp; PREVIEWS
        </p>
        <p className="mt-[4px] font-sans text-[13px] text-text-secondary">
          Tambahkan preview aplikasi ukuran <strong>Vertikal Mobile (9:16)</strong> atau{" "}
          <strong>Horizontal Banner (16:9)</strong> agar pengunjung melihat tampilan aplikasi sebelum mengunduh.
        </p>
      </div>

      {/* Controls */}
      <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-12">
        <div className="sm:col-span-4">
          <label className="mb-[6px] block text-[12px] text-text-secondary">
            Orientation
          </label>
          <select
            value={orientation}
            onChange={(e) =>
              setOrientation(e.target.value as "vertical" | "horizontal")
            }
            className="h-[42px] w-full rounded-[8px] border border-white/[0.1] bg-[#080808] px-[12px] text-[13px] text-text-primary focus:border-[#4263EB] focus:outline-none"
          >
            <option value="vertical">Vertical Mobile (9:16)</option>
            <option value="horizontal">Horizontal Banner (16:9)</option>
          </select>
        </div>

        <div className="sm:col-span-5">
          <label className="mb-[6px] block text-[12px] text-text-secondary">
            Caption (Optional)
          </label>
          <input
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="e.g. Home screen / Camera watermark"
            className="h-[42px] w-full rounded-[8px] border border-white/[0.1] bg-[#080808] px-[12px] text-[13px] text-text-primary focus:border-[#4263EB] focus:outline-none"
          />
        </div>

        <div className="flex items-end sm:col-span-3">
          <label className="btn-pill-primary inline-flex h-[42px] w-full cursor-pointer items-center justify-center gap-[8px] rounded-[8px] px-[14px] text-[13px] font-semibold text-white">
            <Upload className="h-[14px] w-[14px]" />
            <span>{uploading ? "Uploading..." : "Add Preview"}</span>
            <input
              type="file"
              accept="image/png,image/webp,image/jpeg"
              className="hidden"
              onChange={handleUpload}
            />
          </label>
        </div>
      </div>

      {error && (
        <p role="alert" className="text-[13px] text-status-unavailable">
          {error}
        </p>
      )}

      {/* Existing Screenshots Grid */}
      {screenshots.length === 0 ? (
        <p className="rounded-[8px] border border-dashed border-white/[0.1] py-[24px] text-center text-[13px] text-text-muted">
          Belum ada screenshot preview yang ditambahkan.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-[14px] sm:grid-cols-3 md:grid-cols-4">
          {screenshots.map((shot) => {
            const meta = parseMeta(shot.alt_text);
            return (
              <div
                key={shot.id}
                className="flex flex-col justify-between rounded-[10px] border border-white/[0.08] bg-[#080808] p-[10px]"
              >
                <div
                  className={`relative w-full overflow-hidden rounded-[6px] bg-[#13151C] ${
                    meta.orientation === "horizontal"
                      ? "aspect-video"
                      : "aspect-[9/16]"
                  }`}
                >
                  <Image
                    src={shot.image_url}
                    alt={meta.caption || "App preview"}
                    fill
                    sizes="200px"
                    className="object-cover"
                  />
                </div>

                <div className="mt-[10px] flex items-center justify-between gap-[6px]">
                  <span className="inline-flex items-center gap-[4px] font-mono text-[10px] uppercase text-text-muted">
                    {meta.orientation === "horizontal" ? (
                      <Monitor className="h-[11px] w-[11px]" />
                    ) : (
                      <Smartphone className="h-[11px] w-[11px]" />
                    )}
                    {meta.orientation}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleDelete(shot.id)}
                    aria-label="Delete screenshot"
                    className="inline-flex h-[28px] w-[28px] items-center justify-center rounded-[6px] text-text-muted hover:bg-status-unavailable/15 hover:text-status-unavailable"
                  >
                    <Trash2 className="h-[13px] w-[13px]" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
