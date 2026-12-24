/**
 * Sticky Navigation Bar + Theme Toggle + Mobile Drawer + Scroll-Spy Wiring
 */

const SUN_ICON = `
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4"></circle>
    <path d="M12 2v2"></path><path d="M12 20v2"></path>
    <path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path>
    <path d="M2 12h2"></path><path d="M20 12h2"></path>
    <path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path>
  </svg>
`;

const MOON_ICON = `
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
  </svg>
`;

export function renderNavbar(container, data, { themeController }) {
  const { identity, nav } = data;

  container.innerHTML = `
    <div class="container nav-inner">
      <a href="#hero" class="brand-link" aria-label="${identity.name} Home">
        <span class="brand-monogram" aria-hidden="true">${identity.initials}</span>
        <span>${identity.name}</span>
        <span class="brand-meta">${identity.location}</span>
      </a>

      <nav class="nav-links" aria-label="Primary navigation">
        ${nav
          .map(
            (item) =>
              `<a href="#${item.id}" class="nav-link" data-nav-target="${item.id}">${item.label}</a>`
          )
          .join('')}
      </nav>

      <div class="nav-actions">
        <a href="#math-academics" class="btn btn-ghost btn-sm mono nav-cta-desktop">
          AIME · 103.5
        </a>
        <button
          type="button"
          id="theme-toggle-btn"
          class="theme-toggle-btn"
          aria-label="Toggle light theme"
          aria-pressed="false"
        >
          <span id="theme-toggle-icon" style="display: inline-flex;"></span>
          <span id="theme-toggle-label" class="theme-toggle-label"></span>
        </button>
        <button
          type="button"
          class="mobile-menu-btn"
          aria-label="Toggle navigation menu"
          aria-expanded="false"
          aria-controls="mobile-nav-panel"
          id="mobile-menu-btn"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
            <line x1="4" y1="7" x2="20" y2="7"></line>
            <line x1="4" y1="12" x2="20" y2="12"></line>
            <line x1="4" y1="17" x2="20" y2="17"></line>
          </svg>
        </button>
      </div>
    </div>

    <nav id="mobile-nav-panel" class="mobile-nav-panel" aria-label="Mobile navigation">
      ${nav
        .map(
          (item) =>
            `<a href="#${item.id}" class="nav-link" data-mobile-nav-link>${item.label}</a>`
        )
        .join('')}
    </nav>
  `;

  // Wire Theme Toggle
  const themeBtn = container.querySelector('#theme-toggle-btn');
  const themeIcon = container.querySelector('#theme-toggle-icon');
  const themeLabel = container.querySelector('#theme-toggle-label');

  const syncThemeButton = (theme) => {
    const isLight = theme === 'light';
    themeIcon.innerHTML = isLight ? MOON_ICON : SUN_ICON;
    themeLabel.textContent = isLight ? 'Dark' : 'Light';
    themeBtn.setAttribute('aria-pressed', String(isLight));
    themeBtn.setAttribute(
      'aria-label',
      isLight ? 'Switch to dark theme' : 'Switch to light theme'
    );
    themeBtn.setAttribute(
      'title',
      isLight ? 'Switch to dark theme' : 'Switch to light theme'
    );
  };

  syncThemeButton(themeController.getTheme());

  themeBtn.addEventListener('click', () => {
    const next = themeController.toggle();
    syncThemeButton(next);
  });

  // Wire Mobile Menu
  const menuBtn = container.querySelector('#mobile-menu-btn');
  const mobilePanel = container.querySelector('#mobile-nav-panel');

  const closeMobile = () => {
    mobilePanel.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
  };

  menuBtn.addEventListener('click', () => {
    const isOpen = mobilePanel.classList.toggle('is-open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  mobilePanel.querySelectorAll('[data-mobile-nav-link]').forEach((link) => {
    link.addEventListener('click', closeMobile);
  });

  // Scroll-spy for desktop nav links (clears active state when back at #hero)
  const navLinks = Array.from(container.querySelectorAll('[data-nav-target]'));
  const observedSections = ['hero', ...nav.map((item) => item.id)]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if ('IntersectionObserver' in window && observedSections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((el) => {
              el.classList.toggle('is-active', id !== 'hero' && el.dataset.navTarget === id);
            });
          }
        });
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0.01 }
    );
    observedSections.forEach((sec) => spy.observe(sec));
  }
}
