/* ============================================================
   M.STORE — Universal @username Loader
   Version: 1.0
   Loaded by 404.html (or via rewrites for any /@username route)
   
   URL format: sa.ryooo.duckdns.org/@username
   Reads: /channels.json
   Loads: user's .js script from GitHub (via jsDelivr)
   ============================================================ */
(function () {
  'use strict';

  /* ---------- 1. Extract @username from URL ---------- */
  const path = window.location.pathname;
  const match = path.match(/^\/@([^\/]+)/);
  const queryUsername = new URLSearchParams(window.location.search).get('user');
  const username = match
    ? decodeURIComponent(match[1]).toLowerCase()
    : queryUsername
      ? queryUsername.toLowerCase()
      : null;

  /* ---------- 2. Cache DOM elements ---------- */
  const loader = document.getElementById('channel-loader');
  const loaderText = document.getElementById('loader-text');
  const errorEl = document.getElementById('channel-error');
  const errorTitle = document.getElementById('error-title');
  const errorMsg = document.getElementById('error-msg');
  const infoEl = document.getElementById('channel-info');

  /* ---------- 3. Helper: hide loader ---------- */
  function hideLoader() {
    if (!loader) return;
    loader.classList.add('hide');
    setTimeout(() => {
      if (loader.parentNode) loader.remove();
    }, 400);
  }

  /* ---------- 4. Helper: show error ---------- */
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

  /* ---------- 5. No @username in URL — generic 404 ---------- */
  if (!username) {
    showError('Page not found', 'The page you are looking for does not exist.');
    return;
  }

  /* ---------- 6. Timeout safety (12s) ---------- */
  const timeout = setTimeout(() => {
    showError(
      'Taking too long',
      'The channel is loading slowly or is unavailable. Please try again.'
    );
  }, 12000);

  /* ---------- 7. Fetch channel registry ---------- */
  fetch('/channels.json', { cache: 'no-store' })
    .then((res) => {
      if (!res.ok) {
        throw new Error('Could not load channel list (HTTP ' + res.status + ')');
      }
      return res.json();
    })
    .then((data) => {
      /* ----- 7a. Find the channel ----- */
      const channelData = data[username];
      if (!channelData) {
        clearTimeout(timeout);
        showError(
          'Channel not found',
          '@' + username + ' is not listed on M.STORE.'
        );
        return;
      }
      const channel = typeof channelData === 'string'
        ? { script: channelData }
        : channelData;

      /* ----- 7b. Check expiry ----- */
      if (channel.expires) {
        const exp = new Date(channel.expires + 'T23:59:59');
        if (exp < new Date()) {
          clearTimeout(timeout);
          showError(
            'Subscription expired',
            '@' + username + "'s listing has expired. Owner needs to renew (PKR " +
              (channel.listFee || 1000) + '/month).'
          );
          return;
        }
      }

      /* ----- 7c. Update page title ----- */
      document.title = (channel.name || username) + ' — M.STORE';

      /* ----- 7d. Update channel info pill (top right) ----- */
      if (infoEl) {
        const avatarEl = document.getElementById('ch-avatar');
        const nameEl = document.getElementById('ch-name');
        const handleEl = document.getElementById('ch-handle');
        if (avatarEl) avatarEl.textContent = channel.avatar || username[0].toUpperCase();
        if (nameEl) nameEl.textContent = channel.name || username;
        if (handleEl) handleEl.textContent = '@' + username;
        infoEl.style.display = 'inline-flex';
      }

      /* ----- 7e. Check script URL exists ----- */
      if (!channel.script) {
        clearTimeout(timeout);
        showError(
          'No script configured',
          'This channel has no script URL set. Contact the owner.'
        );
        return;
      }

      /* ----- 7f. Update loader text ----- */
      if (loaderText) {
        loaderText.textContent = 'Loading ' + (channel.name || '@' + username) + '...';
      }

      /* ----- 7f-bis. Validate HTTPS script URL ----- */
      const scriptUrl = String(channel.script);
      let parsedScriptUrl;
      try {
        parsedScriptUrl = new URL(scriptUrl);
      } catch (_) {
        parsedScriptUrl = null;
      }

      if (!parsedScriptUrl || parsedScriptUrl.protocol !== 'https:') {
        clearTimeout(timeout);
        showError(
          'Invalid script URL',
          'The channel script must use a valid HTTPS URL. Contact the owner.'
        );
        return;
      }

      /* ----- 7g. Load user's script ----- */
      const script = document.createElement('script');
      script.setAttribute('defer', '');
      script.src = parsedScriptUrl.href;
      if (channel.module) script.type = 'module';
      

      script.onload = () => {
        clearTimeout(timeout);
        hideLoader();
        console.log('[M.STORE] @' + username + ' loaded from', scriptUrl);
      };

      script.onerror = () => {
        clearTimeout(timeout);
        showError(
          'Failed to load channel',
          'The channel script could not be loaded. Owner may have removed it or there is a network issue.'
        );
      };

      document.body.appendChild(script);
    })
    .catch((err) => {
      clearTimeout(timeout);
      console.error('[M.STORE] Load error:', err);
      showError(
        'Network error',
        'Could not fetch channel data. Please check your connection and try again.'
      );
    });

  /* ---------- 8. Public API for channel scripts ---------- */
  window.MSTORE = {
    username: username,
    hideLoader: hideLoader,
    showError: showError,
    root: () => document.getElementById('channel-root')
  };
})();
