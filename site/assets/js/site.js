document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll("[data-current-year]").forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });

  document.querySelectorAll(".mobile-nav__panel a").forEach((link) => {
    link.addEventListener("click", () => {
      const details = link.closest("details");
      if (details) details.open = false;
    });
  });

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
  }
});
