import { createServerClient } from "@supabase/ssr";
import { type NextRequest, NextResponse } from "next/server";
import { safeReturnPath } from "../../auth";
import { getSupabaseConfig } from "../../../lib/supabase/config";

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const returnTo = safeReturnPath(requestUrl.searchParams.get("return_to"));
  const code = requestUrl.searchParams.get("code");
  const response = NextResponse.redirect(new URL(returnTo, request.url));
  const { url, publishableKey } = getSupabaseConfig();

  const supabase = createServerClient(url, publishableKey, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options),
        );
      },
    },
  });

  if (code) {
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return response;
  }

  const signInUrl = new URL("/sign-in", request.url);
  signInUrl.searchParams.set("message", "Your confirmation link is invalid or has expired.");
  signInUrl.searchParams.set("return_to", returnTo);
  return NextResponse.redirect(signInUrl);
}
