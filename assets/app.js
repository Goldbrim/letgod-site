(function () {
  document.documentElement.classList.add("js");

  const normalizePath = (path) => {
    if (!path) return "/";
    let p = path.replace(/\/index\.html$/, "/");
    if (!p.endsWith("/")) p += "/";
    return p;
  };

  const currentPath = normalizePath(window.location.pathname);
  document.querySelectorAll(".menu a").forEach((link) => {
    const href = link.getAttribute("href");
    if (!href) return;
    const linkPath = normalizePath(new URL(href, window.location.href).pathname);
    if (currentPath === linkPath) {
      link.setAttribute("aria-current", "page");
    }
  });

  const revealed = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px" }
    );
    revealed.forEach((el) => io.observe(el));
  } else {
    revealed.forEach((el) => el.classList.add("is-in"));
  }

  // A breeze through the garden bed each time it comes into view; the CSS keeps it under five seconds.
  const bed = document.querySelector(".flowers");
  if (bed && "IntersectionObserver" in window) {
    new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => bed.classList.toggle("is-swaying", entry.isIntersecting));
      },
      { threshold: 0.4 }
    ).observe(bed);
  }

  // FAQ: mark the topic whose questions are in the reading band of the screen.
  const topicLinks = document.querySelectorAll(".faq__topics a");
  if (topicLinks.length && "IntersectionObserver" in window) {
    const linkFor = new Map([...topicLinks].map((a) => [a.getAttribute("href").slice(1), a]));
    topicLinks[0].setAttribute("aria-current", "true");
    const topicObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          topicLinks.forEach((a) => a.removeAttribute("aria-current"));
          const link = linkFor.get(entry.target.id);
          if (link) link.setAttribute("aria-current", "true");
        });
      },
      { rootMargin: "-25% 0px -65% 0px" }
    );
    document.querySelectorAll(".faq__group").forEach((group) => topicObserver.observe(group));
  }

  const yearNode = document.getElementById("year");
  if (yearNode) yearNode.textContent = String(new Date().getFullYear());
})();
