/* ============================================================
   M.STUDIO — Shared utilities (loader)
   Loaded by index.html and 404.html
   ============================================================ */
window.MSTORE = (function () {
  'use strict';

  /* Detect base path from this script's own URL */
  const BASE = (function () {
    const scripts = document.querySelectorAll('script[src]');
    for (const s of scripts) {
      const m = s.src.match(/^(.*\/)loader\.js(?:\?.*)?$/);
      if (m) return m[1];
    }
    return location.origin + '/';
  })();

  /* Escape HTML special chars */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* Load data.json, data1.json, data2.json ... up to MAX_FILES.
     Each file: { "username": "https://script-url" } */
  async function loadAllDataFiles() {
    const MAX_FILES = 10;
    const promises = [];

    for (let i = 0; i < MAX_FILES; i++) {
      const dataFile = i === 0 ? 'data.json' : `data${i}.json`;

      promises.push(
        fetch(BASE + dataFile, { cache: 'no-store' })
          .then(r => (r.ok ? r.json() : null))
          .then(data => (data && typeof data === 'object' ? { index: i, data, dataFile } : null))
          .catch(() => null)
      );
    }

    const results = await Promise.all(promises);
    return results.filter(Boolean).sort((a, b) => a.index - b.index);
  }

  /* Flatten all data files into a single array of channels.
     Each entry: { username, displayName, scriptUrl, dataFile, index } */
  async function loadAllChannels() {
    const files = await loadAllDataFiles();
    const channels = [];

    for (const file of files) {
      for (const [rawKey, scriptUrl] of Object.entries(file.data)) {
        if (typeof scriptUrl !== 'string' || !scriptUrl) continue;
        const raw = rawKey.trim();
        if (!raw) continue;

        const username    = raw.toLowerCase();
        const displayName = raw.charAt(0).toUpperCase() + raw.slice(1);

        channels.push({
          username,
          displayName,
          scriptUrl,
          dataFile: file.dataFile,
          index: file.index
        });
      }
    }

    return channels;
  }

  /* Build a channel card <a> element from a channel object. */
  function createChannelCard(channel, idx) {
    const altNum     = idx % 6;
    const altClass   = altNum === 0 ? '' : 'alt' + altNum;
    const coverClass = 'channel-cover'  + (altClass ? ' ' + altClass : '');
    const avatarClass= 'channel-avatar' + (altClass ? ' ' + altClass : '');
    const initial    = channel.displayName.charAt(0).toUpperCase();

    const a = document.createElement('a');
    a.href = '/@' + encodeURIComponent(channel.username);
    a.className = 'channel-card';
    a.dataset.username = channel.username;
    a.dataset.name     = channel.displayName;

    a.innerHTML = `
      <div class="${coverClass}">
        <div class="${avatarClass}">${escapeHtml(initial)}</div>
      </div>
      <div class="channel-body">
        <div class="channel-name">
          ${escapeHtml(channel.displayName)}
          <span class="channel-verified" title="Verified">✓</span>
        </div>
        <div class="channel-handle">@${escapeHtml(channel.username)}</div>
        <div class="channel-desc">Tap to view this channel on M.STUDIO.</div>
        <div class="channel-tags">
          <span class="channel-tag">Verified</span>
          <span class="channel-tag">Premium</span>
        </div>
      </div>
      <div class="channel-foot">
        <span>View Channel</span>
        <span class="arrow">→</span>
      </div>
    `;

    return a;
  }

  return { BASE, loadAllDataFiles, loadAllChannels, createChannelCard, escapeHtml };
})();
