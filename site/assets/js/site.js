document.addEventListener("DOMContentLoaded", () => {
  // Dynamic copyright year
  document.querySelectorAll("[data-current-year]").forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });

  // Subtle header divider reinforcement after scrolling
  const header = document.querySelector(".site-header");
  if (header) {
    const syncHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
    syncHeader();
    window.addEventListener("scroll", syncHeader, { passive: true });
  }

  // Highlight active navigation link
  const normalizePath = (value) => {
    if (!value) return "/";
    let path = value.replace(/\/index\.html$/i, "/").replace(/\.html$/i, "");
    if (path.length > 1) path = path.replace(/\/+$/, "");
    return path || "/";
  };
  const currentPath = normalizePath(window.location.pathname);
  document.querySelectorAll(".desktop-nav a, .mobile-nav__panel a").forEach((link) => {
    const href = link.getAttribute("href") || "";
    if (href.startsWith("/#") || href.startsWith("#")) return;
    if (normalizePath(href) === currentPath) {
      link.classList.add("is-active");
      link.setAttribute("aria-current", "page");
    }
  });

  // Mobile menu behaviour: close on link click, outside click, or Escape
  document.querySelectorAll(".mobile-nav").forEach((details) => {
    details.querySelectorAll(".mobile-nav__panel a").forEach((link) => {
      link.addEventListener("click", () => {
        details.open = false;
      });
    });
    document.addEventListener("click", (event) => {
      if (details.open && !details.contains(event.target)) {
        details.open = false;
      }
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && details.open) {
        details.open = false;
        details.querySelector("summary")?.focus();
      }
    });
  });

  // Homepage interactive booking ledger tabs
  const ledgerTabs = Array.from(document.querySelectorAll("[data-ledger-tab]"));
  const ledgerPanels = Array.from(document.querySelectorAll("[data-ledger-panel]"));
  if (ledgerTabs.length && ledgerPanels.length) {
    const selectTab = (targetName) => {
      ledgerTabs.forEach((tab) => {
        const active = tab.getAttribute("data-ledger-tab") === targetName;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", active ? "true" : "false");
        tab.tabIndex = active ? 0 : -1;
      });
      ledgerPanels.forEach((panel) => {
        const match = panel.getAttribute("data-ledger-panel") === targetName;
        panel.hidden = !match;
      });
    };

    ledgerTabs.forEach((tab, index) => {
      tab.addEventListener("click", () => {
        selectTab(tab.getAttribute("data-ledger-tab"));
      });
      tab.addEventListener("keydown", (event) => {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        event.preventDefault();
        const dir = event.key === "ArrowRight" ? 1 : -1;
        const nextTab = ledgerTabs[(index + dir + ledgerTabs.length) % ledgerTabs.length];
        selectTab(nextTab.getAttribute("data-ledger-tab"));
        nextTab.focus();
      });
    });
  }

  // Preserve the Microsoft Clarity analytics integration from the previous site.
  (function (windowObject, documentObject, name, tagName, projectId) {
    windowObject[name] = windowObject[name] || function () {
      (windowObject[name].q = windowObject[name].q || []).push(arguments);
    };
    const script = documentObject.createElement(tagName);
    script.async = true;
    script.src = "https://www.clarity.ms/tag/" + projectId;
    const firstScript = documentObject.getElementsByTagName(tagName)[0];
    if (firstScript && firstScript.parentNode) {
      firstScript.parentNode.insertBefore(script, firstScript);
    } else {
      documentObject.head.appendChild(script);
    }
  })(window, document, "clarity", "script", "zqfh30kh2q");

  // Keep the active legal-document section reflected in both desktop and mobile contents.
  const tocLinks = Array.from(document.querySelectorAll(
    ".legal-toc__desktop a[href^='#'], .legal-toc__mobile nav a[href^='#']"
  ));
  if (tocLinks.length && "IntersectionObserver" in window) {
    const sections = Array.from(new Set(
      tocLinks
        .map((link) => document.getElementById(link.getAttribute("href").slice(1)))
        .filter(Boolean)
    ));
    const currentLabel = document.querySelector(".legal-toc__current");

    const activate = (id) => {
      let label = "";
      tocLinks.forEach((link) => {
        const active = link.getAttribute("href") === "#" + id;
        link.classList.toggle("is-active", active);
        if (active) {
          label = link.textContent.trim();
          if (link.closest(".legal-toc__desktop")) {
            link.setAttribute("aria-current", "location");
          } else {
            link.removeAttribute("aria-current");
          }
        } else {
          link.removeAttribute("aria-current");
        }
      });
      if (currentLabel && label) currentLabel.textContent = label;
    };

    const observer = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]?.target.id) activate(visible[0].target.id);
    }, { rootMargin: "-18% 0px -68% 0px", threshold: 0 });

    sections.forEach((section) => observer.observe(section));
    const firstSection = sections[0];
    if (firstSection) activate(firstSection.id);

    document.querySelectorAll(".legal-toc__mobile nav a").forEach((link) => {
      link.addEventListener("click", () => {
        const details = link.closest("details");
        if (details) details.open = false;
      });
    });
  }

  // Highlight active section in Help Centre guide sidebar TOC
  const guideTocLinks = Array.from(document.querySelectorAll(".article-toc nav a[href^='#']"));
  if (guideTocLinks.length && "IntersectionObserver" in window) {
    const guideSections = guideTocLinks
      .map((link) => document.getElementById(link.getAttribute("href").slice(1)))
      .filter(Boolean);

    const setGuideActive = (id) => {
      guideTocLinks.forEach((link) => {
        const active = link.getAttribute("href") === "#" + id;
        link.classList.toggle("is-active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    };

    const guideObserver = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]?.target.id) setGuideActive(visible[0].target.id);
    }, { rootMargin: "-20% 0px -65% 0px", threshold: 0 });

    guideSections.forEach((section) => guideObserver.observe(section));
    if (guideSections[0]) setGuideActive(guideSections[0].id);
  }
});
