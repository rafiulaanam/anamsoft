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
