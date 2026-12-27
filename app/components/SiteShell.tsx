import Image from "next/image";
import Link from "next/link";

export function SiteShell({
  children,
  variant = "marketing",
}: {
  children: React.ReactNode;
  variant?: "marketing" | "help";
}) {
  const isHelp = variant === "help";

  return (
    <div className="site-root">
      <header className="site-header">
        <div className="shell header-inner">
          <Link className="brand" href="/" aria-label="Testified home">
            <Image
              src="/brand/testified-wordmark.webp"
              alt="Testified"
              width={424}
              height={103}
              priority
              className="brand__logo"
            />
          </Link>

          {isHelp ? (
            <>
              <nav className="desktop-nav" aria-label="Help navigation">
                <Link href="/help">Help home</Link>
                <Link href="/booking">Booking guide</Link>
                <Link href="/faq">FAQs</Link>
              </nav>
              <Link className="header-action" href="/">
                Visit Testified <span aria-hidden="true">↗</span>
              </Link>
            </>
          ) : (
            <>
              <nav className="desktop-nav" aria-label="Primary navigation">
                <Link href="/#product">The app</Link>
                <Link href="/how-it-works">How it works</Link>
                <Link href="/about">About us</Link>
                <Link href="/help">Help &amp; support</Link>
              </nav>
              <Link className="header-action" href="/how-it-works">
                Explore Testified <span aria-hidden="true">→</span>
              </Link>
            </>
          )}

          <details className="mobile-nav">
            <summary aria-label="Open navigation">Menu</summary>
            <div className="mobile-nav__panel">
              {isHelp ? (
                <>
                  <Link href="/help">Help home</Link>
                  <Link href="/booking">Booking guide</Link>
                  <Link href="/faq">FAQs</Link>
                  <Link href="/">Visit Testified</Link>
                </>
              ) : (
                <>
                  <Link href="/#product">The app</Link>
                  <Link href="/how-it-works">How it works</Link>
                  <Link href="/about">About us</Link>
                  <Link href="/help">Help &amp; support</Link>
                </>
              )}
            </div>
          </details>
        </div>
      </header>

      {children}

      <footer className="site-footer">
        <div className="shell footer-grid">
          <div className="footer-brand">
            <Link className="brand brand--footer" href="/">
              <Image
                src="/brand/testified-wordmark.webp"
                alt="Testified"
                width={424}
                height={103}
                className="brand__logo brand__logo--footer"
              />
            </Link>
            <p>
              A clearer way to arrange diagnostic tests and follow your
              booking journey.
            </p>
          </div>

          <div>
            <h3>Discover</h3>
            <Link href="/about">About Testified</Link>
            <Link href="/how-it-works">How it works</Link>
            <Link href="/#product">The app</Link>
          </div>

          <div>
            <h3>Support</h3>
            <Link href="/help">Help centre</Link>
            <Link href="/booking">Booking guide</Link>
            <Link href="/agents-labs">Agents &amp; labs</Link>
            <Link href="/faq">Frequently asked questions</Link>
          </div>

          <div>
            <h3>Legal</h3>
            <Link href="/privacy">Privacy policy</Link>
            <Link href="/terms">Terms of service</Link>
            <Link href="/refunds">Cancellation &amp; refunds</Link>
          </div>
        </div>
        <div className="shell footer-bottom">
          <span>© {new Date().getFullYear()} Testified. All rights reserved.</span>
          <span>Diagnostic booking coordination, made clearer.</span>
        </div>
      </footer>
    </div>
  );
}
