import { ArticleLayout } from "../components/ArticleLayout";
import { Callout, DefinitionGrid } from "../components/ContentBlocks";

export const metadata = {
  title: "Refund & Cancellation Policy",
  description:
    "How Testified handles cancellations, failed or duplicate payments, partial refunds, and service-quality reviews.",
};

export default function RefundsPage() {
  return (
    <ArticleLayout
      eyebrow="REFUND & CANCELLATION POLICY"
      title="Fair outcomes for changed plans and payment issues."
      description="Refund eligibility depends on whether payment was captured, the stage of the booking, and whether collection, a lab visit, or testing has already begun."
      note="Effective date: 29 July 2026"
      toc={[
        { href: "#summary", label: "Quick summary" },
        { href: "#eligible", label: "Usually eligible" },
        { href: "#partial", label: "Partial review" },
        { href: "#not-eligible", label: "Usually not eligible" },
        { href: "#payments", label: "Payment issues" },
        { href: "#process", label: "Refund process" },
        { href: "#request", label: "Request help" },
      ]}
    >
      <section id="summary">
        <span className="section-number">01</span>
        <h2>Quick summary</h2>
        <DefinitionGrid
          items={[
            {
              title: "Checkout cancelled",
              text: "The booking is not confirmed. If no payment was captured, there is no booking amount to refund.",
            },
            {
              title: "Before fulfillment starts",
              text: "A captured payment is generally eligible for full review when the booking is cancelled before provider costs are incurred.",
            },
            {
              title: "After dispatch or appointment preparation",
              text: "A partial refund may apply after deducting reasonable costs already committed to fulfill the booking.",
            },
            {
              title: "After collection or testing",
              text: "Completed diagnostic work is generally non-refundable unless a verified service or quality issue justifies a remedy.",
            },
          ]}
        />
        <Callout title="The app shows the final payment state">
          A refund can appear as <strong>Partial refund</strong> or{" "}
          <strong>Payment refunded</strong> in Order Details after Razorpay
          processes the approved amount.
        </Callout>
      </section>

      <section id="eligible">
        <span className="section-number">02</span>
        <h2>Situations usually eligible for a full refund</h2>
        <ul className="policy-list">
          <li>
            Testified or the confirmed service provider cannot fulfill the
            booked test
          </li>
          <li>
            A paid booking is cancelled before an agent is dispatched, a lab
            slot is consumed, or other non-recoverable fulfillment cost arises
          </li>
          <li>
            A test becomes unavailable and no acceptable replacement is
            approved by you
          </li>
          <li>A verified duplicate payment was captured for the same booking</li>
          <li>
            Testified confirms that payment was captured but no valid booking
            was created
          </li>
        </ul>
      </section>

      <section id="partial">
        <span className="section-number">03</span>
        <h2>Situations reviewed for a partial refund</h2>
        <p>
          A partial refund may be appropriate when part of the service was
          delivered or costs were already incurred, for example:
        </p>
        <ul className="policy-list">
          <li>An agent had already been dispatched to the confirmed address</li>
          <li>A reserved lab appointment or special preparation was used</li>
          <li>Only some tests in a paid booking could be completed</li>
          <li>
            A quality review supports compensation for an affected part of the
            booking
          </li>
        </ul>
      </section>

      <section id="not-eligible">
        <span className="section-number">04</span>
        <h2>Situations usually not eligible</h2>
        <ul className="policy-list">
          <li>
            The sample was collected and testing was completed as ordered
          </li>
          <li>
            The customer was unavailable at the confirmed time or supplied an
            incorrect address
          </li>
          <li>
            Test preparation instructions were not followed and a repeat is
            required for that reason
          </li>
          <li>
            A lab visit was missed after the appointment and facility details
            were confirmed
          </li>
          <li>
            The concern is only that a valid result was different from an
            expected clinical outcome
          </li>
        </ul>
        <Callout title="Clinical results are not a performance guarantee" tone="coral">
          A diagnostic result can confirm, exclude, or differ from an
          expectation. Refund review concerns service fulfillment and quality,
          not whether the result matches a hoped-for outcome.
        </Callout>
      </section>

      <section id="payments">
        <span className="section-number">05</span>
        <h2>Failed, pending, or duplicate payments</h2>
        <p>
          If checkout fails or closes, first check the payment state in
          Bookings and your bank account. A temporary bank authorization is not
          always a completed payment. If the app says payment is being
          confirmed, wait before trying again.
        </p>
        <p>
          When a duplicate or unmatched captured payment is verified, Testified
          will coordinate reversal or refund through the payment provider.
        </p>
      </section>

      <section id="process">
        <span className="section-number">06</span>
        <h2>How an approved refund is processed</h2>
        <ol className="policy-steps">
          <li>
            <strong>Review:</strong> Testified checks the booking, payment, and
            fulfillment records.
          </li>
          <li>
            <strong>Decision:</strong> Support confirms whether the approved
            outcome is full, partial, repeat service, or no refund.
          </li>
          <li>
            <strong>Provider processing:</strong> The refund is sent through
            Razorpay to the original payment source.
          </li>
          <li>
            <strong>Bank completion:</strong> The final credit timing depends on
            the payment method, provider, and receiving bank.
          </li>
        </ol>
        <p>
          Coupons, promotional discounts, or waived amounts are not separately
          refundable as cash. Refunds are limited to the amount actually
          captured for the affected service.
        </p>
      </section>

      <section id="request">
        <span className="section-number">07</span>
        <h2>Request cancellation or refund help</h2>
        <p>
          Open <strong>Profile → Help & Support</strong> in the Testified app
          and identify the booking. Briefly explain the reason and include any
          relevant payment or service evidence. Do not share your UPI PIN, card
          PIN, password, or OTP.
        </p>
      </section>
    </ArticleLayout>
  );
}
