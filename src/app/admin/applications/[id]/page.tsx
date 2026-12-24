import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { ApplicationForm } from "@/components/admin/ApplicationForm";
import { DeleteApplicationButton } from "@/components/admin/DeleteApplicationButton";
import {
  ScreenshotsManager,
  type AdminScreenshotRow,
} from "@/components/admin/ScreenshotsManager";
import { requireAdmin } from "@/lib/supabase/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminEditApplicationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await requireAdmin();

  let categories: Array<{ id: string; name: string }> = [];
  let app: Record<string, unknown> | null = null;
  let screenshots: AdminScreenshotRow[] = [];

  if (session.configured) {
    const admin = createSupabaseAdminClient();
    if (admin) {
      const [{ data: catData }, { data: appData }, { data: shotData }] =
        await Promise.all([
          admin
            .from("categories")
            .select("id, name")
            .order("sort_order", { ascending: true }),
          admin.from("applications").select("*").eq("id", id).single(),
          admin
            .from("application_screenshots")
            .select("id, image_url, alt_text, sort_order")
            .eq("application_id", id)
            .order("sort_order", { ascending: true }),
        ]);
      if (catData) categories = catData;
      if (appData) app = appData;
      if (shotData) screenshots = shotData;
    }
  }

  if (session.configured && !app) {
    notFound();
  }

  return (
    <AdminShell configured={session.configured} userEmail={session.user?.email}>
      <div className="flex flex-wrap items-center justify-between gap-[16px] max-w-[820px]">
        <Link
          href="/admin/applications"
          className="inline-flex items-center gap-[8px] font-sans text-[13px] text-text-secondary hover:text-text-primary"
        >
          <ArrowLeft className="h-[15px] w-[15px]" />
          <span>Back to Applications</span>
        </Link>

        {app && (
          <DeleteApplicationButton
            id={String(app.id)}
            name={String(app.name)}
            redirectTo="/admin/applications"
          />
        )}
      </div>

      <h1 className="mt-[16px] mb-[24px] font-display text-[28px] font-bold text-text-primary">
        Edit Application
      </h1>

      {app ? (
        <>
          <ApplicationForm
            categories={categories}
            initial={app as Parameters<typeof ApplicationForm>[0]["initial"]}
          />
          <ScreenshotsManager
            applicationId={String(app.id)}
            appSlug={String(app.slug)}
            screenshots={screenshots}
          />
        </>
      ) : (
        <div className="surface-card rounded-[12px] p-[24px] text-[14px] text-text-secondary">
          Connect Supabase to edit database application records.
        </div>
      )}
    </AdminShell>
  );
}
