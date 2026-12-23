/**
 * Athletics & Balance Section — Neuqua Valley Boys Soccer & Band Background
 */

export function renderAthleticsBalance(container, data) {
  const { athletics } = data;
  const { soccer, band } = athletics;

  container.innerHTML = `
    <div class="container" data-reveal>
      <div class="section-header">
        <div class="section-kicker">
          <span class="kicker-coord">05 //</span>
          <span>ATHLETICS &amp; BALANCE</span>
        </div>
        <h2 id="athletics-heading" class="section-title">Team discipline off the keyboard</h2>
        <p class="section-subtitle">
          Competing on the pitch and rehearsing in an ensemble keep my schedule grounded, collaborative, and steady under pressure.
        </p>
      </div>

      <div class="athletics-grid">
        <article class="card">
          <div class="card-header">
            <h3 class="card-title">${soccer.title}</h3>
            <span class="badge badge-emerald">Team Athletics</span>
          </div>
          <p class="card-body">${soccer.summary}</p>

          <div class="progression-steps" aria-label="Soccer team progression">
            ${soccer.progression
              .map(
                (step, idx) => `
                  <div class="progression-node ${step.current ? 'is-current' : ''}">
                    <span class="mono" style="font-size: 0.68rem; color: var(--text-muted);">${step.year}</span>
                    <strong style="font-family: var(--font-display); font-size: 0.96rem;">${step.team}</strong>
                  </div>
                  ${
                    idx < soccer.progression.length - 1
                      ? `<span class="progression-arrow" aria-hidden="true">→</span>`
                      : ''
                  }
                `
              )
              .join('')}
          </div>
        </article>

        <article class="card" style="display: flex; flex-direction: column; justify-content: space-between; gap: 1rem;">
          <div>
            <div class="card-header">
              <h3 class="card-title">${band.title}</h3>
              <span class="badge badge-sky">Music</span>
            </div>
            <p class="card-body">${band.summary}</p>
          </div>
          <div style="display: flex; flex-wrap: wrap; gap: 0.45rem;">
            ${band.tags.map((t) => `<span class="badge">${t}</span>`).join('')}
          </div>
        </article>
      </div>
    </div>
  `;
}
