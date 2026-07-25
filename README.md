# Wishlist

An open-source AI wishlist that turns messy thoughts into organized, actionable goals.

---

## Features

- AI-powered wishlist generation
- Clean, structured goal organization
- GitHub-Flavored Markdown rendering
- Inline editing
- Categories
- Checklists
- Dark mode
- Next.js Server Actions
- Upstash Redis
- No authentication
- Minimal, fast, and local-first

---

## Stack

- Next.js
- React
- TypeScript
- Server Actions
- Upstash Redis
- Google Gemini
- Tailwind CSS
- shadcn/ui
- react-markdown
- remark-gfm
- next-themes

---

## Installation

```bash
bun add \
  @google/genai \
  @upstash/redis \
  next-themes \
  react-markdown \
  remark-gfm
```

`lucide-react` and the shadcn `sidebar`, `checkbox`, and `input-group` components are assumed to already exist in the project.

---

## Environment

```env
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
GEMINI_API_KEY=
```

---

## Project Structure

```
app/
├── layout.tsx
└── page.tsx

actions/
└── wishlist-actions.ts

components/
├── app-sidebar.tsx
├── item-markdown.tsx
├── sidebar-toggle.tsx
├── theme-provider.tsx
├── wishlist-composer.tsx
├── wishlist-item.tsx
└── wishlist-list.tsx

lib/
├── gemini.ts
├── redis.ts
├── types.ts
└── wishlist-markdown.ts
```

---

## How it works

1. Write your thoughts naturally.
2. Gemini organizes them into a clean wishlist.
3. The wishlist is stored in Redis.
4. Markdown is rendered directly in the UI.
5. Edit, complete, or reorganize items at any time.

The AI organizes your ideas. It doesn't invent new ones.

---

## Design Principles

- Minimal by default
- Fast interactions
- Local-first
- Zero authentication
- Markdown as the source of truth
- Small surface area
- Simple architecture
- Clean typography
- White-space over decoration

---

## Sidebar

The sidebar uses the shadcn `SidebarProvider` and your custom SVG toggle.

The original implementation positioned the toggle with a fixed `translateX(177px)` when the sidebar opened. That value depends on a specific layout, so this project keeps the toggle fixed while animating only the icon. The sidebar itself handles layout changes through CSS variables.

If you prefer the button to move with the sidebar edge, its position can be driven by the sidebar width variable instead.

---

## Philosophy

A wishlist shouldn't be a collection of random thoughts.

Write naturally.

The AI organizes your ideas into a clean, structured wishlist while preserving every meaningful detail.

Compression is allowed.

Information loss is not.