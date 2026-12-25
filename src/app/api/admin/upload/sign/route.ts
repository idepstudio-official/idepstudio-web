import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdminApi } from "@/lib/supabase/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/server";

const MAX_IMAGE_BYTES = 10 * 1024 * 1024; // 10 MB
const MAX_APK_BYTES = 150 * 1024 * 1024; // 150 MB

const ALLOWED_IMAGE_MIME = new Set([
  "image/png",
  "image/webp",
  "image/jpeg",
]);

const ALLOWED_APK_MIME = new Set([
  "application/vnd.android.package-archive",
  "application/octet-stream",
  "application/zip",
]);

const signSchema = z.object({
  filename: z.string().trim().min(1).max(200),
  kind: z.enum(["apk", "image"]),
  folder: z.string().trim().max(120).optional().default("general"),
  contentType: z.string().trim().max(160).optional().default(""),
  sizeBytes: z.number().int().positive(),
});

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;

  const body = await request.json().catch(() => null);
  const parsed = signSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid upload metadata" },
      { status: 400 }
    );
  }

  const { filename, kind, folder, contentType, sizeBytes } = parsed.data;
  const originalName = filename.toLowerCase();
  const safeBase = originalName.replace(/[^a-z0-9._-]/g, "-");
  const safeFolder = folder.replace(/[^a-z0-9-_/]/gi, "-") || "general";

  const admin = createSupabaseAdminClient();
  if (!admin) {
    return NextResponse.json({ error: "Storage unavailable" }, { status: 503 });
  }

  if (kind === "apk") {
    if (!originalName.endsWith(".apk")) {
      return NextResponse.json(
        { error: "Only .apk files are allowed for APK uploads" },
        { status: 400 }
      );
    }
    if (contentType && !ALLOWED_APK_MIME.has(contentType)) {
      return NextResponse.json(
        { error: "Invalid APK MIME type" },
        { status: 400 }
      );
    }
    if (sizeBytes > MAX_APK_BYTES) {
      return NextResponse.json(
        { error: "APK exceeds 150 MB limit" },
        { status: 400 }
      );
    }

    const path = `${safeFolder}/${Date.now()}-${safeBase}`;
    const { data, error } = await admin.storage
      .from("private-apks")
      .createSignedUploadUrl(path);

    if (error || !data) {
      return NextResponse.json(
        { error: error?.message || "Failed to create signed upload URL" },
        { status: 400 }
      );
    }

    return NextResponse.json({
      bucket: "private-apks",
      path: data.path,
      token: data.token,
      signedUrl: data.signedUrl,
      contentType: "application/vnd.android.package-archive",
    });
  }

  // Public image upload
  if (!/\.(png|webp|jpe?g)$/.test(originalName) || !ALLOWED_IMAGE_MIME.has(contentType)) {
    return NextResponse.json(
      { error: "Only PNG, WebP, or JPEG images are allowed" },
      { status: 400 }
    );
  }
  if (sizeBytes > MAX_IMAGE_BYTES) {
    return NextResponse.json(
      { error: "Image exceeds 10 MB limit" },
      { status: 400 }
    );
  }

  const path = `${safeFolder}/${Date.now()}-${safeBase}`;
  const { data, error } = await admin.storage
    .from("public-assets")
    .createSignedUploadUrl(path);

  if (error || !data) {
    return NextResponse.json(
      { error: error?.message || "Failed to create signed upload URL" },
      { status: 400 }
    );
  }

  const { data: pub } = admin.storage
    .from("public-assets")
    .getPublicUrl(data.path);

  return NextResponse.json({
    bucket: "public-assets",
    path: data.path,
    token: data.token,
    signedUrl: data.signedUrl,
    publicUrl: pub.publicUrl,
    contentType,
  });
}
