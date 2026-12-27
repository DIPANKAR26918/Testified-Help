import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.118.0/+esm";

const config = window.TESTIFIED_SUPABASE_CONFIG || {};
const statusElement = document.getElementById("auth-message");
const callbackStatus = document.getElementById("callback-status");

function safeReturnPath(value) {
  if (!value || !value.startsWith("/") || value.startsWith("//")) return "/";
  try {
    const target = new URL(value, window.location.origin);
    return target.origin === window.location.origin
      ? target.pathname + target.search + target.hash
      : "/";
  } catch {
    return "/";
  }
}

function showMessage(message, isError = false) {
  if (!statusElement) return;
  statusElement.hidden = false;
  statusElement.textContent = message;
  statusElement.classList.toggle("auth-message--error", isError);
}

if (!config.url || !config.publishableKey) {
  if (statusElement) showMessage("Account access is not configured on this website yet. Please use the Testified mobile app or contact support.", true);
  if (callbackStatus) callbackStatus.textContent = "Account confirmation is not configured on this website. Open the Testified app or contact support.";
} else {
  const supabase = createClient(config.url, config.publishableKey);

  if (document.getElementById("auth-form")) {
    const params = new URLSearchParams(window.location.search);
    const returnTo = safeReturnPath(params.get("return_to"));
    document.getElementById("return-to").value = returnTo;
    const initialMessage = params.get("message");
    if (initialMessage) showMessage(initialMessage);

    document.getElementById("auth-form").addEventListener("submit", async (event) => {
      event.preventDefault();
      const form = event.currentTarget;
      const submitter = event.submitter;
      const action = submitter?.value || "sign-in";
      const email = form.elements.email.value.trim();
      const password = form.elements.password.value;
      const buttons = form.querySelectorAll("button[type='submit']");
      buttons.forEach((button) => { button.disabled = true; });
      showMessage(action === "sign-up" ? "Creating your account…" : "Signing in…");

      try {
        if (action === "sign-up") {
          const emailRedirectTo = new URL("/auth/callback", window.location.origin);
          emailRedirectTo.searchParams.set("return_to", returnTo);
          const { error } = await supabase.auth.signUp({
            email,
            password,
            options: { emailRedirectTo: emailRedirectTo.toString() }
          });
          if (error) throw error;
          showMessage("Account created. Check your email and open the confirmation link to finish signing in.");
        } else {
          const { error } = await supabase.auth.signInWithPassword({ email, password });
          if (error) throw error;
          window.location.replace(returnTo);
        }
      } catch (error) {
        showMessage(error instanceof Error ? error.message : "Unable to complete the request. Please try again.", true);
      } finally {
        buttons.forEach((button) => { button.disabled = false; });
      }
    });
  }

  if (callbackStatus) {
    const params = new URLSearchParams(window.location.search);
    const returnTo = safeReturnPath(params.get("return_to"));
    const code = params.get("code");
    if (!code) {
      callbackStatus.textContent = "The confirmation link is missing a code or has expired. Return to sign in and request a new link.";
    } else {
      supabase.auth.exchangeCodeForSession(code).then(({ error }) => {
        if (error) {
          callbackStatus.textContent = "This confirmation link is invalid or has expired. Please sign in or request a new confirmation email.";
          return;
        }
        window.location.replace(returnTo);
      }).catch(() => {
        callbackStatus.textContent = "We could not complete sign-in. Please try again from the Testified app.";
      });
    }
  }
}
