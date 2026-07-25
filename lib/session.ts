import { cookies } from "next/headers";
import { cache } from "react";

const SESSION_COOKIE = "session_id";

export const getSessionId = cache(async (): Promise<string> => {
  const store = await cookies();
  let sessionId = store.get(SESSION_COOKIE)?.value;

  if (!sessionId) {
    sessionId = crypto.randomUUID();
    store.set(SESSION_COOKIE, sessionId, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
  }

  return sessionId;
});
