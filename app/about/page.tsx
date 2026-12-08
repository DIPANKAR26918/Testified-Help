import Link from "next/link";
import { SiteShell } from "../components/SiteShell";

const principles = [
  ["Clarity", "Present the test, appointment and booking information people need to review."],
  ["Control", "Let people review mapped tests and booking details before they proceed."],
  ["Visibility", "Keep service progress and report updates accessible from the booking."],
];

export const metadata = {
  title: "About Testified",
  description:
    "Learn about Testified, a digital platform for arranging diagnostic test bookings and following service updates.",
};

export default function AboutPage() {
  return (
    <SiteShell>
      <main>
        <section className="subpage-hero">
          <div className="shell subpage-hero__inner">
            <div>
              <span className="eyebrow">ABOUT TESTIFIED</span>
              <h1>Making diagnostic bookings easier to understand.</h1>
              <p>
                Testified is a digital platform designed to bring test
                selection, prescription-led booking and service updates into
                one connected experience.
              </p>
            </div>
            <div className="subpage-hero__aside">
              <span>OUR PURPOSE</span>
              <strong>Clear information. A more considered booking journey.</strong>
            </div>
          </div>
        </section>
        <section className="marketing-section">
          <div className="shell narrative-grid">
            <div>
              <span className="eyebrow">WHAT WE DO</span>
              <h2>One place to arrange and follow a diagnostic booking.</h2>
            </div>
            <div>
              <p>
                People may begin with a test name or with a prescription from
                a doctor. Testified helps organise the request, present the
                booking details for review, and show updates as the service
                progresses.
              </p>
              <p>
                Availability, appointment choices and fulfilment options
                depend on location, test requirements and partner capacity.
              </p>
            </div>
          </div>
        </section>
        <section className="marketing-section marketing-section--soft">
          <div className="shell">
            <div className="section-heading section-heading--compact">
              <div>
                <span className="eyebrow">OUR APPROACH</span>
                <h2>Designed around clarity and control.</h2>
              </div>
              <p>
                The app should make the next step understandable without
                obscuring the details that matter.
              </p>
            </div>
            <div className="principle-list">
              {principles.map(([title, description], index) => (
                <div key={title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="company-band">
          <div className="shell company-band__inner">
            <div>
              <span className="eyebrow">IMPORTANT TO KNOW</span>
              <h2>Testified coordinates diagnostic services. It is not a medical provider.</h2>
            </div>
            <div>
              <p>
                Testified does not provide a diagnosis, replace a qualified
                healthcare professional or provide emergency care. For
                clinical advice, consult a qualified clinician.
              </p>
              <Link href="/privacy" className="text-link">Read our Privacy Policy →</Link>
            </div>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
