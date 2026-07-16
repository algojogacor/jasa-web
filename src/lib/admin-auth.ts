import { headers } from "next/headers";

// Simple admin auth via x-admin-token header.
// In production, replace with a proper auth solution (NextAuth, etc.).
// The token is read from ADMIN_TOKEN env var (defaults to "arya-admin-2026").
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || "arya-admin-2026";

export async function checkAdminAuth(): Promise<boolean> {
  const headersList = await headers();
  const token = headersList.get("x-admin-token");
  return token === ADMIN_TOKEN;
}

export function getAdminToken(): string {
  return ADMIN_TOKEN;
}
