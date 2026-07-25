# Wishlist

## Install

```
npm install @upstash/redis @google/genai react-markdown remark-gfm next-themes
```

`lucide-react` and the shadcn `sidebar`, `checkbox`, `input-group` components are assumed already present (per your stack).

## Env

```
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
GEMINI_API_KEY=
```

## Files

```
lib/redis.ts                    Redis client (Upstash, HTTP-based)
lib/types.ts                    WishlistItem type
lib/wishlist-markdown.ts        AI prompt + markdown → item parser
lib/gemini.ts                   Gemini call (standalone — swap for your existing wrapper if you have one)
actions/wishlist-actions.ts     All backend logic: generate, add, toggle, edit, delete, clear
components/theme-provider.tsx   next-themes wrapper
components/sidebar-toggle.tsx   Your exact SVG toggle, wired to shadcn sidebar state
components/app-sidebar.tsx      Category nav
components/item-markdown.tsx    Inline markdown renderer for item text
components/wishlist-item.tsx    Single row: checkbox, strikethrough, hover-edit, hover-delete
components/wishlist-list.tsx    Groups items by category, inline add-item row
components/wishlist-composer.tsx Free-text input → AI generation
app/layout.tsx
app/page.tsx
```

## One deliberate deviation from your sidebar snippet

Your original toggle button had a second measured position (`translateX(177px)`) for when the sidebar is open — that number came from your original page's specific layout and doesn't generalize. I kept the button fixed at `left-4 top-3.5` in both states and only animate the inner line, since shadcn's `SidebarProvider` already handles content reflow via CSS variables. If you want the button itself to slide with the sidebar edge, wire its `left` to the sidebar's `--sidebar-width` variable — happy to add that if you want the exact original behavior back.
