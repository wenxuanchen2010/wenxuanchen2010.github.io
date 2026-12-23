/**
 * Hero Section — Centered on Wenxuan Chen & Competitive Math,
 * with Personal Profile Snapshot and Compact Telemetry Strip
 */

export function renderHero(container, data) {
  const { hero, identity } = data;

  const accentClassMap = {
    emerald: 'text-emerald',
    sky: 'text-sky',
    amber: 'text-amber',
  };

  container.innerHTML = `
    <div class="container">
      <div class="hero-layout">
        <div>
          <div class="hero-eyebrow">
            <span class="status-dot" aria-hidden="true"></span>
            <span>${hero.eyebrow}</span>
          </div>

          <h1 class="hero-headline hero-name-headline">
            ${hero.nameHeading}<span class="accent-word">.</span>
          </h1>

          <p class="hero-subheadline">
            <span class="accent-word">Competitive math</span>, quantitative rigor, and building systems on the side.
          </p>

          <p class="hero-intro">${hero.intro}</p>

          <div class="hero-ctas">
            ${hero.ctas
              .map(
                (cta) => `
                  <a href="${cta.href}" class="btn btn-${cta.variant}">
                    ${cta.label}
                    ${
                      cta.variant === 'primary'
                        ? `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`
                        : ''
                    }
                  </a>
                `
              )
              .join('')}
          </div>
        </div>

        <aside class="hero-board-card" aria-label="${identity.name} profile overview">
          <div class="hero-board-topbar">
            <span>WENXUAN CHEN // PROFILE</span>
            <span>NVHS · IL</span>
          </div>
          <div class="hero-pillar-list">
            ${hero.pillars
              .map(
                (pillar) => `
                  <a href="${pillar.href}" class="hero-pillar-item">
                    <span class="pillar-coord">${pillar.coord}</span>
                    <div>
                      <div class="pillar-label">${pillar.title}</div>
                      <div class="pillar-sub">${pillar.subtitle}</div>
                    </div>
                    <span class="pillar-metric ${accentClassMap[pillar.accent] || ''}">${pillar.metric}</span>
                  </a>
                `
              )
              .join('')}
          </div>
        </aside>
      </div>

      <div class="telemetry-strip" aria-label="Key metrics summary">
        ${hero.telemetry
          .map(
            (item) => `
              <div class="telemetry-cell">
                <span class="telemetry-label">${item.label}</span>
                <span class="telemetry-value">${item.value}</span>
              </div>
            `
          )
          .join('')}
      </div>
    </div>
  `;
}
