/* ============================================================
   M.STORE — Universal @username Loader
   Version: 1.2
   Case-insensitive @username matching
   ============================================================ */
(function () {
  'use strict';

  /* ---------- 0. Case-insensitive channel lookup ---------- */
  function findChannel(data, username) {
    if (!data || typeof data !== 'object') return null;

    if (Object.prototype.hasOwnProperty.call(data, username)) {
      return { key: username, value: data[username] };
    }
    const target = username.toLowerCase();
    for (const key of Object.keys(data)) {
      if (key.toLowerCase() === target) {
        return { key: key, value: data[key] };
      }
    }
    return null;
  }

  /* ---------- 1. Extract @username from URL (preserve original case) ---------- */
  const path = window.location.pathname;
  const match = path.match(/^\/@([^\/]+)/);
  const queryUsername = new URLSearchParams(window.location.search).get('user');
  const username = match
    ? decodeURIComponent(match[1]).trim()
    : queryUsername
      ? queryUsername.trim()
      : null;

  /* ---------- 2. Cache DOM elements ---------- */
  const loader = document.getElementById('channel-loader');
  const loaderText = document.getElementById('loader-text');
  const errorEl = document.getElementById('channel-error');
  const errorTitle = document.getElementById('error-title');
  const errorMsg = document.getElementById('error-msg');
  const infoEl = document.getElementById('channel-info');

  /* ---------- 3. Hide loader ---------- */
  function hideLoader() {
    if (!loader) return;
    loader.classList.add('hide');
    setTimeout(() => {
      if (loader.parentNode) loader.remove();
    }, 400);
  }

  /* ---------- 4. Show error ---------- */
  function showError(title, msg) {
    hideLoader();
    if (!errorEl) {
      console.error('[M.STORE]', title, '-', msg);
      return;
    }
    if (errorTitle) errorTitle.textContent = title;
    if (errorMsg) errorMsg.textContent = msg;
    errorEl.classList.add('show');
  }

  /* ---------- 5. No @username ---------- */
  if (!username) {
    showError('Page not found', 'The page you are looking for does not exist.');
    return;
  }

  /* ---------- 6. Ensure shared.js is loaded ---------- */
  function ensureShared() {
    return new Promise(function (resolve, reject) {
      if (window.MSTORE && typeof window.MSTORE.injectScript === 'function') {
        resolve(window.MSTORE);
        return;
      }
      const scripts = document.querySelectorAll('script[src]');
      let base = location.origin + '/';
      for (const s of scripts) {
        const m = s.src.match(/^(.*\/)loader\.js(?:\?.*)?$/);
        if (m) { base = m[1]; break; }
      }
      const tag = document.createElement('script');
      tag.src = base + 'shared.js';
      tag.onload = function () {
        if (window.MSTORE && typeof window.MSTORE.injectScript === 'function') {
          resolve(window.MSTORE);
        } else {
          reject(new Error('shared.js loaded but MSTORE.injectScript is missing'));
        }
      };
      tag.onerror = function () {
        reject(new Error('Failed to load ' + tag.src));
      };
      document.head.appendChild(tag);
    });
  }

  /* ---------- 7. Timeout safety ---------- */
  const timeout = setTimeout(() => {
    showError(
      'Taking too long',
      'The channel is loading slowly or is unavailable. Please try again.'
    );
  }, 12000);

  /* ---------- 8. Fetch channel registry ---------- */
  fetch('/channels.json', { cache: 'no-store' })
    .then((res) => {
      if (!res.ok) {
        throw new Error('Could not load channel list (HTTP ' + res.status + ')');
      }
      return res.json();
    })
    .then((data) => {
      /* ----- 8a. Find the channel (case-insensitive) ----- */
      const found = findChannel(data, username);
      if (!found) {
        clearTimeout(timeout);
        showError(
          'Channel not found',
          '@' + username + ' is not listed on M.STORE.'
        );
        return;
      }

      const channelKey = found.key;
      const channelData = found.value;
      const channel = typeof channelData === 'string'
        ? { script: channelData }
        : (channelData || {});

      /* ----- 8b. Check expiry ----- */
      if (channel.expires) {
        const exp = new Date(channel.expires + 'T23:59:59');
        if (exp < new Date()) {
          clearTimeout(timeout);
          showError(
            'Subscription expired',
            '@' + channelKey + "'s listing has expired. Owner needs to renew (PKR " +
              (channel.listFee || 1000) + '/month).'
          );
          return;
        }
      }

      /* ----- 8c. Title + info pill (use original key's display name) ----- */
      document.title = (channel.name || channelKey) + ' — M.STORE';

      if (infoEl) {
        const avatarEl = document.getElementById('ch-avatar');
        const nameEl = document.getElementById('ch-name');
        const handleEl = document.getElementById('ch-handle');
        if (avatarEl) avatarEl.textContent = channel.avatar || channelKey[0].toUpperCase();
        if (nameEl) nameEl.textContent = channel.name || channelKey;
        if (handleEl) handleEl.textContent = '@' + channelKey;
        infoEl.style.display = 'inline-flex';
      }

      /* ----- 8d. Validate script URL ----- */
      if (!channel.script) {
        clearTimeout(timeout);
        showError('No script configured', 'This channel has no script URL set. Contact the owner.');
        return;
      }

      const scriptUrl = String(channel.script);
      let parsedScriptUrl;
      try { parsedScriptUrl = new URL(scriptUrl); }
      catch (_) { parsedScriptUrl = null; }

      if (!parsedScriptUrl || parsedScriptUrl.protocol !== 'https:') {
        clearTimeout(timeout);
        showError('Invalid script URL', 'The channel script must use a valid HTTPS URL. Contact the owner.');
        return;
      }

      /* ----- 8e. Loader text ----- */
      if (loaderText) {
        loaderText.textContent = 'Loading ' + (channel.name || '@' + channelKey) + '...';
      }

      /* ----- 8f. Hand off to MSTORE.injectScript() ----- */
      clearTimeout(timeout);

      ensureShared().then(function (MSTORE) {
        return MSTORE.injectScript(parsedScriptUrl.href, {
          title:  channel.name || channelKey,
          module: !!channel.module,
          timeout: 12000
        });
      }).then(function () {
        console.log('[M.STORE] @' + channelKey + ' loaded from', parsedScriptUrl.href);
      }).catch(function (err) {
        console.error('[M.STORE] Channel failed to load:', err.message);
      });
    })
    .catch((err) => {
      clearTimeout(timeout);
      console.error('[M.STORE] Load error:', err);
      showError(
        'Network error',
        'Could not fetch channel data. Please check your connection and try again.'
      );
    });
})();
