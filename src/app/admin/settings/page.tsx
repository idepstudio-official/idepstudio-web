import { AdminShell } from "@/components/admin/AdminShell";
import {
  SettingsManager,
  type HeroSettingsValues,
} from "@/components/admin/SettingsManager";
import { requireAdmin } from "@/lib/supabase/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const session = await requireAdmin();

  let initial: HeroSettingsValues = {
    eyebrow: "INDEPENDENT DIGITAL STUDIO",
    title: "Building useful things for the digital world.",
    subtitle: "An independent digital studio by Indra Dwiky Ekamay Putra.",
    cta_label: "Explore Applications",
    cta_href: "/applications",
  };

  if (session.configured) {
    const admin = createSupabaseAdminClient();
    if (admin) {
      const { data } = await admin
        .from("site_settings")
        .select("setting_value")
        .eq("setting_key", "homepage_hero")
        .single();
      if (data?.setting_value) {
        initial = data.setting_value as HeroSettingsValues;
      }
    }
  }

  return (
    <AdminShell configured={session.configured} userEmail={session.user?.email}>
      <p className="type-technical text-[#7E95FF]">CONFIGURATION</p>
      <h1 className="mt-[6px] mb-[24px] font-display text-[28px] font-bold text-text-primary">
        Website Settings
      </h1>
      <SettingsManager initial={initial} />
    </AdminShell>
  );
}
