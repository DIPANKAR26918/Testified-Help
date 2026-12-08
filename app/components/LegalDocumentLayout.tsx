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
      <main className="legal-page">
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
              </div>
              <div className="legal-meta">
                <span>TESTIFIED · OFFICIAL DOCUMENT</span>
                <strong>{note}</strong>
                <small>For the most accurate version, refer to this page.</small>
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
                <p>Contact Testified through the support options in the app.</p>
                <Link href="/faq#support">Visit Help &amp; Support <span aria-hidden="true">→</span></Link>
              </div>
            </aside>

            <article className="legal-content">
              <div className="legal-content__intro">
                <span>PLEASE READ CAREFULLY</span>
                <p>
                  This document explains the terms that apply to the relevant
                  Testified service. Section headings are provided to help you
                  navigate the document; please read the full provisions.
                </p>
              </div>
              {children}
              <div className="legal-content__end">
                <span>END OF DOCUMENT</span>
                <Link href="#top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
                  Back to top ↑
                </Link>
              </div>
            </article>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
