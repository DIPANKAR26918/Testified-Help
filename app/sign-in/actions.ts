"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { safeReturnPath } from "../auth";
import { createClient } from "../../lib/supabase/server";

export async function signIn(formData: FormData) {
  const { email, password, returnTo } = readCredentials(formData);
  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) redirectToSignIn(error.message, returnTo);
  redirect(returnTo);
}

export async function signUp(formData: FormData) {
  const { email, password, returnTo } = readCredentials(formData);
  const supabase = await createClient();
  const requestHeaders = await headers();
  const origin = getOrigin(requestHeaders);
  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${origin}/auth/callback?return_to=${encodeURIComponent(returnTo)}`,
    },
  });

  if (error) redirectToSignIn(error.message, returnTo);
  redirectToSignIn("Check your email to confirm your new account.", returnTo);
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/");
}

function readCredentials(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const returnTo = safeReturnPath(String(formData.get("return_to") ?? "/"));

  if (!email || !password) redirectToSignIn("Email and password are required.", returnTo);
  return { email, password, returnTo };
}

function redirectToSignIn(message: string, returnTo: string): never {
  const params = new URLSearchParams({ message, return_to: returnTo });
  redirect(`/sign-in?${params}`);
}

function getOrigin(requestHeaders: Headers): string {
  const host =
    requestHeaders.get("x-forwarded-host") ??
    requestHeaders.get("host") ??
    "localhost:3000";
  const protocol =
    requestHeaders.get("x-forwarded-proto") ??
    (host.startsWith("localhost") ? "http" : "https");
  return `${protocol}://${host}`;
}
