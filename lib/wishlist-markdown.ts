import type { WishlistItemDraft } from "./types";

export function parseWishlistMarkdown(markdown: string): WishlistItemDraft[] {
  const lines = markdown.split("\n");
  let currentCategory = "General";
  const items: WishlistItemDraft[] = [];

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) continue;

    const heading = line.match(/^#{1,6}\s+(.*)/);
    if (heading) {
      currentCategory = heading[1].replace(/[*_`]/g, "").trim() || "General";
      continue;
    }

    const task = line.match(/^[-*]\s+\[[ xX]\]\s+(.*)/);
    if (task) {
      const text = task[1].trim();
      if (text) items.push({ category: currentCategory, text });
      continue;
    }

    // defensive fallback in case the model drops the checkbox syntax
    const bullet = line.match(/^[-*]\s+(.*)/);
    if (bullet) {
      const text = bullet[1].trim();
      if (text) items.push({ category: currentCategory, text });
    }
  }

  return items;
}
