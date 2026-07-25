# Wishlist

An open-source AI wishlist that turns messy thoughts into organized goals.

<img width="1440" height="738" alt="demo" src="https://github.com/user-attachments/assets/22cf97c6-2b06-46c0-b560-9443b824eecf" />

## Features

* AI-powered wishlist generation
* Clean goal organization
* Markdown rendering
* Inline editing
* Categories
* Checklists
* Dark mode
* Next.js Server Actions
* Upstash Redis
* No authentication

## Stack

* Next.js
* React
* TypeScript
* Server Actions
* Upstash Redis
* Google Gemini
* Tailwind CSS
* shadcn/ui
* react-markdown
* remark-gfm

## Installation

```bash
bun add \
  @google/genai \
  @upstash/redis \
  next-themes \
  react-markdown \
  remark-gfm
```

`lucide-react` and the shadcn `sidebar`, `checkbox`, and `input-group` components are assumed to already be installed.

## Environment

```env
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
GEMINI_API_KEY=
```

## Project structure

```text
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

## How it works

1. Describe what you want.
2. AI organizes your thoughts into a wishlist.
3. The wishlist is saved to Redis.
4. Markdown is rendered directly in the interface.
5. Edit, complete, or reorganize items whenever you want.

The AI organizes your ideas. It doesn't invent them.

## Design

* Minimal interface
* Fast interactions
* Local-first
* Markdown as the source of truth
* Clean typography
* No unnecessary complexity

## Sidebar

The sidebar uses shadcn's `SidebarProvider` with your custom SVG toggle.

The original toggle relied on a fixed translation value that only worked for one layout. This version keeps the button fixed while the sidebar manages layout through CSS variables. If you'd rather have the toggle move with the sidebar edge, you can position it using the sidebar width variable.

## Philosophy

A wishlist should help you think clearly.

Write naturally. The AI organizes your ideas into a clean wishlist while preserving everything that matters.

Compression is allowed. Information loss is not.
<img width="1440" height="738" alt="demo" src="https://github.com/user-attachments/assets/a5dd37f0-bd75-4e6b-a141-cc409a44fec8" />
