import { LegalDocumentLayout } from "../components/LegalDocumentLayout";

export const metadata = {
  title: "Terms of Service",
  description:
    "The terms governing Testified accounts, diagnostic bookings, prescription review, home collection, partner laboratories, payments, cancellations, and support.",
};

export default function TermsPage() {
  return (
    <LegalDocumentLayout
      title="Terms of Service"
      description="These terms govern access to and use of the Testified website, mobile application, diagnostic booking coordination, payment, and support services."
      note="Effective date: 27 December 2026"
      toc={[
        { href: "#agreement", label: "Agreement and scope" },
        { href: "#definitions", label: "Meaning of key terms" },
        { href: "#eligibility", label: "Eligibility and accounts" },
        { href: "#services", label: "Services and platform role" },
        { href: "#bookings", label: "Bookings and confirmation" },
        { href: "#prescriptions", label: "Prescriptions and test mapping" },
        { href: "#fulfilment", label: "Collection and laboratory services" },
        { href: "#payments", label: "Prices and payments" },
        { href: "#cancellations", label: "Cancellations and refunds" },
        { href: "#reports", label: "Reports and medical limitations" },
        { href: "#responsibilities", label: "Your responsibilities" },
        { href: "#privacy", label: "Privacy and personal information" },
        { href: "#providers", label: "Third-party providers" },
        { href: "#property", label: "Intellectual property" },
        { href: "#availability", label: "Availability and changes" },
        { href: "#termination", label: "Suspension and termination" },
        { href: "#liability", label: "Liability and legal rights" },
        { href: "#grievance", label: "Complaints and governing law" },
      ]}
    >
      <section id="agreement">
        <h2>1. Agreement and scope</h2>
        <p>
          These Terms of Service (“Terms”) apply when you access or use the
          Testified website, mobile application, account features, diagnostic
          booking services, prescription submission flow, payment facilities,
          booking updates, and support channels. References to “Testified”,
          “we”, “us”, or “our” mean the service operating under the Testified
          name. These Terms should be read together with the Privacy Policy and
          the Refund &amp; Cancellation Policy, which explain how information is
          handled and how cancellation and refund requests are dealt with.
        </p>
        <p>
          When the app or website asks you to accept these Terms, you must do so
          through the relevant affirmative action before using the feature or
          completing the booking. If you do not agree, do not proceed with the
          relevant transaction or submit another person’s information. Any
          consent required for personal data processing, medical services, or
          a particular patient must be obtained separately where applicable;
          acceptance of these Terms does not replace that consent.
        </p>
      </section>

      <section id="definitions">
        <h2>2. Meaning of key terms</h2>
        <p>
          “User” or “you” means the person accessing the app or website or
          arranging a booking. “Patient” means the person for whom a diagnostic
          test is requested, who may be the user or another person the user is
          authorised to represent. “Booking” means a request for one or more
          diagnostic tests and the related collection or laboratory service.
          “Prescription” means a medical document submitted to help prepare or
          review a proposed test list. “Collection agent” means the person
          assigned to collect a sample or perform a related collection task.
          “Partner laboratory” means a diagnostic facility involved in
          processing a sample or preparing a report. “Payment provider” means
          the payment service shown during checkout.
        </p>
      </section>

      <section id="eligibility">
        <h2>3. Eligibility and user accounts</h2>
        <p>
          You must be legally capable of entering into the relevant transaction
          and must provide accurate and current information when creating or
          using an account. If you arrange a booking for another patient, you
          are responsible for having the authority required to provide that
          person’s contact, identity, prescription, address, and health
          information and to make the booking on that person’s behalf. A
          parent or lawful guardian must act for a child in accordance with
          applicable law and any required consent safeguards.
        </p>
        <p>
          You are responsible for keeping your device, account access, OTPs,
          passwords, and other authentication methods secure. Do not share
          verification codes or permit another person to use your account
          without authority. You must tell Testified promptly if you suspect
          unauthorised access, inaccurate account activity, or a booking made
          without your permission. We may request reasonable verification
          before discussing an account, changing account information, or
          disclosing booking details.
        </p>
      </section>

      <section id="services">
        <h2>4. Services provided and Testified’s role</h2>
        <p>
          Testified provides a digital platform through which users can explore
          diagnostic tests, prepare direct or prescription-based bookings,
          select an available service mode, submit payment, follow booking
          updates, and access support and reports made available through the
          service. Depending on the location and the requested test, a booking
          may involve home sample collection or a visit to a partner
          laboratory. The tests, service mode, provider, appointment capacity,
          and availability may vary by location and operational conditions.
        </p>
        <p>
          Some parts of a diagnostic service may be performed by a partner
          laboratory, collection agent, or another service provider. The
          relevant provider is responsible for the professional or operational
          work assigned to it, including sample handling, laboratory
          processing, and preparation of its report, subject to applicable law
          and the arrangements for that service. Testified coordinates the
          digital booking journey and service updates but does not represent
          that every test is performed by Testified itself. The provider and
          service details available for a particular booking will govern the
          fulfilment arrangements for that booking.
        </p>
      </section>

      <section id="bookings">
        <h2>5. Bookings and confirmation</h2>
        <p>
          Before submitting a booking, you must review the patient details,
          selected tests, service mode, collection or laboratory location,
          appointment date and time, preparation instructions, displayed
          charges, and any other booking information shown in the app. Test
          catalogue entries, appointment availability, preparation guidance,
          and prices may change before a booking is accepted. A request,
          selection, or saved draft is not by itself a confirmed appointment.
        </p>
        <p>
          A paid booking is treated as confirmed only after the payment has
          been successfully verified and the app displays the corresponding
          confirmed booking status. If payment is pending or the app is still
          verifying it, do not make another payment immediately. Check the
          booking and payment state first, because a second attempt may create
          a duplicate transaction. If the app does not show a clear result,
          contact support with the booking or payment reference.
        </p>
      </section>

      <section id="prescriptions">
        <h2>6. Prescriptions and test mapping</h2>
        <p>
          You may submit a prescription to help Testified prepare or review a
          proposed list of diagnostic tests. Prescription review and test
          mapping are intended to assist the booking process; they do not
          create a diagnosis, change a prescription, authorise treatment, or
          replace the prescribing clinician. The proposed tests are not added
          to a paid booking merely because a prescription has been uploaded.
          You must review the proposed list, remove any test you do not wish to
          book where the app permits, and approve the final selection before
          proceeding.
        </p>
        <p>
          You are responsible for submitting a clear and genuine document and
          for having authority to upload it for the patient. If the prescription
          is incomplete, unclear, inconsistent, or requires clinical
          clarification, Testified may ask for more information or refer you
          to a qualified healthcare professional. You should not rely on
          prescription mapping as medical advice.
        </p>
      </section>

      <section id="fulfilment">
        <h2>7. Home collection and partner laboratory services</h2>
        <p>
          Home collection and laboratory visits depend on the selected tests,
          service area, partner capability, appointment capacity, and
          operational conditions. For home collection, you must provide a
          correct address and reasonable access at the confirmed appointment
          time, ensure the patient is available, and follow the preparation
          instructions communicated for the booking. For a laboratory visit,
          you must attend the confirmed facility and appointment and follow
          the instructions supplied for the test.
        </p>
        <p>
          Testified may assign or change a collection agent or partner
          laboratory where required by availability, coverage, test
          capability, safety, quality, or operational needs. Any material
          change to the booking will be communicated through the app or
          another available contact channel where reasonably possible. Sample
          quality, recollection, processing time, and report timing may depend
          on patient preparation, sample integrity, the test itself, and the
          laboratory workflow. A booking does not guarantee a particular
          collection person, instrument, or exact report delivery time unless
          expressly confirmed.
        </p>
      </section>

      <section id="payments">
        <h2>8. Prices, fees, and payments</h2>
        <p>
          The amount payable for a booking is the amount displayed for your
          selected tests, service mode, and appointment at checkout, together
          with any applicable tax, fee, or additional charge disclosed before
          you confirm payment. Promotions and discounts apply only as shown
          at the time of the transaction and are subject to their displayed
          conditions. You should check the final payable amount before
          authorising payment.
        </p>
        <p>
          Payments are processed by the payment provider presented in the app.
          Testified receives payment-status information and transaction
          references needed to verify the booking and manage support,
          reconciliation, refunds, or disputes. Do not disclose a UPI PIN,
          card PIN, banking password, or OTP to Testified or to anyone claiming
          to provide support. A transaction is not confirmed merely because
          your bank app shows an attempt; the payment status must be verified
          and reflected in the booking.
        </p>
      </section>

      <section id="cancellations">
        <h2>9. Cancellations and refunds</h2>
        <p>
          The app currently permits a user to cancel a confirmed test booking
          through the in-app cancellation control only before a collection
          agent has been assigned to that booking. When an eligible
          pre-assignment cancellation is accepted by the app, the app
          automatically initiates a full refund of the amount paid for the
          cancelled booking to the original payment source, subject to the
          payment having been captured and the transaction being verified.
          The payment provider and receiving bank control the time taken for
          the credit to appear.
        </p>
        <p>
          Once an agent has been assigned, the in-app self-cancellation option
          is not available. If you need to raise a refund request for another
          reason, including a service problem, a payment issue, or an
          exceptional circumstance, open <strong>Profile → Help &amp;
          Support</strong> in the app and send an email to the support address
          provided there. Such requests are reviewed against the booking,
          payment, service and supporting information, the published Refund
          &amp; Cancellation Policy, and applicable law. Sending a request does
          not by itself cancel a booking or guarantee that a refund will be
          approved. Full details are set out in the{" "}
          <a href="/refunds">Refund &amp; Cancellation Policy</a>.
        </p>
      </section>

      <section id="reports">
        <h2>10. Diagnostic reports and medical limitations</h2>
        <p>
          Diagnostic reports are prepared by the laboratory or authorised
          provider responsible for the relevant test. Report availability and
          delivery time may depend on the test, sample condition, processing
          requirements, quality checks, and the laboratory’s workflow. The
          latest status displayed in the app is the current service update
          available to you. If a report appears incomplete, incorrect, or
          unavailable, contact support and identify the relevant booking.
        </p>
        <p>
          Testified is a diagnostic booking and coordination service, not an
          emergency-care provider and not a substitute for a doctor,
          diagnostic professional, or other qualified healthcare practitioner.
          A test result must be interpreted in the context of the patient’s
          history and clinical condition. Contact a qualified clinician for
          diagnosis, treatment, medication decisions, or interpretation of
          results. For urgent symptoms or emergencies, seek immediate medical
          attention rather than relying on the app or website.
        </p>
      </section>

      <section id="responsibilities">
        <h2>11. Your responsibilities and prohibited use</h2>
        <p>
          You must provide accurate identity, patient, contact, prescription,
          address, and payment information; review the booking before
          authorising it; follow the preparation and appointment instructions;
          and use the service only for lawful purposes. You must have the
          necessary authority before submitting another person’s personal or
          medical information. You must treat collection agents, laboratory
          personnel, and support staff respectfully and provide a safe and
          reasonable environment for a scheduled service.
        </p>
        <p>
          You must not submit false prescriptions, impersonate another person,
          make fraudulent payment or refund claims, interfere with the
          platform’s security, attempt to access another user’s information,
          disrupt the service, upload malicious content, harass service
          personnel, or use Testified for an unlawful or harmful purpose. We
          may investigate suspected misuse and take proportionate action
          permitted by law, including restricting access where necessary to
          protect users, staff, providers, or the service.
        </p>
      </section>

      <section id="privacy">
        <h2>12. Privacy and personal information</h2>
        <p>
          Testified handles account, patient, prescription, booking, address,
          payment, device, and support information in accordance with the
          <a href="/privacy">Privacy Policy</a> and applicable law. That policy
          explains what information may be collected, why it is used, when it
          may be shared with assigned agents, partner laboratories, payment
          providers, or technology providers, how it is safeguarded, and how
          you can submit a privacy request. You should read it before
          submitting personal or medical information.
        </p>
      </section>

      <section id="providers">
        <h2>13. Third-party providers and services</h2>
        <p>
          The app and website may rely on third-party services for
          authentication, hosting, database and file storage, payment
          processing, push notifications, website analytics, communications,
          and diagnostic fulfilment. A provider may have its own terms,
          privacy policy, service limitations, and support process. Your use
          of a payment checkout, laboratory service, or other third-party
          feature may also be subject to the terms applicable to that provider.
          Testified remains responsible for the obligations that applicable
          law places on it and does not use this clause to remove consumer
          rights.
        </p>
      </section>

      <section id="property">
        <h2>14. Intellectual property</h2>
        <p>
          Unless a page or feature states otherwise, the Testified name,
          branding, website and app design, software, text, illustrations,
          graphics, and other materials made available by Testified are
          protected by applicable intellectual-property laws. You may use
          them only as needed for ordinary personal use of the service. You
          must not copy, modify, republish, sell, reverse engineer, or
          commercially exploit protected materials or software except where
          permitted by law or with the relevant rights-holder’s written
          permission.
        </p>
        <p>
          You retain rights you have in information and documents you submit,
          subject to the limited permissions necessary for Testified and its
          service providers to process that information to provide the
          requested service, protect the platform, and meet legal obligations.
          The handling of personal and medical information is explained in
          the Privacy Policy.
        </p>
      </section>

      <section id="availability">
        <h2>15. Availability, maintenance, and service changes</h2>
        <p>
          We work to keep the app and website available, but uninterrupted
          access cannot be guaranteed. Access may be affected by network
          outages, device limitations, payment-provider interruptions,
          laboratory operations, security events, maintenance, or circumstances
          outside reasonable control. We may update, suspend, or change a
          feature where reasonably necessary for security, legal compliance,
          operational reliability, or service improvement. Where a change
          materially affects a confirmed booking, we will provide relevant
          information or support as required by law.
        </p>
      </section>

      <section id="termination">
        <h2>16. Account restriction and termination</h2>
        <p>
          We may temporarily restrict or suspend access where reasonably
          necessary to investigate suspected fraud, protect an account or
          medical information, address a security risk, comply with law, or
          respond to a serious or repeated breach of these Terms. Where
          appropriate and legally permitted, we will explain the reason and
          provide a way to contact support. You may stop using the service or
          request account deletion through the account controls made available
          in the app.
        </p>
        <p>
          Closing or deleting an account does not automatically cancel an
          existing booking or erase every record immediately. Pending
          transactions, refund requests, reports, medical-service records,
          payment records, and information that must be retained by law may
          continue to be processed or stored for the period permitted or
          required by law. The Privacy Policy explains retention and deletion
          requests.
        </p>
      </section>

      <section id="liability">
        <h2>17. Liability and non-excludable rights</h2>
        <p>
          To the extent permitted by applicable law, Testified is not
          responsible for a delay or failure caused by inaccurate information
          supplied by a user, failure to follow test-preparation or appointment
          instructions, device or network problems outside its reasonable
          control, payment-provider or laboratory interruptions, or events
          beyond reasonable control. This wording does not remove
          responsibility for obligations that applicable law places on
          Testified, or for a remedy that a consumer is legally entitled to
          receive.
        </p>
        <p>
          Nothing in these Terms excludes, restricts, or waives any consumer
          protection, statutory remedy, liability, or other right that cannot
          lawfully be excluded or limited. If any part of these Terms is found
          unenforceable, the remaining provisions continue to apply to the
          extent permitted by law.
        </p>
      </section>

      <section id="grievance">
        <h2>18. Complaints, governing law, and updates</h2>
        <p>
          For booking, payment, service, or account concerns, open
          <strong>Profile → Help &amp; Support</strong> in the Testified app and
          send an email to the support address provided there. Include the
          relevant booking or payment reference and a clear description of the
          issue. Do not include an OTP, UPI PIN, card PIN, password, or full
          card details. Where the Consumer Protection (E-Commerce) Rules, 2020
          apply, the designated grievance officer must acknowledge a consumer
          complaint within forty-eight hours and redress the complaint within one
          month from receipt. The grievance officer’s name, designation, and
          contact details, together with the legal operator’s required business
          contact information, must be displayed through official Testified
          channels.
        </p>
        <p>
          These Terms are governed by the laws of India, subject to applicable
          consumer protections and the jurisdiction of competent forums.
          Nothing here prevents you from approaching a consumer commission,
          regulator, or other authority where the law permits. We may update
          these Terms to reflect changes in services, law, or operations. The
          latest version and effective date will be published on this page;
          material changes will be notified where required by law.
        </p>
      </section>
    </LegalDocumentLayout>
  );
}
