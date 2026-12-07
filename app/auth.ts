import { redirect } from "next/navigation";
import { createClient } from "../lib/supabase/server";

export type AuthenticatedUser = {
  displayName: string;
  email: string;
  fullName: string | null;
  id: string;
};

export async function getCurrentUser(): Promise<AuthenticatedUser | null> {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user || !user.email) return null;

  // User metadata is displayed only; it is never used for authorization.
  const fullName = readFullName(user.user_metadata.full_name);

  return {
    displayName: fullName ?? user.email,
    email: user.email,
    fullName,
    id: user.id,
  };
}

export async function requireUser(returnTo: string): Promise<AuthenticatedUser> {
  const user = await getCurrentUser();
  if (user) return user;

  redirect(`/sign-in?return_to=${encodeURIComponent(safeReturnPath(returnTo))}`);
}

export function safeReturnPath(value: string | null | undefined): string {
  if (!value || !value.startsWith("/") || value.startsWith("//")) return "/";

  try {
    const url = new URL(value, "https://app.local");
    return url.origin === "https://app.local"
      ? `${url.pathname}${url.search}${url.hash}`
      : "/";
  } catch {
    return "/";
  }
}

function readFullName(value: unknown): string | null {
  return typeof value === "string" && value.trim() ? value.trim() : null;
}
