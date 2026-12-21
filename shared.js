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

  /* ============================================================
     Channel page helpers
     ============================================================ */

  /* Escape a string so it is safe inside HTML text / attributes. */
  function escapeHTML(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* Returns the bare channel document as a string. Useful for
     iframes / window.open() / srcdoc. */
  function buildChannelHTML(scriptUrl, title) {
    const t = escapeHTML(title || 'M.STORE');
    const u = escapeHTML(scriptUrl);
    return (
      '<!DOCTYPE html>\n' +
      '<html>\n' +
      '  <head>\n' +
      '    <title>' + t + '</title>\n' +
      '  </head>\n' +
      '  <body>\n' +
      '    <h1 class="mstore-heading" id="mstore-heading">' + t + '</h1>\n' +
      '    <script src="' + u + '"><\/script>\n' +
      '  </body>\n' +
      '</html>'
    );
  }

  /* Wipe the current page down to the bare document and load ONLY
     the given user script into <body>.

       Bare document shape (after this runs):

         <!DOCTYPE html>
         <html>
           <head>
             <title>M.TAQI-STUDIO</title>
           </head>
           <body>
             <h1 class="mstore-heading" id="mstore-heading">M.TAQI-STUDIO</h1>
             <script src="USER SCRIPT URL.js"></script>
           </body>
         </html>

     The <h1> is the "bhare letters" — visible channel name text.
     Scripts can remove it with:
       document.getElementById('mstore-heading')?.remove();

     Returns a Promise that resolves with the injected <script> element. */
  function injectScript(scriptUrl, options) {
    const opts = options || {};

    return new Promise(function (resolve, reject) {

      /* ---- 1. Validate: absolute HTTPS URL only ---- */
      let url;
      try {
        url = new URL(String(scriptUrl), location.href);
      } catch (_) {
        reject(new Error('Invalid script URL: ' + scriptUrl));
        return;
      }
      if (url.protocol !== 'https:') {
        reject(new Error('Script URL must use HTTPS: ' + url.href));
        return;
      }

      /* ---- 2. Do the injection once <body> exists ---- */
      const run = function () {

        const title = opts.title || 'M.STORE';

        /* 2a. Empty <head> and <body> — nothing survives */
        while (document.head && document.head.firstChild) {
          document.head.removeChild(document.head.firstChild);
        }
        while (document.body && document.body.firstChild) {
          document.body.removeChild(document.body.firstChild);
        }

        /* 2b. Set title */
        document.title = title;

        /* 2c. Add visible heading ("bhare letters") */
        if (opts.heading !== false) {
          const heading = document.createElement('h1');
          heading.id = 'mstore-heading';
          heading.className = 'mstore-heading';
          heading.textContent = title;
          heading.style.cssText = [
            'margin: 0',
            'padding: 24px 16px',
            'font-family: "Space Grotesk", system-ui, -apple-system, sans-serif',
            'font-size: clamp(1.3rem, 4vw, 1.75rem)',
            'font-weight: 700',
            'letter-spacing: -0.02em',
            'line-height: 1.2',
            'text-align: center',
            'color: inherit'
          ].join(';');
          document.body.appendChild(heading);
        }

        /* 2d. Inject the one and only script */
        const script = document.createElement('script');
        if (opts.module) script.type = 'module';
        script.src = url.href;

        let settled = false;
        const timer = setTimeout(function () {
          if (settled) return;
          settled = true;
          const err = new Error('Script load timed out: ' + url.href);
          if (typeof opts.onError === 'function') opts.onError(err);
          reject(err);
        }, opts.timeout || 12000);

        script.onload = function () {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          if (typeof opts.onLoad === 'function') opts.onLoad(script);
          resolve(script);
        };

        script.onerror = function () {
          if (settled) return;
          settled = true;
          clearTimeout(timer);
          const err = new Error('Failed to load script: ' + url.href);
          if (typeof opts.onError === 'function') opts.onError(err);
          reject(err);
        };

        document.body.appendChild(script);
      };

      if (document.body) run();
      else document.addEventListener('DOMContentLoaded', run, { once: true });
    });
  }

  return { BASE, loadAllChannelPages, buildChannelHTML, injectScript };
})();
