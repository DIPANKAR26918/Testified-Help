import Link from "next/link";
import { SiteShell } from "./SiteShell";
import { LegalTableOfContents } from "./LegalTableOfContents";

type TocItem = { href: string; label: string };

export function LegalDocumentLayout({
  title,
  description,
  note,
  toc,
  children,
}: {
  title: string;
  description: string;
  note: string;
  toc: TocItem[];
  children: React.ReactNode;
}) {
  return (
    <SiteShell>
      <main className="legal-page" id="top">
        <section className="legal-hero">
          <div className="shell">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <Link href="/#company">Testified</Link>
              <span aria-hidden="true">/</span>
              <span>Legal</span>
            </nav>
            <div className="legal-hero__content">
              <div>
                <span className="eyebrow">LEGAL INFORMATION</span>
                <h1>{title}</h1>
                <p>{description}</p>
                <p className="legal-effective-date">{note}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="legal-document">
          <div className="shell legal-document__grid">
            <aside className="legal-sidebar">
              <span className="legal-sidebar__label">DOCUMENT CONTENTS</span>
              <LegalTableOfContents items={toc} />
              <div className="legal-sidebar__help">
                <strong>Questions about this policy?</strong>
                <p>
                  Open the Testified app and use Profile → Help &amp; Support
                  to contact the support team.
                </p>
                <Link href="/help">
                  Visit Help &amp; Support <span aria-hidden="true">→</span>
                </Link>
              </div>
            </aside>

            <article className="legal-content">{children}</article>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
