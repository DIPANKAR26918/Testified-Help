import { ArticleLayout } from "../components/ArticleLayout";
import { DefinitionGrid } from "../components/ContentBlocks";

export const metadata = {
  title: "About Testified",
  description:
    "Learn about Testified, a digital platform for arranging diagnostic test bookings and keeping track of service updates.",
};

export default function AboutPage() {
  return (
    <ArticleLayout
      eyebrow="ABOUT TESTIFIED"
      title="Making diagnostic bookings easier to follow."
      description="Testified brings the key steps of arranging a diagnostic test into one place—from choosing tests or sharing a prescription to following your booking updates."
      toc={[
        { href: "#what-we-do", label: "What we do" },
        { href: "#how-it-helps", label: "How the app helps" },
        { href: "#our-approach", label: "Our approach" },
      ]}
    >
      <section id="what-we-do">
        <span className="section-number">01</span>
        <h2>What we do</h2>
        <p>
          Testified is a digital platform for arranging diagnostic test
          bookings. Depending on availability, you can select tests yourself
          or submit a prescription for review, choose an available service
          option, and follow your booking through the app.
        </p>
        <p>
          Test availability, appointment options, and fulfilment depend on your
          location, the tests requested, and partner capacity.
        </p>
      </section>

      <section id="how-it-helps">
        <span className="section-number">02</span>
        <h2>How the app helps</h2>
        <DefinitionGrid
          items={[
            {
              title: "Arrange a booking",
              text: "Review test details and available service options before confirming.",
            },
            {
              title: "Share a prescription",
              text: "Submit a prescription for test mapping, then review the proposed list before proceeding.",
            },
            {
              title: "Follow progress",
              text: "Check booking updates and report status in the app.",
            },
            {
              title: "Get assistance",
              text: "Use in-app Help & Support for questions about a specific booking.",
            },
          ]}
        />
      </section>

      <section id="our-approach">
        <span className="section-number">03</span>
        <h2>Our approach</h2>
        <p>
          We aim to make the booking process clear: show the details that
          matter, let you review proposed tests and appointment information,
          and provide updates as the service progresses.
        </p>
        <p>
          Testified helps coordinate diagnostic services. It does not provide
          a diagnosis, replace a qualified healthcare professional, or provide
          emergency care.
        </p>
      </section>
    </ArticleLayout>
  );
}
