"use client";

import { useState, useTransition, useOptimistic } from "react";
import { PlusIcon } from "lucide-react";
import { addItem, toggleItem, deleteItem, clearWishlist } from "@/actions/wishlist-actions";
import { WishlistItemRow } from "./wishlist-item";
import type { WishlistItem } from "@/lib/types";

type Filter = "all" | "active" | "completed";

const FILTERS: { key: Filter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "active", label: "Active" },
  { key: "completed", label: "Completed" },
];

type OptimisticAction =
  | { type: "toggle"; id: string }
  | { type: "delete"; id: string }
  | { type: "add"; item: WishlistItem }
  | { type: "clear" };

function wishlistReducer(state: WishlistItem[], action: OptimisticAction): WishlistItem[] {
  switch (action.type) {
    case "toggle":
      return state.map((item) =>
        item.id === action.id ? { ...item, done: !item.done } : item,
      );
    case "delete":
      return state.filter((item) => item.id !== action.id);
    case "add":
      return [...state, action.item];
    case "clear":
      return [];
  }
}

function slug(category: string) {
  return category.toLowerCase().replace(/\s+/g, "-");
}

function AddRow({
  category,
  onAdd,
}: {
  category: string;
  onAdd: (text: string, category: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");

  function submit() {
    const trimmed = value.trim();
    if (trimmed) onAdd(trimmed, category);
    setValue("");
    setOpen(false);
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-2 text-[13px] text-stone-400 transition-colors hover:bg-stone-100 hover:text-stone-600 dark:text-stone-600 dark:hover:bg-stone-900 dark:hover:text-stone-400"
      >
        <PlusIcon className="size-3.5" />
        Add item
      </button>
    );
  }

  return (
    <input
      autoFocus
      value={value}
      placeholder="New item…"
      onChange={(e) => setValue(e.target.value)}
      onBlur={submit}
      onKeyDown={(e) => {
        if (e.key === "Enter") submit();
        if (e.key === "Escape") {
          setValue("");
          setOpen(false);
        }
      }}
      className="w-full rounded-md border-none bg-transparent px-2 py-2 text-[13px] text-stone-800 outline-none placeholder:text-stone-400 dark:text-stone-200"
    />
  );
}

export function WishlistList({ items }: { items: WishlistItem[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [, startTransition] = useTransition();
  const [optimisticItems, dispatchOptimistic] = useOptimistic(items, wishlistReducer);

  function handleToggle(id: string) {
    startTransition(async () => {
      dispatchOptimistic({ type: "toggle", id });
      await toggleItem(id);
    });
  }

  function handleDelete(id: string) {
    startTransition(async () => {
      dispatchOptimistic({ type: "delete", id });
      await deleteItem(id);
    });
  }

  function handleAdd(text: string, category: string) {
    startTransition(async () => {
      const id = crypto.randomUUID();
      dispatchOptimistic({
        type: "add",
        item: { id, text, category, done: false, createdAt: Date.now() },
      });
      await addItem(text, category);
    });
  }

  function handleClear() {
    startTransition(async () => {
      dispatchOptimistic({ type: "clear" });
      await clearWishlist();
    });
  }

  const filteredItems =
    filter === "all"
      ? optimisticItems
      : optimisticItems.filter((i) =>
          filter === "completed" ? i.done : !i.done,
        );

  if (optimisticItems.length === 0) {
    return (
      <div className="flex flex-col items-center gap-1 py-24 text-center">
        <p className="text-[14px] text-stone-400 dark:text-stone-600">
          Nothing here yet.
        </p>
        <p className="text-[13px] text-stone-300 dark:text-stone-700">
          Describe what you want above and it&apos;ll show up here.
        </p>
      </div>
    );
  }

  const categories = Array.from(
    new Set(filteredItems.map((i) => i.category)),
  );

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              className={`cursor-pointer rounded-md px-2.5 py-1 text-[13px] transition-colors ${
                filter === f.key
                  ? "bg-stone-100 text-stone-800 dark:bg-stone-900 dark:text-stone-200"
                  : "text-stone-400 hover:text-stone-600 dark:text-stone-500 dark:hover:text-stone-400"
              }`}
            >
              {f.label}
            </button>
          ))}
          {filter !== "all" && (
            <span className="ml-2 text-[12px] text-stone-400 dark:text-stone-600">
              {filteredItems.length} item{filteredItems.length !== 1 ? "s" : ""}
            </span>
          )}
        </div>

        {optimisticItems.length > 0 && (
          <button
            type="button"
            onClick={handleClear}
            className="cursor-pointer rounded-md px-2 py-1 text-[12px] text-stone-400 transition-colors hover:bg-stone-100 hover:text-stone-600 dark:text-stone-600 dark:hover:bg-stone-900 dark:hover:text-stone-400"
          >
            Clear all
          </button>
        )}
      </div>

      {categories.length === 0 ? (
        <p className="py-8 text-center text-[13px] text-stone-400 dark:text-stone-600">
          {filter === "completed"
            ? "No completed items yet."
            : "No active items."}
        </p>
      ) : (
        <div className="flex flex-col gap-10">
          {categories.map((category) => (
            <section key={category} id={slug(category)} className="scroll-mt-20">
              <h2 className="mb-2 flex items-center gap-2 px-2 text-[13px] font-normal text-stone-500 dark:text-stone-500">
                <span className="inline-block size-1.5 rounded-[1.5px] bg-blue-600" />
                {category}
              </h2>
              <div className="rounded-lg border border-stone-100/85 bg-stone-50/95 p-1.5 dark:border-stone-900/85 dark:bg-[#141210]/98">
                {filteredItems
                  .filter((i) => i.category === category)
                  .map((item) => (
                    <WishlistItemRow
                      key={item.id}
                      item={item}
                      onToggle={handleToggle}
                      onDelete={handleDelete}
                    />
                  ))}
                {filter !== "completed" && (
                  <AddRow category={category} onAdd={handleAdd} />
                )}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
