"use client";

import { useState, useTransition } from "react";
import { ArrowUpIcon, Loader2Icon } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupTextarea,
} from "@/components/ui/input-group";
import { generateFromText } from "@/actions/wishlist-actions";

export function WishlistComposer() {
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function submit() {
    if (!value.trim() || isPending) return;
    setError(null);
    const input = value;
    startTransition(async () => {
      const result = await generateFromText(input);
      if (result.error) {
        setError(result.error);
      } else {
        setValue("");
      }
    });
  }

  return (
    <div className="flex flex-col gap-3">
      <InputGroup className="rounded-lg border-stone-200 bg-stone-50/70 shadow-none before:shadow-none dark:border-neutral-800 dark:bg-neutral-900/50">
        <InputGroupTextarea
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              submit();
            }
          }}
          disabled={isPending}
          placeholder="What do you want, someday? Describe it in a sentence or two…"
          rows={2}
          className="resize-y cursor-pointer border-none bg-transparent text-[14px] text-neutral-800 placeholder:text-neutral-400 focus-visible:ring-0 dark:text-neutral-200"
        />
        <InputGroupAddon align="block-end" className="justify-end border-t-0 pt-1">
          <button
            type="button"
            onClick={submit}
            disabled={isPending || !value.trim()}
            aria-label="Generate wishlist"
            className="flex size-7 cursor-pointer items-center justify-center rounded-full bg-neutral-900 text-white transition-opacity disabled:opacity-30 dark:bg-neutral-100 dark:text-neutral-900"
          >
            {isPending ? (
              <Loader2Icon className="size-3.5 animate-spin" />
            ) : (
              <ArrowUpIcon className="size-3.5" />
            )}
          </button>
        </InputGroupAddon>
      </InputGroup>

      {error && (
        <p className="px-2 text-[12px] text-rose-500 dark:text-rose-400">{error}</p>
      )}
    </div>
  );
}
