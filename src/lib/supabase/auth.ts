import { redirect } from "next/navigation";
import {
  createSupabaseServerClient,
  isSupabaseConfigured,
} from "@/lib/supabase/server";

export interface AdminUser {
  id: string;
  email: string;
  role: "admin";
}

/**
 * Checks whether the current request is authenticated as an admin in `profiles`.
 * Returns `{ configured: false, user: null }` when Supabase env vars are missing.
 */
export async function getAdminSession(): Promise<{
  configured: boolean;
  user: AdminUser | null;
}> {
  if (!isSupabaseConfigured()) {
    return { configured: false, user: null };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return { configured: false, user: null };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return { configured: true, user: null };
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("id, email, role")
    .eq("id", user.id)
    .single();

  if (!profile || profile.role !== "admin") {
    return { configured: true, user: null };
  }

  return {
    configured: true,
    user: {
      id: profile.id,
      email: profile.email,
      role: "admin",
    },
  };
}

/**
 * Guards server routes & API handlers: redirects to /admin/login if unauthenticated.
 */
export async function requireAdmin(): Promise<{
  configured: boolean;
  user: AdminUser | null;
}> {
  const session = await getAdminSession();
  if (session.configured && !session.user) {
    redirect("/admin/login");
  }
  return session;
}

/**
 * Helper for API route handlers: returns `{ error: Response }` if unauthorized
 * or unconfigured, otherwise `{ adminClient, user }`.
 */
export async function requireAdminApi() {
  const session = await getAdminSession();
  if (!session.configured) {
    return {
      error: Response.json(
        { error: "Supabase is not configured yet." },
        { status: 503 }
      ),
    };
  }
  if (!session.user) {
    return {
      error: Response.json({ error: "Unauthorized" }, { status: 401 }),
    };
  }
  return { user: session.user, error: null };
}
