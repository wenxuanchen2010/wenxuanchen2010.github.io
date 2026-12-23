/**
 * Flagship Section (01 //) — Competitive Math & Academics
 * Highlights AIME qualification (103.5 AMC 10A), Top 4 ICTM at Neuqua Valley,
 * interactive Mathematical Focus & Contest Prep Notes, GPA rigor + momentum,
 * and 9th -> 10th -> 11th course trajectory.
 */

export function renderMathAcademics(container, data) {
  const { mathAcademics } = data;
  const { mathHighlights, focusAreas, prepNotes, gpaSnapshot, years } = mathAcademics;

  const getLevelClass = (level) => {
    if (level === 'AP') return 'is-ap';
    if (level === 'Honors' || level === '4.0') return 'is-honors';
    return '';
  };

  container.innerHTML = `
    <div class="container" data-reveal>
      <div class="section-header">
        <div class="section-kicker">
          <span class="kicker-coord">01 //</span>
          <span>COMPETITIVE MATH &amp; ACADEMICS</span>
        </div>
        <h2 id="math-heading" class="section-title">Contest mathematics &amp; academic trajectory</h2>
        <p class="section-subtitle">
          Mathematics is the core of how I think and learn—from timed AMC/AIME and ICTM problem-solving to an accelerating Honors and AP STEM schedule at Neuqua Valley High School.
        </p>
      </div>

      <!-- Flagship Competitive Math Cards -->
      <div class="math-top-grid">
        ${mathHighlights
          .map(
            (item) => `
              <article class="card metric-hero-card">
                <div class="card-header" style="margin-bottom: 0;">
                  <span class="badge badge-emerald">${item.badge}</span>
                </div>
                <div class="metric-big text-emerald">${item.metric}</div>
                <h3 class="card-title">${item.title}</h3>
                <p class="card-body">${item.detail}</p>
                <div style="display: flex; flex-wrap: wrap; gap: 0.4rem; margin-top: auto; padding-top: 0.35rem;">
                  ${item.tags.map((t) => `<span class="badge">${t}</span>`).join('')}
                </div>
              </article>
            `
          )
          .join('')}
      </div>

      <!-- Core Mathematical Focus Areas -->
      <div class="math-focus-panel">
        <div class="card-header" style="margin-bottom: 1rem;">
          <div>
            <div class="mono" style="font-size: 0.72rem; color: var(--accent-emerald); margin-bottom: 0.2rem;">
              MATHEMATICAL FOCUS // DOMAINS &amp; HABITS
            </div>
            <h3 class="card-title">Where I spend my problem-solving time</h3>
          </div>
          <span class="badge badge-emerald">AMC · AIME · ICTM</span>
        </div>

        <div class="arch-grid">
          ${focusAreas
            .map(
              (area) => `
                <article class="arch-card">
                  <span class="arch-card-index">${area.code}</span>
                  <h3>${area.title}</h3>
                  <p>${area.summary}</p>
                  <p class="mono" style="font-size: 0.74rem; color: var(--text-muted); margin-top: auto; padding-top: 0.55rem; border-top: 1px solid var(--border-subtle);">
                    ${area.connection}
                  </p>
                </article>
              `
            )
            .join('')}
        </div>

        <!-- Expandable Contest Prep Notes -->
        <div class="build-notes-accordion" style="margin-top: 1rem;">
          <button
            type="button"
            class="accordion-trigger"
            id="math-prep-toggle"
            aria-expanded="false"
            aria-controls="math-prep-panel"
          >
            <span>CONTEST PREP &amp; STUDY HABITS (${prepNotes.length} NOTES)</span>
            <span class="accordion-chevron" aria-hidden="true">▼</span>
          </button>
          <div id="math-prep-panel" class="accordion-panel">
            <div class="devlog-mini-list">
              ${prepNotes
                .map(
                  (note) => `
                    <div class="devlog-mini-item">
                      <div class="devlog-mini-date">${note.label}</div>
                      <div class="devlog-mini-title">${note.title}</div>
                      <p class="devlog-mini-body">${note.detail}</p>
                    </div>
                  `
                )
                .join('')}
            </div>
          </div>
        </div>
      </div>

      <!-- GPA Rigor + Momentum Banner -->
      <div class="gpa-banner" aria-label="Academic GPA and rigor snapshot">
        <div class="gpa-stat">
          <span class="gpa-stat-num">${gpaSnapshot.unweighted}</span>
          <span class="gpa-stat-label">Unweighted GPA</span>
        </div>
        <div class="gpa-stat">
          <span class="gpa-stat-num text-emerald">${gpaSnapshot.weighted}</span>
          <span class="gpa-stat-label">Weighted GPA</span>
        </div>
        <p class="card-body" style="margin: 0;">${gpaSnapshot.framing}</p>
      </div>

      <!-- 3-Year Academic Progression -->
      <div class="academics-grid">
        ${years
          .map(
            (yr) => `
              <article class="card year-card ${yr.isCurrent ? 'is-current' : ''}">
                <div class="card-header" style="margin-bottom: 0;">
                  <div>
                    <div class="mono" style="font-size: 0.72rem; color: var(--text-muted); margin-bottom: 0.2rem;">
                      ${yr.grade.toUpperCase()}
                    </div>
                    <h3 class="card-title">${yr.label}</h3>
                  </div>
                  <span class="badge ${yr.isCurrent ? 'badge-emerald' : ''}">${yr.status}</span>
                </div>

                <p class="card-body">${yr.summary}</p>

                <ul class="course-list">
                  ${yr.courses
                    .map(
                      (c) => `
                        <li class="course-item">
                          <span>${c.name}</span>
                          <span class="course-tag ${getLevelClass(c.level)}">${c.level}</span>
                        </li>
                      `
                    )
                    .join('')}
                </ul>

                ${
                  yr.summerNote
                    ? `<div class="summer-note">${yr.summerNote}</div>`
                    : ''
                }
              </article>
            `
          )
          .join('')}
      </div>
    </div>
  `;

  // Wire contest prep notes accordion
  const prepBtn = container.querySelector('#math-prep-toggle');
  const prepPanel = container.querySelector('#math-prep-panel');
  if (prepBtn && prepPanel) {
    prepBtn.addEventListener('click', () => {
      const isOpen = prepPanel.classList.toggle('is-open');
      prepBtn.setAttribute('aria-expanded', String(isOpen));
    });
  }
}
