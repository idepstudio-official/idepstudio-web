"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Upload } from "lucide-react";
import { uploadAdminFile } from "@/lib/supabase/client-upload";

export interface AdminVersionRow {
  id: string;
  version_number: string;
  release_date: string;
  file_path: string | null;
  file_size: string | null;
  is_latest: boolean;
  is_available: boolean;
  applications?: { name: string; slug: string } | null;
}

export function VersionsManager({
  apps,
  versions,
}: {
  apps: Array<{ id: string; name: string; slug: string }>;
  versions: AdminVersionRow[];
}) {
  const router = useRouter();
  const [appId, setAppId] = useState(apps[0]?.id || "");
  const [versionNumber, setVersionNumber] = useState("");
  const [releaseDate, setReleaseDate] = useState(
    new Date().toISOString().slice(0, 10)
  );
  const [changelog, setChangelog] = useState("");
  const [filePath, setFilePath] = useState("");
  const [fileSize, setFileSize] = useState("");
  const [isLatest, setIsLatest] = useState(true);
  const [isAvailable, setIsAvailable] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleApkUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);
    setUploading(true);
    try {
      const selectedApp = apps.find((a) => a.id === appId);
      const uploaded = await uploadAdminFile({
        file,
        kind: "apk",
        folder: selectedApp?.slug || "releases",
      });
      setFilePath(uploaded.path);
      const mb = (uploaded.sizeBytes / (1024 * 1024)).toFixed(1);
      setFileSize(`${mb} MB`);
      setReleaseDate(new Date().toISOString().slice(0, 10));
      const match = file.name.match(/v?(\d+\.\d+(?:\.\d+)?)/i);
      if (match?.[1]) {
        setVersionNumber(match[1]);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  };

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSaving(true);
    try {
      const res = await fetch("/api/admin/versions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          application_id: appId,
          version_number: versionNumber,
          release_date: releaseDate,
          changelog,
          file_path: filePath || null,
          file_size: fileSize || null,
          is_latest: isLatest,
          is_available: isAvailable,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Failed to publish version");
      } else {
        setVersionNumber("");
        setChangelog("");
        setFilePath("");
        setFileSize("");
        router.refresh();
      }
    } catch {
      setError("Network error");
    } finally {
      setSaving(false);
    }
  };

  const inputCls =
    "h-[40px] w-full rounded-[8px] border border-white/[0.1] bg-[#080808] px-[12px] text-[13px] text-text-primary focus:border-[#4263EB] focus:outline-none";

  return (
    <div className="grid grid-cols-1 gap-[24px] lg:grid-cols-12">
      <form
        onSubmit={handleCreate}
        className="surface-card space-y-[14px] rounded-[12px] p-[22px] lg:col-span-5"
      >
        <h2 className="font-display text-[17px] font-semibold text-text-primary">
          Publish Version
        </h2>
        <select
          required
          value={appId}
          onChange={(e) => setAppId(e.target.value)}
          className={inputCls}
        >
          {apps.length === 0 && <option value="">No applications yet</option>}
          {apps.map((a) => (
            <option key={a.id} value={a.id}>
              {a.name}
            </option>
          ))}
        </select>

        <div className="grid grid-cols-2 gap-[10px]">
          <input
            required
            placeholder="1.0.0"
            value={versionNumber}
            onChange={(e) => setVersionNumber(e.target.value)}
            className={inputCls}
          />
          <input
            type="date"
            required
            value={releaseDate}
            onChange={(e) => setReleaseDate(e.target.value)}
            className={inputCls}
          />
        </div>

        <textarea
          rows={3}
          placeholder="Changelog notes..."
          value={changelog}
          onChange={(e) => setChangelog(e.target.value)}
          className="w-full rounded-[8px] border border-white/[0.1] bg-[#080808] p-[12px] text-[13px] text-text-primary focus:border-[#4263EB] focus:outline-none"
        />

        <div className="flex gap-[8px]">
          <input
            placeholder="Private APK path (auto-filled on upload)"
            value={filePath}
            onChange={(e) => setFilePath(e.target.value)}
            className={inputCls}
          />
          <label className="inline-flex h-[40px] shrink-0 cursor-pointer items-center gap-[6px] rounded-[8px] border border-white/[0.12] px-[12px] text-[12px] text-text-primary hover:bg-white/[0.06]">
            <Upload className="h-[14px] w-[14px]" />
            <span>{uploading ? "..." : "APK"}</span>
            <input
              type="file"
              accept=".apk"
              className="hidden"
              onChange={handleApkUpload}
            />
          </label>
        </div>

        <input
          placeholder="File size (e.g. 8.4 MB)"
          value={fileSize}
          onChange={(e) => setFileSize(e.target.value)}
          className={inputCls}
        />

        <div className="flex gap-[18px] text-[13px]">
          <label className="inline-flex items-center gap-[6px]">
            <input
              type="checkbox"
              checked={isLatest}
              onChange={(e) => setIsLatest(e.target.checked)}
            />
            <span>Mark as Latest</span>
          </label>
          <label className="inline-flex items-center gap-[6px]">
            <input
              type="checkbox"
              checked={isAvailable}
              onChange={(e) => setIsAvailable(e.target.checked)}
            />
            <span>Available</span>
          </label>
        </div>

        {error && <p className="text-[12px] text-status-unavailable">{error}</p>}

        <button
          type="submit"
          disabled={saving || apps.length === 0}
          className="btn-pill-primary h-[40px] rounded-[8px] px-[18px] text-[13px] font-semibold text-white disabled:opacity-60"
        >
          {saving ? "Publishing..." : "Add Version"}
        </button>
      </form>

      <div className="surface-card rounded-[12px] p-[22px] lg:col-span-7">
        <h2 className="mb-[14px] font-display text-[17px] font-semibold text-text-primary">
          Version History
        </h2>
        {versions.length === 0 ? (
          <p className="py-[24px] text-[13px] text-text-muted">
            No versions recorded yet.
          </p>
        ) : (
          <ul className="divide-y divide-white/[0.06]">
            {versions.map((v) => (
              <li
                key={v.id}
                className="flex items-center justify-between py-[12px]"
              >
                <div>
                  <p className="text-[14px] font-medium text-text-primary">
                    {v.applications?.name || "App"} · v{v.version_number}
                    {v.is_latest && (
                      <span className="ml-[8px] rounded bg-[#4263EB]/20 px-[6px] py-[2px] font-mono text-[10px] text-[#7E95FF]">
                        LATEST
                      </span>
                    )}
                  </p>
                  <p className="font-mono text-[11px] text-text-muted">
                    {v.release_date} · {v.file_size || "No APK"}
                  </p>
                </div>
                <span className="font-mono text-[11px] text-text-secondary">
                  {v.is_available ? "Available" : "Disabled"}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
