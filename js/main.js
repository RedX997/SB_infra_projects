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

// Navbar scroll polish
const navbar = document.querySelector('.navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    const y = window.scrollY || 0;
    navbar.style.background = y > 50 ? 'rgba(7,8,10,0.78)' : 'rgba(7,8,10,0.35)';
  }, { passive: true });
}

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

  const setIndex = (i) => {
    index = (i + slides.length) % slides.length;
    track?.style.setProperty('--slide', String(index));
    dots.forEach((d) => d.classList.toggle('is-active', d.getAttribute('data-dot') === String(index)));
  };

  prev?.addEventListener('click', () => setIndex(index - 1));
  next?.addEventListener('click', () => setIndex(index + 1));
  dots.forEach((d) => d.addEventListener('click', () => setIndex(Number(d.getAttribute('data-dot') || 0))));

  // Auto-advance (pauses on hover/focus)
  let timer = null;
  const start = () => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) return;
    timer = window.setInterval(() => setIndex(index + 1), 5200);
  };
  const stop = () => {
    if (timer) window.clearInterval(timer);
    timer = null;
  };
  carousel.addEventListener('mouseenter', stop);
  carousel.addEventListener('mouseleave', start);
  carousel.addEventListener('focusin', stop);
  carousel.addEventListener('focusout', start);
  start();
  setIndex(0);
}
