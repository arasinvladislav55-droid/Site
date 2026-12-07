/* Universal Client — NEXUS motion layer.
   Progressive enhancement only; no application state or API behavior is changed. */
(() => {
  "use strict";

  const root = document.documentElement;
  const body = document.body;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  root.classList.add("nexus");
  body.classList.add("nexus-booted");

  const header = document.querySelector(".header");
  const syncHeader = () => {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });

  if (reducedMotion || !("IntersectionObserver" in window)) {
    document.querySelectorAll(".nexus-reveal").forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -7% 0px", threshold: 0.06 });

    const enhanceReveal = (scope) => {
      const selector = [
        ".acc__card", ".prof__hero", ".prof__col > .pcard", ".prof__wide",
        ".apanel__gate", ".apanel__head", ".apanel__body > article",
        ".forum__panel", ".forum-topic"
      ].join(",");
      if (scope.matches && scope.matches(selector) && !scope.classList.contains("nexus-reveal")) {
        scope.classList.add("nexus-reveal");
        revealObserver.observe(scope);
      }
      if (scope.querySelectorAll) {
        scope.querySelectorAll(selector).forEach((el) => {
          if (el.classList.contains("nexus-reveal")) return;
          el.classList.add("nexus-reveal");
          revealObserver.observe(el);
        });
      }
    };

    enhanceReveal(document);
    const mutationObserver = new MutationObserver((records) => {
      records.forEach((record) => record.addedNodes.forEach((node) => {
        if (node.nodeType === 1) enhanceReveal(node);
      }));
    });
    mutationObserver.observe(body, { childList: true, subtree: true });
  }
})();
