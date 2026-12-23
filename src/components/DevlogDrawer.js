/**
 * Accessible Slide-Over Devlog / Build Notes Drawer
 * Supports Escape-to-close, backdrop dismiss, and clean scroll isolation.
 */

export function createDevlogDrawer(container, data) {
  const { game } = data;

  container.innerHTML = `
    <div class="drawer-backdrop" id="devlog-backdrop" aria-hidden="true"></div>
    <aside
      id="devlog-panel"
      class="drawer-panel"
      role="dialog"
      aria-modal="true"
      aria-labelledby="devlog-drawer-title"
      aria-hidden="true"
    >
      <div class="drawer-header">
        <div>
          <div class="mono" style="font-size: 0.7rem; color: var(--accent-emerald);">
            ${game.codename} // BUILD NOTES
          </div>
          <h2 id="devlog-drawer-title" class="card-title">Devlog &amp; Architecture Notes</h2>
        </div>
        <button type="button" class="btn btn-ghost btn-sm mono" id="devlog-close-btn" aria-label="Close devlog drawer">
          ESC ✕
        </button>
      </div>

      <div class="drawer-body">
        <p class="card-body">
          Engineering notes from building a fast 2D Age-of-Empires-style strategy engine in the browser—covering simulation stability, frame budgets, and 2D vs. 3D trade-offs.
        </p>

        <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
          ${game.metrics
            .map((m) => `<span class="badge">${m.label}: <strong style="color: var(--text-primary);">${m.value}</strong></span>`)
            .join('')}
        </div>

        ${game.devlog
          .map(
            (entry) => `
              <article class="devlog-entry">
                <div class="devlog-entry-head">
                  <span class="mono text-amber" style="font-size: 0.74rem;">${entry.date}</span>
                  <span class="badge badge-sky">${entry.tag}</span>
                </div>
                <h3 class="card-title" style="font-size: 1.02rem;">${entry.title}</h3>
                <p class="card-body">${entry.summary}</p>
                <ul class="devlog-entry-list">
                  ${entry.bullets.map((b) => `<li>${b}</li>`).join('')}
                </ul>
              </article>
            `
          )
          .join('')}

        <div class="summer-note" style="margin-top: 0.25rem;">
          Want to add a new devlog entry? Append an object to <code>portfolioData.game.devlog</code> in <code>src/data/portfolioData.js</code>.
        </div>
      </div>
    </aside>
  `;

  const backdrop = container.querySelector('#devlog-backdrop');
  const panel = container.querySelector('#devlog-panel');
  const closeBtn = container.querySelector('#devlog-close-btn');
  let lastFocused = null;

  const open = () => {
    lastFocused = document.activeElement;
    backdrop.classList.add('is-open');
    panel.classList.add('is-open');
    panel.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  };

  const close = () => {
    backdrop.classList.remove('is-open');
    panel.classList.remove('is-open');
    panel.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  };

  backdrop.addEventListener('click', close);
  closeBtn.addEventListener('click', close);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && panel.classList.contains('is-open')) {
      close();
    }
  });

  return { open, close };
}
