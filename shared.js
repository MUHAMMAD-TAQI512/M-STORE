/* ============================================================
   M.STUDIO — Shared utilities
   Loaded by index.html and 404.html
   ============================================================ */
window.MSTORE = (function () {
  'use strict';

  /* Detect base path from this script's own URL so it works on
     root deployments AND project pages (user.github.io/repo/). */
  const BASE = (function () {
    const scripts = document.querySelectorAll('script[src]');
    for (const s of scripts) {
      const m = s.src.match(/^(.*\/)shared\.js(?:\?.*)?$/);
      if (m) return m[1];
    }
    return location.origin + '/';
  })();

  /* Try to load channel.html, channel1.html, channel2.html ... up to
     MAX_PAGES. Each page pairs with data.json, data1.json, ...
     Returns array of { index, html, dataFile, htmlFile } sorted by index. */
  async function loadAllChannelPages() {
    const MAX_PAGES = 10;
    const promises = [];

    for (let i = 0; i < MAX_PAGES; i++) {
      const htmlFile = i === 0 ? 'channel.html' : `channel${i}.html`;
      const dataFile = i === 0 ? 'data.json'   : `data${i}.json`;

      promises.push(
        fetch(BASE + htmlFile, { cache: 'no-store' })
          .then(r => (r.ok ? r.text() : null))
          .then(html => (html ? { index: i, html, dataFile, htmlFile } : null))
          .catch(() => null)
      );
    }

    const results = await Promise.all(promises);
    return results.filter(Boolean).sort((a, b) => a.index - b.index);
  }

  return { BASE, loadAllChannelPages };
})();
