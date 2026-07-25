export type WishlistItem = {
  id: string;
  text: string; // may contain inline markdown: **bold**, _italic_, `code`, [link](url)
  category: string;
  done: boolean;
  createdAt: number;
};

export type WishlistItemDraft = {
  category: string;
  text: string;
};
