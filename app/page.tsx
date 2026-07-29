import Link from "next/link";
import { HelpSearch } from "./components/HelpSearch";
import { SiteShell } from "./components/SiteShell";

const helpCards = [
  {
    eyebrow: "START HERE",
    title: "How Testified works",
    description:
      "Understand the full journey from choosing a test to receiving your report.",
    href: "/how-it-works",
    number: "01",
  },
  {
    eyebrow: "BOOK A TEST",
    title: "Tests, slots & payment",
    description:
      "Choose tests yourself or upload a prescription, then review and confirm.",
    href: "/booking",
    number: "02",
  },
  {
    eyebrow: "YOUR CARE TEAM",
    title: "Agents & partner labs",
    description:
      "See how verified agents are assigned and how a suitable lab is confirmed.",
    href: "/agents-labs",
    number: "03",
  },
  {
    eyebrow: "QUICK ANSWERS",
    title: "FAQs & troubleshooting",
    description:
      "Get answers about payments, statuses, appointments, reports, and privacy.",
    href: "/faq",
    number: "04",
  },
];

const stages = [
  ["Choose", "Select tests or upload a prescription"],
  ["Review", "Confirm tests, price, address, and slot"],
  ["Book", "Pay securely to confirm your booking"],
  ["Track", "Follow collection, testing, and report updates"],
];

export default function Home() {
  return (
    <SiteShell>
      <main>
        <section className="home-hero">
          <div className="home-hero__glow home-hero__glow--one" />
          <div className="home-hero__glow home-hero__glow--two" />
          <div className="shell home-hero__grid">
            <div className="home-hero__content">
              <div className="eyebrow-pill">
                <span className="eyebrow-pill__dot" />
                TESTIFIED HELP CENTER
              </div>
              <h1>
                Answers for every step
                <span> of your test.</span>
              </h1>
              <p>
                Simple guidance for booking, prescription upload, home
                collection, partner labs, payments, and reports.
              </p>
              <HelpSearch />
              <div className="hero-quick-links" aria-label="Popular help topics">
                <span>Popular:</span>
                <Link href="/booking#prescription">Upload prescription</Link>
                <Link href="/booking#track">Track booking</Link>
                <Link href="/refunds">Refunds</Link>
              </div>
            </div>

            <div className="journey-card" aria-label="Example booking journey">
              <div className="journey-card__top">
                <div>
                  <span className="mini-label">YOUR TEST JOURNEY</span>
                  <strong>Clear updates. No guesswork.</strong>
                </div>
                <span className="secure-chip">PRIVATE</span>
              </div>
              <div className="journey-list">
                <div className="journey-item journey-item--done">
                  <span className="journey-dot">✓</span>
                  <div>
                    <strong>Booking confirmed</strong>
                    <small>Tests and appointment saved</small>
                  </div>
                  <span className="journey-time">09:40</span>
                </div>
                <div className="journey-line" />
                <div className="journey-item journey-item--active">
                  <span className="journey-dot">2</span>
                  <div>
                    <strong>Agent assigned</strong>
                    <small>A verified agent accepted</small>
                  </div>
                  <span className="live-chip">LIVE</span>
                </div>
                <div className="journey-line journey-line--muted" />
                <div className="journey-item">
                  <span className="journey-dot">3</span>
                  <div>
                    <strong>Sample collection</strong>
                    <small>Updates appear in Bookings</small>
                  </div>
                </div>
              </div>
              <div className="journey-note">
                <span className="journey-note__icon">i</span>
                You stay in control—review every mapped test before payment.
              </div>
            </div>
          </div>
        </section>

        <section className="section section--lifted">
          <div className="shell">
            <div className="section-heading">
              <div>
                <span className="kicker">BROWSE HELP</span>
                <h2>What do you need help with?</h2>
              </div>
              <p>
                Follow a complete guide or jump straight to one part of your
                booking.
              </p>
            </div>
            <div className="help-card-grid">
              {helpCards.map((card) => (
                <Link className="help-card" href={card.href} key={card.title}>
                  <span className="help-card__number">{card.number}</span>
                  <span className="help-card__eyebrow">{card.eyebrow}</span>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                  <span className="text-link">
                    Read guide <span aria-hidden>→</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--ivory">
          <div className="shell">
            <div className="path-card">
              <div className="path-card__intro">
                <span className="kicker kicker--light">THE SIMPLE PATH</span>
                <h2>From request to report</h2>
                <p>
                  Whether you know the test or only have a prescription, the
                  app leads you through the same clear checkpoints.
                </p>
                <Link className="button button--coral" href="/how-it-works">
                  See the full journey
                </Link>
              </div>
              <ol className="stage-list">
                {stages.map(([title, description], index) => (
                  <li key={title}>
                    <span className="stage-list__number">{index + 1}</span>
                    <div>
                      <strong>{title}</strong>
                      <p>{description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="shell feature-split">
            <div className="feature-split__visual">
              <img
                src="/images/booking-calendar.png"
                alt=""
                className="feature-image"
              />
              <div className="floating-proof">
                <span>✓</span>
                <div>
                  <strong>Review before you pay</strong>
                  <small>Tests, price, slot & address</small>
                </div>
              </div>
            </div>
            <div className="feature-split__content">
              <span className="kicker">PRESCRIPTION BOOKING</span>
              <h2>Upload once. Approve every detail.</h2>
              <p className="lead">
                Take or select a clear prescription photo. You preview it
                before upload, then the medical review team maps the tests for
                your approval.
              </p>
              <ul className="clean-checks">
                <li>
                  <span>01</span>
                  Preview the prescription before sending
                </li>
                <li>
                  <span>02</span>
                  Review each mapped test and the final price
                </li>
                <li>
                  <span>03</span>
                  Choose a collection or lab-appointment slot
                </li>
              </ul>
              <Link className="button button--navy" href="/booking#prescription">
                Learn prescription booking
              </Link>
            </div>
          </div>
        </section>

        <section className="section section--soft-blue">
          <div className="shell faq-preview">
            <div className="faq-preview__intro">
              <span className="kicker">GOOD TO KNOW</span>
              <h2>Quick answers</h2>
              <p>
                The details people most often want before placing a booking.
              </p>
              <Link className="text-link text-link--large" href="/faq">
                View all FAQs <span aria-hidden>→</span>
              </Link>
            </div>
            <div className="faq-stack">
              <details>
                <summary>Can I choose my collection agent?</summary>
                <p>
                  Agent selection is handled by Testified. A verified agent
                  accepts your confirmed, scheduled booking based on service
                  availability.
                </p>
              </details>
              <details>
                <summary>How is a partner lab chosen?</summary>
                <p>
                  The available lab is confirmed using test capability,
                  location, appointment availability, and the required service
                  mode. Visit instructions are shared with you.
                </p>
              </details>
              <details>
                <summary>When is my booking confirmed?</summary>
                <p>
                  Your selected tests and appointment are saved first. The
                  booking confirms after secure payment is successfully
                  verified.
                </p>
              </details>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
