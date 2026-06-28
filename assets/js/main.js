document.addEventListener('DOMContentLoaded', () => {
  const siteHeader = document.querySelector('.site-header');
  const heroSection = document.querySelector('.hero');
  const isDarkPage = document.body.classList.contains('page-packages');
  const isDarkMode = () => document.documentElement.getAttribute('data-theme') === 'dark';

  // ── Dark mode toggle ──────────────────────────────────────
  const themeInput = document.getElementById('themeToggle');

  // Sync checkbox to saved preference
  if (themeInput && isDarkMode()) themeInput.checked = true;

  // Remove on-dark floating header when dark mode is active on page load
  if (siteHeader && isDarkMode()) siteHeader.classList.remove('on-dark');

  if (themeInput) {
    themeInput.addEventListener('change', () => {
      if (themeInput.checked) {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('qwik-theme', 'dark');
        if (siteHeader) siteHeader.classList.remove('on-dark');
      } else {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('qwik-theme', 'light');
        // Re-apply hero overlay if user is still at top of the page
        if (siteHeader && heroSection) {
          const past = window.scrollY >= heroSection.offsetHeight - 60;
          if (!past) siteHeader.classList.add('on-dark');
        }
      }
    });
  }

  // ── Header scroll transition (all hero pages) ────────────
  if (siteHeader && heroSection) {
    if (isDarkMode()) siteHeader.classList.remove('on-dark');
    window.addEventListener('scroll', () => {
      if (isDarkMode()) { siteHeader.classList.remove('on-dark'); return; }
      const past = window.scrollY >= heroSection.offsetHeight - 60;
      siteHeader.classList.toggle('on-dark', !past);
    }, { passive: true });
  }

  // ── Mobile nav toggle ────────────────────────────────────
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', () => links.classList.toggle('open'));
  }

  // ── Itinerary accordion ───────────────────────────────────
  document.querySelectorAll('.day-head').forEach((head) => {
    head.addEventListener('click', () => {
      const card = head.closest('.day-card');
      card.classList.toggle('open');
    });
  });
  const firstDay = document.querySelector('.day-card');
  if (firstDay) firstDay.classList.add('open');

  // ── Filter chips (Packages page) ─────────────────────────
  document.querySelectorAll('.filter-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.filter-chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      const filter = chip.dataset.filter;
      document.querySelectorAll('.pkg-card').forEach((card) => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.style.display = show ? '' : 'none';
      });
    });
  });

  // ── "Provide more info" expandable panel (Contact page) ──
  const moreInfoToggle = document.getElementById('moreInfoToggle');
  const moreInfoPanel = document.getElementById('moreInfoPanel');
  if (moreInfoToggle && moreInfoPanel) {
    const label = moreInfoToggle.querySelector('span:first-child');
    moreInfoToggle.addEventListener('click', () => {
      const isOpen = moreInfoPanel.classList.toggle('open');
      moreInfoToggle.classList.toggle('open', isOpen);
      if (label) label.textContent = isOpen ? '− Provide more info' : '+ Provide more info';
    });
  }

  // ── Fake form submissions ─────────────────────────────────
  document.querySelectorAll('form[data-fake-submit]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const msg = form.querySelector('.form-success');
      if (msg) msg.style.display = 'block';
      form.reset();
    });
  });
});
