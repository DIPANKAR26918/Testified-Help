import Link from "next/link";
import { SiteShell } from "./components/SiteShell";

const bookingPaths = [
  {
    number: "01",
    title: "Choose your tests",
    description:
      "Search the test catalogue, review the details, and select the tests you need.",
    href: "/booking#choose-tests",
    link: "Explore direct booking",
  },
  {
    number: "02",
    title: "Start with a prescription",
    description:
      "Upload a prescription for review, then check the suggested test list before moving ahead.",
    href: "/booking#prescription",
    link: "Explore prescription booking",
  },
];

const journey = [
  ["01", "Choose or upload", "Select tests yourself or submit a prescription."],
  ["02", "Review your booking", "Check the test list, service option, price and slot."],
  ["03", "Confirm securely", "Complete the payment shown in the app."],
  ["04", "Follow progress", "See booking updates and report status in one place."],
];

export default function Home() {
  return (
    <SiteShell>
      <main>
        <section className="marketing-hero">
          <div className="shell marketing-hero__grid">
            <div className="marketing-hero__copy">
              <span className="eyebrow">A CLEARER WAY TO BOOK DIAGNOSTIC TESTS</span>
              <h1>Healthcare testing, with a simpler journey.</h1>
              <p>
                Testified brings test selection, prescription-led booking,
                appointment details and progress updates together in one
                straightforward app experience.
              </p>
              <div className="marketing-hero__actions">
                <Link className="button button--primary" href="/how-it-works">
                  See how Testified works <span aria-hidden="true">→</span>
                </Link>
                <Link className="text-link" href="/about">
                  About Testified
                </Link>
              </div>
              <p className="marketing-hero__footnote">
                Service availability and appointment options depend on your
                location and the tests selected.
              </p>
            </div>

            <div className="journey-panel" aria-label="The Testified booking journey">
              <div className="journey-panel__top">
                <span>THE TESTIFIED JOURNEY</span>
                <span>01 — 04</span>
              </div>
              <div className="journey-panel__headline">
                <strong>From request to report</strong>
                <span>One connected booking experience</span>
              </div>
              <ol>
                {journey.map(([number, title, description]) => (
                  <li key={number}>
                    <span className="journey-panel__number">{number}</span>
                    <div>
                      <strong>{title}</strong>
                      <p>{description}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <Link href="/how-it-works" className="journey-panel__link">
                View the full process <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="marketing-intro" id="product">
          <div className="shell marketing-intro__grid">
            <div>
              <span className="eyebrow">THE TESTIFIED APP</span>
              <h2>Everything starts with a clearer booking.</h2>
            </div>
            <p>
              Whether you already know the tests you need or have a doctor's
              prescription, Testified guides you through the booking details
              and keeps the next steps visible.
            </p>
          </div>
        </section>

        <section className="marketing-section marketing-section--soft">
          <div className="shell">
            <div className="section-heading section-heading--compact">
              <div>
                <span className="eyebrow">TWO WAYS TO BEGIN</span>
                <h2>Start with what you have.</h2>
              </div>
              <p>
                Choose the booking route that matches your situation. Review
                the details before confirming.
              </p>
            </div>
            <div className="path-grid">
              {bookingPaths.map((path) => (
                <Link className="path-item" href={path.href} key={path.number}>
                  <span className="path-item__number">{path.number}</span>
                  <div>
                    <h3>{path.title}</h3>
                    <p>{path.description}</p>
                    <span className="path-item__link">
                      {path.link} <span aria-hidden="true">→</span>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="marketing-section">
          <div className="shell">
            <div className="section-heading section-heading--compact">
              <div>
                <span className="eyebrow">HOW IT WORKS</span>
                <h2>A more understandable process.</h2>
              </div>
              <Link className="text-link" href="/how-it-works">
                See the full journey <span aria-hidden="true">→</span>
              </Link>
            </div>
            <ol className="journey-steps">
              {journey.map(([number, title, description]) => (
                <li key={number}>
                  <span>{number}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="service-band">
          <div className="shell service-band__grid">
            <div>
              <span className="eyebrow">SERVICE OPTIONS</span>
              <h2>Choose an available way to complete your test.</h2>
              <p>
                Depending on the test and your service area, a booking may
                support home sample collection or a visit to a partner lab.
              </p>
            </div>
            <div className="service-list">
              <Link href="/booking#home-collection">
                <span>01</span>
                <div>
                  <strong>Home sample collection</strong>
                  <small>Choose an available collection address and slot.</small>
                </div>
                <span aria-hidden="true">→</span>
              </Link>
              <Link href="/agents-labs#partner-labs">
                <span>02</span>
                <div>
                  <strong>Partner lab visit</strong>
                  <small>Review the confirmed facility and appointment details.</small>
                </div>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="marketing-section tracking-section">
          <div className="shell tracking-section__grid">
            <div>
              <span className="eyebrow">BOOKING VISIBILITY</span>
              <h2>Know what stage your booking has reached.</h2>
              <p>
                Follow the updates shown for your booking—from confirmation
                and service coordination through sample processing and report
                availability.
              </p>
              <Link className="text-link" href="/booking#track">
                How tracking works <span aria-hidden="true">→</span>
              </Link>
            </div>
            <div className="tracking-list">
              {[
                ["Booking confirmed", "Your payment and booking status are verified."],
                ["Collection or lab visit", "Follow the service updates attached to your order."],
                ["Report update", "Check the report status from your booking details."],
              ].map(([title, description], index) => (
                <div key={title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <strong>{title}</strong>
                    <p>{description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="company-band" id="company">
          <div className="shell company-band__inner">
            <div>
              <span className="eyebrow">ABOUT TESTIFIED</span>
              <h2>Built to make diagnostic bookings easier to understand.</h2>
            </div>
            <div>
              <p>
                Testified is a digital platform for arranging diagnostic
                bookings and following service updates. It helps coordinate
                the process; it does not replace medical advice or emergency
                care.
              </p>
              <Link className="text-link" href="/about">
                Learn about us <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="closing-cta">
          <div className="shell closing-cta__inner">
            <div>
              <span className="eyebrow">GET TO KNOW TESTIFIED</span>
              <h2>See how the app fits your testing journey.</h2>
            </div>
            <Link className="button button--primary" href="/how-it-works">
              Explore how it works <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
