import { ArticleLayout } from "../components/ArticleLayout";
import {
  Callout,
  DefinitionGrid,
  StepList,
} from "../components/ContentBlocks";

export const metadata = {
  title: "Test Booking Guide",
  description:
    "How to select tests, upload a prescription, choose a slot, pay securely, and track a Testified booking.",
};

export default function BookingPage() {
  return (
    <ArticleLayout
      eyebrow="BOOKING GUIDE"
      title="Book the right way for you."
      description="Choose tests directly when you know what you need, or upload a prescription and approve the mapped test list before booking."
      toc={[
        { href: "#choose-tests", label: "Choose tests" },
        { href: "#prescription", label: "Upload prescription" },
        { href: "#home-collection", label: "Home collection" },
        { href: "#lab-visit", label: "Lab visit" },
        { href: "#payment", label: "Payment" },
        { href: "#track", label: "Track a booking" },
      ]}
    >
      <section id="choose-tests">
        <span className="section-number">01</span>
        <h2>Choose tests directly</h2>
        <p className="article-lead">
          Use this path when you know the test names. Testified lets you build
          one booking with compatible tests and review the details before
          paying.
        </p>
        <StepList
          steps={[
            {
              title: "Open Choose a lab test",
              text: "Search or browse the test catalogue, then open a test to check its details and preparation guidance.",
            },
            {
              title: "Select compatible tests",
              text: "You can select up to 30 tests in one booking. Home-collection and lab-visit tests must be booked separately.",
            },
            {
              title: "Review the booking",
              text: "Confirm the selected tests, total price, service mode, and any test-specific instructions.",
            },
            {
              title: "Choose an appointment",
              text: "Select an available collection slot or lab-appointment slot. Add a saved or new address for home collection.",
            },
            {
              title: "Continue to payment",
              text: "Secure payment verifies and confirms the booking. You can safely retry if the payment is not completed.",
            },
          ]}
        />
        <Callout title="Some prices need confirmation">
          If a test cannot show a confirmed price, the app may ask you to use
          prescription booking so the team can review it first.
        </Callout>
      </section>

      <section id="prescription">
        <span className="section-number">02</span>
        <h2>Upload a prescription</h2>
        <p>
          This path is designed for a doctor-written prescription. The selected
          photo is shown to you first—it is not uploaded immediately.
        </p>
        <div className="media-callout">
          <img src="/images/booking-calendar.png" alt="" />
          <div>
            <span>WHAT HAPPENS NEXT</span>
            <h3>You approve before anything is booked.</h3>
            <p>
              The medical review team maps the prescribed tests. You then check
              every test, the price, and the appointment before payment.
            </p>
          </div>
        </div>
        <StepList
          steps={[
            {
              title: "Take or select a clear photo",
              text: "Use the camera or gallery. Keep the full prescription visible, in focus, and free from glare.",
            },
            {
              title: "Preview before upload",
              text: "Check that names and instructions are readable, then tap the separate upload button below the preview.",
            },
            {
              title: "Follow the Processing card",
              text: "After upload, the app takes you to Bookings. Your prescription appears there while the team reviews it.",
            },
            {
              title: "Review mapped tests",
              text: "Open the booking when the test list is ready. Approve only the tests you want to continue with.",
            },
            {
              title: "Choose slot and pay",
              text: "Confirm the collection or lab appointment, check the total, and complete secure payment.",
            },
          ]}
        />
      </section>

      <section id="home-collection">
        <span className="section-number">03</span>
        <h2>Home collection</h2>
        <div className="article-image-row">
          <div>
            <p>
              Home collection is offered only for tests and locations where it
              is supported. The app checks the service mode while you select
              tests.
            </p>
            <ul className="article-checks">
              <li>Add or select the collection address</li>
              <li>Choose an available date and time slot</li>
              <li>Review any fasting or preparation instructions</li>
              <li>Follow the agent assignment and on-the-way updates</li>
            </ul>
          </div>
          <img src="/images/home-collection.png" alt="" />
        </div>
      </section>

      <section id="lab-visit">
        <span className="section-number">04</span>
        <h2>Lab-visit tests</h2>
        <p>
          Some tests and scans require a partner-lab visit. Select an available
          lab-appointment date and time in the booking flow. Testified support
          confirms the available lab and shares the visit instructions.
        </p>
        <Callout title="Keep lab visits in a separate booking" tone="green">
          If your selection contains both home-collection and lab-visit tests,
          split them into two bookings so each can have the correct appointment
          and fulfillment path.
        </Callout>
      </section>

      <section id="payment">
        <span className="section-number">05</span>
        <h2>Payment and confirmation</h2>
        <DefinitionGrid
          items={[
            {
              title: "Supported checkout",
              text: "The secure payment screen can offer UPI, cards, netbanking, or an enabled wallet.",
            },
            {
              title: "When it confirms",
              text: "The booking confirms only after the payment is verified against the saved booking.",
            },
            {
              title: "If payment closes",
              text: "The booking remains unconfirmed. Reopen it from Bookings and safely try payment again.",
            },
            {
              title: "If payment is processing",
              text: "Do not pay a second time immediately. Check Bookings again after the provider finishes confirmation.",
            },
          ]}
        />
      </section>

      <section id="track">
        <span className="section-number">06</span>
        <h2>Track a booking</h2>
        <p>
          Open <strong>Bookings</strong>, select the order, and use its timeline
          for the current step. A typical home-collection booking can show:
        </p>
        <div className="status-flow status-flow--wide">
          {[
            "Scheduled",
            "Agent assigned",
            "On the way",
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
        <Callout title="Status wording can differ by booking type">
          Prescription review, direct booking, home collection, and lab visits
          have slightly different early stages. The order details page is the
          source of truth for your booking.
        </Callout>
      </section>
    </ArticleLayout>
  );
}
