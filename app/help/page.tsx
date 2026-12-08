import Link from "next/link";
import { HelpSearch } from "../components/HelpSearch";
import { SiteShell } from "../components/SiteShell";

const topics = [
  ["01", "Booking a test", "Choosing tests, checking details and confirming a booking.", "/booking"],
  ["02", "Prescription booking", "Uploading a prescription and reviewing suggested tests.", "/booking#prescription"],
  ["03", "Collection and lab visits", "Understanding service options, agents and partner labs.", "/agents-labs"],
  ["04", "Payments and refunds", "Payment confirmation, cancellations and refund guidance.", "/refunds"],
];

export default function HelpHome() {
  return (
    <SiteShell variant="help">
      <main className="help-home">
        <section className="help-home__hero">
          <div className="shell help-home__hero-inner">
            <span className="eyebrow">TESTIFIED SUPPORT</span>
            <h1>How can we help?</h1>
            <p>
              Find practical information about bookings, prescriptions,
              collection, payments and reports.
            </p>
            <HelpSearch />
          </div>
        </section>
        <section className="marketing-section">
          <div className="shell">
            <div className="section-heading section-heading--compact">
              <div>
                <span className="eyebrow">HELP TOPICS</span>
                <h2>Browse by subject.</h2>
              </div>
            </div>
            <div className="help-topic-list">
              {topics.map(([number, title, description, href]) => (
                <Link href={href} key={number}>
                  <span>{number}</span>
                  <div><strong>{title}</strong><p>{description}</p></div>
                  <span aria-hidden="true">→</span>
                </Link>
              ))}
            </div>
            <div className="help-home__footer">
              <div>
                <h2>Need an answer about a specific booking?</h2>
                <p>Open Testified and use Profile → Help &amp; Support.</p>
              </div>
              <Link href="/faq#support" className="text-link">Support information →</Link>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
