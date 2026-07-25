import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { getWishlist } from "@/actions/wishlist-actions";
import { AppSidebar } from "@/components/wishlist/app-sidebar";
import { SidebarToggle } from "@/components/wishlist/sidebar-toggle";
import { WishlistComposer } from "@/components/wishlist/wishlist-composer";
import { WishlistList } from "@/components/wishlist/wishlist-list";
import { ThemeToggle } from "@/components/theme-toggle";
import Image from 'next/image'

export default async function WishlistPage() {
  const items = await getWishlist();

  return (
    <SidebarProvider>
      <AppSidebar items={items} />
      <SidebarToggle />
      <SidebarInset className="bg-white dark:bg-stone-950">
        <main className="mx-auto flex w-full max-w-2xl flex-col gap-10 px-6 pb-24 pt-20">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-3">
                <Image alt="wishlist" src="/logo.svg" height="100" width="100" className="w-6 h-6 dark:invert"/>
              
                <h1 className="text-[26px] font-normal tracking-tight text-stone-900 dark:text-stone-100">
                  Wishlist
                </h1>
              </div>
              <p className="text-[14px] mt-1 text-stone-500/85 dark:text-stone-600">
               Write your thoughts. AI organizes them into a clean wishlist.
              </p>
            </div>

            <div className="flex items-center gap-0.5 pt-0.5">
              <ThemeToggle />
              <a
                href="https://github.com/harshitduggal/wishlist"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 rounded-md px-2 py-1.5 text-[12px] text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-700 dark:text-stone-500 dark:hover:bg-stone-900 dark:hover:text-stone-300"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="14"
                  height="14"
                  className="size-3.5"
                  fill="currentColor"
                >
                  <path d="m12 .5c-6.63 0-12 5.28-12 11.792 0 5.211 3.438 9.63 8.205 11.188.6.111.82-.254.82-.567 0-.28-.01-1.022-.015-2.005-3.338.711-4.042-1.582-4.042-1.582-.546-1.361-1.335-1.725-1.335-1.725-1.087-.731.084-.716.084-.716 1.205.082 1.838 1.215 1.838 1.215 1.07 1.803 2.809 1.282 3.495.981.108-.763.417-1.282.76-1.577-2.665-.295-5.466-1.309-5.466-5.827 0-1.287.465-2.339 1.235-3.164-.135-.298-.54-1.497.105-3.121 0 0 1.005-.316 3.3 1.209.96-.262 1.98-.392 3-.398 1.02.006 2.04.136 3 .398 2.28-1.525 3.285-1.209 3.285-1.209.645 1.624.24 2.823.12 3.121.765.825 1.23 1.877 1.23 3.164 0 4.53-2.805 5.527-5.475 5.817.42.354.81 1.077.81 2.182 0 1.578-.015 2.846-.015 3.229 0 .309.21.678.825.56 4.801-1.548 8.236-5.97 8.236-11.173 0-6.512-5.373-11.792-12-11.792z" />
                </svg>
                Star it
              </a>
            </div>
          </div>

          <WishlistComposer />
          <WishlistList items={items} />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
