import Link from "next/link";
import { HelpSearch } from "./components/HelpSearch";
import { SiteShell } from "./components/SiteShell";

const helpTopics = [
  {
    title: "How Testified works",
    description:
      "Understand the complete journey from test selection to your final report.",
    href: "/how-it-works",
    label: "Getting started",
  },
  {
    title: "Book a medical test",
    description:
      "Choose tests, upload a prescription, select a slot, and make payment.",
    href: "/booking",
    label: "Booking",
  },
  {
    title: "Agents and partner labs",
    description:
      "Learn how verified agents are assigned and suitable labs are confirmed.",
    href: "/agents-labs",
    label: "Service network",
  },
  {
    title: "Payments and refunds",
    description:
      "Review payment confirmation, cancellations, and refund eligibility.",
    href: "/refunds",
    label: "Payments",
  },
  {
    title: "Privacy and medical data",
    description:
      "See how prescriptions, reports, and account information are handled.",
    href: "/privacy",
    label: "Privacy",
  },
  {
    title: "Frequently asked questions",
    description:
      "Find quick answers about bookings, status updates, reports, and support.",
    href: "/faq",
    label: "Quick answers",
  },
];

const popularArticles = [
  ["How do I upload a prescription?", "/booking#prescription"],
  ["When is my booking confirmed?", "/booking#payment"],
  ["Can I choose my collection agent?", "/agents-labs#agents"],
  ["How is a partner lab selected?", "/agents-labs#partner-labs"],
  ["Where can I track my booking?", "/booking#track"],
  ["How do cancellations and refunds work?", "/refunds"],
];

const bookingActions = [
  [
    "Track a booking",
    "Open Bookings and select the order to view its latest status.",
    "/booking#track",
  ],
  [
    "Fix a payment issue",
    "Check confirmation before retrying a pending or interrupted payment.",
    "/booking#payment",
  ],
  [
    "Get order-specific help",
    "Use Help & Support inside the Testified app with your booking details.",
    "/faq#support",
  ],
];

export default function Home() {
  return (
    <SiteShell>
      <main>
        <section className="home-hero">
          <div className="shell home-hero__inner">
            <p className="home-hero__label">Testified Help Center</p>
            <h1>How can we help?</h1>
            <p className="home-hero__summary">
              Find clear guidance for test booking, prescription review, home
              collection, partner labs, payments, reports, and policies.
            </p>
            <div id="search">
              <HelpSearch />
            </div>
            <div className="hero-quick-links" aria-label="Popular searches">
              <span>Popular:</span>
              <Link href="/booking#prescription">Upload a prescription</Link>
              <Link href="/booking#track">Track a booking</Link>
              <Link href="/refunds">Refunds</Link>
            </div>
          </div>
        </section>

        <section className="booking-support">
          <div className="shell booking-support__inner">
            <div>
              <span>Existing booking</span>
              <h2>Get help with an active test or appointment</h2>
            </div>
            <p>
              Keep your booking details ready. The latest status and
              order-specific support are available from the Testified app.
            </p>
            <Link className="button button--primary" href="/faq#support">
              View support options
              <span aria-hidden>→</span>
            </Link>
          </div>
        </section>

        <section className="section">
          <div className="shell">
            <div className="section-heading section-heading--compact">
              <div>
                <span className="kicker">Browse help</span>
                <h2>What do you need help with?</h2>
              </div>
              <p>
                Choose a topic to find step-by-step guidance and related
                policies.
              </p>
            </div>
            <div className="topic-grid">
              {helpTopics.map((topic) => (
                <Link className="topic-card" href={topic.href} key={topic.title}>
                  <span className="topic-card__label">{topic.label}</span>
                  <h3>{topic.title}</h3>
                  <p>{topic.description}</p>
                  <span className="topic-card__link">
                    View articles <span aria-hidden>→</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--muted">
          <div className="shell support-columns">
            <div className="popular-articles">
              <div className="section-heading section-heading--stacked">
                <span className="kicker">Popular articles</span>
                <h2>Frequently visited guidance</h2>
              </div>
              <div className="article-link-list">
                {popularArticles.map(([title, href]) => (
                  <Link href={href} key={title}>
                    <span>{title}</span>
                    <span aria-hidden>→</span>
                  </Link>
                ))}
              </div>
            </div>

            <aside className="booking-panel">
              <span className="kicker kicker--light">Booking support</span>
              <h2>Start with the booking, not a new request.</h2>
              <p>
                For an active order, first check Bookings in the app. This
                avoids duplicate payments or appointments.
              </p>
              <div className="booking-action-list">
                {bookingActions.map(([title, description, href]) => (
                  <Link href={href} key={title}>
                    <strong>{title}</strong>
                    <span>{description}</span>
                  </Link>
                ))}
              </div>
            </aside>
          </div>
        </section>

        <section className="section">
          <div className="shell process-section">
            <div className="section-heading section-heading--stacked">
              <span className="kicker">How booking works</span>
              <h2>A clear path from request to report</h2>
              <p>
                The same core checkpoints apply whether you choose tests
                yourself or begin with a prescription.
              </p>
            </div>
            <ol className="process-list">
              <li>
                <span>1</span>
                <div>
                  <strong>Choose or upload</strong>
                  <p>Select known tests or upload a clear prescription.</p>
                </div>
              </li>
              <li>
                <span>2</span>
                <div>
                  <strong>Review details</strong>
                  <p>Check tests, price, address, service mode, and slot.</p>
                </div>
              </li>
              <li>
                <span>3</span>
                <div>
                  <strong>Confirm booking</strong>
                  <p>Complete secure payment and wait for verification.</p>
                </div>
              </li>
              <li>
                <span>4</span>
                <div>
                  <strong>Track progress</strong>
                  <p>Follow collection, lab processing, and report updates.</p>
                </div>
              </li>
            </ol>
            <Link className="text-link" href="/how-it-works">
              Read the complete process <span aria-hidden>→</span>
            </Link>
          </div>
        </section>

        <section className="section section--policy">
          <div className="shell policy-strip">
            <div>
              <span className="kicker">Policies and safety</span>
              <h2>Know the terms before you book</h2>
            </div>
            <nav aria-label="Policy links">
              <Link href="/terms">Terms of service</Link>
              <Link href="/privacy">Privacy policy</Link>
              <Link href="/refunds">Refund policy</Link>
            </nav>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
