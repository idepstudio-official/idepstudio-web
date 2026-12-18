"use client";

import { useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  AppWindow,
  BarChart3,
  ExternalLink,
  FolderKanban,
  GitBranch,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Settings,
  X,
} from "lucide-react";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils/cn";

const ADMIN_NAV = [
  { label: "Overview", href: "/admin", icon: LayoutDashboard },
  { label: "Applications", href: "/admin/applications", icon: AppWindow },
  { label: "Categories", href: "/admin/categories", icon: FolderKanban },
  { label: "Versions", href: "/admin/versions", icon: GitBranch },
  { label: "Analytics", href: "/admin/analytics", icon: BarChart3 },
  { label: "Messages", href: "/admin/messages", icon: Mail },
  { label: "Settings", href: "/admin/settings", icon: Settings },
] as const;

export interface AdminShellProps {
  children: ReactNode;
  configured: boolean;
  userEmail?: string | null;
}

export function AdminShell({
  children,
  configured,
  userEmail,
}: AdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSignOut = async () => {
    const supabase = createSupabaseBrowserClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    router.push("/admin/login");
    router.refresh();
  };

  const isActive = (href: string) => {
    if (href === "/admin") return pathname === "/admin";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between p-[20px]">
      <div>
        <div className="flex items-center gap-[12px] border-b border-white/[0.08] pb-[18px]">
          <Image
            src="/brand/idep-app-icon.png"
            alt="IDEP Studio"
            width={34}
            height={34}
            className="h-[34px] w-[34px]"
          />
          <div>
            <p className="font-display text-[15px] font-semibold text-text-primary">
              IDEP Admin
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-text-muted">
              STUDIO CONSOLE
            </p>
          </div>
        </div>

        <nav aria-label="Admin Navigation" className="mt-[20px] space-y-[4px]">
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex min-h-[42px] items-center gap-[12px] rounded-[8px] px-[12px] font-sans text-[13px] font-medium transition-colors",
                  active
                    ? "bg-[#4263EB] text-white"
                    : "text-text-secondary hover:bg-white/[0.05] hover:text-text-primary"
                )}
              >
                <Icon className="h-[16px] w-[16px]" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="space-y-[10px] border-t border-white/[0.08] pt-[16px]">
        {userEmail && (
          <p className="truncate px-[6px] font-mono text-[11px] text-text-muted">
            {userEmail}
          </p>
        )}
        <Link
          href="/"
          className="flex min-h-[38px] items-center gap-[10px] rounded-[8px] px-[12px] font-sans text-[13px] text-text-secondary transition-colors hover:bg-white/[0.05] hover:text-text-primary"
        >
          <ExternalLink className="h-[15px] w-[15px]" aria-hidden="true" />
          <span>View Public Site</span>
        </Link>
        {configured && (
          <button
            type="button"
            onClick={handleSignOut}
            className="flex min-h-[38px] w-full items-center gap-[10px] rounded-[8px] px-[12px] font-sans text-[13px] text-status-unavailable transition-colors hover:bg-status-unavailable/10"
          >
            <LogOut className="h-[15px] w-[15px]" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div className="flex min-h-[calc(100vh-76px)] bg-[#080808]">
      {/* Desktop Sidebar */}
      <aside className="hidden w-[248px] shrink-0 border-r border-white/[0.08] bg-[#0B0C10] lg:block">
        {sidebarContent}
      </aside>

      {/* Mobile Admin Top Bar */}
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#0B0C10] px-[20px] py-[12px] lg:hidden">
          <span className="font-display text-[15px] font-semibold text-text-primary">
            IDEP Admin
          </span>
          <button
            type="button"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label="Toggle admin menu"
            className="inline-flex h-[40px] w-[40px] items-center justify-center rounded-[8px] border border-white/[0.1] text-text-primary"
          >
            {mobileOpen ? (
              <X className="h-[18px] w-[18px]" />
            ) : (
              <Menu className="h-[18px] w-[18px]" />
            )}
          </button>
        </div>

        {mobileOpen && (
          <div className="border-b border-white/[0.08] bg-[#0B0C10] lg:hidden">
            {sidebarContent}
          </div>
        )}

        <main className="flex-1 p-[20px] md:p-[32px] lg:p-[40px]">
          {!configured && (
            <div className="mb-[28px] rounded-[12px] border border-status-development/35 bg-status-development/10 p-[18px]">
              <p className="font-display text-[15px] font-semibold text-status-development">
                Supabase Connection Pending
              </p>
              <p className="mt-[6px] break-words font-sans text-[13px] leading-[1.6] text-text-secondary">
                Add <code className="break-all font-mono text-text-primary">NEXT_PUBLIC_SUPABASE_URL</code>,{" "}
                <code className="break-all font-mono text-text-primary">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>, and{" "}
                <code className="break-all font-mono text-text-primary">SUPABASE_SERVICE_ROLE_KEY</code> to{" "}
                <code className="font-mono text-text-primary">.env.local</code>, then run{" "}
                <code className="break-all font-mono text-text-primary">supabase/migrations/0001_initial_schema.sql</code>{" "}
                to enable live database mutations, authentication, and private APK storage.
              </p>
            </div>
          )}

          {children}
        </main>
      </div>
    </div>
  );
}
