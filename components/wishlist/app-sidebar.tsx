"use client";

import Image from "next/image";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import type { WishlistItem } from "@/lib/types";

function slug(category: string) {
  return category.toLowerCase().replace(/\s+/g, "-");
}

export function AppSidebar({ items }: { items: WishlistItem[] }) {
  const categories = Array.from(new Set(items.map((i) => i.category)));

  return (
    <Sidebar className="border-none">
      <SidebarHeader className="border-b border-stone-200 px-4 py-4 dark:border-neutral-800">
        <div className="flex items-center gap-2 pl-10">
          <Image src="/logo.svg" alt="Wishlist logo" width={16} height={16} className="shrink-0 dark:invert" />
          <span className="text-[15px] font-normal tracking-tight text-neutral-900 dark:text-neutral-100">
            Wishlist
          </span>
        </div>
      </SidebarHeader>

      <SidebarContent className="bg-stone-50 px-2 py-4 dark:bg-neutral-950">
        <SidebarGroup>
          <SidebarGroupLabel className="px-2 text-[11px] font-normal text-neutral-400 dark:text-neutral-500">
            Categories
          </SidebarGroupLabel>
          <SidebarGroupContent>
            {categories.length === 0 ? (
              <p className="px-2 py-1.5 text-[13px] text-neutral-400 dark:text-neutral-600">
                Nothing yet
              </p>
            ) : (
              <SidebarMenu>
                {categories.map((category) => {
                  const count = items.filter((i) => i.category === category).length;
                  return (
                    <SidebarMenuItem key={category}>
                      <SidebarMenuButton
                        className="rounded-lg py-1 mt-2 font-normal text-neutral-600 hover:bg-stone-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-900 dark:hover:text-neutral-100"
                        render={
                          <a
                            href={`#${slug(category)}`}
                            className="flex w-full items-center justify-between text-[13px]"
                          >
                            <span className="flex items-center gap-2">
                              <span className="inline-block size-1.5 rounded-[1.5px] bg-blue-600" />
                              {category}
                            </span>
                            <span className="text-[11px] text-neutral-400 dark:text-neutral-600">
                              {count}
                            </span>
                          </a>
                        }
                      />
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            )}
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
