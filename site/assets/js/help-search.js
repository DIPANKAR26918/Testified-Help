document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("help-search-input");
  const results = document.getElementById("help-search-results");
  if (!input || !results) return;

  const topics = [
    { title: "How to book a medical test", detail: "Choose tests, a slot, and confirm with payment.", href: "/booking#choose-tests", keywords: "book test direct search catalogue price checkout" },
    { title: "Upload a prescription", detail: "Preview, upload, review mapped tests, and approve.", href: "/booking#prescription", keywords: "photo camera gallery prescription doctor upload rx" },
    { title: "Home collection", detail: "Add an address and select an available collection slot.", href: "/booking#home-collection", keywords: "home address phlebotomist sample collection slot" },
    { title: "Lab visit", detail: "Choose an appointment slot for lab-visit tests.", href: "/agents-labs#partner-labs", keywords: "partner lab visit mri ct scan xray appointment" },
    { title: "Agent assignment", detail: "Learn when a verified agent is assigned.", href: "/agents-labs#agents", keywords: "choose assign collection agent verified" },
    { title: "Payment and confirmation", detail: "Understand secure payment and booking verification.", href: "/booking#payment", keywords: "razorpay upi card netbanking wallet failed pending payment" },
    { title: "Track a booking", detail: "Follow collection, testing, and report statuses.", href: "/booking#track", keywords: "status booking processing collected report ready track" },
    { title: "Cancellation and refunds", detail: "See refund eligibility and payment reversal guidance.", href: "/refunds", keywords: "cancel refund duplicate failed payment money" }
  ];

  const renderResults = (query) => {
    const normalized = query.trim().toLowerCase();
    results.replaceChildren();
    if (normalized.length < 2) {
      results.hidden = true;
      return;
    }

    const matches = topics.filter((topic) =>
      (topic.title + " " + topic.detail + " " + topic.keywords).toLowerCase().includes(normalized)
    ).slice(0, 5);

    if (!matches.length) {
      const empty = document.createElement("div");
      empty.className = "help-search__empty";
      empty.textContent = "No exact match. Try “payment”, “agent”, or “prescription”.";
      results.append(empty);
    } else {
      for (const topic of matches) {
        const link = document.createElement("a");
        link.href = topic.href;
        const copy = document.createElement("span");
        const title = document.createElement("strong");
        title.textContent = topic.title;
        const detail = document.createElement("small");
        detail.textContent = topic.detail;
        copy.append(title, detail);
        const arrow = document.createElement("span");
        arrow.setAttribute("aria-hidden", "true");
        arrow.textContent = "→";
        link.append(copy, arrow);
        results.append(link);
      }
    }
    results.hidden = false;
  };

  input.addEventListener("input", () => renderResults(input.value));
  input.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      input.value = "";
      renderResults("");
    }
  });

  // Quick-filter chips populate the search input and show matching guides immediately
  document.querySelectorAll("[data-search-chip]").forEach((chip) => {
    chip.addEventListener("click", () => {
      const query = chip.getAttribute("data-search-chip") || "";
      input.value = query;
      input.focus();
      renderResults(query);
    });
  });

  // Dismiss dropdown when clicking outside the search wrapper
  const searchWrap = input.closest(".help-search");
  if (searchWrap) {
    document.addEventListener("click", (event) => {
      if (!searchWrap.contains(event.target)) {
        results.hidden = true;
      }
    });
  }
});
