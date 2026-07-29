import Link from "next/link";
import { SiteShell } from "./SiteShell";

type TocItem = {
  href: string;
  label: string;
};

export function ArticleLayout({
  eyebrow,
  title,
  description,
  toc,
  children,
  note,
}: {
  eyebrow: string;
  title: string;
  description: string;
  toc: TocItem[];
  children: React.ReactNode;
  note?: string;
}) {
  return (
    <SiteShell>
      <main>
        <section className="article-hero">
          <div className="shell">
            <nav className="breadcrumbs" aria-label="Breadcrumb">
              <Link href="/">Help center</Link>
              <span>/</span>
              <span>{eyebrow}</span>
            </nav>
            <span className="kicker">{eyebrow}</span>
            <h1>{title}</h1>
            <p>{description}</p>
            {note && <div className="article-hero__note">{note}</div>}
          </div>
        </section>
        <section className="article-section">
          <div className="shell article-grid">
            <aside className="article-toc">
              <span>ON THIS PAGE</span>
              <nav>
                {toc.map((item) => (
                  <a href={item.href} key={item.href}>
                    {item.label}
                  </a>
                ))}
              </nav>
              <div className="toc-help">
                <strong>Need booking help?</strong>
                <p>Use Help & Support inside the app for order-specific help.</p>
                <Link href="/faq#support">Support guide →</Link>
              </div>
            </aside>
            <article className="article-body">{children}</article>
          </div>
        </section>
      </main>
    </SiteShell>
  );
}
