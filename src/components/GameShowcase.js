/**
 * Featured Project — 2D Browser Strategy Game (Age of Empires-inspired)
 * Includes:
 *  - Auto-swapping playable iframe slot (when `game.embedUrl` is filled)
 *  - Lightweight interactive 2D RTS Canvas preview (click to set rally point, spawn unit, pause/play)
 *  - 3 Architecture Notes (Simulation loop, Rendering perf, 2.5D/3D trade-offs)
 *  - Inline expandable Quick Build Notes + trigger for full Devlog Drawer
 */

export function renderGameShowcase(container, data, { onOpenDevlog, showToast }) {
  const { game } = data;
  const hasEmbed = Boolean(game.embedUrl && game.embedUrl.trim().length > 0);

  container.innerHTML = `
    <div class="container" data-reveal>
      <div class="section-header">
        <div class="section-kicker">
          <span class="kicker-coord">04 //</span>
          <span>SIDE ENGINEERING PROJECT</span>
        </div>
        <h2 id="game-heading" class="section-title">${game.title}</h2>
        <p class="section-subtitle">${game.summary}</p>
      </div>

      <div class="game-shell">
        <div class="game-stage-header">
          <div class="game-stage-title">
            <span class="status-dot" aria-hidden="true"></span>
            <span>${game.codename}</span>
            <span style="color: var(--text-muted);">·</span>
            <span>${game.status}</span>
          </div>
          <div class="game-stage-controls">
            ${
              !hasEmbed
                ? `
                  <button type="button" class="btn btn-ghost btn-sm mono" id="rts-spawn-btn">+ Spawn Unit</button>
                  <button type="button" class="btn btn-ghost btn-sm mono" id="rts-toggle-btn" aria-pressed="false">Pause Sim</button>
                `
                : ''
            }
            <button type="button" class="btn btn-secondary btn-sm mono" data-open-devlog>
              Devlog / Build Notes
            </button>
          </div>
        </div>

        <div class="game-viewport-wrap game-viewport-compact" id="game-viewport-wrap">
          ${
            hasEmbed
              ? `<iframe src="${game.embedUrl}" title="${game.title} Playable Build" class="game-canvas" loading="lazy" allow="fullscreen"></iframe>`
              : `
                <canvas id="rts-preview-canvas" class="game-canvas" aria-label="Interactive 2D RTS simulation preview. Click anywhere on the map to set a unit rally point."></canvas>
                <div class="game-hud-overlay">
                  <div class="game-hud-top">
                    <div class="hud-chip hud-chip-desktop">
                      <span>MODE</span>
                      <strong>2D Tactical Sim Preview</strong>
                    </div>
                    <div class="hud-chip" id="rts-telemetry">
                      <span>FPS</span>
                      <strong id="rts-fps">60</strong>
                      <span>· UNITS</span>
                      <strong id="rts-units">9</strong>
                      <span>· GOLD</span>
                      <strong id="rts-gold">140</strong>
                    </div>
                  </div>
                  <div class="game-hud-bottom">
                    <div class="hud-chip">
                      <span>Tap map to set rally · Swap <code>game.embedUrl</code> for build</span>
                    </div>
                  </div>
                </div>
              `
          }
        </div>

        <div class="game-body">
          <div class="game-intro-row">
            <div style="display: flex; flex-wrap: wrap; gap: 0.6rem;">
              ${game.metrics
                .map(
                  (m) => `
                    <div class="badge">
                      <span style="color: var(--text-muted);">${m.label}:</span>
                      <span style="color: var(--text-primary);">${m.value}</span>
                    </div>
                  `
                )
                .join('')}
            </div>

            <div class="game-actions-col">
              <a
                href="${game.demoUrl}"
                class="btn btn-primary btn-sm"
                id="game-demo-link"
                ${game.demoUrl.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''}
              >
                Play / Request Build
              </a>
              <a
                href="${game.repoUrl}"
                class="btn btn-secondary btn-sm"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub Repo
              </a>
              <button type="button" class="btn btn-ghost btn-sm" data-open-devlog>
                Full Devlog →
              </button>
            </div>
          </div>

          <!-- Architecture Breakdown -->
          <div class="arch-grid" aria-label="Engine architecture notes">
            ${game.architecture
              .map(
                (item) => `
                  <article class="arch-card">
                    <span class="arch-card-index">${item.index}</span>
                    <h3>${item.title}</h3>
                    <p>${item.body}</p>
                    <div class="arch-spec-list">
                      ${item.specs.map((spec) => `<span class="badge">${spec}</span>`).join('')}
                    </div>
                  </article>
                `
              )
              .join('')}
          </div>

          <!-- Expandable Inline Devlog Breakdown -->
          <div class="build-notes-accordion">
            <button
              type="button"
              class="accordion-trigger"
              id="build-notes-toggle"
              aria-expanded="false"
              aria-controls="build-notes-panel"
            >
              <span>QUICK BUILD NOTES &amp; ENGINEERING TRADE-OFFS (${game.devlog.length} ENTRIES)</span>
              <span class="accordion-chevron" aria-hidden="true">▼</span>
            </button>
            <div id="build-notes-panel" class="accordion-panel">
              <div class="devlog-mini-list">
                ${game.devlog
                  .map(
                    (entry) => `
                      <div class="devlog-mini-item">
                        <div class="devlog-mini-date">${entry.date} · ${entry.tag}</div>
                        <div class="devlog-mini-title">${entry.title}</div>
                        <p class="devlog-mini-body">${entry.summary}</p>
                      </div>
                    `
                  )
                  .join('')}
              </div>
              <div style="margin-top: 0.9rem; display: flex; justify-content: flex-end;">
                <button type="button" class="btn btn-ghost btn-sm mono" data-open-devlog>
                  Open Full Technical Devlog Drawer →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  // Wire devlog triggers
  container.querySelectorAll('[data-open-devlog]').forEach((btn) => {
    btn.addEventListener('click', onOpenDevlog);
  });

  // Wire inline accordion
  const accBtn = container.querySelector('#build-notes-toggle');
  const accPanel = container.querySelector('#build-notes-panel');
  accBtn.addEventListener('click', () => {
    const isOpen = accPanel.classList.toggle('is-open');
    accBtn.setAttribute('aria-expanded', String(isOpen));
  });

  // Start lightweight 2D RTS preview if no external iframe embed is set
  if (!hasEmbed) {
    initRtsPreviewCanvas(container, showToast);
  }
}

/**
 * Lightweight, zero-dependency 2D RTS simulation preview.
 * Uses a fixed 20Hz simulation accumulator and pauses when offscreen.
 */
function initRtsPreviewCanvas(container, showToast) {
  const canvas = container.querySelector('#rts-preview-canvas');
  const wrap = container.querySelector('#game-viewport-wrap');
  const fpsEl = container.querySelector('#rts-fps');
  const unitsEl = container.querySelector('#rts-units');
  const goldEl = container.querySelector('#rts-gold');
  const spawnBtn = container.querySelector('#rts-spawn-btn');
  const toggleBtn = container.querySelector('#rts-toggle-btn');

  if (!canvas || !wrap) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let width = 800;
  let height = 420;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  const state = {
    paused: prefersReduced,
    inView: true,
    gold: 140,
    rally: { x: 0.58, y: 0.48 },
    townCenter: { x: 0.24, y: 0.53 },
    resources: [
      { x: 0.80, y: 0.34, kind: 'gold', label: 'GOLD' },
      { x: 0.77, y: 0.67, kind: 'wood', label: 'WOOD' },
      { x: 0.50, y: 0.32, kind: 'gold', label: 'STONE' },
    ],
    units: [],
    pulseTime: 0,
  };

  const createUnit = (idx) => {
    const isGatherer = idx % 3 !== 0;
    const res = state.resources[idx % state.resources.length];
    return {
      x: state.townCenter.x + (Math.random() - 0.5) * 0.08,
      y: state.townCenter.y + (Math.random() - 0.5) * 0.08,
      role: isGatherer ? 'villager' : 'scout',
      carrying: false,
      targetRes: res,
      angle: Math.random() * Math.PI * 2,
      speed: isGatherer ? 0.075 : 0.105,
    };
  };

  for (let i = 0; i < 9; i++) {
    state.units.push(createUnit(i));
  }

  const resize = () => {
    const rect = wrap.getBoundingClientRect();
    width = Math.max(320, Math.floor(rect.width));
    height = Math.max(260, Math.floor(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  };

  const stepSim = (dt) => {
    state.pulseTime += dt;

    for (const u of state.units) {
      let tx;
      let ty;
      if (u.role === 'villager') {
        if (u.carrying) {
          tx = state.townCenter.x;
          ty = state.townCenter.y;
        } else {
          tx = u.targetRes.x;
          ty = u.targetRes.y;
        }
      } else {
        // Patrol near rally point in a clean tactical orbit
        u.angle += dt * 0.85;
        tx = state.rally.x + Math.cos(u.angle) * 0.065;
        ty = state.rally.y + Math.sin(u.angle) * 0.095;
      }

      const dx = tx - u.x;
      const dy = ty - u.y;
      const dist = Math.hypot(dx, dy);

      if (dist > 0.012) {
        u.x += (dx / dist) * u.speed * dt;
        u.y += (dy / dist) * u.speed * dt;
      } else if (u.role === 'villager') {
        if (u.carrying) {
          u.carrying = false;
          state.gold += 10;
          goldEl.textContent = String(state.gold);
        } else {
          u.carrying = true;
        }
      }
    }
  };

  const draw = () => {
    const isLight = document.documentElement.dataset.theme === 'light';
    const pal = isLight
      ? {
          bg: '#eef2f6',
          grid: 'rgba(15, 23, 42, 0.075)',
          ring: 'rgba(15, 138, 88, 0.25)',
          rallyLine: 'rgba(26, 107, 179, 0.42)',
          rallyRing: 'rgba(26, 107, 179, 0.85)',
          rallyDot: '#1a6bb3',
          goldFill: 'rgba(163, 100, 5, 0.16)',
          goldStroke: 'rgba(163, 100, 5, 0.78)',
          woodFill: 'rgba(15, 138, 88, 0.15)',
          woodStroke: 'rgba(15, 138, 88, 0.72)',
          label: 'rgba(15, 23, 42, 0.68)',
          tcBg: '#dff1e9',
          tcStroke: '#0f8a58',
          tcInner: 'rgba(15, 138, 88, 0.22)',
          tcLabel: '#0f8a58',
          scoutRing: 'rgba(26, 107, 179, 0.55)',
          scoutDot: '#1a6bb3',
          carryDot: '#b87006',
          villagerDot: '#0f8a58',
        }
      : {
          bg: '#0a0e13',
          grid: 'rgba(255, 255, 255, 0.04)',
          ring: 'rgba(62, 207, 142, 0.14)',
          rallyLine: 'rgba(108, 180, 238, 0.28)',
          rallyRing: 'rgba(108, 180, 238, 0.75)',
          rallyDot: '#6cb4ee',
          goldFill: 'rgba(226, 183, 107, 0.16)',
          goldStroke: 'rgba(226, 183, 107, 0.65)',
          woodFill: 'rgba(62, 207, 142, 0.14)',
          woodStroke: 'rgba(62, 207, 142, 0.55)',
          label: 'rgba(255, 255, 255, 0.55)',
          tcBg: '#182421',
          tcStroke: '#3ecf8e',
          tcInner: 'rgba(62, 207, 142, 0.24)',
          tcLabel: '#3ecf8e',
          scoutRing: 'rgba(108, 180, 238, 0.55)',
          scoutDot: '#6cb4ee',
          carryDot: '#e2b76b',
          villagerDot: '#3ecf8e',
        };

    // Background terrain slate / blueprint paper
    ctx.fillStyle = pal.bg;
    ctx.fillRect(0, 0, width, height);

    // Subtle tactical tile grid
    ctx.strokeStyle = pal.grid;
    ctx.lineWidth = 1;
    const stepX = 48;
    const stepY = 32;
    ctx.beginPath();
    for (let x = 0; x <= width; x += stepX) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
    }
    for (let y = 0; y <= height; y += stepY) {
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
    }
    ctx.stroke();

    // Soft tactical territory rings around Town Center
    const tcX = state.townCenter.x * width;
    const tcY = state.townCenter.y * height;

    ctx.strokeStyle = pal.ring;
    ctx.setLineDash([4, 5]);
    ctx.beginPath();
    ctx.arc(tcX, tcY, Math.min(width, height) * 0.25, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Rally point marker + path line
    const rx = state.rally.x * width;
    const ry = state.rally.y * height;

    ctx.strokeStyle = pal.rallyLine;
    ctx.lineWidth = 1.25;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(tcX, tcY);
    ctx.lineTo(rx, ry);
    ctx.stroke();
    ctx.setLineDash([]);

    const pulse = 8 + Math.sin(state.pulseTime * 3.5) * 3;
    ctx.strokeStyle = pal.rallyRing;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(rx, ry, pulse, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = pal.rallyDot;
    ctx.beginPath();
    ctx.arc(rx, ry, 3, 0, Math.PI * 2);
    ctx.fill();

    // Draw resource nodes
    for (const res of state.resources) {
      const x = res.x * width;
      const y = res.y * height;
      const isGold = res.kind === 'gold';

      ctx.fillStyle = isGold ? pal.goldFill : pal.woodFill;
      ctx.strokeStyle = isGold ? pal.goldStroke : pal.woodStroke;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(x, y - 13);
      ctx.lineTo(x + 15, y);
      ctx.lineTo(x, y + 13);
      ctx.lineTo(x - 15, y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = pal.label;
      ctx.font = '500 10px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillText(res.label, x, y + 25);
    }

    // Draw Town Center
    ctx.fillStyle = pal.tcBg;
    ctx.strokeStyle = pal.tcStroke;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.rect(tcX - 24, tcY - 18, 48, 36);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = pal.tcInner;
    ctx.fillRect(tcX - 16, tcY - 10, 32, 20);

    ctx.fillStyle = pal.tcLabel;
    ctx.font = '600 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.fillText('TOWN CENTER', tcX, tcY + 32);

    // Draw Units
    for (const u of state.units) {
      const ux = u.x * width;
      const uy = u.y * height;

      if (u.role === 'scout') {
        ctx.strokeStyle = pal.scoutRing;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(ux, uy, 8, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.fillStyle =
        u.role === 'scout'
          ? pal.scoutDot
          : u.carrying
            ? pal.carryDot
            : pal.villagerDot;
      ctx.beginPath();
      ctx.arc(ux, uy, 4.2, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  // Click map to move rally point
  canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect();
    state.rally.x = Math.min(0.92, Math.max(0.08, (e.clientX - rect.left) / rect.width));
    state.rally.y = Math.min(0.86, Math.max(0.14, (e.clientY - rect.top) / rect.height));
    draw();
  });

  // Controls
  if (spawnBtn) {
    spawnBtn.addEventListener('click', () => {
      if (state.units.length >= 24) {
        showToast('Preview cap reached (24 units) — keeps demo crisp.');
        return;
      }
      state.units.push(createUnit(state.units.length));
      unitsEl.textContent = String(state.units.length);
      draw();
    });
  }

  if (toggleBtn) {
    toggleBtn.textContent = state.paused ? 'Resume Sim' : 'Pause Sim';
    toggleBtn.setAttribute('aria-pressed', String(state.paused));
    toggleBtn.addEventListener('click', () => {
      state.paused = !state.paused;
      toggleBtn.textContent = state.paused ? 'Resume Sim' : 'Pause Sim';
      toggleBtn.setAttribute('aria-pressed', String(state.paused));
    });
  }

  // Pause rendering when scrolled out of view
  if ('IntersectionObserver' in window) {
    const visObserver = new IntersectionObserver(
      (entries) => {
        state.inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    visObserver.observe(wrap);
  }

  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('themechange', draw);
  resize();

  // Fixed-timestep loop (20Hz sim, 60Hz render)
  let last = performance.now();
  let acc = 0;
  const FIXED_DT = 1 / 20;
  let frameCount = 0;
  let fpsTimer = last;

  const loop = (now) => {
    const rawDt = Math.min((now - last) / 1000, 0.1);
    last = now;

    if (!state.paused && state.inView) {
      acc += rawDt;
      while (acc >= FIXED_DT) {
        stepSim(FIXED_DT);
        acc -= FIXED_DT;
      }
      draw();

      frameCount++;
      if (now - fpsTimer >= 650) {
        const fps = Math.round((frameCount * 1000) / (now - fpsTimer));
        if (fpsEl && fps > 0) fpsEl.textContent = String(Math.min(fps, 144));
        frameCount = 0;
        fpsTimer = now;
      }
    } else {
      frameCount = 0;
      fpsTimer = now;
    }

    requestAnimationFrame(loop);
  };

  requestAnimationFrame(loop);
}
