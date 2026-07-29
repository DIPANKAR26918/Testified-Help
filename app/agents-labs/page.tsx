import { ArticleLayout } from "../components/ArticleLayout";
import {
  Callout,
  DefinitionGrid,
  StepList,
} from "../components/ContentBlocks";

export const metadata = {
  title: "Agents & Partner Labs",
  description:
    "How Testified assigns verified agents, confirms partner labs, and coordinates home collection and lab visits.",
};

export default function AgentsLabsPage() {
  return (
    <ArticleLayout
      eyebrow="YOUR CARE TEAM"
      title="How agents and partner labs are chosen."
      description="You choose the test, appointment, and booking details. Testified coordinates a suitable verified agent and service-capable partner lab."
      toc={[
        { href: "#agents", label: "Agent assignment" },
        { href: "#partner-labs", label: "Partner labs" },
        { href: "#home-vs-lab", label: "Home vs lab visit" },
        { href: "#safety", label: "Safety & privacy" },
        { href: "#issues", label: "If something changes" },
      ]}
    >
      <section id="agents">
        <span className="section-number">01</span>
        <h2>Can I choose my agent?</h2>
        <p className="article-lead">
          You do not need to browse or manually select an agent. After your
          appointment and payment are confirmed, an available verified agent
          can accept the scheduled booking.
        </p>
        <StepList
          steps={[
            {
              title: "Your booking is scheduled",
              text: "The test, service mode, appointment slot, and—where needed—collection address are confirmed.",
            },
            {
              title: "An eligible agent accepts",
              text: "Assignment is based on verified status, the type of service, the scheduled slot, and operational availability.",
            },
            {
              title: "The app shows the assignment",
              text: "Bookings and Order Details update when an agent is assigned and again when the agent is on the way.",
            },
            {
              title: "Access stays limited",
              text: "Assigned staff receive only the booking information needed to fulfill that order.",
            },
          ]}
        />
        <Callout title="Assignment may take a little time">
          A booking can be confirmed before the agent-accepted update appears.
          Keep checking the booking timeline rather than creating a second
          booking.
        </Callout>
      </section>

      <section id="partner-labs">
        <span className="section-number">02</span>
        <h2>How is a partner lab chosen?</h2>
        <p>
          The suitable lab depends on what you booked—not just which lab is
          closest. Testified coordinates availability using the practical
          needs of the order.
        </p>
        <DefinitionGrid
          items={[
            {
              title: "Test capability",
              text: "The lab must support the selected test, scan, sample type, and processing requirements.",
            },
            {
              title: "Service mode",
              text: "Home-collection tests and mandatory lab-visit tests follow different fulfillment paths.",
            },
            {
              title: "Location & slot",
              text: "Your service area and selected appointment window affect which facility can accept the booking.",
            },
            {
              title: "Reporting needs",
              text: "Expected processing and reporting requirements are considered when confirming a suitable lab.",
            },
          ]}
        />
        <Callout title="What you will receive" tone="green">
          For a lab visit, the support team confirms the available lab and visit
          instructions. For home collection, your timeline follows the sample
          from collection through arrival at the diagnostic lab.
        </Callout>
      </section>

      <section id="home-vs-lab">
        <span className="section-number">03</span>
        <h2>Home collection vs lab visit</h2>
        <div className="comparison-table" role="table">
          <div className="comparison-table__head" role="row">
            <span role="columnheader">Detail</span>
            <strong role="columnheader">Home collection</strong>
            <strong role="columnheader">Lab visit</strong>
          </div>
          {[
            ["Where", "Your saved address", "Confirmed partner-lab location"],
            ["You choose", "Address + collection slot", "Lab appointment slot"],
            ["Agent update", "Assigned + on the way", "Assigned to appointment"],
            ["Next stage", "Sample collected", "Sample received at lab"],
          ].map(([detail, home, lab]) => (
            <div className="comparison-table__row" role="row" key={detail}>
              <span role="cell">{detail}</span>
              <span role="cell">{home}</span>
              <span role="cell">{lab}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="safety">
        <span className="section-number">04</span>
        <h2>Safety and privacy controls</h2>
        <ul className="article-checks">
          <li>Prescriptions are stored in private—not public—file storage</li>
          <li>Access links are time-limited rather than permanent public URLs</li>
          <li>Assigned order access can be removed when an agent is unassigned</li>
          <li>Your complete prescription is not exposed in a public queue</li>
          <li>Payment verification is handled separately from medical files</li>
        </ul>
      </section>

      <section id="issues">
        <span className="section-number">05</span>
        <h2>If an agent or lab changes</h2>
        <p>
          Availability can change because of service-area limits, appointment
          capacity, equipment, or test requirements. If Testified needs to
          change the assigned agent, lab, or slot, check the updated order
          timeline and notifications.
        </p>
        <Callout title="Contact support before travelling" tone="coral">
          If lab instructions are missing, the location appears incorrect, or
          your appointment changed, use Help & Support inside the app before
          starting your journey.
        </Callout>
      </section>
    </ArticleLayout>
  );
}
