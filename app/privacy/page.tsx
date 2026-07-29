import { ArticleLayout } from "../components/ArticleLayout";
import { Callout, DefinitionGrid } from "../components/ContentBlocks";

export const metadata = {
  title: "Privacy Policy",
  description:
    "How Testified collects, uses, protects, and shares account, booking, prescription, payment, and diagnostic service information.",
};

export default function PrivacyPage() {
  return (
    <ArticleLayout
      eyebrow="PRIVACY POLICY"
      title="Your medical information deserves care."
      description="This policy explains what Testified collects, why it is used, who receives it, and the safeguards applied to prescription and booking data."
      note="Effective date: 29 July 2026"
      toc={[
        { href: "#collect", label: "What we collect" },
        { href: "#use", label: "How we use it" },
        { href: "#share", label: "Who receives it" },
        { href: "#security", label: "Security" },
        { href: "#retention", label: "Retention" },
        { href: "#choices", label: "Your choices" },
        { href: "#contact", label: "Contact" },
      ]}
    >
      <section id="collect">
        <span className="section-number">01</span>
        <h2>Information we collect</h2>
        <DefinitionGrid
          items={[
            {
              title: "Account information",
              text: "Name, phone number or email, authentication identifiers, age, gender, and profile details you provide.",
            },
            {
              title: "Medical booking information",
              text: "Prescription images, selected or mapped tests, preparation details, order history, sample and report statuses.",
            },
            {
              title: "Fulfillment information",
              text: "Collection address, appointment slot, service mode, assigned agent, partner-lab, and order timeline.",
            },
            {
              title: "Payment information",
              text: "Amount, payment status, provider references, and refund records. Testified does not need your card PIN or UPI PIN.",
            },
            {
              title: "Device & support information",
              text: "Notification token, app and device diagnostics, support messages, and information needed to investigate an issue.",
            },
            {
              title: "Usage information",
              text: "App events and security logs used to operate, protect, and improve the service.",
            },
          ]}
        />
      </section>

      <section id="use">
        <span className="section-number">02</span>
        <h2>How we use information</h2>
        <ul className="policy-list">
          <li>Create and secure your account</li>
          <li>Prepare, confirm, fulfill, and track diagnostic bookings</li>
          <li>Map prescription content into a test list for your approval</li>
          <li>Coordinate agents, partner labs, appointments, and reports</li>
          <li>Start and verify payments, cancellations, and refunds</li>
          <li>Send booking and security notifications</li>
          <li>Respond to support, safety, fraud, and quality concerns</li>
          <li>Comply with legal and regulatory responsibilities</li>
        </ul>
      </section>

      <section id="share">
        <span className="section-number">03</span>
        <h2>Who may receive information</h2>
        <p>
          Information is shared only as needed to operate the service or as
          permitted by law. Recipients can include:
        </p>
        <ul className="policy-list">
          <li>
            Assigned agents and authorized service personnel for the specific
            order
          </li>
          <li>Partner labs that process or report the selected tests</li>
          <li>
            Payment providers for checkout, verification, dispute, and refund
            processing
          </li>
          <li>
            Technology providers that support secure hosting, storage,
            authentication, notifications, or service monitoring
          </li>
          <li>
            Authorities or professional advisers where disclosure is required
            by law or necessary to protect rights and safety
          </li>
        </ul>
        <Callout title="We do not sell prescription data">
          Medical booking and prescription information is used to provide,
          secure, and support Testified services—not sold as an advertising
          audience.
        </Callout>
      </section>

      <section id="security">
        <span className="section-number">04</span>
        <h2>How prescription data is protected</h2>
        <p>
          Testified uses access controls designed for private medical files.
          Prescription images are stored in a private storage area, and access
          links are time-limited. Authorized agents receive access only in
          connection with assigned orders, and that access can be removed when
          an assignment changes.
        </p>
        <p>
          No system can guarantee absolute security. Keep your account and
          device secure, and report suspicious access through in-app support.
        </p>
      </section>

      <section id="retention">
        <span className="section-number">05</span>
        <h2>Retention</h2>
        <p>
          Information is retained for as long as reasonably needed to provide
          the service, maintain booking and payment records, support reports,
          resolve disputes, prevent fraud, and meet legal obligations. Different
          records can have different retention periods.
        </p>
      </section>

      <section id="choices">
        <span className="section-number">06</span>
        <h2>Your choices and rights</h2>
        <p>
          Subject to applicable law, you may request access, correction,
          deletion, or restriction relating to your personal information. Some
          booking, payment, or medical service records may need to be retained
          even after an account request.
        </p>
        <p>
          You can control app notification permission through your device.
          Transactional booking updates may still appear inside the app.
        </p>
      </section>

      <section id="contact">
        <span className="section-number">07</span>
        <h2>Questions or privacy requests</h2>
        <p>
          Use <strong>Profile → Help & Support</strong> in the Testified app.
          Explain that your request concerns privacy and provide enough account
          information for Testified to verify that the request is yours. Never
          include a payment PIN, OTP, or password.
        </p>
      </section>
    </ArticleLayout>
  );
}
