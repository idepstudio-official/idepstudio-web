"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import {
  createSupabaseBrowserClient,
  isSupabaseConfigured,
} from "@/lib/supabase/client";

export default function AdminLoginPage() {
  const router = useRouter();
  const configured = isSupabaseConfigured();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resetSent, setResetSent] = useState(false);

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setResetSent(false);

    if (!configured) {
      setError("Supabase environment variables are not configured yet.");
      return;
    }

    const supabase = createSupabaseBrowserClient();
    if (!supabase) return;

    setLoading(true);
    const { error: authError } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });
    setLoading(false);

    if (authError) {
      setError(authError.message);
      return;
    }

    router.push("/admin");
    router.refresh();
  };

  const handleForgotPassword = async () => {
    setError(null);
    setResetSent(false);

    if (!email.trim()) {
      setError("Enter your admin email address first.");
      return;
    }
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setError("Supabase is not configured yet.");
      return;
    }

    const { error: resetError } = await supabase.auth.resetPasswordForEmail(
      email.trim()
    );
    if (resetError) {
      setError(resetError.message);
      return;
    }
    setResetSent(true);
  };

  return (
    <section className="flex min-h-[calc(100vh-140px)] items-center justify-center bg-[#080808] px-[20px] py-[48px]">
      <div className="surface-card w-full max-w-[400px] rounded-[16px] p-[28px] md:p-[32px]">
        <div className="flex flex-col items-center text-center">
          <Image
            src="/brand/idep-app-icon.png"
            alt="IDEP Studio Monogram"
            width={52}
            height={52}
            className="h-[52px] w-[52px]"
          />
          <h1 className="mt-[16px] font-display text-[24px] font-semibold tracking-[-0.02em] text-text-primary">
            Admin Login
          </h1>
          <p className="mt-[6px] font-sans text-[13px] text-text-secondary">
            Private management console for IDEP Studio.
          </p>
        </div>

        <form onSubmit={handleLogin} className="mt-[28px] space-y-[16px]">
          {!configured && (
            <div className="rounded-[8px] border border-status-development/35 bg-status-development/10 p-[12px] text-[12px] leading-[1.5] text-status-development">
              Supabase belum terhubung di environment ini. Pastikan{" "}
              <code className="font-mono">NEXT_PUBLIC_SUPABASE_URL</code>,{" "}
              <code className="font-mono">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>, dan{" "}
              <code className="font-mono">SUPABASE_SERVICE_ROLE_KEY</code> sudah diisi di{" "}
              <strong>Vercel → Settings → Environment Variables</strong>, lalu lakukan{" "}
              <strong>Redeploy</strong>.
            </div>
          )}
          <div>
            <label
              htmlFor="admin-email"
              className="mb-[6px] block font-sans text-[13px] font-medium text-text-secondary"
            >
              Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@idep.studio"
              className="h-[44px] w-full rounded-[8px] border border-white/[0.1] bg-[#080808] px-[14px] font-sans text-[14px] text-text-primary placeholder:text-text-muted focus:border-[#4263EB] focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-[6px] block font-sans text-[13px] font-medium text-text-secondary"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="h-[44px] w-full rounded-[8px] border border-white/[0.1] bg-[#080808] px-[14px] font-sans text-[14px] text-text-primary placeholder:text-text-muted focus:border-[#4263EB] focus:outline-none"
            />
          </div>

          {error && (
            <p role="alert" className="font-sans text-[13px] text-status-unavailable">
              {error}
            </p>
          )}

          {resetSent && (
            <p className="font-sans text-[13px] text-status-available">
              Password reset link sent to your email.
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn-pill-primary inline-flex h-[46px] w-full items-center justify-center gap-[8px] rounded-[8px] font-sans text-[14px] font-semibold text-white transition-colors disabled:opacity-60"
          >
            <span>{loading ? "Signing in..." : "Login"}</span>
            <ArrowRight className="h-[15px] w-[15px]" aria-hidden="true" />
          </button>
        </form>

        <div className="mt-[20px] flex items-center justify-between border-t border-white/[0.08] pt-[16px]">
          <button
            type="button"
            onClick={handleForgotPassword}
            className="font-sans text-[12px] text-text-secondary hover:text-text-primary"
          >
            Forgot password?
          </button>
          <Link
            href="/"
            className="font-sans text-[12px] text-text-muted hover:text-text-primary"
          >
            Back to site
          </Link>
        </div>
      </div>
    </section>
  );
}
