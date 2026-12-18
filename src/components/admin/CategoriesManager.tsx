"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";

export interface AdminCategoryItem {
  id: string;
  name: string;
  slug: string;
  description: string;
  sort_order: number;
}

export function CategoriesManager({
  initialCategories,
}: {
  initialCategories: AdminCategoryItem[];
}) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [sortOrder, setSortOrder] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSaving(true);
    try {
      const res = await fetch("/api/admin/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          slug,
          description,
          sort_order: Number(sortOrder),
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || "Failed to create category");
      } else {
        setName("");
        setSlug("");
        setDescription("");
        router.refresh();
      }
    } catch {
      setError("Network error");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    await fetch(`/api/admin/categories?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    router.refresh();
  };

  const inputCls =
    "h-[40px] w-full rounded-[8px] border border-white/[0.1] bg-[#080808] px-[12px] text-[13px] text-text-primary focus:border-[#4263EB] focus:outline-none";

  return (
    <div className="grid grid-cols-1 gap-[24px] lg:grid-cols-12">
      <form
        onSubmit={handleCreate}
        className="surface-card space-y-[14px] rounded-[12px] p-[22px] lg:col-span-5"
      >
        <h2 className="font-display text-[17px] font-semibold text-text-primary">
          Add Category
        </h2>
        <input
          required
          placeholder="Category Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className={inputCls}
        />
        <input
          required
          placeholder="slug-name"
          value={slug}
          onChange={(e) => setSlug(e.target.value)}
          className={inputCls}
        />
        <input
          placeholder="Short description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className={inputCls}
        />
        <input
          type="number"
          placeholder="Sort order"
          value={sortOrder}
          onChange={(e) => setSortOrder(Number(e.target.value))}
          className={inputCls}
        />
        {error && <p className="text-[12px] text-status-unavailable">{error}</p>}
        <button
          type="submit"
          disabled={saving}
          className="btn-pill-primary h-[40px] rounded-[8px] px-[18px] text-[13px] font-semibold text-white"
        >
          {saving ? "Saving..." : "Create Category"}
        </button>
      </form>

      <div className="surface-card rounded-[12px] p-[22px] lg:col-span-7">
        <h2 className="mb-[14px] font-display text-[17px] font-semibold text-text-primary">
          Existing Categories
        </h2>
        {initialCategories.length === 0 ? (
          <p className="py-[24px] text-[13px] text-text-muted">
            No categories in database yet.
          </p>
        ) : (
          <ul className="divide-y divide-white/[0.06]">
            {initialCategories.map((c) => (
              <li
                key={c.id}
                className="flex items-center justify-between py-[12px]"
              >
                <div>
                  <p className="text-[14px] font-medium text-text-primary">
                    {c.name}
                  </p>
                  <p className="font-mono text-[11px] text-text-muted">
                    /{c.slug} · order {c.sort_order}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(c.id)}
                  aria-label={`Delete ${c.name}`}
                  className="inline-flex h-[34px] w-[34px] items-center justify-center rounded-[6px] text-text-muted hover:bg-status-unavailable/10 hover:text-status-unavailable"
                >
                  <Trash2 className="h-[15px] w-[15px]" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
