"use client";

import { useSidebar } from "@/components/ui/sidebar";

export function SidebarToggle() {
  const { open, toggleSidebar } = useSidebar();

  return (
    <button
      type="button"
      aria-label="Toggle menu"
      onClick={toggleSidebar}
      className="fixed left-4 top-3.5 z-20 flex cursor-pointer items-center justify-center border-none bg-transparent p-0 text-neutral-900 transition-colors duration-150 after:absolute after:-inset-6 after:content-[''] dark:text-neutral-100"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <g opacity="0.65">
          <path
            d="M3 7C3 5.89543 3.89543 5 5 5H19C20.1046 5 21 5.89543 21 7V17C21 18.1046 20.1046 19 19 19H5C3.89543 19 3 18.1046 3 17V7Z"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path
            d="M7 9V15"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            style={{
              transform: open ? "translateX(10px)" : "translateX(0px)",
              transformOrigin: "50% 50%",
              transformBox: "fill-box",
              transition: "transform 150ms ease",
            }}
          />
        </g>
      </svg>
    </button>
  );
}
