"use server";

import { revalidatePath } from "next/cache";
import { redis } from "@/lib/redis";
import { getSessionId } from "@/lib/session";
import { generateWishlistMarkdown } from "@/lib/gemini";
import { parseWishlistMarkdown } from "@/lib/wishlist-markdown";
import type { WishlistItem } from "@/lib/types";

async function ITEM_KEY(id: string): Promise<string> {
  const sessionId = await getSessionId();
  return `wishlist:${sessionId}:item:${id}`;
}

async function ORDER_KEY(): Promise<string> {
  const sessionId = await getSessionId();
  return `wishlist:${sessionId}:order`;
}

export async function getWishlist(): Promise<WishlistItem[]> {
  const orderKey = await ORDER_KEY();
  const ids = await redis.zrange<string[]>(orderKey, 0, -1);
  if (ids.length === 0) return [];

  const itemKeys = await Promise.all(ids.map(ITEM_KEY));
  const items = await redis.mget<WishlistItem[]>(...itemKeys);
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
  const orderKey = await ORDER_KEY();

  for (let i = 0; i < drafts.length; i++) {
    const draft = drafts[i];
    const item: WishlistItem = {
      id: crypto.randomUUID(),
      text: draft.text,
      category: draft.category,
      done: false,
      createdAt: now + i * 0.001,
    };
    pipeline.set(await ITEM_KEY(item.id), item);
    pipeline.zadd(orderKey, { score: item.createdAt, member: item.id });
  }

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

  await redis.set(await ITEM_KEY(item.id), item);
  await redis.zadd(await ORDER_KEY(), { score: item.createdAt, member: item.id });
  revalidatePath("/");
}

export async function toggleItem(id: string): Promise<void> {
  const itemKey = await ITEM_KEY(id);
  const item = await redis.get<WishlistItem>(itemKey);
  if (!item) return;
  await redis.set(itemKey, { ...item, done: !item.done });
  revalidatePath("/");
}

export async function editItem(id: string, text: string): Promise<void> {
  const trimmed = text.trim();
  if (!trimmed) return;
  const itemKey = await ITEM_KEY(id);
  const item = await redis.get<WishlistItem>(itemKey);
  if (!item) return;
  await redis.set(itemKey, { ...item, text: trimmed });
  revalidatePath("/");
}

export async function deleteItem(id: string): Promise<void> {
  const [itemKey, orderKey] = await Promise.all([ITEM_KEY(id), ORDER_KEY()]);
  await redis.del(itemKey);
  await redis.zrem(orderKey, id);
  revalidatePath("/");
}

export async function clearWishlist(): Promise<void> {
  const orderKey = await ORDER_KEY();
  const ids = await redis.zrange<string[]>(orderKey, 0, -1);
  if (ids.length > 0) {
    const pipeline = redis.pipeline();
    const itemKeys = await Promise.all(ids.map(ITEM_KEY));
    itemKeys.forEach((key) => pipeline.del(key));
    pipeline.del(orderKey);
    await pipeline.exec();
  }
  revalidatePath("/");
}
