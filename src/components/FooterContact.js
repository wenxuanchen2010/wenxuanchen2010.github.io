/**
 * Footer & Privacy-Safe Contact / Inquiry Block
 * Clean external links (Chess.com, YouTube, GitHub/Game Build) + message composer.
 * No personal phone number or physical address exposed.
 */

export function renderFooterContact(container, data, { showToast }) {
  const { contact, identity } = data;
  const year = new Date().getFullYear();

  container.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div>
          <div class="section-kicker" style="margin-bottom: 0.6rem;">
            <span class="kicker-coord">06 //</span>
            <span>LINKS &amp; INQUIRIES</span>
          </div>
          <h2 id="contact-heading" class="section-title" style="margin-bottom: 0.75rem;">
            ${contact.heading}
          </h2>
          <p class="card-body" style="max-width: 48ch;">${contact.subtext}</p>

          <div class="social-link-list">
            ${contact.links
              .map(
                (link) => `
                  <a
                    href="${link.url}"
                    class="social-link-row"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <div class="social-link-left">
                      <span class="badge">${link.tag}</span>
                      <div>
                        <div class="social-link-name">${link.name}</div>
                        <div class="social-link-handle">${link.handle}</div>
                      </div>
                    </div>
                    <span class="mono" style="color: var(--text-muted);" aria-hidden="true">↗</span>
                  </a>
                `
              )
              .join('')}
          </div>
        </div>

        <form id="contact-form" class="contact-form" novalidate>
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 0.5rem;">
            <h3 class="card-title">Send a quick note</h3>
            <span class="mono" style="font-size: 0.7rem; color: var(--text-muted);">NO TRACKERS · PRIVACY-FIRST</span>
          </div>

          <div class="form-field">
            <label for="inquiry-name" class="form-label">Name or Handle</label>
            <input
              id="inquiry-name"
              name="name"
              type="text"
              class="form-input"
              placeholder="e.g., Alex / @chesshandle"
              autocomplete="name"
              required
            />
          </div>

          <div class="form-field">
            <label for="inquiry-topic" class="form-label">Topic</label>
            <select id="inquiry-topic" name="topic" class="form-input">
              <option value="Competitive Math / Contest Prep">Competitive Math / Contest Prep</option>
              <option value="Chess Match / Shorts Collab">Chess Match / Shorts Collab</option>
              <option value="2D RTS Playtest / Code">2D RTS Playtest / Code</option>
              <option value="General Inquiry">General Inquiry</option>
            </select>
          </div>

          <div class="form-field">
            <label for="inquiry-message" class="form-label">Message</label>
            <textarea
              id="inquiry-message"
              name="message"
              class="form-textarea"
              placeholder="Say hi, share a favorite math problem, suggest a chess opening Short, or ask about the 2D strategy build..."
              required
            ></textarea>
          </div>

          <div class="form-actions">
            <button type="submit" class="btn btn-primary btn-sm">
              Copy Formatted Note
            </button>
            <button type="button" id="copy-chess-btn" class="btn btn-ghost btn-sm mono">
              Copy @${identity.chessHandle}
            </button>
          </div>
        </form>
      </div>

      <div class="footer-bottom">
        <span>${identity.name} · ${identity.school} · ${identity.location}</span>
        <span>Built lean with zero framework bloat · ${year}</span>
      </div>
    </div>
  `;

  const form = container.querySelector('#contact-form');
  const copyChessBtn = container.querySelector('#copy-chess-btn');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = form.name.value.trim() || 'Visitor';
    const topic = form.topic.value;
    const message = form.message.value.trim();

    if (!message) {
      showToast('Add a short message before copying.');
      form.message.focus();
      return;
    }

    const formatted = `[${topic}] From ${name}:\n${message}`;
    try {
      await navigator.clipboard.writeText(formatted);
      showToast('Formatted note copied to clipboard — ready to paste in email or DM.');
      form.reset();
    } catch {
      const subject = encodeURIComponent(`[Portfolio] ${topic}`);
      const body = encodeURIComponent(formatted);
      window.location.href = `mailto:${identity.emailPlaceholder}?subject=${subject}&body=${body}`;
      showToast('Opening email draft...');
    }
  });

  copyChessBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(identity.chessHandle);
      showToast(`Copied Chess.com handle "${identity.chessHandle}" to clipboard.`);
    } catch {
      showToast(`Chess.com handle: ${identity.chessHandle}`);
    }
  });
}
