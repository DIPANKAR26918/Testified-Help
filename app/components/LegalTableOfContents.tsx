"use client";

import { useEffect, useState } from "react";

type TocItem = { href: string; label: string };

export function LegalTableOfContents({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.href ?? "");

  useEffect(() => {
    const sections = items
      .map((item) => document.querySelector(item.href))
      .filter((element): element is Element => element instanceof Element);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              a.boundingClientRect.top - b.boundingClientRect.top,
          );

        if (visible[0]?.target.id) {
          setActive(`#${visible[0].target.id}`);
        }
      },
      {
        rootMargin: "-18% 0px -68% 0px",
        threshold: 0,
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [items]);

  return (
    <>
      <nav className="legal-toc__desktop" aria-label="On this page">
        {items.map((item, index) => (
          <a
            aria-current={active === item.href ? "location" : undefined}
            className={active === item.href ? "is-active" : ""}
            href={item.href}
            key={item.href}
          >
            <span>{String(index + 1).padStart(2, "0")}</span>
            {item.label}
          </a>
        ))}
      </nav>
      <details className="legal-toc__mobile">
        <summary>
          On this page <span>{items.find((item) => item.href === active)?.label ?? ""}</span>
        </summary>
        <nav aria-label="Document sections">
          {items.map((item) => (
            <a
              className={active === item.href ? "is-active" : ""}
              href={item.href}
              key={item.href}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </details>
    </>
  );
}
