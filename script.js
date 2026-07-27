// =========================================================
// BARTAS BARBER — interactions
// =========================================================

// --- Nagłówek: tło po przewinięciu ---
const header = document.getElementById('siteHeader');
const onScroll = () => {
  header.classList.toggle('is-scrolled', window.scrollY > 12);
};
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// --- Mobilne menu ---
const navToggle = document.getElementById('navToggle');
navToggle.addEventListener('click', () => {
  const isOpen = header.classList.toggle('nav-open');
  navToggle.setAttribute('aria-expanded', isOpen);
});
document.querySelectorAll('.main-nav a').forEach(link => {
  link.addEventListener('click', () => {
    header.classList.remove('nav-open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});

// --- Reveal on scroll ---
const revealTargets = document.querySelectorAll(
  '.section-head, .section-body, .menu-group, .review, .gallery-placeholder, .hours-card, .contact-card'
);
revealTargets.forEach(el => el.classList.add('reveal'));

const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealTargets.forEach(el => io.observe(el));

// --- Godziny otwarcia: podświetlenie dzisiejszego dnia + tekst w hero ---
const HOURS = {
  0: null,               // niedziela — zamknięte
  1: '12:00 – 17:00',
  2: '09:00 – 17:00',
  3: '09:00 – 17:00',
  4: '09:00 – 13:25, 14:00 – 21:00',
  5: '09:00 – 17:00',
  6: '08:00 – 14:00',
};

const todayIndex = new Date().getDay();
const todayRow = document.querySelector(`.hours-table tr[data-day="${todayIndex}"]`);
if (todayRow) todayRow.classList.add('is-today');

const todayHoursEl = document.getElementById('todayHours');
if (todayHoursEl) {
  todayHoursEl.textContent = HOURS[todayIndex] ? HOURS[todayIndex] : 'Zamknięte';
}

// --- Rok w stopce ---
document.getElementById('year').textContent = new Date().getFullYear();