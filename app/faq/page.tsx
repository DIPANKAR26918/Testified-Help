import Link from "next/link";
import { ArticleLayout } from "../components/ArticleLayout";
import { Callout } from "../components/ContentBlocks";

export const metadata = {
  title: "Frequently Asked Questions",
  description:
    "Answers about Testified bookings, prescriptions, agents, labs, payments, reports, cancellations, and support.",
};

const groups = [
  {
    id: "booking",
    title: "Booking",
    questions: [
      [
        "Do I need a prescription to book?",
        "Not always. If you know the test name, choose it from the catalogue. If a doctor wrote your tests or the price needs review, upload the prescription instead.",
      ],
      [
        "Can I mix home-collection and lab-visit tests?",
        "No. These tests require different appointment and fulfillment paths, so create separate bookings.",
      ],
      [
        "How many tests can I select?",
        "The current booking flow supports up to 30 compatible tests in one booking.",
      ],
      [
        "When is the booking confirmed?",
        "Your tests and appointment are saved first. The booking confirms after secure payment is verified.",
      ],
    ],
  },
  {
    id: "prescriptions",
    title: "Prescriptions",
    questions: [
      [
        "Is my prescription uploaded as soon as I take a photo?",
        "No. The app shows a local preview first. Upload happens only after you tap the separate confirmation button below the image.",
      ],
      [
        "What happens after upload?",
        "You are taken to Bookings, where the prescription appears with a Processing state while the medical review team maps the tests.",
      ],
      [
        "Can I remove a mapped test?",
        "You review the prepared list and approve only what you want to book before choosing a slot and paying.",
      ],
      [
        "Who can see the prescription?",
        "It is kept in private storage. Access is limited to you and the authorized staff or assigned agent who need it for the order.",
      ],
    ],
  },
  {
    id: "agents",
    title: "Agents & labs",
    questions: [
      [
        "Can I choose a collection agent?",
        "No manual selection is required. A verified, eligible agent accepts your confirmed scheduled booking based on availability.",
      ],
      [
        "How will I know an agent is assigned?",
        "The booking timeline updates to Agent assigned. For home collection, a later update can show when the agent is on the way.",
      ],
      [
        "Can I choose any partner lab?",
        "The available facility is confirmed using test capability, service mode, location, slot availability, and reporting needs. Support shares the final visit instructions.",
      ],
      [
        "What if the lab or agent changes?",
        "Check your latest notification and booking timeline. Contact in-app support before travelling if the new details are unclear.",
      ],
    ],
  },
  {
    id: "payments",
    title: "Payments & refunds",
    questions: [
      [
        "Which payment methods can appear?",
        "The secure Razorpay checkout can offer UPI, cards, netbanking, or an enabled wallet, depending on availability.",
      ],
      [
        "My payment screen closed. Was I charged?",
        "A closed or cancelled checkout does not confirm the booking. Check your bank and the booking payment status before retrying.",
      ],
      [
        "Payment says processing. Should I pay again?",
        "No. Wait for verification and check Bookings again. Paying again immediately can create a duplicate attempt.",
      ],
      [
        "How do refunds work?",
        "Eligibility depends on the booking stage and work already completed. Approved refunds are processed to the original payment source. See the Refund Policy for details.",
      ],
    ],
  },
  {
    id: "reports",
    title: "Tracking & reports",
    questions: [
      [
        "Where do I track my test?",
        "Open Bookings, select the order, and follow the timeline in Order Details.",
      ],
      [
        "What does Processing mean?",
        "Early in prescription booking it can mean the test list is being prepared. Later in the journey it can mean the lab is processing the sample. The Order Details description clarifies the stage.",
      ],
      [
        "How will I know the report is ready?",
        "The timeline changes to Report ready and the app can send an authenticated notification linked to that booking.",
      ],
      [
        "Why is the expected report time different?",
        "Reporting depends on the test, sample, lab workflow, and any required verification. The latest booking timeline is the best current status.",
      ],
    ],
  },
];

export default function FaqPage() {
  return (
    <ArticleLayout
      eyebrow="FREQUENTLY ASKED QUESTIONS"
      title="A quick answer is probably here."
      description="Browse common questions about bookings, prescriptions, agents, partner labs, payments, and reports."
      toc={[
        ...groups.map((group) => ({
          href: `#${group.id}`,
          label: group.title,
        })),
        { href: "#support", label: "Contact support" },
      ]}
    >
      {groups.map((group, groupIndex) => (
        <section id={group.id} key={group.id}>
          <span className="section-number">
            {String(groupIndex + 1).padStart(2, "0")}
          </span>
          <h2>{group.title}</h2>
          <div className="faq-stack faq-stack--article">
            {group.questions.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
      ))}
      <section id="support">
        <span className="section-number">06</span>
        <h2>Get booking-specific support</h2>
        <p>
          Open the Testified app and go to{" "}
          <strong>Profile → Help & Support</strong>. Include the booking shown
          in your Bookings tab and a short description of what happened. Never
          send your payment PIN, OTP, or full card details.
        </p>
        <Callout title="For urgent medical care" tone="coral">
          Testified support can help with diagnostics bookings, but it cannot
          provide emergency care or replace clinical advice. Contact local
          emergency services or a qualified clinician when urgent help is
          needed.
        </Callout>
        <p className="article-next">
          Looking for policy details?{" "}
          <Link href="/refunds">Read the Refund Policy</Link> or{" "}
          <Link href="/privacy">Privacy Policy</Link>.
        </p>
      </section>
    </ArticleLayout>
  );
}
