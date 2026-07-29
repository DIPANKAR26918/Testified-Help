"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

const topics = [
  {
    title: "How to book a medical test",
    detail: "Choose tests, a slot, and confirm with payment.",
    href: "/booking#choose-tests",
    keywords: "book test direct search catalogue price checkout",
  },
  {
    title: "Upload a prescription",
    detail: "Preview, upload, review mapped tests, and approve.",
    href: "/booking#prescription",
    keywords: "photo camera gallery prescription doctor upload",
  },
  {
    title: "Home collection",
    detail: "Add an address and select an available collection slot.",
    href: "/booking#home-collection",
    keywords: "home address phlebotomist sample collection slot",
  },
  {
    title: "Lab visit",
    detail: "Choose an appointment slot for lab-visit tests.",
    href: "/agents-labs#partner-labs",
    keywords: "partner lab visit mri ct scan xray appointment",
  },
  {
    title: "Agent assignment",
    detail: "Learn when a verified agent is assigned.",
    href: "/agents-labs#agents",
    keywords: "choose assign collection agent verified",
  },
  {
    title: "Payment and confirmation",
    detail: "Understand secure payment and booking verification.",
    href: "/booking#payment",
    keywords: "razorpay upi card netbanking wallet failed pending",
  },
  {
    title: "Track a booking",
    detail: "Follow collection, testing, and report statuses.",
    href: "/booking#track",
    keywords: "status booking processing collected report ready",
  },
  {
    title: "Cancellation and refunds",
    detail: "See refund eligibility and payment reversal guidance.",
    href: "/refunds",
    keywords: "cancel refund duplicate failed payment money",
  },
];

export function HelpSearch() {
  const [query, setQuery] = useState("");
  const normalized = query.trim().toLowerCase();

  const results = useMemo(() => {
    if (normalized.length < 2) return [];
    return topics
      .filter((topic) =>
        `${topic.title} ${topic.detail} ${topic.keywords}`
          .toLowerCase()
          .includes(normalized),
      )
      .slice(0, 5);
  }, [normalized]);

  return (
    <div className="help-search">
      <label htmlFor="help-search-input" className="sr-only">
        Search the Testified Help Center
      </label>
      <div className="help-search__field">
        <span className="help-search__icon" aria-hidden>
          <svg viewBox="0 0 24 24" focusable="false" aria-hidden="true">
            <circle cx="11" cy="11" r="6.5" />
            <path d="m16 16 4 4" />
          </svg>
        </span>
        <input
          id="help-search-input"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search booking, prescription, payment, report..."
          autoComplete="off"
        />
        <span className="help-search__hint">Search</span>
      </div>
      {normalized.length >= 2 && (
        <div className="help-search__results" aria-live="polite">
          {results.length > 0 ? (
            results.map((result) => (
              <Link href={result.href} key={result.title}>
                <span>
                  <strong>{result.title}</strong>
                  <small>{result.detail}</small>
                </span>
                <span aria-hidden>→</span>
              </Link>
            ))
          ) : (
            <div className="help-search__empty">
              No exact match. Try “payment”, “agent”, or “prescription”.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
