"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { OFFICIAL_EMAIL } from "@/lib/i18n/translations";
import { cn } from "@/lib/utils/cn";

export function ContactForm() {
  const { lang, t } = useLanguage();
  const searchParams = useSearchParams();
  const [topic, setTopic] = useState("custom");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedMode, setSubmittedMode] = useState<"saved" | "preview" | null>(
    null
  );

  useEffect(() => {
    const param = searchParams.get("topic");
    if (
      param === "custom" ||
      param === "collab" ||
      param === "investor" ||
      param === "support" ||
      param === "other"
    ) {
      setTopic(param);
    }
  }, [searchParams]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!name.trim() || !email.trim() || !subject.trim() || !message.trim()) {
      setError(t.contact.errRequired);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(t.contact.errEmail);
      return;
    }

    const topicLabel =
      t.contact.topics.find((item) => item.id === topic)?.label || "";
    const formattedSubject = topicLabel
      ? `[${topicLabel}] ${subject.trim()}`.slice(0, 180)
      : subject.trim();

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sender_name: name,
          sender_email: email,
          subject: formattedSubject,
          message,
          website: honeypot,
        }),
      });
      const json = await res.json().catch(() => ({}));

      if (res.ok) {
        setSubmittedMode("saved");
      } else if (res.status === 503 && json.notConfigured) {
        setSubmittedMode("preview");
      } else {
        setError(json.error || "Failed to send message.");
      }
    } catch {
      setError(
        lang === "id"
          ? "Gagal menghubungi server. Silakan coba lagi."
          : "Network error. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (submittedMode) {
    return (
      <div className="surface-card rounded-[20px] p-[28px] lg:p-[32px]">
        <div className="flex items-start gap-[14px]">
          <CheckCircle2
            className="mt-[2px] h-[22px] w-[22px] shrink-0 text-status-available"
            aria-hidden="true"
          />
          <div>
            <h2 className="font-display text-[20px] font-semibold text-text-primary">
              {submittedMode === "saved"
                ? lang === "id"
                  ? "Pesan berhasil dikirim"
                  : "Message sent successfully"
                : t.contact.sentTitle}
            </h2>
            <p className="mt-[8px] font-sans text-[14px] leading-[1.6] text-text-secondary">
              {submittedMode === "saved" ? (
                lang === "id" ? (
                  "Terima kasih telah menghubungi IDEP Studio. Pesan Anda sudah tersimpan dan akan segera kami tinjau."
                ) : (
                  "Thank you for reaching out to IDEP Studio. Your message has been saved and will be reviewed shortly."
                )
              ) : (
                <>
                  {t.contact.sentDesc}{" "}
                  <a
                    href={`mailto:${OFFICIAL_EMAIL}`}
                    className="font-medium text-[#6C84FF] underline underline-offset-4"
                  >
                    {OFFICIAL_EMAIL}
                  </a>
                  .
                </>
              )}
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmittedMode(null);
                setName("");
                setEmail("");
                setSubject("");
                setMessage("");
              }}
              className="mt-[20px] inline-flex min-h-[40px] items-center rounded-full border border-white/[0.12] bg-white/[0.05] px-[18px] font-sans text-[13px] font-medium text-text-primary hover:bg-white/[0.1]"
            >
              {t.contact.sendAnother}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="surface-card space-y-[18px] rounded-[20px] p-[24px] lg:p-[32px]"
    >
      {/* Hidden honeypot against spam bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      {/* Topic selector */}
      <div>
        <span className="mb-[10px] block font-sans text-[13px] font-medium text-text-secondary">
          {t.contact.topicLabel}
        </span>
        <div
          role="group"
          aria-label={t.contact.topicLabel}
          className="flex flex-wrap gap-[8px]"
        >
          {t.contact.topics.map((item) => {
            const active = topic === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setTopic(item.id)}
                className={cn(
                  "min-h-[36px] rounded-full border px-[14px] py-[6px] font-sans text-[12px] font-medium transition-colors",
                  active
                    ? "border-[#4263EB] bg-[#4263EB]/18 text-white"
                    : "border-white/[0.09] bg-bg-primary text-text-secondary hover:border-white/[0.2] hover:text-text-primary"
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-[8px] block font-sans text-[13px] font-medium text-text-secondary"
          >
            {t.contact.name}
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t.contact.namePlaceholder}
            className="h-[44px] w-full rounded-[10px] border border-white/[0.09] bg-bg-primary px-[14px] font-sans text-[14px] text-text-primary placeholder:text-text-muted focus:border-[#4263EB] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-[8px] block font-sans text-[13px] font-medium text-text-secondary"
          >
            {t.contact.email}
          </label>
          <input
            id="contact-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t.contact.emailPlaceholder}
            className="h-[44px] w-full rounded-[10px] border border-white/[0.09] bg-bg-primary px-[14px] font-sans text-[14px] text-text-primary placeholder:text-text-muted focus:border-[#4263EB] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="mb-[8px] block font-sans text-[13px] font-medium text-text-secondary"
        >
          {t.contact.subject}
        </label>
        <input
          id="contact-subject"
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder={t.contact.subjectPlaceholder}
          className="h-[44px] w-full rounded-[10px] border border-white/[0.09] bg-bg-primary px-[14px] font-sans text-[14px] text-text-primary placeholder:text-text-muted focus:border-[#4263EB] focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-[8px] block font-sans text-[13px] font-medium text-text-secondary"
        >
          {t.contact.message}
        </label>
        <textarea
          id="contact-message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={t.contact.messagePlaceholder}
          className="w-full rounded-[10px] border border-white/[0.09] bg-bg-primary p-[14px] font-sans text-[14px] text-text-primary placeholder:text-text-muted focus:border-[#4263EB] focus:outline-none"
        />
      </div>

      {error && (
        <p role="alert" className="font-sans text-[13px] text-status-unavailable">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="btn-pill-primary group inline-flex h-[46px] items-center gap-[10px] rounded-full px-[26px] font-sans text-[14px] font-semibold text-white transition-colors disabled:opacity-60"
      >
        <span>
          {submitting
            ? lang === "id"
              ? "Mengirim..."
              : "Sending..."
            : t.contact.send}
        </span>
        <ArrowRight
          className="h-[15px] w-[15px] transition-transform duration-200 group-hover:translate-x-[3px]"
          aria-hidden="true"
        />
      </button>
    </form>
  );
}
