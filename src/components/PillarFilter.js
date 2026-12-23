/**
 * About Wenxuan & Filterable Highlights Index (02 //)
 */

export function renderPillarFilter(container, data) {
  const { highlights } = data;
  let activeTag = 'all';

  container.innerHTML = `
    <div class="container" data-reveal>
      <div class="section-header-row">
        <div>
          <div class="section-kicker">
            <span class="kicker-coord">02 //</span>
            <span>ABOUT WENXUAN &amp; HIGHLIGHTS</span>
          </div>
          <h2 id="highlights-heading" class="section-title">Beyond the scorecard</h2>
          <p class="section-subtitle" style="margin-top: 0.55rem;">${highlights.aboutSummary}</p>
        </div>

        <div class="filter-bar" role="tablist" aria-label="Filter highlights by area">
          ${highlights.tags
            .map(
              (tag) => `
                <button
                  type="button"
                  role="tab"
                  aria-selected="${tag.id === 'all' ? 'true' : 'false'}"
                  class="filter-pill ${tag.id === 'all' ? 'is-active' : ''}"
                  data-filter-tag="${tag.id}"
                >
                  ${tag.label}
                </button>
              `
            )
            .join('')}
        </div>
      </div>

      <div class="highlights-grid" id="highlights-grid" role="tabpanel"></div>
    </div>
  `;

  const gridEl = container.querySelector('#highlights-grid');
  const buttons = Array.from(container.querySelectorAll('[data-filter-tag]'));

  const renderCards = () => {
    const filtered =
      activeTag === 'all'
        ? highlights.items
        : highlights.items.filter((item) => item.category === activeTag);

    gridEl.innerHTML = filtered
      .map(
        (item) => `
          <article class="card card-interactive highlight-card">
            <div>
              <div class="highlight-meta">
                <span class="badge badge-${item.badgeTone}">${item.categoryLabel}</span>
                <span class="highlight-stat">${item.stat}</span>
              </div>
              <h3 class="card-title" style="margin-bottom: 0.5rem;">${item.title}</h3>
              <p class="card-body">${item.summary}</p>
            </div>
            <div class="highlight-footer">
              <span>#${item.category}</span>
              <a href="${item.href}" class="highlight-link">
                ${item.actionLabel}
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </article>
        `
      )
      .join('');
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTag = btn.dataset.filterTag;
      buttons.forEach((b) => {
        const isCurrent = b.dataset.filterTag === activeTag;
        b.classList.toggle('is-active', isCurrent);
        b.setAttribute('aria-selected', String(isCurrent));
      });
      renderCards();
    });
  });

  renderCards();
}
