//menu_mobile.js

const mobileMenu = document.getElementById('mobile-menu');
const navbarMenu = document.getElementById('navbar-menu') || document.querySelector('.navbar-menu');

function openMenu() {
  mobileMenu.classList.add('active');
  navbarMenu.classList.add('active');
  mobileMenu.setAttribute('aria-expanded', 'true');
  mobileMenu.setAttribute('aria-label', 'Fechar menu');
  navbarMenu.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
}

function closeMenu() {
  mobileMenu.classList.remove('active');
  navbarMenu.classList.remove('active');
  mobileMenu.setAttribute('aria-expanded', 'false');
  mobileMenu.setAttribute('aria-label', 'Abrir menu');
  navbarMenu.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('no-scroll');
  // Ensure any accessibility overlays are hidden when closing the menu
  const colorBlindOptions = document.getElementById('color-blind-options');
  if (colorBlindOptions) colorBlindOptions.classList.add('hidden');
}

function toggleMenu() {
  const isOpen = mobileMenu.classList.contains('active');
  if (isOpen) {
    closeMenu();
  } else {
    openMenu();
  }
}

// Initialize ARIA state
function syncMenuInitialState() {
  if (!navbarMenu || !mobileMenu) return;
  if (!mobileMenu.hasAttribute('aria-expanded')) {
    mobileMenu.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-label', 'Abrir menu');
  }
  if (window.innerWidth >= 769) {
    navbarMenu.setAttribute('aria-hidden', 'false');
    document.body.classList.remove('no-scroll');
  } else {
    navbarMenu.setAttribute('aria-hidden', mobileMenu.classList.contains('active') ? 'false' : 'true');
  }
}

syncMenuInitialState();

// Toggle on click
mobileMenu.addEventListener('click', toggleMenu);

// Close on link click
document.querySelectorAll('.navbar-menu a').forEach(item => {
  item.addEventListener('click', () => {
    closeMenu();
  });
});

// Close on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeMenu();
  }
});

// Ensure body scroll is restored on resize to desktop
window.addEventListener('resize', () => {
  if (window.innerWidth >= 769) {
    document.body.classList.remove('no-scroll');
    mobileMenu.setAttribute('aria-expanded', 'false');
    navbarMenu.setAttribute('aria-hidden', 'false');
    navbarMenu.classList.remove('active');
    mobileMenu.classList.remove('active');
    const colorBlindOptions = document.getElementById('color-blind-options');
    if (colorBlindOptions) colorBlindOptions.classList.add('hidden');
  }
});