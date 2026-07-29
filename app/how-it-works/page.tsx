import Link from "next/link";
import { ArticleLayout } from "../components/ArticleLayout";
import {
  Callout,
  DefinitionGrid,
  StepList,
} from "../components/ContentBlocks";

export const metadata = {
  title: "How Testified Works",
  description:
    "A clear overview of choosing tests, prescription review, booking, sample collection, lab testing, and reports.",
};

export default function HowItWorksPage() {
  return (
    <ArticleLayout
      eyebrow="HOW IT WORKS"
      title="Your test journey, made clear."
      description="Testified connects your test request, appointment, verified service team, diagnostic lab, payment, and status updates in one guided flow."
      toc={[
        { href: "#overview", label: "At a glance" },
        { href: "#two-ways", label: "Two ways to begin" },
        { href: "#journey", label: "The complete journey" },
        { href: "#updates", label: "Status updates" },
        { href: "#control", label: "What you control" },
      ]}
    >
      <section id="overview">
        <span className="section-number">01</span>
        <h2>At a glance</h2>
        <p className="article-lead">
          Start with the test names you know, or simply upload the
          prescription you received. Testified helps turn that request into a
          confirmed diagnostic booking, keeps you informed during collection
          and testing, and lets you follow the report journey.
        </p>
        <DefinitionGrid
          items={[
            {
              title: "For a known test",
              text: "Search the catalogue, select compatible tests, review the price, and choose an appointment.",
            },
            {
              title: "For a prescription",
              text: "Upload a clear photo and wait for the mapped test list. Nothing is booked until you review it.",
            },
            {
              title: "For every booking",
              text: "Confirm the service mode and slot, pay securely, then track progress from Bookings.",
            },
            {
              title: "For your privacy",
              text: "Prescription files are kept private and made available only through controlled access.",
            },
          ]}
        />
      </section>

      <section id="two-ways">
        <span className="section-number">02</span>
        <h2>Two ways to begin</h2>
        <div className="route-comparison">
          <div className="route-card route-card--blue">
            <span>OPTION A</span>
            <h3>Choose tests yourself</h3>
            <p>
              Best when you already know the test names. Search, compare
              details, and add compatible tests to one booking.
            </p>
            <Link href="/booking#choose-tests">Direct booking guide →</Link>
          </div>
          <div className="route-card route-card--coral">
            <span>OPTION B</span>
            <h3>Upload a prescription</h3>
            <p>
              Best when a doctor has written the tests. The medical review team
              maps them for you to approve.
            </p>
            <Link href="/booking#prescription">Prescription guide →</Link>
          </div>
        </div>
        <Callout title="Home collection and lab visits stay separate">
          Tests that require a lab visit cannot be combined with home-collection
          tests in the same booking. The app will guide you to create separate
          bookings when needed.
        </Callout>
      </section>

      <section id="journey">
        <span className="section-number">03</span>
        <h2>The complete journey</h2>
        <StepList
          steps={[
            {
              title: "Tell us what you need",
              text: "Select one or more tests, or preview and upload a clear prescription image.",
            },
            {
              title: "Review the service details",
              text: "Check test names, preparation notes, service mode, price, address, and appointment slot.",
            },
            {
              title: "Confirm with secure payment",
              text: "Your booking confirms after payment is successfully verified. Closing or cancelling payment does not confirm it.",
            },
            {
              title: "A verified agent accepts the booking",
              text: "For scheduled fulfillment, an available verified agent is assigned after confirmation. You do not need to find one yourself.",
            },
            {
              title: "Collection or lab visit happens",
              text: "For home collection, the agent travels to your address. For lab visits, follow the confirmed appointment instructions.",
            },
            {
              title: "The lab processes the sample",
              text: "Your booking timeline shows when the sample reaches the lab, moves into processing, and the report becomes ready.",
            },
            {
              title: "Receive your report update",
              text: "The app notifies you as the report becomes ready and as the final delivery step is completed.",
            },
          ]}
        />
      </section>

      <section id="updates">
        <span className="section-number">04</span>
        <h2>How updates appear</h2>
        <p>
          Open <strong>Bookings</strong> and select an order to see the latest
          stage. Wording can vary slightly by booking type, but the core
          sequence is consistent.
        </p>
        <div className="status-flow" aria-label="Typical booking status flow">
          {[
            "Confirmed",
            "Agent assigned",
            "Collected",
            "At lab",
            "Processing",
            "Report ready",
          ].map((status, index) => (
            <div key={status}>
              <span>{index + 1}</span>
              <strong>{status}</strong>
            </div>
          ))}
        </div>
      </section>

      <section id="control">
        <span className="section-number">05</span>
        <h2>What stays in your control</h2>
        <ul className="article-checks">
          <li>Which suggested or mapped tests you approve</li>
          <li>The available appointment slot you select</li>
          <li>Your home-collection address, when that mode is supported</li>
          <li>Whether to continue to payment and confirm the booking</li>
          <li>When to contact support about a cancellation or service issue</li>
        </ul>
        <Callout title="Testified is not an emergency service" tone="coral">
          The app supports diagnostic bookings and related coordination. For a
          medical emergency or urgent clinical advice, contact local emergency
          services or a qualified healthcare professional.
        </Callout>
      </section>
    </ArticleLayout>
  );
}
