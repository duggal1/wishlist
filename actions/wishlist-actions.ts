"use server";

import { revalidatePath } from "next/cache";
import { redis } from "@/lib/redis";
import { getSessionId, ensureSession } from "@/lib/session";
import { generateWishlistMarkdown } from "@/lib/gemini";
import { parseWishlistMarkdown } from "@/lib/wishlist-markdown";
import type { WishlistItem } from "@/lib/types";

function ITEM_KEY(sessionId: string, id: string): string {
  return `wishlist:${sessionId}:item:${id}`;
}

function ORDER_KEY(sessionId: string): string {
  return `wishlist:${sessionId}:order`;
}

// Called from server component — read-only cookie access.
// Returns empty if no session yet (first visit or cookie not initialized).
export async function getWishlist(): Promise<WishlistItem[]> {
  const sessionId = await getSessionId();
  if (!sessionId) return [];

  const orderKey = ORDER_KEY(sessionId);
  const ids = await redis.zrange<string[]>(orderKey, 0, -1);
  if (ids.length === 0) return [];

  const itemKeys = ids.map((id) => ITEM_KEY(sessionId, id));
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

  const sessionId = await ensureSession();
  const orderKey = ORDER_KEY(sessionId);
  const now = Date.now();
  const pipeline = redis.pipeline();

  for (let i = 0; i < drafts.length; i++) {
    const draft = drafts[i];
    const item: WishlistItem = {
      id: crypto.randomUUID(),
      text: draft.text,
      category: draft.category,
      done: false,
      createdAt: now + i * 0.001,
    };
    pipeline.set(ITEM_KEY(sessionId, item.id), item);
    pipeline.zadd(orderKey, { score: item.createdAt, member: item.id });
  }

  await pipeline.exec();
  revalidatePath("/");
  return {};
}

export async function addItem(text: string, category: string): Promise<void> {
  const trimmed = text.trim();
  if (!trimmed) return;

  const sessionId = await ensureSession();
  const item: WishlistItem = {
    id: crypto.randomUUID(),
    text: trimmed,
    category: category.trim() || "General",
    done: false,
    createdAt: Date.now(),
  };

  await redis.set(ITEM_KEY(sessionId, item.id), item);
  await redis.zadd(ORDER_KEY(sessionId), { score: item.createdAt, member: item.id });
  revalidatePath("/");
}

export async function toggleItem(id: string): Promise<void> {
  const sessionId = await ensureSession();
  const itemKey = ITEM_KEY(sessionId, id);
  const item = await redis.get<WishlistItem>(itemKey);
  if (!item) return;
  await redis.set(itemKey, { ...item, done: !item.done });
  revalidatePath("/");
}

export async function editItem(id: string, text: string): Promise<void> {
  const trimmed = text.trim();
  if (!trimmed) return;
  const sessionId = await ensureSession();
  const itemKey = ITEM_KEY(sessionId, id);
  const item = await redis.get<WishlistItem>(itemKey);
  if (!item) return;
  await redis.set(itemKey, { ...item, text: trimmed });
  revalidatePath("/");
}

export async function deleteItem(id: string): Promise<void> {
  const sessionId = await ensureSession();
  const [itemKey, orderKey] = [ITEM_KEY(sessionId, id), ORDER_KEY(sessionId)];
  await redis.del(itemKey);
  await redis.zrem(orderKey, id);
  revalidatePath("/");
}

export async function clearWishlist(): Promise<void> {
  const sessionId = await ensureSession();
  const orderKey = ORDER_KEY(sessionId);
  const ids = await redis.zrange<string[]>(orderKey, 0, -1);
  if (ids.length > 0) {
    const pipeline = redis.pipeline();
    const itemKeys = ids.map((id) => ITEM_KEY(sessionId, id));
    itemKeys.forEach((key) => pipeline.del(key));
    pipeline.del(orderKey);
    await pipeline.exec();
  }
  revalidatePath("/");
}
