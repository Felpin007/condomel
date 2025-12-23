//scroll.js
const scrollToTopButton = document.getElementById('scrollToTop');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function setScrollTopAria() {
  const visible = scrollToTopButton.classList.contains('is-visible');
  scrollToTopButton.setAttribute('aria-hidden', visible ? 'false' : 'true');
}

window.addEventListener('scroll', () => {
  if (window.pageYOffset > 300) {
    scrollToTopButton.classList.add('is-visible');
  } else {
    scrollToTopButton.classList.remove('is-visible');
  }
  setScrollTopAria();
});

function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: prefersReducedMotion ? 'auto' : 'smooth'
  });
}

scrollToTopButton.addEventListener('click', scrollToTop);

// Keyboard activation (Enter/Space)
scrollToTopButton.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
    e.preventDefault();
    scrollToTop();
  }
});

// Smooth anchor scroll respecting reduced motion
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const targetSelector = this.getAttribute('href');
    if (!targetSelector || targetSelector === '#') return;
    const target = document.querySelector(targetSelector);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });
});

// Initialize ARIA state on load
setScrollTopAria();