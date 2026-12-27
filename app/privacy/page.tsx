import { LegalDocumentLayout } from "../components/LegalDocumentLayout";

export const metadata = {
  title: "Privacy Policy",
  description:
    "How Testified collects, uses, stores, and shares personal, booking, prescription, payment, and diagnostic-service information.",
};

export default function PrivacyPage() {
  return (
    <LegalDocumentLayout
      title="Privacy Policy"
      description="This policy explains how Testified handles personal information when you use the mobile app, website, diagnostic booking services, and support channels."
      note="Effective date: 27 December 2026"
      toc={[
        { href: "#scope", label: "Scope and responsibility" },
        { href: "#information", label: "Information we collect" },
        { href: "#use", label: "How we use information" },
        { href: "#medical", label: "Medical and prescription information" },
        { href: "#sharing", label: "When information is shared" },
        { href: "#providers", label: "Service providers and transfers" },
        { href: "#security", label: "Security safeguards" },
        { href: "#retention", label: "Data retention" },
        { href: "#rights", label: "Your choices and rights" },
        { href: "#children", label: "Children’s information" },
        { href: "#website", label: "Website analytics and cookies" },
        { href: "#complaints", label: "Privacy requests and complaints" },
        { href: "#changes", label: "Changes to this policy" },
      ]}
    >
      <section id="scope">
        <h2>1. Scope and responsibility</h2>
        <p>
          This Privacy Policy applies to the Testified mobile application, the
          Testified website, and the diagnostic booking, prescription submission,
          appointment coordination, payment, report-access, and support services
          made available through them. In this policy, “Testified”, “we”, “us”,
          and “our” refer to the service operating under the Testified name. The
          policy describes the information handled in connection with those
          services; a laboratory, payment provider, hosting provider, or other
          third party may separately handle information under its own legal
          responsibilities and privacy notices.
        </p>
        <p>
          By creating an account, submitting information, or placing a booking,
          you acknowledge that you have been given access to this policy. Where
          applicable law requires consent for a particular collection or use,
          Testified will seek that consent through an appropriate affirmative
          action. This policy does not replace any separate consent or
          authorisation required for a particular patient, test, or service.
        </p>
      </section>

      <section id="information">
        <h2>2. Information we collect</h2>
        <p>
          When you create or use an account, we may collect your name, phone
          number, email address, authentication identifiers, age, gender, and
          other profile details that you choose to provide. We use these details
          to identify the account, communicate with you, protect access, and
          associate bookings and reports with the correct user or patient.
        </p>
        <p>
          When you search for or book a diagnostic service, we may collect the
          tests you select, the patient details supplied for the booking, your
          prescription image or other documents, the proposed and approved test
          list, preparation information, appointment preferences, collection
          address, selected service mode, booking status, assigned collection
          personnel or partner laboratory, and the history of updates relating
          to the booking. If you upload or receive a medical report through the
          service, the report and information needed to make it available to
          you may also be processed.
        </p>
        <p>
          Payment-related information may include the amount payable, payment
          status, transaction or order reference, payment-provider response,
          refund status, and records needed to investigate a failed, disputed,
          or duplicate payment. Payments are handled through the payment
          provider presented at checkout. Testified does not ask you to disclose
          your UPI PIN, card PIN, banking password, or one-time password to our
          support staff, and you must never send those credentials to us.
        </p>
        <p>
          To operate the app and website, we may process device and technical
          information such as app version, operating system, browser
          information, network or diagnostic logs, notification token, crash
          information, and security events. We may also receive information you
          include in support messages, refund requests, feedback, or other
          communications. We collect location or address information when you
          enter it, save it, or permit a relevant device feature to provide it
          for a booking.
        </p>
      </section>

      <section id="use">
        <h2>3. How we use information</h2>
        <p>
          We use account and contact information to create and maintain your
          account, authenticate you, verify account-related requests, provide
          customer support, and send service communications. We use booking,
          patient, prescription, address, and appointment information to prepare
          a booking, show the tests and charges for your review, arrange the
          selected service, coordinate eligible collection personnel and
          partner laboratories, track fulfilment, and make reports and booking
          updates available through the app.
        </p>
        <p>
          We use payment and transaction information to initiate and verify
          payments, reconcile booking records, process eligible cancellations
          and refunds, investigate payment issues, and respond to disputes. We
          use device, technical, and usage information to maintain the
          availability and security of our services, troubleshoot faults,
          prevent misuse, understand service reliability, and improve the
          website and app. We may also use information where necessary to comply
          with legal obligations, respond to lawful requests, protect users and
          service personnel, or establish and defend legal claims.
        </p>
        <p>
          We do not use prescription images, medical reports, or medical
          booking details as an advertising audience, and we do not sell those
          records as a data product. Any use beyond the purposes explained in
          this policy will be subject to the notice, consent, and other
          requirements of applicable law.
        </p>
      </section>

      <section id="medical">
        <h2>4. Medical and prescription information</h2>
        <p>
          Prescription images, selected tests, patient details, and diagnostic
          reports can reveal sensitive information about a person’s health.
          We handle this information for the purpose of carrying out the
          requested diagnostic service, supporting the booking, providing
          access to the relevant report, resolving a service issue, and meeting
          applicable legal obligations. You should submit another person’s
          prescription or health information only where you are authorised to
          do so on that person’s behalf.
        </p>
        <p>
          Access to medical information is intended to be limited to the user
          and the Testified personnel, authorised support personnel, assigned
          collection agent, or partner laboratory that needs the information
          for the relevant booking or service task. A laboratory may need
          patient and test information to perform the diagnostic work and
          prepare a report. An assigned collection agent may need the
          information necessary to identify the booking, collect the correct
          sample, and follow relevant collection instructions. Access should
          not be used for an unrelated purpose.
        </p>
        <p>
          Prescription review or test mapping is an administrative aid for
          preparing a proposed test list. It is not a diagnosis, treatment
          recommendation, or substitute for advice from the prescribing
          clinician. You can review the proposed tests before approving a
          booking. For questions about whether a test is medically appropriate
          or how to interpret a result, consult a qualified healthcare
          professional.
        </p>
      </section>

      <section id="sharing">
        <h2>5. When information is shared</h2>
        <p>
          We share information only where it is reasonably needed to provide
          the service, complete a transaction, protect the platform and its
          users, or comply with law. This can include sharing relevant booking,
          patient, address, and test details with the collection agent assigned
          to that booking; sharing patient, test, and sample information with
          the partner laboratory responsible for the requested diagnostic
          work; and sharing payment references and transaction information
          with the payment provider for checkout, verification, refunds, and
          disputes.
        </p>
        <p>
          We may also share limited information with technology providers that
          host or secure the app and website, store information, authenticate
          accounts, deliver notifications, provide website analytics, or help
          us investigate technical incidents. We may disclose information to a
          regulator, court, law-enforcement authority, professional adviser, or
          other person where disclosure is required or permitted by applicable
          law, or is reasonably necessary to protect safety, rights, or
          property. We do not authorise recipients to use medical information
          for purposes unrelated to the service or their legal obligations.
        </p>
      </section>

      <section id="providers">
        <h2>6. Technology providers and data transfers</h2>
        <p>
          Testified uses third-party technology to operate parts of its
          services. Depending on the feature, this may include Supabase for
          authentication, database, and file-storage functions; Razorpay or
          another checkout provider for payment processing; Firebase services
          for app notifications; Netlify for website hosting and delivery; and
          Microsoft Clarity for website usage analytics. The information each
          provider receives depends on the function it performs and the
          configuration of that service. Those providers may process
          information under their own terms and privacy documentation as well
          as our instructions or agreements, where applicable.
        </p>
        <p>
          Technology providers and their infrastructure may operate in
          locations outside the state or country where you use Testified. Where
          information is stored, accessed, or processed across borders, we will
          apply the transfer restrictions and safeguards required by applicable
          law. You can review the relevant provider’s privacy information for
          further details about its own processing practices.
        </p>
      </section>

      <section id="security">
        <h2>7. Security safeguards</h2>
        <p>
          We use technical and organisational safeguards intended to protect
          personal and medical information against unauthorised access,
          alteration, disclosure, loss, and misuse. These safeguards may
          include access restrictions, account authentication, protected
          connections, controlled access to stored files, monitoring for
          suspicious activity, and limiting staff or service-provider access to
          information needed for an assigned task. The safeguards used may
          change as the app, infrastructure, and risks evolve.
        </p>
        <p>
          No online service, device, network, or storage system can be
          guaranteed completely secure. You are responsible for keeping your
          device and authentication methods safe, using only official app and
          website channels, and telling us promptly if you suspect that your
          account or booking has been accessed without permission. Never share
          an OTP, UPI PIN, card PIN, or password in a support message.
        </p>
      </section>

      <section id="retention">
        <h2>8. How long we keep information</h2>
        <p>
          We retain personal information for as long as it is reasonably
          necessary for the purposes described in this policy, including
          maintaining your account, completing bookings, making reports
          available, resolving support requests, processing refunds, preventing
          fraud, maintaining accurate payment and service records, and meeting
          legal or regulatory obligations. Different categories of information
          may need to be kept for different periods, depending on their purpose
          and the law that applies to them.
        </p>
        <p>
          When information is no longer required, we will take steps to delete
          it, anonymise it, or otherwise dispose of it in accordance with
          applicable requirements and our operational processes. Some records
          may remain in restricted archives or backups for a limited period,
          or may need to be retained where a legal obligation, dispute, audit,
          or legitimate claim requires it. Deletion from active systems may not
          immediately remove every residual copy from backup systems.
        </p>
      </section>

      <section id="rights">
        <h2>9. Your choices and rights</h2>
        <p>
          Subject to applicable law and any lawful retention requirement, you
          may ask us to confirm whether we hold personal information about you,
          provide access to it, correct or update inaccurate details, or erase
          information that no longer needs to be retained. You may also
          withdraw a consent where processing is based on that consent. A
          withdrawal request does not undo processing that was lawful before
          the withdrawal, and it may affect our ability to continue a booking
          or provide a feature that depends on the information.
        </p>
        <p>
          You can manage app notification permissions through your device
          settings. Turning off notifications may stop alerts from appearing
          outside the app, but booking details and status information may still
          be available when you sign in. Certain booking, payment, medical, or
          tax records may have to be retained even if you request account
          deletion. We will explain where a request cannot be completed in full
          because the law requires or permits continued retention.
        </p>
      </section>

      <section id="children">
        <h2>10. Children’s information</h2>
        <p>
          Testified is not designed for children to independently create and
          manage their own accounts. A parent or lawful guardian may use the
          service to arrange a diagnostic booking for a child where permitted
          by law and must have the authority to provide the child’s information
          and any required consent. We may ask for information needed to
          establish that authority or to complete the requested service. We
          will handle children’s information in accordance with the
          protections and consent requirements that apply to the relevant
          service and jurisdiction.
        </p>
      </section>

      <section id="website">
        <h2>11. Website analytics and cookies</h2>
        <p>
          The website may use essential technologies that help pages load,
          remember basic preferences, protect forms, and maintain site
          security. It may also use analytics tools, including Microsoft
          Clarity, to understand how visitors use pages, identify navigation
          difficulties, and diagnose website problems. Depending on the tool
          and its configuration, this may involve collecting browser and
          device information, page interactions, and usage events. These
          technologies are used for website operation and improvement, not to
          expose prescription or diagnostic report content as an advertising
          audience.
        </p>
        <p>
          You can manage cookies through your browser settings and use any
          preference controls presented on the website. Blocking certain
          technologies may affect site functions. Third-party analytics
          providers may describe their own collection and opt-out options in
          their privacy notices.
        </p>
      </section>

      <section id="complaints">
        <h2>12. Privacy requests and complaints</h2>
        <p>
          For a privacy question, access or correction request, deletion
          request, consent withdrawal, or complaint, open the Testified app and
          go to <strong>Profile → Help &amp; Support</strong>. Use the support
          email address provided there and explain the request. Include enough
          information for us to identify the relevant account or booking, but
          do not send an OTP, UPI PIN, card PIN, password, or full payment-card
          credentials. We may ask for reasonable verification before changing
          or disclosing account information.
        </p>
        <p>
          Where the Consumer Protection (E-Commerce) Rules, 2020 apply,
          the designated grievance officer must acknowledge a consumer
          complaint within forty-eight hours and redress the complaint within one
          month from receipt. The grievance officer’s name, designation, and
          contact details, together with the legal operator’s required business
          contact information, must be kept clearly available through official
          Testified channels. Nothing in this policy limits a right to contact
          a competent regulator or use a remedy available under applicable
          law.
        </p>
      </section>

      <section id="changes">
        <h2>13. Changes to this Privacy Policy</h2>
        <p>
          We may revise this policy when the app, website, service providers,
          data practices, or applicable law changes. The latest version and
          its effective date will be published on this page. Where a change
          materially affects how personal information is used or where notice
          or consent is required by law, we will provide the additional notice
          or seek the required consent through an appropriate channel.
        </p>
        <p>
          For questions about this policy, use the support contact available
          under <strong>Profile → Help &amp; Support</strong> in the Testified
          app.
        </p>
      </section>
    </LegalDocumentLayout>
  );
}
