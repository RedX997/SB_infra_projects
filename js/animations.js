const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
const reveals = document.querySelectorAll(".reveal");

// Add stagger delays to children of grids automatically
document.querySelectorAll('.projects-grid, .packages-grid, .stats-container, .glass-grid').forEach(grid => {
  Array.from(grid.children).forEach((child, i) => {
    if (!child.style.getPropertyValue('--i')) {
      child.style.setProperty('--i', i);
    }
  });
});

const observerOptions = {
  threshold: 0.15,
  rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;

    entry.target.classList.add("active");

    // Special case for roadmap SVG drawing
    if (!prefersReduced && entry.target.classList.contains("roadmap")) {
      entry.target.classList.add("draw");
    }

    observer.unobserve(entry.target);
  });
}, observerOptions);

reveals.forEach((r) => observer.observe(r));
