import { ArticleLayout } from "../components/ArticleLayout";
import { Callout } from "../components/ContentBlocks";

export const metadata = {
  title: "Terms of Service",
  description:
    "Terms governing use of Testified diagnostic booking, prescription review, payment, agent, and partner-lab coordination services.",
};

export default function TermsPage() {
  return (
    <ArticleLayout
      eyebrow="TERMS OF SERVICE"
      title="Terms for using Testified."
      description="These terms explain the rules that apply when you create an account, request diagnostic services, upload a prescription, make a payment, or use Testified support."
      note="Effective date: 29 July 2026"
      toc={[
        { href: "#service", label: "The service" },
        { href: "#account", label: "Your account" },
        { href: "#bookings", label: "Bookings" },
        { href: "#providers", label: "Agents & labs" },
        { href: "#payments", label: "Payments" },
        { href: "#medical", label: "Medical limits" },
        { href: "#conduct", label: "Acceptable use" },
        { href: "#liability", label: "Liability" },
        { href: "#changes", label: "Changes & contact" },
      ]}
    >
      <section id="service">
        <span className="section-number">01</span>
        <h2>About the service</h2>
        <p>
          Testified provides a digital service for discovering diagnostic
          tests, submitting prescriptions for test mapping, scheduling home
          collection or lab visits, making payments, coordinating eligible
          service personnel and partner labs, and following order updates.
          Availability depends on location, test type, partner capability,
          appointment capacity, and operational conditions.
        </p>
        <p>
          By using Testified, you agree to these Terms, the Privacy Policy, and
          the Refund Policy. If you do not agree, do not place a booking or
          upload medical information.
        </p>
      </section>

      <section id="account">
        <span className="section-number">02</span>
        <h2>Your account and information</h2>
        <ul className="policy-list">
          <li>Provide accurate identity, age, contact, and patient details.</li>
          <li>Keep your login method, device, and verification codes secure.</li>
          <li>
            Review the collection address, appointment, tests, and patient
            details before confirming.
          </li>
          <li>
            Tell support promptly if you believe your account or booking was
            used without permission.
          </li>
        </ul>
        <p>
          You are responsible for bookings placed through your authenticated
          account unless you report unauthorized access without unreasonable
          delay.
        </p>
      </section>

      <section id="bookings">
        <span className="section-number">03</span>
        <h2>Bookings and prescriptions</h2>
        <p>
          Catalogue information, availability, preparation instructions,
          appointment slots, and prices may change before payment. Your booking
          is confirmed only when the app shows a successful verified payment
          and confirmed status.
        </p>
        <p>
          Prescription mapping helps turn a submitted image into a proposed
          test list. You must review the mapped tests before approval. It does
          not replace the prescriber, create a diagnosis, or authorize
          Testified to add tests you did not approve.
        </p>
        <Callout title="Check preparation instructions">
          A test result can be affected by fasting, timing, medication, sample
          quality, or other clinical factors. Follow the instructions shown for
          your booking and ask a qualified clinician if anything is unclear.
        </Callout>
      </section>

      <section id="providers">
        <span className="section-number">04</span>
        <h2>Agents and partner labs</h2>
        <p>
          Testified may coordinate independent or partner service providers to
          fulfill a booking. The assigned agent or facility can change when
          required by availability, service area, test capability, safety, or
          quality needs. You agree to treat service personnel respectfully and
          provide safe, reasonable access for a scheduled home collection.
        </p>
        <p>
          A booking request does not guarantee a particular agent, facility,
          instrument, or exact completion time. If a material change affects
          the service, Testified will update the booking where reasonably
          possible.
        </p>
      </section>

      <section id="payments">
        <span className="section-number">05</span>
        <h2>Payments, cancellations, and refunds</h2>
        <p>
          Payments are handled through the checkout provider shown in the app.
          Do not close the app or submit a second payment while verification is
          still processing. Discounts apply only as displayed and have no
          separate cash value.
        </p>
        <p>
          Cancellation and refund eligibility depends on the booking stage,
          partner costs already incurred, and whether collection or testing has
          begun. The current rules are set out in the{" "}
          <a href="/refunds">Refund Policy</a>.
        </p>
      </section>

      <section id="medical">
        <span className="section-number">06</span>
        <h2>Medical and emergency limitations</h2>
        <p>
          Testified is a diagnostic coordination platform, not an emergency
          service and not a substitute for a doctor. Test results must be
          interpreted in the appropriate clinical context. Seek qualified
          medical advice for symptoms, diagnosis, treatment, or changes to
          medication.
        </p>
      </section>

      <section id="conduct">
        <span className="section-number">07</span>
        <h2>Acceptable use</h2>
        <p>You must not:</p>
        <ul className="policy-list">
          <li>Upload another person’s medical data without authority</li>
          <li>Submit false prescriptions, identities, addresses, or payments</li>
          <li>Harass agents, support staff, or partner-lab personnel</li>
          <li>
            Interfere with app security, reverse engineer protected systems, or
            attempt unauthorized data access
          </li>
          <li>Use the service for unlawful, fraudulent, or harmful activity</li>
        </ul>
      </section>

      <section id="liability">
        <span className="section-number">08</span>
        <h2>Service limits and liability</h2>
        <p>
          To the extent permitted by applicable law, Testified is not
          responsible for losses caused by inaccurate information you provide,
          failure to follow preparation guidance, device or network failure,
          events beyond reasonable control, or medical decisions made without
          qualified advice.
        </p>
        <p>
          Nothing in these Terms excludes a right or remedy that cannot legally
          be excluded, including applicable consumer protections.
        </p>
      </section>

      <section id="changes">
        <span className="section-number">09</span>
        <h2>Changes, suspension, and contact</h2>
        <p>
          Testified may update these Terms when services, law, or operational
          requirements change. The revised effective date will appear on this
          page. Access can be limited or suspended when reasonably necessary
          for security, legal compliance, misuse prevention, or service
          maintenance.
        </p>
        <p>
          For questions or booking-specific concerns, use{" "}
          <strong>Profile → Help & Support</strong> in the Testified app.
        </p>
      </section>
    </ArticleLayout>
  );
}
