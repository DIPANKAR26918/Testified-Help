import Image from "next/image";
import Link from "next/link";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="site-root">
      <header className="site-header">
        <div className="shell header-inner">
          <Link className="brand" href="/" aria-label="Testified Help home">
            <Image
              src="/brand/testified-mark.png"
              width={27}
              height={27}
              alt=""
            />
            <span className="brand__name">TESTIFIED</span>
            <span className="brand__divider" />
            <span className="brand__help">Help Center</span>
          </Link>
          <nav className="desktop-nav" aria-label="Primary navigation">
            <Link href="/">Help home</Link>
            <Link href="/how-it-works">How it works</Link>
            <Link href="/booking">Booking</Link>
            <Link href="/agents-labs">Agents & labs</Link>
          </nav>
          <Link className="header-action" href="/faq#support">
            Contact support
            <span aria-hidden>→</span>
          </Link>
          <details className="mobile-nav">
            <summary aria-label="Open navigation">Menu</summary>
            <div className="mobile-nav__panel">
              <Link href="/">Help home</Link>
              <Link href="/how-it-works">How it works</Link>
              <Link href="/booking">Booking</Link>
              <Link href="/agents-labs">Agents & labs</Link>
              <Link href="/faq">FAQs</Link>
              <Link href="/refunds">Refund policy</Link>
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
                src="/brand/testified-mark.png"
                width={27}
                height={27}
                alt=""
              />
              <span className="brand__name">TESTIFIED</span>
            </Link>
            <p>
              Clear, practical guidance for every step of your diagnostic
              booking.
            </p>
          </div>
          <div>
            <h3>Help</h3>
            <Link href="/how-it-works">How it works</Link>
            <Link href="/booking">Booking guide</Link>
            <Link href="/agents-labs">Agents & partner labs</Link>
            <Link href="/faq">FAQs</Link>
          </div>
          <div>
            <h3>Policies</h3>
            <Link href="/terms">Terms of service</Link>
            <Link href="/privacy">Privacy policy</Link>
            <Link href="/refunds">Refund policy</Link>
          </div>
          <div>
            <h3>Need assistance?</h3>
            <p>
              Open <strong>Profile → Help & Support</strong> in the Testified
              app for booking-specific help.
            </p>
            <Link className="footer-help-link" href="/faq#support">
              Support guide →
            </Link>
          </div>
        </div>
        <div className="shell footer-bottom">
          <span>© 2026 Testified. All rights reserved.</span>
          <span>
            Medical information here is general guidance, not a diagnosis.
          </span>
        </div>
      </footer>
    </div>
  );
}
