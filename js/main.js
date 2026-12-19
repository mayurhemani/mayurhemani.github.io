/* ==========================================================================
   Mayur Hemani — Minimal Academic Portfolio Interactions
   Theme toggle, publication filtering, inline BibTeX copy, patent expand.
   ========================================================================== */

(function () {
  'use strict';

  // 1) Theme persistence (respects OS preference unless toggled)
  const root = document.documentElement;
  const themeBtn = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('mh-theme');

  if (savedTheme === 'dark' || savedTheme === 'light') {
    root.setAttribute('data-theme', savedTheme);
  } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    root.setAttribute('data-theme', 'dark');
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem('mh-theme', next);
    });
  }

  // 2) Subtle header border on scroll
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('scrolled', window.scrollY > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // 3) Publication category filter
  const filterButtons = document.querySelectorAll('.filter-btn');
  const pubItems = document.querySelectorAll('.pub-item');
  const pubCount = document.getElementById('pub-count');

  function updatePubFilter(category) {
    let visible = 0;
    pubItems.forEach((item) => {
      const cats = (item.dataset.category || '').split(' ');
      const show = category === 'all' || cats.includes(category);
      item.style.display = show ? '' : 'none';
      if (show) visible += 1;
    });
    if (pubCount) {
      pubCount.textContent = `${visible} shown`;
    }
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');
      updatePubFilter(btn.dataset.filter || 'all');
    });
  });

  // 4) Inline BibTeX toggle & copy
  document.querySelectorAll('.bibtex-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('aria-controls');
      const box = targetId ? document.getElementById(targetId) : null;
      if (!box) return;
      const isOpen = box.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
      btn.textContent = isOpen ? 'Hide BibTeX' : 'BibTeX';
    });
  });

  document.querySelectorAll('.copy-bib-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const pre = btn.parentElement ? btn.parentElement.querySelector('pre') : null;
      if (!pre) return;
      try {
        await navigator.clipboard.writeText(pre.textContent.trim());
        const original = btn.textContent;
        btn.textContent = 'Copied';
        setTimeout(() => {
          btn.textContent = original;
        }, 1600);
      } catch {
        btn.textContent = 'Select';
      }
    });
  });

  // 5) Expand / collapse full patent & application list
  const patentBtn = document.getElementById('toggle-patents');
  const hiddenPatents = document.querySelectorAll('.patent-item.extra-patent');

  if (patentBtn && hiddenPatents.length > 0) {
    let expanded = false;
    patentBtn.addEventListener('click', () => {
      expanded = !expanded;
      hiddenPatents.forEach((item) => {
        item.classList.toggle('hidden', !expanded);
      });
      patentBtn.setAttribute('aria-expanded', String(expanded));
      patentBtn.textContent = expanded
        ? 'Show selected patents'
        : 'Show all 16 patents & 5 applications';
    });
  }
})();
