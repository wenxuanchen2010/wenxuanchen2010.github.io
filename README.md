# Personal Portfolio — Math, 2D Game Engineering & Chess

A fast, zero-bloat, dark-mode-first personal portfolio built with modular ES Modules and modern CSS.

## Quick Customization

All content, stats, links, devlog notes, and embed slots live in one file:
- `src/data/portfolioData.js`

### Easy Swaps Later
1. **Playable 2D Strategy Game Embed**: Set `portfolioData.game.embedUrl` to your hosted game URL (e.g., GitHub Pages or Vercel) to automatically replace the interactive canvas preview with your live game iframe.
2. **YouTube Shorts**: Add any 11-character YouTube Short video ID to `portfolioData.chessShorts.shorts[i].youtubeId` to turn that card into a click-to-play `youtube-nocookie.com` embed.
3. **Links & Stats**: Update `portfolioData.contact.links`, `portfolioData.hero.telemetry`, or `portfolioData.mathAcademics` as your rating, GPA, and projects evolve.

## Running Locally

Serve the folder with Python (no Node build step required):

```bash
python -m http.server 8080
```

Then open `http://localhost:8080` in your browser.

## Deploying

Because there is no build step, you can deploy this folder directly to **GitHub Pages**, **Cloudflare Pages**, **Vercel**, or **Netlify** as a static site.
