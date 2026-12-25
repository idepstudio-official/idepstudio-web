import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export interface AdminUploadResult {
  bucket: "private-apks" | "public-assets";
  path: string;
  sizeBytes: number;
  publicUrl?: string;
}

/**
 * Uploads Admin APK packages and images directly from the browser to Supabase Storage
 * using a short-lived server-authorized signed upload token, bypassing Vercel's
 * 4.5 MB serverless request body limit.
 */
export async function uploadAdminFile({
  file,
  kind,
  folder,
}: {
  file: File;
  kind: "apk" | "image";
  folder: string;
}): Promise<AdminUploadResult> {
  const signRes = await fetch("/api/admin/upload/sign", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      filename: file.name,
      kind,
      folder,
      contentType: file.type,
      sizeBytes: file.size,
    }),
  });

  const signJson = await signRes.json().catch(() => ({}));
  if (!signRes.ok) {
    throw new Error(signJson.error || "Failed to prepare upload");
  }

  const supabase = createSupabaseBrowserClient();
  if (!supabase) {
    throw new Error("Supabase browser client is not configured");
  }

  const { error: uploadError } = await supabase.storage
    .from(signJson.bucket)
    .uploadToSignedUrl(signJson.path, signJson.token, file, {
      contentType: signJson.contentType,
    });

  if (uploadError) {
    const msg = uploadError.message || "Storage upload failed";
    if (/maximum allowed size|payload too large|entity too large/i.test(msg)) {
      throw new Error(
        "File melebihi batas ukuran bucket Supabase Storage (default paket Free: 50 MB). Naikkan limit di Supabase Dashboard → Storage → Settings jika file > 50 MB."
      );
    }
    throw new Error(msg);
  }

  return {
    bucket: signJson.bucket,
    path: signJson.path,
    sizeBytes: file.size,
    publicUrl: signJson.publicUrl,
  };
}
