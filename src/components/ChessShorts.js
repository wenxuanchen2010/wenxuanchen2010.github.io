/**
 * Chess & YouTube Shorts Section
 * - 2000 Chess.com rating (@Remember9525)
 * - Lightweight interactive 8x8 tactical opening board preview
 * - Filterable YouTube Shorts shelf (auto-embeds real YouTube Short IDs when added)
 * - Retention & Hook Experiment Log
 */

// Use solid silhouette chess glyphs for both sides so white pieces stay crisp
// with clean fill + outline across both dark and light themes.
const PIECE_UNICODE = {
  K: '♚', Q: '♛', R: '♜', B: '♝', N: '♞', P: '♟',
  k: '♚', q: '♛', r: '♜', b: '♝', n: '♞', p: '♟',
};

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
const RANKS = ['8', '7', '6', '5', '4', '3', '2', '1'];

export function renderChessShorts(container, data, { showToast }) {
  const { chessShorts } = data;
  let activeStudyIndex = 0;
  let activeShortFilter = 'all';

  container.innerHTML = `
    <div class="container" data-reveal>
      <div class="section-header">
        <div class="section-kicker">
          <span class="kicker-coord">03 //</span>
          <span>CHESS &amp; SHORT-FORM CONTENT</span>
        </div>
        <h2 id="chess-heading" class="section-title">2000-rated chess &amp; YouTube Shorts</h2>
        <p class="section-subtitle">${chessShorts.bio}</p>
      </div>

      <!-- Chess Profile + Interactive Tactical Board -->
      <div class="chess-top-layout">
        <article class="card chess-profile-card">
          <div>
            <div class="card-header">
              <span class="badge badge-amber">${chessShorts.platform} Rating</span>
              <a
                href="${chessShorts.profileUrl}"
                class="chess-handle-pill"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>@${chessShorts.handle}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>

            <div class="chess-rating-row" style="margin-bottom: 1rem;">
              <span class="chess-elo">${chessShorts.rating}</span>
              <span class="mono" style="font-size: 0.85rem; color: var(--text-secondary);">
                Peak / Current Benchmark
              </span>
            </div>

            <p class="card-body" style="margin-bottom: 1.15rem;">
              Focuses on sharp, forcing tactical openings—then pairs chess clips with short game-engineering breakdowns so viewers get concrete calculation on the board and clean systems thinking in code.
            </p>

            <div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.65rem; padding: 0.85rem; border-radius: var(--radius-sm); background: var(--bg-surface); border: 1px solid var(--border-subtle);">
              <div>
                <div class="mono" style="font-size: 0.68rem; color: var(--text-muted); text-transform: uppercase;">Primary Format</div>
                <div style="font-family: var(--font-display); font-size: 0.92rem; font-weight: 600;">35–50s Tactical Hooks</div>
              </div>
              <div>
                <div class="mono" style="font-size: 0.68rem; color: var(--text-muted); text-transform: uppercase;">Content Pairing</div>
                <div style="font-family: var(--font-display); font-size: 0.92rem; font-weight: 600;">Openings + 2D Engine Clips</div>
              </div>
            </div>
          </div>

          <div style="display: flex; flex-wrap: wrap; gap: 0.65rem;">
            <a
              href="${chessShorts.profileUrl}"
              class="btn btn-secondary btn-sm"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Chess.com Profile ↗
            </a>
            <a
              href="${chessShorts.youtubeChannelUrl}"
              class="btn btn-ghost btn-sm"
              target="_blank"
              rel="noopener noreferrer"
            >
              YouTube Shorts Channel ↗
            </a>
          </div>
        </article>

        <!-- Minimalist Tactical Board Study Widget -->
        <aside class="card mini-board-card" aria-label="Interactive opening study board">
          <div class="tactic-tabs" role="tablist" aria-label="Select opening study">
            ${chessShorts.boardStudies
              .map(
                (study, idx) => `
                  <button
                    type="button"
                    role="tab"
                    aria-selected="${idx === 0 ? 'true' : 'false'}"
                    class="filter-pill ${idx === 0 ? 'is-active' : ''}"
                    data-study-idx="${idx}"
                  >
                    ${study.label}
                  </button>
                `
              )
              .join('')}
          </div>

          <div id="mini-board-grid" class="mini-board-wrap" role="img" aria-label="Chessboard position"></div>

          <div style="text-align: center;">
            <div id="study-moves" class="mono text-amber" style="font-size: 0.78rem; margin-bottom: 0.25rem;"></div>
            <p id="study-note" class="card-body" style="font-size: 0.8rem;"></p>
          </div>
        </aside>
      </div>

      <!-- YouTube Shorts Showcase Shelf -->
      <div class="shorts-toolbar">
        <div>
          <h3 class="card-title">Shorts &amp; Playlist Slots</h3>
          <p class="mono" style="font-size: 0.74rem; color: var(--text-muted);">
            Drop real YouTube Short IDs into <code>portfolioData.js</code> to activate instant playback.
          </p>
        </div>

        <div class="filter-bar" role="tablist" aria-label="Filter Shorts">
          <button type="button" role="tab" aria-selected="true" class="filter-pill is-active" data-short-filter="all">All</button>
          <button type="button" role="tab" aria-selected="false" class="filter-pill" data-short-filter="chess">Chess Openings</button>
          <button type="button" role="tab" aria-selected="false" class="filter-pill" data-short-filter="gamedev">Game Dev</button>
        </div>
      </div>

      <div id="shorts-grid" class="shorts-grid"></div>

      <!-- Retention & Experiment Notes -->
      <div class="experiments-panel">
        <div class="card-header" style="margin-bottom: 0;">
          <div>
            <div class="mono" style="font-size: 0.72rem; color: var(--accent-emerald); margin-bottom: 0.2rem;">
              CONTENT LAB // RETENTION &amp; HOOK NOTES
            </div>
            <h3 class="card-title">What I’m testing across Shorts</h3>
          </div>
          <span class="badge">Iteration Log</span>
        </div>

        <div class="experiments-grid">
          ${chessShorts.experimentNotes
            .map(
              (exp) => `
                <article class="experiment-card">
                  <span class="experiment-label">${exp.label}</span>
                  <h4 style="font-family: var(--font-display); font-size: 0.96rem; font-weight: 600;">${exp.title}</h4>
                  <p class="card-body" style="font-size: 0.83rem;">${exp.detail}</p>
                </article>
              `
            )
            .join('')}
        </div>
      </div>
    </div>
  `;

  // Render tactical board position
  const boardEl = container.querySelector('#mini-board-grid');
  const movesEl = container.querySelector('#study-moves');
  const noteEl = container.querySelector('#study-note');
  const studyBtns = Array.from(container.querySelectorAll('[data-study-idx]'));

  const drawBoard = () => {
    const study = chessShorts.boardStudies[activeStudyIndex];
    const squares = [];

    for (let r = 0; r < 8; r++) {
      for (let f = 0; f < 8; f++) {
        const sqName = `${FILES[f]}${RANKS[r]}`;
        const isLight = (r + f) % 2 === 0;
        const piece = study.pieces[sqName];
        const isWhitePiece = piece && piece === piece.toUpperCase();
        const isHighlight = study.highlights.includes(sqName);
        const isTarget = study.targets.includes(sqName);

        let cls = `board-sq ${isLight ? 'is-light' : 'is-dark'}`;
        if (isHighlight) cls += ' is-highlight';
        if (isTarget) cls += ' is-target';

        squares.push(`
          <div class="${cls}" title="${sqName}">
            ${f === 0 ? `<span class="board-coord-label board-coord-rank">${RANKS[r]}</span>` : ''}
            ${r === 7 ? `<span class="board-coord-label board-coord-file">${FILES[f]}</span>` : ''}
            ${
              piece
                ? `<span class="board-piece ${isWhitePiece ? 'is-white' : 'is-black'}">${PIECE_UNICODE[piece]}</span>`
                : ''
            }
          </div>
        `);
      }
    }

    boardEl.innerHTML = squares.join('');
    boardEl.setAttribute('aria-label', `${study.label} opening position: ${study.moves}`);
    movesEl.textContent = study.moves;
    noteEl.textContent = study.note;
  };

  studyBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeStudyIndex = Number(btn.dataset.studyIdx);
      studyBtns.forEach((b, i) => {
        b.classList.toggle('is-active', i === activeStudyIndex);
        b.setAttribute('aria-selected', String(i === activeStudyIndex));
      });
      drawBoard();
    });
  });

  drawBoard();

  // Render Shorts Grid
  const shortsGrid = container.querySelector('#shorts-grid');
  const shortFilterBtns = Array.from(container.querySelectorAll('[data-short-filter]'));

  const renderShorts = () => {
    const list =
      activeShortFilter === 'all'
        ? chessShorts.shorts
        : chessShorts.shorts.filter((s) => s.category === activeShortFilter);

    shortsGrid.innerHTML = list
      .map(
        (short) => `
          <article class="card card-interactive short-card" data-short-id="${short.id}">
            <div class="short-frame" data-short-frame="${short.id}">
              <div class="short-frame-grid" aria-hidden="true"></div>
              <div class="short-frame-top">
                <span class="badge ${short.category === 'chess' ? 'badge-amber' : 'badge-sky'}">
                  ${short.categoryLabel}
                </span>
                <span class="mono" style="font-size: 0.7rem; color: var(--text-muted);">${short.duration}</span>
              </div>

              <div class="short-play-center">
                <button
                  type="button"
                  class="short-play-btn"
                  aria-label="Play ${short.title}"
                  data-play-short="${short.id}"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <polygon points="7 4 20 12 7 20 7 4"></polygon>
                  </svg>
                </button>
                <div class="short-hook-preview">“${short.hook}”</div>
              </div>

              <div class="short-frame-bottom">
                <span class="mono" style="font-size: 0.68rem; color: var(--text-muted);">9:16 SHORT SLOT</span>
                <span class="mono" style="font-size: 0.68rem; color: var(--accent-emerald);">
                  ${short.youtubeId ? 'READY' : 'PLACEHOLDER'}
                </span>
              </div>
            </div>

            <div class="short-details">
              <h4 class="short-title">${short.title}</h4>
              <p class="short-note">${short.note}</p>
            </div>
          </article>
        `
      )
      .join('');

    shortsGrid.querySelectorAll('[data-play-short]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const shortObj = chessShorts.shorts.find((s) => s.id === btn.dataset.playShort);
        if (!shortObj) return;
        if (shortObj.youtubeId && shortObj.youtubeId.trim().length > 0) {
          const frame = shortsGrid.querySelector(`[data-short-frame="${shortObj.id}"]`);
          frame.innerHTML = `
            <iframe
              class="short-embed-iframe"
              src="https://www.youtube-nocookie.com/embed/${shortObj.youtubeId}?autoplay=1&rel=0"
              title="${shortObj.title}"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowfullscreen
            ></iframe>
          `;
        } else {
          showToast(`Slot ready: add a YouTube ID for "${shortObj.title}" in src/data/portfolioData.js`);
        }
      });
    });
  };

  shortFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeShortFilter = btn.dataset.shortFilter;
      shortFilterBtns.forEach((b) => {
        const active = b.dataset.shortFilter === activeShortFilter;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderShorts();
    });
  });

  renderShorts();
}
