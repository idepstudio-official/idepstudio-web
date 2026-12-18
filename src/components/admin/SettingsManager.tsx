"use client";

import { useState, type FormEvent } from "react";

export interface HeroSettingsValues {
  eyebrow: string;
  title: string;
  subtitle: string;
  cta_label: string;
  cta_href: string;
}

export function SettingsManager({
  initial,
}: {
  initial: HeroSettingsValues;
}) {
  const [form, setForm] = useState(initial);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSaved(false);
    setError(null);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Failed to save settings");
      } else {
        setSaved(true);
      }
    } catch {
      setError("Network error");
    } finally {
      setSaving(false);
    }
  };

  const inputCls =
    "h-[42px] w-full rounded-[8px] border border-white/[0.1] bg-[#080808] px-[12px] text-[14px] text-text-primary focus:border-[#4263EB] focus:outline-none";

  return (
    <form
      onSubmit={handleSubmit}
      className="surface-card max-w-[680px] space-y-[16px] rounded-[12px] p-[24px]"
    >
      <h2 className="font-display text-[17px] font-semibold text-text-primary">
        Homepage Hero Settings
      </h2>
      <div>
        <label className="mb-[6px] block text-[13px] text-text-secondary">
          Eyebrow Label
        </label>
        <input
          value={form.eyebrow}
          onChange={(e) => setForm({ ...form, eyebrow: e.target.value })}
          className={inputCls}
        />
      </div>
      <div>
        <label className="mb-[6px] block text-[13px] text-text-secondary">
          Hero Headline
        </label>
        <input
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className={inputCls}
        />
      </div>
      <div>
        <label className="mb-[6px] block text-[13px] text-text-secondary">
          Hero Subtitle
        </label>
        <input
          value={form.subtitle}
          onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
          className={inputCls}
        />
      </div>
      <div className="grid grid-cols-1 gap-[14px] sm:grid-cols-2">
        <div>
          <label className="mb-[6px] block text-[13px] text-text-secondary">
            Primary CTA Label
          </label>
          <input
            value={form.cta_label}
            onChange={(e) => setForm({ ...form, cta_label: e.target.value })}
            className={inputCls}
          />
        </div>
        <div>
          <label className="mb-[6px] block text-[13px] text-text-secondary">
            Primary CTA Route
          </label>
          <input
            value={form.cta_href}
            onChange={(e) => setForm({ ...form, cta_href: e.target.value })}
            className={inputCls}
          />
        </div>
      </div>

      {error && <p className="text-[13px] text-status-unavailable">{error}</p>}
      {saved && (
        <p className="text-[13px] text-status-available">Settings saved.</p>
      )}

      <button
        type="submit"
        disabled={saving}
        className="btn-pill-primary h-[44px] rounded-[8px] px-[22px] text-[13px] font-semibold text-white"
      >
        {saving ? "Saving..." : "Save Settings"}
      </button>
    </form>
  );
}
