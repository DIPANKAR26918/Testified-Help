import Link from "next/link";
import { SiteShell } from "../components/SiteShell";
import { safeReturnPath } from "../auth";
import { signIn, signUp } from "./actions";

type SignInPageProps = {
  searchParams: Promise<{ message?: string; return_to?: string }>;
};

export default async function SignInPage({ searchParams }: SignInPageProps) {
  const { message, return_to: requestedReturnTo } = await searchParams;
  const returnTo = safeReturnPath(requestedReturnTo);

  return (
    <SiteShell>
      <main className="auth-page">
        <section className="shell auth-card" aria-labelledby="sign-in-title">
          <span className="kicker">Account access</span>
          <h1 id="sign-in-title">Sign in to Testified</h1>
          <p>
            Use your Testified email and password to securely access
            booking-specific features.
          </p>
          {message ? (
            <p className="auth-message" role="status">
              {message}
            </p>
          ) : null}
          <form className="auth-form">
            <input name="return_to" type="hidden" value={returnTo} />
            <label htmlFor="email">Email address</label>
            <input autoComplete="email" id="email" name="email" required type="email" />
            <label htmlFor="password">Password</label>
            <input
              autoComplete="current-password"
              id="password"
              minLength={6}
              name="password"
              required
              type="password"
            />
            <div className="auth-actions">
              <button className="button button--primary" formAction={signIn} type="submit">
                Sign in
              </button>
              <button className="button button--secondary" formAction={signUp} type="submit">
                Create account
              </button>
            </div>
          </form>
          <p className="auth-footnote">
            Need help? <Link href="/faq#support">View support options</Link>.
          </p>
        </section>
      </main>
    </SiteShell>
  );
}
