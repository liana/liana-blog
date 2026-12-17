document.addEventListener('DOMContentLoaded', () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.reveal-stagger').forEach((container) => {
    const children = container.querySelectorAll(':scope > .reveal');
    children.forEach((el, i) => {
      el.style.setProperty('--reveal-index', i);
      observer.observe(el);
    });
  });

  document.querySelectorAll('.reveal:not(.reveal-stagger .reveal)').forEach((el) => {
    observer.observe(el);
  });
});

// Build record on the Engagements page: rows print in one at a time when the record
// scrolls into view. Without JS or with reduced motion, the finished record
// shows as-is.
document.addEventListener('DOMContentLoaded', () => {
  const ledger = document.querySelector('[data-ledger]');
  if (!ledger || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const rows = ledger.querySelectorAll('.ledger-row, .ledger-total');
  const ROW_GAP_MS = 260;

  ledger.classList.add('is-printing');
  const observer = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;
    observer.disconnect();
    rows.forEach((row, i) => {
      setTimeout(() => row.classList.add('is-printed'), i * ROW_GAP_MS);
    });
  }, { threshold: 0.35 });
  observer.observe(ledger);
});
