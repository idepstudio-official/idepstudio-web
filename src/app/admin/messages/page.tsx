import { AdminShell } from "@/components/admin/AdminShell";
import {
  MessagesManager,
  type AdminMessageItem,
} from "@/components/admin/MessagesManager";
import { requireAdmin } from "@/lib/supabase/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminMessagesPage() {
  const session = await requireAdmin();
  let messages: AdminMessageItem[] = [];

  if (session.configured) {
    const admin = createSupabaseAdminClient();
    if (admin) {
      const { data } = await admin
        .from("contact_messages")
        .select("*")
        .order("created_at", { ascending: false });
      if (data) messages = data;
    }
  }

  return (
    <AdminShell configured={session.configured} userEmail={session.user?.email}>
      <p className="type-technical text-[#7E95FF]">INBOX</p>
      <h1 className="mt-[6px] mb-[24px] font-display text-[28px] font-bold text-text-primary">
        Contact Messages
      </h1>
      <MessagesManager messages={messages} />
    </AdminShell>
  );
}
