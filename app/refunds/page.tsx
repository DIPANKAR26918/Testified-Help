import { LegalDocumentLayout } from "../components/LegalDocumentLayout";

export const metadata = {
  title: "Refund & Cancellation Policy",
  description:
    "How Testified handles in-app cancellations before agent assignment, automatic refunds, exceptional refund requests, and payment issues.",
};

export default function RefundsPage() {
  return (
    <LegalDocumentLayout
      title="Refund & Cancellation Policy"
      description="This policy explains when a Testified booking can be cancelled in the app, how the automatic refund works before agent assignment, and how to request a review for other refund concerns."
      note="Effective date: 27 December 2026"
      toc={[
        { href: "#scope", label: "Policy overview" },
        { href: "#in-app", label: "In-app cancellation before assignment" },
        { href: "#refund-credit", label: "How the automatic refund is credited" },
        { href: "#other-requests", label: "Other refund requests" },
        { href: "#payment-issues", label: "Failed and duplicate payments" },
        { href: "#review", label: "How requests are reviewed" },
        { href: "#support", label: "How to contact support" },
        { href: "#rights", label: "Your legal rights" },
      ]}
    >
      <section id="scope">
        <h2>1. Policy overview</h2>
        <p>
          This policy applies to paid diagnostic test bookings made through
          the Testified app. It explains the cancellation control currently
          available in the app, the refund process connected to an accepted
          cancellation, and the route for asking Testified to review another
          payment or service concern. The booking stage matters because the
          collection agent may already have been assigned and arrangements may
          have begun.
        </p>
        <p>
          A refund is made only against an amount actually received or captured
          for the relevant booking. A payment attempt that was not captured
          does not create a paid amount to refund. All requests are considered
          subject to the booking record, payment-provider confirmation, this
          policy, and applicable consumer-protection law.
        </p>
      </section>

      <section id="in-app">
        <h2>2. Cancelling a booking in the app before agent assignment</h2>
        <p>
          The Testified app permits a user to cancel a confirmed test booking
          through the in-app cancellation option only while no collection
          agent has been assigned to that booking. If the cancellation option
          is available, review the booking shown in the app and confirm that
          you intend to cancel it. The cancellation is effective when the app
          accepts the request and displays the updated cancellation status.
        </p>
        <p>
          When an eligible cancellation is accepted before agent assignment,
          Testified automatically initiates a full refund of the amount paid
          for the cancelled booking to the original payment source. You do
          not need to send a separate email merely to obtain the refund
          associated with an accepted in-app pre-assignment cancellation.
          Check the booking and payment status in the app after cancellation.
          If the app does not confirm that the booking was cancelled or the
          refund was initiated, contact support rather than submitting the
          same cancellation repeatedly.
        </p>
      </section>

      <section id="refund-credit">
        <h2>3. How the automatic refund is credited</h2>
        <p>
          After an accepted eligible cancellation, the refund is routed through
          the payment provider to the original payment method or source, in
          accordance with the provider's processing rules. The app may show a
          cancellation or refund status as the payment process progresses.
          Initiating a refund does not mean that the credit will appear in
          your bank or payment application immediately.
        </p>
        <p>
          The time required for the amount to appear in your account depends
          on the payment method, payment network, payment provider, and
          receiving bank. Testified cannot control the bank's posting time.
          If the expected credit does not appear, contact Help &amp; Support
          with the booking ID and payment reference so the transaction can be
          checked. A refund cannot exceed the amount actually captured for
          the cancelled booking, except where applicable law requires
          otherwise.
        </p>
      </section>

      <section id="other-requests">
        <h2>4. Refund requests for other reasons or after agent assignment</h2>
        <p>
          Once a collection agent has been assigned, the in-app self-cancellation
          option is no longer available. If you believe you are entitled to a
          refund for another reason, do not assume that the booking has been
          cancelled. Open <strong>Profile → Help &amp; Support</strong> in the
          Testified app and send an email to the support address provided
          there. Explain why you are requesting a refund and identify the
          affected booking. Testified will review the request against the
          booking and payment history, the stage of fulfilment, information
          from the relevant service provider, any supporting evidence, and
          applicable law.
        </p>
        <p>
          Other refund requests may relate to a service that Testified or a
          partner provider could not deliver, a test that became unavailable
          without an acceptable alternative, a material service failure, an
          incorrect or duplicate charge, a payment captured without a valid
          booking, or another exceptional circumstance. A request is not
          automatically approved merely because it is submitted. The review
          may result in a full refund, a partial refund where appropriate and
          legally permitted, another suitable service remedy, or an explanation
          that the evidence and applicable terms do not support a refund.
        </p>
        <p>
          Where sample collection or laboratory work has already taken place,
          the review will consider what service was performed, what amount
          was charged, the reason for the complaint, the quality or
          completion information available, and any remedy required by law.
          A valid diagnostic result that differs from what a user hoped or
          expected is not, by itself, proof that the service was defective.
          This does not prevent a user from raising a genuine concern about
          sample handling, report accuracy, incomplete service, or another
          matter that may require investigation.
        </p>
      </section>

      <section id="payment-issues">
        <h2>5. Failed, pending, unmatched, or duplicate payments</h2>
        <p>
          If checkout closes, fails, or remains pending, check the booking
          status in the app and the transaction status with your bank or
          payment provider before trying again. A temporary authorisation or
          debit shown by a bank does not always mean that Testified received
          a completed payment. If the app is still verifying a payment, avoid
          making another payment until the first attempt has been checked.
        </p>
        <p>
          If a payment was captured but no valid booking was created, or if
          the same booking was charged more than once, contact Help &amp;
          Support by email from the contact address provided in the app.
          Include the booking reference, transaction reference, date, amount,
          and relevant bank or payment-provider confirmation. Once the
          captured or duplicate transaction is verified, Testified will
          arrange the appropriate reversal or refund through the payment
          provider, subject to applicable law and provider processing.
        </p>
      </section>

      <section id="review">
        <h2>6. Information needed to review a refund request</h2>
        <p>
          To help us investigate, include the booking ID, the phone number or
          email associated with the Testified account, the date and amount of
          payment, the transaction or payment reference if available, and a
          clear explanation of what happened and what outcome you are
          requesting. For a service concern, provide relevant appointment,
          collection, laboratory, or report details. Attach only documents
          that are relevant to the request and avoid sending unrelated
          medical information.
        </p>
        <p>
          Testified may contact you for clarification or ask the relevant
          payment provider, assigned agent, or partner laboratory to confirm
          details needed for the review. Never include an OTP, UPI PIN, card
          PIN, internet-banking password, or full card credentials in an
          email or support conversation. We will communicate the review
          outcome through the contact channel associated with the request or
          account.
        </p>
      </section>

      <section id="support">
        <h2>7. How to contact Help &amp; Support</h2>
        <p>
          For a refund request that is not generated automatically by an
          accepted in-app cancellation before agent assignment, use the
          Testified app's <strong>Profile → Help &amp; Support</strong> option
          and send an email to the support address shown there. This is the
          support route for exceptional refund requests, payment disputes,
          duplicate charges, and service-related concerns. Sending an email
          starts a review; it does not itself cancel a booking or promise a
          particular refund outcome.
        </p>
        <p>
          Where the Consumer Protection (E-Commerce) Rules, 2020 apply,
          the designated grievance officer must acknowledge a consumer
          complaint within forty-eight hours and redress the complaint within one
          month from receipt. Keep the support response and payment reference
          so you can follow up on the same request without sending duplicate
          claims. The grievance officer's name, designation, and contact
          details must be made clearly available through official Testified
          channels.
        </p>
      </section>

      <section id="rights">
        <h2>8. Consumer rights and applicable law</h2>
        <p>
          This policy does not take away any right or remedy available to a
          consumer under applicable Indian law. Where a service is deficient,
          misrepresented, not supplied as agreed, or otherwise gives rise to
          a legal remedy, the user's rights will be assessed under the law
          that applies to the transaction. Nothing in this policy permits
          Testified or a service provider to exclude a refund, replacement,
          compensation, or other remedy that cannot lawfully be excluded.
        </p>
        <p>
          The policy may be updated when the app's cancellation or payment
          flow, service arrangements, payment-provider process, or applicable
          law changes. The current version and effective date will be
          published on this page. Please review this page when you place a
          booking or submit a refund request.
        </p>
      </section>
    </LegalDocumentLayout>
  );
}
