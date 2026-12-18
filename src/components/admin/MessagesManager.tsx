"use client";

import { useRouter } from "next/navigation";

export interface AdminMessageItem {
  id: string;
  sender_name: string;
  sender_email: string;
  subject: string;
  message: string;
  status: string;
  created_at: string;
}

export function MessagesManager({
  messages,
}: {
  messages: AdminMessageItem[];
}) {
  const router = useRouter();

  const updateStatus = async (id: string, status: string) => {
    await fetch("/api/admin/messages", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    router.refresh();
  };

  if (messages.length === 0) {
    return (
      <div className="surface-card rounded-[12px] p-[40px] text-center text-[14px] text-text-muted">
        No contact messages received yet.
      </div>
    );
  }

  return (
    <div className="space-y-[14px]">
      {messages.map((m) => (
        <div key={m.id} className="surface-card rounded-[12px] p-[20px]">
          <div className="flex flex-wrap items-start justify-between gap-[12px]">
            <div>
              <p className="font-display text-[16px] font-semibold text-text-primary">
                {m.subject}
              </p>
              <p className="mt-[2px] font-mono text-[12px] text-text-muted">
                {m.sender_name} ({m.sender_email}) · {m.status}
              </p>
            </div>
            <div className="flex gap-[8px]">
              <button
                type="button"
                onClick={() => updateStatus(m.id, "read")}
                className="rounded-[6px] border border-white/[0.1] px-[10px] py-[4px] text-[12px] text-text-secondary hover:text-text-primary"
              >
                Mark Read
              </button>
              <button
                type="button"
                onClick={() => updateStatus(m.id, "archived")}
                className="rounded-[6px] border border-white/[0.1] px-[10px] py-[4px] text-[12px] text-text-secondary hover:text-text-primary"
              >
                Archive
              </button>
            </div>
          </div>
          <p className="mt-[12px] font-sans text-[14px] leading-[1.6] text-text-secondary">
            {m.message}
          </p>
        </div>
      ))}
    </div>
  );
}
