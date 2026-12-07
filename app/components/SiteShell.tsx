import Link from "next/link";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="site-root">
      <header className="site-header">
        <div className="shell header-inner">
          <Link className="brand" href="/" aria-label="Testified home">
            <span className="brand__mark" aria-hidden="true">
              Td
            </span>
            <span className="brand__name">Testified</span>
          </Link>
          <nav className="desktop-nav" aria-label="Primary navigation">
            <Link href="/#browse">Explore</Link>
            <Link href="/how-it-works">How it works</Link>
            <Link href="/faq">Help</Link>
            <Link href="/about">About us</Link>
          </nav>
          <Link className="header-action" href="/sign-in">
            Sign in
            <span aria-hidden>→</span>
          </Link>
          <details className="mobile-nav">
            <summary aria-label="Open navigation">Menu</summary>
            <div className="mobile-nav__panel">
              <Link href="/#browse">Explore</Link>
              <Link href="/how-it-works">How it works</Link>
              <Link href="/booking">Booking</Link>
              <Link href="/agents-labs">Agents & labs</Link>
              <Link href="/about">About us</Link>
              <Link href="/faq">Help & FAQs</Link>
              <Link href="/sign-in">Sign in</Link>
            </div>
          </details>
        </div>
      </header>
      {children}
      <footer className="site-footer">
        <div className="shell footer-grid">
          <div className="footer-brand">
            <Link className="brand brand--footer" href="/">
              <span className="brand__mark" aria-hidden="true">
                Td
              </span>
              <span className="brand__name">Testified</span>
            </Link>
            <p>
              A simpler way to arrange diagnostic testing and keep up with your
              booking.
            </p>
          </div>
          <div>
            <h3>Discover</h3>
            <Link href="/about">About us</Link>
            <Link href="/how-it-works">How it works</Link>
            <Link href="/booking">Book a test</Link>
            <Link href="/agents-labs">Partner labs</Link>
          </div>
          <div>
            <h3>Help &amp; policies</h3>
            <Link href="/faq">FAQs</Link>
            <Link href="/terms">Terms of service</Link>
            <Link href="/privacy">Privacy policy</Link>
            <Link href="/refunds">Cancellation &amp; refunds</Link>
          </div>
          <div>
            <h3>Contact</h3>
            <p>
              Need help with a booking? Find the support options available in
              the Testified app.
            </p>
            <Link className="footer-help-link" href="/faq#support">
              Contact us <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
        <div className="shell footer-bottom">
          <span>© 2026 Testified. All rights reserved.</span>
          <span>
            Testified is not a substitute for professional medical advice.
          </span>
        </div>
      </footer>
    </div>
  );
}
