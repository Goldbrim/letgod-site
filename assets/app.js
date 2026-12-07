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

  const yearNode = document.getElementById("year");
  if (yearNode) yearNode.textContent = String(new Date().getFullYear());
})();
