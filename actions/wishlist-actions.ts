"use server";

import { revalidatePath } from "next/cache";
import { redis } from "@/lib/redis";
import { generateWishlistMarkdown } from "@/lib/gemini";
import { parseWishlistMarkdown } from "@/lib/wishlist-markdown";
import type { WishlistItem } from "@/lib/types";

const ITEM_KEY = (id: string) => `wishlist:item:${id}`;
const ORDER_KEY = "wishlist:order";

export async function getWishlist(): Promise<WishlistItem[]> {
  const ids = await redis.zrange<string[]>(ORDER_KEY, 0, -1);
  if (ids.length === 0) return [];

  const items = await redis.mget<WishlistItem[]>(...ids.map(ITEM_KEY));
  return items.filter((item): item is WishlistItem => item !== null);
}

export async function generateFromText(input: string): Promise<{ error?: string }> {
  const trimmed = input.trim();
  if (!trimmed) return { error: "Say something about what you want first." };
  if (trimmed.length > 2000) return { error: "That's a lot — try something shorter." };

  let markdown: string;
  try {
    markdown = await generateWishlistMarkdown(trimmed);
  } catch {
    return { error: "Generation failed. Try again in a moment." };
  }

  const drafts = parseWishlistMarkdown(markdown);
  if (drafts.length === 0) return { error: "Couldn't turn that into items — try rephrasing." };

  const now = Date.now();
  const pipeline = redis.pipeline();

  drafts.forEach((draft, i) => {
    const item: WishlistItem = {
      id: crypto.randomUUID(),
      text: draft.text,
      category: draft.category,
      done: false,
      // sub-millisecond offset preserves the model's category/item order
      // when sorted by score, without needing a separate order field
      createdAt: now + i * 0.001,
    };
    pipeline.set(ITEM_KEY(item.id), item);
    pipeline.zadd(ORDER_KEY, { score: item.createdAt, member: item.id });
  });

  await pipeline.exec();
  revalidatePath("/");
  return {};
}

export async function addItem(text: string, category: string): Promise<void> {
  const trimmed = text.trim();
  if (!trimmed) return;

  const item: WishlistItem = {
    id: crypto.randomUUID(),
    text: trimmed,
    category: category.trim() || "General",
    done: false,
    createdAt: Date.now(),
  };

  await redis.set(ITEM_KEY(item.id), item);
  await redis.zadd(ORDER_KEY, { score: item.createdAt, member: item.id });
  revalidatePath("/");
}

export async function toggleItem(id: string): Promise<void> {
  const item = await redis.get<WishlistItem>(ITEM_KEY(id));
  if (!item) return;
  await redis.set(ITEM_KEY(id), { ...item, done: !item.done });
  revalidatePath("/");
}

export async function editItem(id: string, text: string): Promise<void> {
  const trimmed = text.trim();
  if (!trimmed) return;
  const item = await redis.get<WishlistItem>(ITEM_KEY(id));
  if (!item) return;
  await redis.set(ITEM_KEY(id), { ...item, text: trimmed });
  revalidatePath("/");
}

export async function deleteItem(id: string): Promise<void> {
  await redis.del(ITEM_KEY(id));
  await redis.zrem(ORDER_KEY, id);
  revalidatePath("/");
}

export async function clearWishlist(): Promise<void> {
  // deliberately not redis.flushdb() — this Redis instance may hold other
  // data (Spade's caches, rate limits, whatever else). Only touch our keys.
  const ids = await redis.zrange<string[]>(ORDER_KEY, 0, -1);
  if (ids.length > 0) {
    const pipeline = redis.pipeline();
    ids.forEach((id) => pipeline.del(ITEM_KEY(id)));
    pipeline.del(ORDER_KEY);
    await pipeline.exec();
  }
  revalidatePath("/");
}
