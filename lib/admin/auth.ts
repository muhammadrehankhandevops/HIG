import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { SESSION_COOKIE, verifyToken } from "./session";

export async function getSession(): Promise<boolean> {
  await connection(); // the expiry check needs the real current time, never one from a prerender
  return verifyToken((await cookies()).get(SESSION_COOKIE)?.value);
}

/** Call first in every admin page and server action; proxy.ts is only the early redirect. */
export async function requireAdmin(): Promise<void> {
  if (!(await getSession())) redirect("/admin/login");
}
