"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";

export function DeleteApplicationButton({
  id,
  name,
  redirectTo,
}: {
  id: string;
  name: string;
  redirectTo?: string;
}) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    const confirmed = window.confirm(
      `Hapus aplikasi "${name}"? Tindakan ini tidak dapat dibatalkan.`
    );
    if (!confirmed) return;

    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/applications/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        if (redirectTo) {
          router.push(redirectTo);
        }
        router.refresh();
      } else {
        alert("Gagal menghapus aplikasi.");
      }
    } catch {
      alert("Terjadi kesalahan jaringan saat menghapus.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={deleting}
      aria-label={`Delete ${name}`}
      className="inline-flex items-center gap-[6px] rounded-[6px] border border-status-unavailable/30 bg-status-unavailable/10 px-[10px] py-[6px] text-[12px] font-medium text-status-unavailable transition-colors hover:bg-status-unavailable/20 disabled:opacity-50"
    >
      <Trash2 className="h-[13px] w-[13px]" aria-hidden="true" />
      <span>{deleting ? "..." : "Delete"}</span>
    </button>
  );
}
