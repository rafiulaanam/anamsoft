import { auth } from "@/auth";

/**
 * Shared role guard for API routes. Admin-only mutations must call this
 * before touching the database.
 */
export async function isAdmin(): Promise<boolean> {
  const session = await auth();
  return Boolean(session && (session.user as { role?: string } | undefined)?.role === "ADMIN");
}

export function unauthorizedResponse() {
  return Response.json({ error: "Unauthorized" }, { status: 401 });
}

/**
 * Guard for admin server actions. Layout guards do not cover server-action
 * POST requests, so every mutating action must check the session itself.
 */
export async function assertAdmin(): Promise<void> {
  if (!(await isAdmin())) {
    throw new Error("Unauthorized");
  }
}
