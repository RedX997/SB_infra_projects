const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
const reveals = document.querySelectorAll(".reveal");

const observerOptions = {
  threshold: 0.12,
  rootMargin: "0px 0px -80px 0px"
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;

    entry.target.classList.add("active");

    // One-time animations (line draw, etc.)
    if (!prefersReduced && entry.target.classList.contains("roadmap")) {
      entry.target.classList.add("draw");
    }

    observer.unobserve(entry.target);
  });
}, observerOptions);

reveals.forEach((r) => observer.observe(r));
