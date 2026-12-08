import Link from "next/link";
import { SiteShell } from "../components/SiteShell";

const steps = [
  ["01", "Choose or upload", "Select tests from the catalogue or upload a prescription for review."],
  ["02", "Review the details", "Check the proposed tests, service option, price, address and available slot."],
  ["03", "Confirm the booking", "Complete the payment through the checkout shown in the app."],
  ["04", "Follow the updates", "Track the service progress and report status from your booking."],
];

export const metadata = {
  title: "How Testified Works",
  description:
    "Understand how to choose tests, submit a prescription, confirm a diagnostic booking and follow service updates with Testified.",
};

export default function HowItWorksPage() {
  return (
    <SiteShell>
      <main>
        <section className="subpage-hero">
          <div className="shell subpage-hero__inner">
            <div>
              <span className="eyebrow">HOW IT WORKS</span>
              <h1>A guided journey, from test request to report update.</h1>
              <p>
                Testified brings the key steps of a diagnostic booking into
                one app experience, with details available for review along
                the way.
              </p>
            </div>
            <div className="subpage-hero__aside">
              <span>START WHERE YOU ARE</span>
              <strong>Know the test? Choose it. Have a prescription? Start there.</strong>
            </div>
          </div>
        </section>

        <section className="marketing-section">
          <div className="shell">
            <div className="section-heading section-heading--compact">
              <div>
                <span className="eyebrow">THE BOOKING FLOW</span>
                <h2>Four clear stages.</h2>
              </div>
              <p>Review the information at each stage before you move ahead.</p>
            </div>
            <ol className="journey-steps journey-steps--large">
              {steps.map(([number, title, description]) => (
                <li key={number}>
                  <span>{number}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="marketing-section marketing-section--soft">
          <div className="shell">
            <div className="section-heading section-heading--compact">
              <div>
                <span className="eyebrow">CHOOSE YOUR STARTING POINT</span>
                <h2>Two ways to begin.</h2>
              </div>
            </div>
            <div className="path-grid">
              <Link className="path-item" href="/booking#choose-tests">
                <span className="path-item__number">A</span>
                <div>
                  <h3>Choose tests yourself</h3>
                  <p>Search the catalogue, review the details and select compatible tests.</p>
                  <span className="path-item__link">Direct booking guide →</span>
                </div>
              </Link>
              <Link className="path-item" href="/booking#prescription">
                <span className="path-item__number">B</span>
                <div>
                  <h3>Upload a prescription</h3>
                  <p>Submit a clear image, review the mapped test list and approve what you need.</p>
                  <span className="path-item__link">Prescription booking guide →</span>
                </div>
              </Link>
            </div>
          </div>
        </section>

        <section className="service-band">
          <div className="shell service-band__grid">
            <div>
              <span className="eyebrow">SERVICE FULFILMENT</span>
              <h2>Home collection or partner lab visit.</h2>
              <p>
                The available route depends on the test, service area and
                appointment capacity. Tests requiring different fulfilment
                paths may need separate bookings.
              </p>
            </div>
            <div className="service-list">
              <Link href="/booking#home-collection">
                <span>01</span>
                <div><strong>Home sample collection</strong><small>See how address and collection slots work.</small></div>
                <span aria-hidden="true">→</span>
              </Link>
              <Link href="/agents-labs#partner-labs">
                <span>02</span>
                <div><strong>Partner lab visit</strong><small>Understand how a suitable facility is confirmed.</small></div>
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
