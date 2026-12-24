"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowUp, GripVertical } from "lucide-react";
import { DeleteApplicationButton } from "@/components/admin/DeleteApplicationButton";

export interface AdminAppRow {
  id: string;
  name: string;
  slug: string;
  status: string;
  is_published: boolean;
  is_featured: boolean;
  platform: string;
  sort_order: number;
}

export function ApplicationsTable({
  initialApps,
}: {
  initialApps: AdminAppRow[];
}) {
  const router = useRouter();
  const [apps, setApps] = useState<AdminAppRow[]>(initialApps);
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [dragOverId, setDragOverId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setApps(initialApps);
  }, [initialApps]);

  const persistOrder = async (next: AdminAppRow[]) => {
    setApps(next);
    setSaving(true);
    try {
      await fetch("/api/admin/applications/reorder", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: next.map((app, idx) => ({ id: app.id, sort_order: idx })),
        }),
      });
      router.refresh();
    } finally {
      setSaving(false);
    }
  };

  const handleDrop = (targetId: string) => {
    if (!draggedId || draggedId === targetId) {
      setDraggedId(null);
      setDragOverId(null);
      return;
    }
    const fromIdx = apps.findIndex((a) => a.id === draggedId);
    const toIdx = apps.findIndex((a) => a.id === targetId);
    if (fromIdx === -1 || toIdx === -1) return;

    const next = apps.slice();
    const [moved] = next.splice(fromIdx, 1);
    next.splice(toIdx, 0, moved);

    setDraggedId(null);
    setDragOverId(null);
    void persistOrder(next);
  };

  const moveRow = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= apps.length) return;
    const next = apps.slice();
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    void persistOrder(next);
  };

  if (apps.length === 0) {
    return (
      <div className="p-[40px] text-center">
        <p className="font-sans text-[14px] text-text-secondary">
          No applications in database yet.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between border-b border-white/[0.06] px-[18px] py-[10px]">
        <p className="font-sans text-[12px] text-text-muted">
          Geser baris (atau pakai panah ↑↓) untuk mengatur urutan tampil di website.
        </p>
        {saving && (
          <span className="font-mono text-[11px] text-[#7E95FF]">
            Menyimpan urutan...
          </span>
        )}
      </div>

      <table className="w-full text-left font-sans text-[13px]">
        <thead className="border-b border-white/[0.08] font-mono text-[11px] uppercase text-text-muted">
          <tr>
            <th className="w-[44px] px-[14px] py-[14px]">Order</th>
            <th className="px-[14px] py-[14px]">Name</th>
            <th className="px-[14px] py-[14px]">Status</th>
            <th className="px-[14px] py-[14px]">Published</th>
            <th className="px-[14px] py-[14px]">Platform</th>
            <th className="px-[18px] py-[14px] text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-white/[0.06]">
          {apps.map((app, idx) => {
            const isOver = dragOverId === app.id && draggedId !== app.id;
            return (
              <tr
                key={app.id}
                draggable
                onDragStart={() => setDraggedId(app.id)}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOverId(app.id);
                }}
                onDragLeave={() => setDragOverId(null)}
                onDrop={(e) => {
                  e.preventDefault();
                  handleDrop(app.id);
                }}
                onDragEnd={() => {
                  setDraggedId(null);
                  setDragOverId(null);
                }}
                className={`cursor-grab transition-colors active:cursor-grabbing ${
                  isOver
                    ? "bg-[#4263EB]/15"
                    : draggedId === app.id
                      ? "opacity-45"
                      : "hover:bg-white/[0.02]"
                }`}
              >
                <td className="px-[14px] py-[14px] text-text-muted">
                  <span className="inline-flex items-center gap-[4px] font-mono text-[11px]">
                    <GripVertical className="h-[15px] w-[15px]" />
                    {idx + 1}
                  </span>
                </td>
                <td className="px-[14px] py-[14px] font-medium text-text-primary">
                  {app.name}
                  <span className="ml-[8px] font-mono text-[11px] text-text-muted">
                    /{app.slug}
                  </span>
                </td>
                <td className="px-[14px] py-[14px] text-text-secondary">
                  {app.status}
                </td>
                <td className="px-[14px] py-[14px]">
                  {app.is_published ? "Yes" : "Draft"}
                </td>
                <td className="px-[14px] py-[14px] text-text-secondary">
                  {app.platform}
                </td>
                <td className="px-[18px] py-[14px] text-right">
                  <div className="inline-flex items-center gap-[6px]">
                    <button
                      type="button"
                      onClick={() => moveRow(idx, -1)}
                      disabled={idx === 0}
                      aria-label="Move up"
                      className="inline-flex h-[28px] w-[28px] items-center justify-center rounded-[6px] border border-white/[0.08] text-text-secondary hover:bg-white/[0.06] disabled:opacity-30"
                    >
                      <ArrowUp className="h-[13px] w-[13px]" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveRow(idx, 1)}
                      disabled={idx === apps.length - 1}
                      aria-label="Move down"
                      className="inline-flex h-[28px] w-[28px] items-center justify-center rounded-[6px] border border-white/[0.08] text-text-secondary hover:bg-white/[0.06] disabled:opacity-30"
                    >
                      <ArrowDown className="h-[13px] w-[13px]" />
                    </button>
                    <Link
                      href={`/admin/applications/${app.id}`}
                      className="rounded-[6px] border border-white/[0.1] px-[12px] py-[6px] text-[12px] text-text-primary hover:bg-white/[0.06]"
                    >
                      Edit
                    </Link>
                    <DeleteApplicationButton id={app.id} name={app.name} />
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
