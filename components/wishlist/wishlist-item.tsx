"use client";

import { useState, useRef } from "react";
import { XIcon } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { ItemMarkdown } from "./item-markdown";
import type { WishlistItem } from "@/lib/types";

export function WishlistItemRow({
  item,
  onToggle,
  onDelete,
}: {
  item: WishlistItem;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(item.text);
  const inputRef = useRef<HTMLInputElement>(null);

  function commitEdit() {
    setEditing(false);
    const trimmed = draft.trim();
    if (!trimmed || trimmed === item.text) {
      setDraft(item.text);
      return;
    }
    // edit not optimistically updated — infrequent enough
  }

  return (
    <div className="group flex items-start gap-3 rounded-md px-2 py-2 transition-colors hover:bg-stone-100 dark:hover:bg-stone-900/80">
      <Checkbox
        checked={item.done}
        onCheckedChange={() => onToggle(item.id)}
        className="mt-0.5 size-4 cursor-pointer rounded-sm border-neutral-300 data-[state=checked]:border-blue-600 data-[state=checked]:bg-blue-600 dark:border-neutral-700"
      />

      <div className="min-w-0 flex-1">
        {editing ? (
          <input
            ref={inputRef}
            autoFocus
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commitEdit}
            onKeyDown={(e) => {
              if (e.key === "Enter") commitEdit();
              if (e.key === "Escape") {
                setDraft(item.text);
                setEditing(false);
              }
            }}
            className="w-full border-none bg-transparent p-0 text-[14px] text-neutral-900 outline-none focus:ring-0 dark:text-neutral-100"
          />
        ) : (
          <button
            type="button"
            onClick={() => setEditing(true)}
            className={`block w-full cursor-pointer text-left text-[14px] leading-relaxed transition-all ${
              item.done
                ? "text-neutral-400 line-through decoration-neutral-300 dark:text-neutral-600 dark:decoration-neutral-700"
                : "text-neutral-800 dark:text-neutral-200"
            }`}
          >
            <ItemMarkdown text={item.text} />
          </button>
        )}
      </div>

      <button
        type="button"
        aria-label="Delete item"
        onClick={() => onDelete(item.id)}
        className="mt-0.5 shrink-0 cursor-pointer text-neutral-400 opacity-0 transition-opacity hover:text-neutral-700 group-hover:opacity-100 dark:text-neutral-500 dark:hover:text-neutral-300"
      >
        <XIcon className="size-3.5" />
      </button>
    </div>
  );
}
