"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ThemeToggle } from "@/components/theme-toggle";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 0);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-20 flex items-center justify-end gap-0.5 px-6 py-3 transition-colors ${
        scrolled
          ? "bg-stone-50 dark:bg-stone-950"
          : "bg-transparent"
      }`}
    >
        <Link
        href="https://github.com/duggal1/wishlist"
        target="_blank"
        rel="noreferrer"
        className="flex items-center mr-2 gap-2 border-dotted underline decoration-dotted rounded-md px-2 py-1.5 text-[14px] antialiased text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-700 dark:text-stone-500 dark:hover:bg-stone-900 dark:hover:text-stone-300"
      >
        <Image
          src="/github.svg"
          alt=""
          width={15}
          height={15}
          className="size-3.5 dark:invert "
          unoptimized
        />
        Star it
      </Link>

      <ThemeToggle />
    
    </header>
  );
}
