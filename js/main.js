// Counter animation
document.querySelectorAll('[data-count]').forEach(counter => {
  let target = +counter.dataset.count;
  let i = 0;
  let step = target / 60;
  let hasAnimated = false;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !hasAnimated) {
        hasAnimated = true;
        function update() {
          i += step;
          if (i < target) {
            counter.innerText = Math.ceil(i);
            requestAnimationFrame(update);
          } else {
            counter.innerText = target;
          }
        }
        update();
      }
    });
  }, { threshold: 0.5 });

  observer.observe(counter);
});

// Scroll-to buttons / CTA
document.querySelectorAll('[data-scrollto]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const sel = btn.getAttribute('data-scrollto');
    const target = sel ? document.querySelector(sel) : null;
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });

    // Optional: focus first input in consultation section
    const focusable = target.querySelector('input, select, button');
    if (focusable) setTimeout(() => focusable.focus(), 450);
  });
});

// Form handling (inline toast, no alert)
function toast(message) {
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = message;
  document.body.appendChild(el);
  requestAnimationFrame(() => el.classList.add('show'));
  setTimeout(() => {
    el.classList.remove('show');
    setTimeout(() => el.remove(), 350);
  }, 2200);
}

document.querySelectorAll('.consultation-form').forEach((form) => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    toast('Thanks! Our team will contact you within 20 minutes.');
    form.reset();
  });
});

// Parallax hero background (lightweight)
const hero = document.querySelector('.hero');
if (hero) {
  const onScroll = () => {
    const y = window.scrollY || 0;
    hero.style.setProperty('--hero-parallax', `${Math.min(y * 0.12, 60)}px`);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

// Navbar scroll polish - DISABLED to keep white background
// const navbar = document.querySelector('.navbar');
// if (navbar) {
//   window.addEventListener('scroll', () => {
//     const y = window.scrollY || 0;
//     navbar.style.background = y > 50 ? 'rgba(7,8,10,0.78)' : 'rgba(7,8,10,0.35)';
//   }, { passive: true });
// }

// Testimonial carousel
const carousel = document.querySelector('[data-carousel]');
if (carousel) {
  const track = carousel.querySelector('.carousel-track');
  const slides = Array.from(carousel.querySelectorAll('.testimonial-slide'));
  const prev = carousel.querySelector('[data-prev]');
  const next = carousel.querySelector('[data-next]');
  const dotsWrap = document.querySelector('[data-dots]');
  const dots = dotsWrap ? Array.from(dotsWrap.querySelectorAll('[data-dot]')) : [];
  let index = 0;
  let timer = null;
  let resumeTimer = null;

  const setIndex = (i) => {
    index = (i + slides.length) % slides.length;
    track?.style.setProperty('--slide', String(index));
    dots.forEach((d) => d.classList.toggle('is-active', d.getAttribute('data-dot') === String(index)));
  };

  const start = () => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) return;
    if (timer) clearInterval(timer);
    timer = setInterval(() => setIndex(index + 1), 3000);
  };

  const stop = () => {
    if (timer) clearInterval(timer);
    timer = null;
  };

  const pauseAndResume = () => {
    stop();
    if (resumeTimer) clearTimeout(resumeTimer);
    resumeTimer = setTimeout(() => {
      start();
    }, 5000); // Resume after 5 seconds
  };

  // Click handlers - pause and resume
  prev?.addEventListener('click', () => {
    setIndex(index - 1);
    pauseAndResume();
  });

  next?.addEventListener('click', () => {
    setIndex(index + 1);
    pauseAndResume();
  });

  dots.forEach((d) => d.addEventListener('click', () => {
    setIndex(Number(d.getAttribute('data-dot') || 0));
    pauseAndResume();
  }));

  // Pause on hover
  carousel.addEventListener('mouseenter', stop);
  carousel.addEventListener('mouseleave', start);
  carousel.addEventListener('focusin', stop);
  carousel.addEventListener('focusout', start);

  // Start auto-scroll
  start();
  setIndex(0);
}

// Hero Title Word-by-Word Animation
const heroTitle = document.getElementById('hero-title');
if (heroTitle) {
  const text = heroTitle.textContent;
  heroTitle.textContent = '';
  // Split by space but preserve it
  const words = text.split(' ');

  words.forEach((word, index) => {
    const span = document.createElement('span');
    span.textContent = word + (index < words.length - 1 ? ' ' : '');
    span.className = 'word';
    span.style.animationDelay = `${0.5 + (index * 0.15)}s`; // Staggered delay starting after 0.5s
    heroTitle.appendChild(span);
  });
}

// Enhanced Parallax
const heroSection = document.querySelector('.hero');
if (heroSection) {
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    // Parallax background (slower movement)
    const backgroundPos = -(scrolled * 0.2) + 'px';
    // Parallax content (opacity fade and slight lift)
    const opacity = 1 - (scrolled / 700);
    const contentTransform = `translateY(${scrolled * 0.3}px)`;

    // Apply background position to the ::before pseudo-element is hard via JS, 
    // so we apply to the background-position of the element itself if possible, 
    // or use the variable we set up in CSS.

    // Existing variable logic in CSS: background-position: center calc(50% + var(--hero-parallax, 0px));
    heroSection.style.setProperty('--hero-parallax', `${scrolled * 0.4}px`);

    // Optional: Fade out content on scroll
    const heroContent = heroSection.querySelector('.hero-content');
    if (heroContent && opacity > 0) {
      heroContent.style.opacity = opacity;
      heroContent.style.transform = `translateY(${scrolled * 0.1}px)`;
    }
  }, { passive: true });
}
// Project Modal Logic
const projectModal = document.getElementById('projectModal');
const closeBtn = document.querySelector('.close-modal');

function openProjectModal(card) {
  const modal = document.getElementById('projectModal');
  const img = document.getElementById('modalImg');
  const title = document.getElementById('modalTitle');
  const sqft = document.getElementById('modalSqft');
  const area = document.getElementById('modalArea');
  const material = document.getElementById('modalMaterial');
  const cost = document.getElementById('modalCost');
  const design = document.getElementById('modalDesign');

  // Populate data
  img.src = card.dataset.image;
  img.alt = card.dataset.title;
  title.innerText = card.dataset.title;
  sqft.innerText = card.dataset.sqft + " sqft";
  area.innerText = card.dataset.area;
  material.innerText = card.dataset.material;
  cost.innerText = card.dataset.cost;
  design.innerText = card.dataset.design;

  // Show modal
  modal.classList.add('show');
  document.body.style.overflow = 'hidden'; // Prevent scrolling
}

function closeProjectModal() {
  const modal = document.getElementById('projectModal');
  modal.classList.remove('show');
  document.body.style.overflow = ''; // Restore scrolling
}

// Add listeners to project cards
document.querySelectorAll('.project-card').forEach(card => {
  card.addEventListener('click', () => openProjectModal(card));
});

// Close modal listeners
closeBtn?.addEventListener('click', closeProjectModal);
window.addEventListener('click', (e) => {
  if (e.target === projectModal) closeProjectModal();
});
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && projectModal.classList.contains('show')) closeProjectModal();
});
