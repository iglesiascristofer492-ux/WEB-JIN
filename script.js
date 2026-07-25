// ==========================================================
// Footer year
// ==========================================================
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ==========================================================
// Sidebar: mobile drawer toggle
// ==========================================================
const sidebar = document.getElementById('sidebar');
const navToggle = document.getElementById('navToggle');
const scrim = document.getElementById('sidebarScrim');

function openSidebar() {
  sidebar.classList.add('is-open');
  scrim.classList.add('is-visible');
  navToggle.classList.add('is-open');
  navToggle.setAttribute('aria-expanded', 'true');
}
function closeSidebar() {
  sidebar.classList.remove('is-open');
  scrim.classList.remove('is-visible');
  navToggle.classList.remove('is-open');
  navToggle.setAttribute('aria-expanded', 'false');
}

if (navToggle && sidebar && scrim) {
  navToggle.addEventListener('click', () => {
    const isOpen = sidebar.classList.contains('is-open');
    if (isOpen) closeSidebar(); else openSidebar();
  });
  scrim.addEventListener('click', closeSidebar);

  // Close the drawer after tapping any nav / brand / CTA link
  sidebar.querySelectorAll('[data-link]').forEach((link) => {
    link.addEventListener('click', closeSidebar);
  });
}

// ==========================================================
// Sidebar: highlight the link matching the section in view
// ==========================================================
const sidebarLinks = document.querySelectorAll('.sidebar__link');
const trackedSections = Array.from(sidebarLinks)
  .map((link) => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

if (sidebarLinks.length && trackedSections.length) {
  const setActiveLink = (id) => {
    sidebarLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
    });
  };

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveLink(entry.target.id);
      });
    },
    { rootMargin: '-40% 0px -55% 0px', threshold: 0 }
  );

  trackedSections.forEach((section) => sectionObserver.observe(section));
}

// ==========================================================
// Scroll reveal animations
// ==========================================================
const revealTargets = document.querySelectorAll(
  '.section__title, .section__lead, .about__text, .pillar, .service-card, .timeline__item, .price-card, .notice, .welcome-card, .legal-card, .contact-box'
);

revealTargets.forEach((el) => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
);

revealTargets.forEach((el) => revealObserver.observe(el));

// ==========================================================
// Contacto: copiar usuario de Discord
// ==========================================================
const copyDiscordBtn = document.getElementById('copyDiscord');
if (copyDiscordBtn) {
  copyDiscordBtn.addEventListener('click', async () => {
    const username = document.getElementById('discordUser').textContent.trim();
    try {
      await navigator.clipboard.writeText(username);
    } catch (err) {
      // Fallback por si el navegador bloquea el acceso al portapapeles
      const temp = document.createElement('textarea');
      temp.value = username;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
    }
    const originalText = copyDiscordBtn.textContent;
    copyDiscordBtn.textContent = '¡Copiado!';
    copyDiscordBtn.classList.add('is-copied');
    setTimeout(() => {
      copyDiscordBtn.textContent = originalText;
      copyDiscordBtn.classList.remove('is-copied');
    }, 1800);
  });
}

// Stagger cascading elements slightly for a nicer reveal
document.querySelectorAll('.timeline__item').forEach((item, i) => {
  item.style.transitionDelay = `${i * 90}ms`;
});
document.querySelectorAll('.pillar, .service-card, .price-card, .welcome-card, .legal-card').forEach((item, i) => {
  item.style.transitionDelay = `${(i % 3) * 90}ms`;
});
