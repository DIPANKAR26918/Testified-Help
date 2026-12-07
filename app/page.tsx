import Link from "next/link";
import { HelpSearch } from "./components/HelpSearch";
import { SiteShell } from "./components/SiteShell";

const browseCards = [
  {
    number: "01",
    title: "Book a test",
    description:
      "See how to choose tests, review appointment details, and confirm a booking.",
    href: "/booking#choose-tests",
    link: "Booking guide",
  },
  {
    number: "02",
    title: "Use a prescription",
    description:
      "Learn how to upload a prescription and review the suggested tests.",
    href: "/booking#prescription",
    link: "Prescription guide",
  },
  {
    number: "03",
    title: "Arrange a collection",
    description:
      "Find out how home collection and appointment slots work.",
    href: "/booking#home-collection",
    link: "Collection details",
  },
  {
    number: "04",
    title: "Visit a partner lab",
    description:
      "Understand lab visits, partner facilities, and booking updates.",
    href: "/agents-labs#partner-labs",
    link: "Lab visit guide",
  },
];

const popularLinks = [
  ["How do I track a booking?", "/booking#track"],
  ["When is my booking confirmed?", "/booking#payment"],
  ["How do payments and refunds work?", "/refunds"],
  ["Who can see my prescription?", "/privacy#share"],
];

export default function Home() {
  return (
    <SiteShell>
      <main>
        <section className="browse-hero">
          <div className="shell browse-hero__inner">
            <div className="browse-hero__copy">
              <span className="kicker">The Testified guide</span>
              <h1>Health testing, made easier.</h1>
              <p>
                Explore how Testified helps you arrange diagnostic tests,
                choose a collection option, and follow your booking from the
                app.
              </p>
              <div className="browse-hero__actions">
                <Link className="button button--primary" href="/how-it-works">
                  See how it works <span aria-hidden>→</span>
                </Link>
                <Link className="text-link" href="/faq">
                  Browse common questions
                </Link>
              </div>
            </div>
            <div className="browse-hero__guide" aria-label="Booking overview">
              <div className="browse-hero__guide-heading">
                <span>YOUR BOOKING</span>
                <span>4 simple steps</span>
              </div>
              <ol>
                <li>
                  <span>1</span>
                  <div>
                    <strong>Choose or upload</strong>
                    <small>Select tests or add a prescription.</small>
                  </div>
                </li>
                <li>
                  <span>2</span>
                  <div>
                    <strong>Review your details</strong>
                    <small>Check the tests, price, and appointment.</small>
                  </div>
                </li>
                <li>
                  <span>3</span>
                  <div>
                    <strong>Confirm your booking</strong>
                    <small>Complete payment in the app.</small>
                  </div>
                </li>
                <li>
                  <span>4</span>
                  <div>
                    <strong>Follow your updates</strong>
                    <small>See progress and report status in Bookings.</small>
                  </div>
                </li>
              </ol>
            </div>
          </div>
        </section>

        <section className="browse-search" aria-label="Search help">
          <div className="shell browse-search__inner">
            <div>
              <span className="kicker">Find an answer</span>
              <h2>What would you like to know?</h2>
            </div>
            <div className="browse-search__control">
              <HelpSearch />
            </div>
          </div>
        </section>

        <section className="section browse-section" id="browse">
          <div className="shell">
            <div className="section-heading section-heading--compact">
              <div>
                <span className="kicker">Browse by need</span>
                <h2>Explore Testified</h2>
              </div>
              <p>
                Straightforward guidance for each part of arranging a
                diagnostic test.
              </p>
            </div>
            <div className="browse-card-grid">
              {browseCards.map((card) => (
                <Link
                  className="browse-card"
                  href={card.href}
                  key={card.number}
                >
                  <span className="browse-card__number">{card.number}</span>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                  <span className="browse-card__link">
                    {card.link} <span aria-hidden>→</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--muted browse-popular">
          <div className="shell browse-popular__inner">
            <div>
              <span className="kicker">Popular guidance</span>
              <h2>Quick answers for your booking</h2>
              <p>
                Read about payments, reports, prescriptions, and what happens
                after you book.
              </p>
              <Link className="text-link" href="/faq">
                Visit the Help Center <span aria-hidden>→</span>
              </Link>
            </div>
            <nav className="browse-popular__links" aria-label="Popular topics">
              {popularLinks.map(([title, href]) => (
                <Link href={href} key={title}>
                  <span>{title}</span>
                  <span aria-hidden>→</span>
                </Link>
              ))}
            </nav>
          </div>
        </section>

        <section className="browse-support">
          <div className="shell browse-support__inner">
            <div>
              <span className="kicker">Already have a booking?</span>
              <h2>Get help with your order in the app.</h2>
            </div>
            <p>
              Open Testified and go to <strong>Profile → Help &amp; Support</strong>{" "}
              for assistance with a specific booking.
            </p>
            <Link className="button button--primary" href="/faq#support">
              Support options <span aria-hidden>→</span>
            </Link>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
