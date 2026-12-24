"use client";

import { useEffect, useState, type ChangeEvent, type DragEvent } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  GripVertical,
  Monitor,
  Smartphone,
  Trash2,
  Upload,
} from "lucide-react";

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
  const [items, setItems] = useState<AdminScreenshotRow[]>(screenshots);
  const [orientation, setOrientation] = useState<"vertical" | "horizontal">(
    "vertical"
  );
  const [caption, setCaption] = useState("");
  const [uploadProgress, setUploadProgress] = useState<{
    current: number;
    total: number;
  } | null>(null);
  const [savingOrder, setSavingOrder] = useState(false);
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [dragOverId, setDragOverId] = useState<string | null>(null);
  const [fileDragActive, setFileDragActive] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setItems(screenshots);
  }, [screenshots]);

  const uploadFiles = async (fileList: FileList | File[]) => {
    const files = Array.from(fileList).filter((f) =>
      /\.(png|webp|jpe?g)$/i.test(f.name)
    );
    if (files.length === 0) {
      setError("Pilih file gambar PNG, WebP, atau JPEG.");
      return;
    }

    setError(null);
    let nextOrder = items.length;

    for (let i = 0; i < files.length; i++) {
      setUploadProgress({ current: i + 1, total: files.length });
      const file = files[i];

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
          setError(`${file.name}: ${uploadJson.error || "Upload failed"}`);
          continue;
        }

        const saveRes = await fetch("/api/admin/screenshots", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            application_id: applicationId,
            image_url: uploadJson.publicUrl,
            orientation,
            caption: caption.trim(),
            sort_order: nextOrder++,
          }),
        });
        const saveJson = await saveRes.json();
        if (!saveRes.ok) {
          setError(`${file.name}: ${saveJson.error || "Failed to save"}`);
        }
      } catch {
        setError(`${file.name}: Network error during upload`);
      }
    }

    setUploadProgress(null);
    setCaption("");
    router.refresh();
  };

  const handleFileInput = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      void uploadFiles(e.target.files);
      e.target.value = "";
    }
  };

  const handleDropZone = (e: DragEvent<HTMLLabelElement>) => {
    e.preventDefault();
    setFileDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      void uploadFiles(e.dataTransfer.files);
    }
  };

  const persistOrder = async (reordered: AdminScreenshotRow[]) => {
    setItems(reordered);
    setSavingOrder(true);
    try {
      await fetch("/api/admin/screenshots", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: reordered.map((item, idx) => ({
            id: item.id,
            sort_order: idx,
          })),
        }),
      });
      router.refresh();
    } catch {
      setError("Gagal menyimpan urutan screenshot.");
    } finally {
      setSavingOrder(false);
    }
  };

  const handleCardDrop = (targetId: string) => {
    if (!draggedId || draggedId === targetId) {
      setDraggedId(null);
      setDragOverId(null);
      return;
    }

    const fromIdx = items.findIndex((i) => i.id === draggedId);
    const toIdx = items.findIndex((i) => i.id === targetId);
    if (fromIdx === -1 || toIdx === -1) return;

    const next = items.slice();
    const [moved] = next.splice(fromIdx, 1);
    next.splice(toIdx, 0, moved);

    setDraggedId(null);
    setDragOverId(null);
    void persistOrder(next);
  };

  const moveIndex = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= items.length) return;
    const next = items.slice();
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    void persistOrder(next);
  };

  const handleDelete = async (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
    await fetch(`/api/admin/screenshots?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    router.refresh();
  };

  return (
    <div className="surface-card mt-[28px] max-w-[820px] space-y-[18px] rounded-[12px] p-[22px]">
      <div className="flex flex-wrap items-center justify-between gap-[10px]">
        <div>
          <p className="type-technical text-text-muted">
            SCREENSHOTS &amp; PREVIEWS
          </p>
          <p className="mt-[4px] font-sans text-[13px] text-text-secondary">
            Upload langsung banyak foto sekaligus (misalnya 5+ foto), lalu{" "}
            <strong>geser-geser kartu</strong> untuk mengatur urutannya.
          </p>
        </div>
        {savingOrder && (
          <span className="font-mono text-[11px] text-[#7E95FF]">
            Menyimpan urutan...
          </span>
        )}
      </div>

      {/* Options */}
      <div className="grid grid-cols-1 gap-[12px] sm:grid-cols-2">
        <div>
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

        <div>
          <label className="mb-[6px] block text-[12px] text-text-secondary">
            Caption Batch (Optional)
          </label>
          <input
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="e.g. App preview"
            className="h-[42px] w-full rounded-[8px] border border-white/[0.1] bg-[#080808] px-[12px] text-[13px] text-text-primary focus:border-[#4263EB] focus:outline-none"
          />
        </div>
      </div>

      {/* Multi-file Dropzone (Upload Blast) */}
      <label
        onDragOver={(e) => {
          e.preventDefault();
          setFileDragActive(true);
        }}
        onDragLeave={() => setFileDragActive(false)}
        onDrop={handleDropZone}
        className={`flex cursor-pointer flex-col items-center justify-center rounded-[10px] border border-dashed px-[20px] py-[26px] text-center transition-colors ${
          fileDragActive
            ? "border-[#4263EB] bg-[#4263EB]/10"
            : "border-white/[0.15] bg-[#080808] hover:border-[#4263EB]/60"
        }`}
      >
        <Upload className="h-[22px] w-[22px] text-[#7E95FF]" aria-hidden="true" />
        <p className="mt-[10px] font-sans text-[13px] font-medium text-text-primary">
          {uploadProgress
            ? `Mengunggah ${uploadProgress.current} dari ${uploadProgress.total} foto...`
            : "Klik untuk pilih banyak foto sekaligus (atau drag & drop ke sini)"}
        </p>
        <p className="mt-[4px] font-mono text-[11px] text-text-muted">
          PNG, WebP, JPEG · Bisa langsung pilih 5+ foto sekaligus
        </p>
        <input
          type="file"
          multiple
          accept="image/png,image/webp,image/jpeg"
          className="hidden"
          disabled={Boolean(uploadProgress)}
          onChange={handleFileInput}
        />
      </label>

      {error && (
        <p role="alert" className="text-[13px] text-status-unavailable">
          {error}
        </p>
      )}

      {/* Draggable Screenshots Grid */}
      {items.length === 0 ? (
        <p className="rounded-[8px] border border-dashed border-white/[0.1] py-[24px] text-center text-[13px] text-text-muted">
          Belum ada screenshot preview yang ditambahkan.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-[14px] sm:grid-cols-3 md:grid-cols-4">
          {items.map((shot, idx) => {
            const meta = parseMeta(shot.alt_text);
            const isOver = dragOverId === shot.id && draggedId !== shot.id;
            return (
              <div
                key={shot.id}
                draggable
                onDragStart={() => setDraggedId(shot.id)}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOverId(shot.id);
                }}
                onDragLeave={() => setDragOverId(null)}
                onDrop={(e) => {
                  e.preventDefault();
                  handleCardDrop(shot.id);
                }}
                onDragEnd={() => {
                  setDraggedId(null);
                  setDragOverId(null);
                }}
                className={`flex cursor-grab flex-col justify-between rounded-[10px] border bg-[#080808] p-[10px] transition-all active:cursor-grabbing ${
                  isOver
                    ? "border-[#4263EB] ring-1 ring-[#4263EB]"
                    : draggedId === shot.id
                      ? "border-white/20 opacity-50"
                      : "border-white/[0.08] hover:border-white/20"
                }`}
              >
                <div className="mb-[8px] flex items-center justify-between text-text-muted">
                  <span className="inline-flex items-center gap-[4px] font-mono text-[10px]">
                    <GripVertical className="h-[13px] w-[13px]" />
                    #{idx + 1}
                  </span>
                  <span className="inline-flex items-center gap-[4px] font-mono text-[10px] uppercase">
                    {meta.orientation === "horizontal" ? (
                      <Monitor className="h-[11px] w-[11px]" />
                    ) : (
                      <Smartphone className="h-[11px] w-[11px]" />
                    )}
                    {meta.orientation === "horizontal" ? "16:9" : "9:16"}
                  </span>
                </div>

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
                    className="pointer-events-none object-cover"
                  />
                </div>

                <div className="mt-[8px] flex items-center justify-between gap-[4px]">
                  <div className="flex items-center gap-[2px]">
                    <button
                      type="button"
                      onClick={() => moveIndex(idx, -1)}
                      disabled={idx === 0}
                      aria-label="Move left"
                      className="inline-flex h-[26px] w-[26px] items-center justify-center rounded-[5px] border border-white/[0.08] text-text-secondary hover:bg-white/[0.06] disabled:opacity-30"
                    >
                      <ChevronLeft className="h-[13px] w-[13px]" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveIndex(idx, 1)}
                      disabled={idx === items.length - 1}
                      aria-label="Move right"
                      className="inline-flex h-[26px] w-[26px] items-center justify-center rounded-[5px] border border-white/[0.08] text-text-secondary hover:bg-white/[0.06] disabled:opacity-30"
                    >
                      <ChevronRight className="h-[13px] w-[13px]" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleDelete(shot.id)}
                    aria-label="Delete screenshot"
                    className="inline-flex h-[26px] w-[26px] items-center justify-center rounded-[5px] text-text-muted hover:bg-status-unavailable/15 hover:text-status-unavailable"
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
