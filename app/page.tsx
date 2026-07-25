import Link from "next/link";
import Image from "next/image";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { getWishlist } from "@/actions/wishlist-actions";
import { AppSidebar } from "@/components/wishlist/app-sidebar";
import { SidebarToggle } from "@/components/wishlist/sidebar-toggle";
import { WishlistComposer } from "@/components/wishlist/wishlist-composer";
import { WishlistList } from "@/components/wishlist/wishlist-list";
import { Navbar } from "@/components/navbar";
import { SessionProvider } from "@/components/session-provider";

export default async function WishlistPage() {
  const items = await getWishlist();

  return (
    <SidebarProvider>
      <SessionProvider />
      <AppSidebar items={items} />
      <SidebarToggle />
      <SidebarInset className="bg-white dark:bg-stone-950">
        <Navbar />
        <main className="mx-auto flex w-full max-w-2xl flex-col gap-10 px-6 pb-24 pt-8">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-3">
              <Image
                src="/logo.svg"
                alt="Wishlist logo"
                width={24}
                height={24}
                className="size-6 dark:invert"
                unoptimized
              />
              <h1 className="text-[26px] font-normal tracking-tight text-stone-900 dark:text-stone-100">
                Wishlist
              </h1>
            </div>
            <p className="mt-1 text-[14px] text-stone-500/85 dark:text-stone-600">
              Write your thoughts. AI organizes them into a clean wishlist.
            </p>
          </div>

          <WishlistComposer />
          <WishlistList items={items} />
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
