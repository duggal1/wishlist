"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

const SESSION_COOKIE = "session_id";

function generateId(): string {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    return (c === "x" ? r : (r & 0x3) | 0x8).toString(16);
  });
}

export function SessionProvider() {
  const router = useRouter();

  useEffect(() => {
    const hasCookie = document.cookie
      .split("; ")
      .some((row) => row.startsWith(`${SESSION_COOKIE}=`));

    if (!hasCookie) {
      const id = generateId();
      document.cookie = `${SESSION_COOKIE}=${id};path=/;max-age=${365 * 24 * 60 * 60};samesite=lax`;
      router.refresh();
    }
  }, [router]);

  return null;
}
