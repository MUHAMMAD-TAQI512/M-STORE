/* ============================================================
   M.STUDIO — Channel viewer (loaded by 404.html)
   1. Parse @username from URL
   2. Find matching <a href="/@username"> in channel.html (+channel1...)
   3. Read data-script-id
   4. Fetch data.json (+data1...) and get script URL by id
   5. Load script
   ============================================================ */
(async function () {
  'use strict';

  const path = window.location.pathname;
  const match = path.match(/^\/@([^\/]+)/);
  const username = match ? decodeURIComponent(match[1]).toLowerCase() : null;

  const loader    = document.getElementById('channel-loader');
  const loaderTxt = document.getElementById('loader-text');
  const errorEl   = document.getElementById('channel-error');
  const errorTtl  = document.getElementById('error-title');
  const errorMsg  = document.getElementById('error-msg');
  const infoEl    = document.getElementById('channel-info');

  function hideLoader() {
    if (!loader) return;
    loader.classList.add('hide');
    setTimeout(() => loader.parentNode && loader.remove(), 400);
  }

  function showError(title, msg) {
    hideLoader();
    if (errorTtl) errorTtl.textContent = title;
    if (errorMsg) errorMsg.textContent = msg;
    if (errorEl) errorEl.classList.add('show');
    console.error('[M.STUDIO]', title, '-', msg);
  }

  if (!username) {
    showError('Page not found', 'The page you are looking for does not exist.');
    return;
  }

  const timeout = setTimeout(() => {
    showError('Taking too long', 'The channel is loading slowly or is unavailable.');
  }, 12000);

  try {
    /* 1. Load all channel pages */
    const pages = await MSTORE.loadAllChannelPages();

    /* 2. Find the channel across pages */
    let found = null;
    for (const page of pages) {
      const tmp = document.createElement('div');
      tmp.innerHTML = page.html;
      const link = tmp.querySelector(`a[href="/@${username}"]`);
      if (link) { found = { link, page }; break; }
    }

    if (!found) {
      clearTimeout(timeout);
      showError('Channel not found', '@' + username + ' is not listed on M.STUDIO.');
      return;
    }

    /* 3. Read script id + name + avatar */
    const scriptId = found.link.dataset.scriptId;
    if (!scriptId) {
      clearTimeout(timeout);
      showError('No script configured', 'This channel has no script ID set.');
      return;
    }

    const nameEl   = found.link.querySelector('.channel-name');
    const avatarEl = found.link.querySelector('.channel-avatar');
    const channelName   = found.link.dataset.name || (nameEl ? nameEl.textContent.trim() : username);
    const channelAvatar = avatarEl ? avatarEl.textContent.trim() : channelName[0].toUpperCase();

    /* 4. Update page title + info pill */
    document.title = channelName + ' — M.STUDIO';
    if (infoEl) {
      const av = document.getElementById('ch-avatar');
      const nm = document.getElementById('ch-name');
      const hd = document.getElementById('ch-handle');
      if (av) av.textContent = channelAvatar;
      if (nm) nm.textContent = channelName;
      if (hd) hd.textContent = '@' + username;
      infoEl.style.display = 'inline-flex';
    }

    /* 5. Fetch the data file corresponding to the page that owned this channel */
    const dataRes = await fetch(MSTORE.BASE + found.page.dataFile, { cache: 'no-store' });
    if (!dataRes.ok) {
      clearTimeout(timeout);
      showError('Data file missing', 'Could not load ' + found.page.dataFile);
      return;
    }
    const data = await dataRes.json();
    const scriptUrl = data[scriptId];

    if (!scriptUrl) {
      clearTimeout(timeout);
      showError('Script not found', 'Script ID "' + scriptId + '" not found in ' + found.page.dataFile);
      return;
    }

    /* 6. Validate URL (only jsDelivr / unpkg / esm.sh) */
    const isSafe = typeof scriptUrl === 'string' && (
      scriptUrl.startsWith('https://cdn.jsdelivr.net/') ||
      scriptUrl.startsWith('https://unpkg.com/') ||
      scriptUrl.startsWith('https://esm.sh/')
    );

    if (!isSafe) {
      clearTimeout(timeout);
      showError('Invalid script URL', 'Only jsDelivr, unpkg, or esm.sh links are allowed.');
      return;
    }

    /* 7. Load the script */
    if (loaderTxt) loaderTxt.textContent = 'Loading ' + channelName + '...';

    const script = document.createElement('script');
    script.src = scriptUrl;
    script.async = true;
    script.onload = () => {
      clearTimeout(timeout);
      hideLoader();
      console.log('[M.STUDIO] @' + username + ' loaded from', scriptUrl);
    };
    script.onerror = () => {
      clearTimeout(timeout);
      showError('Failed to load', 'The channel script could not be loaded.');
    };
    document.body.appendChild(script);

  } catch (err) {
    clearTimeout(timeout);
    console.error('[M.STUDIO] Error:', err);
    showError('Network error', 'Could not fetch channel data.');
  }

  /* Public API for channel scripts */
  window.MSTORE_VIEWER = {
    username: username,
    hideLoader: hideLoader,
    showError: showError,
    root: () => document.getElementById('channel-root')
  };
})();
