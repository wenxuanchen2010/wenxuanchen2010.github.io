/**
 * Application Bootstrap — Renders modular sections, initializes subtle scroll
 * reveals, toast notifications, and the Devlog drawer.
 */

import { portfolioData } from './data/portfolioData.js';
import { renderNavbar } from './components/Navbar.js';
import { renderHero } from './components/Hero.js';
import { renderPillarFilter } from './components/PillarFilter.js';
import { renderGameShowcase } from './components/GameShowcase.js';
import { renderMathAcademics } from './components/MathAcademics.js';
import { renderChessShorts } from './components/ChessShorts.js';
import { renderAthleticsBalance } from './components/AthleticsBalance.js';
import { renderFooterContact } from './components/FooterContact.js';
import { createDevlogDrawer } from './components/DevlogDrawer.js';

function createToastController(region) {
  return (message) => {
    if (!region) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    region.appendChild(toast);

    requestAnimationFrame(() => toast.classList.add('is-visible'));

    setTimeout(() => {
      toast.classList.remove('is-visible');
      setTimeout(() => toast.remove(), 220);
    }, 3200);
  };
}

function initScrollReveals() {
  const revealNodes = document.querySelectorAll('[data-reveal]');
  if (!revealNodes.length) return;

  if (!('IntersectionObserver' in window)) {
    revealNodes.forEach((node) => node.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
  );

  revealNodes.forEach((node) => observer.observe(node));
}

function bootstrap() {
  const showToast = createToastController(document.getElementById('toast-region'));
  const devlogDrawer = createDevlogDrawer(
    document.getElementById('devlog-drawer-root'),
    portfolioData
  );

  renderNavbar(document.getElementById('site-header'), portfolioData);
  renderHero(document.getElementById('hero'), portfolioData);
  renderMathAcademics(document.getElementById('math-academics'), portfolioData);
  renderPillarFilter(document.getElementById('highlights'), portfolioData);
  renderChessShorts(document.getElementById('chess-shorts'), portfolioData, {
    showToast,
  });
  renderGameShowcase(document.getElementById('game'), portfolioData, {
    onOpenDevlog: devlogDrawer.open,
    showToast,
  });
  renderAthleticsBalance(document.getElementById('athletics'), portfolioData);
  renderFooterContact(document.getElementById('contact'), portfolioData, {
    showToast,
  });

  initScrollReveals();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}
