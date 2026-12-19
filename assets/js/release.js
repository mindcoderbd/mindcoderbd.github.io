/* =========================================================
   mindcoderbd.github.io - latest Lekhok app release
   Refreshes the download links from the newest app release
   in rjruet/compilot-release. The page ships with a static
   fallback (v0.1.32-preview), so it still works if the
   GitHub API is unreachable or rate-limited.
   ========================================================= */
(function () {
  'use strict';

  var REPO = 'rjruet/compilot-release';
  var API = 'https://api.github.com/repos/' + REPO + '/releases?per_page=30';
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  var el = {
    tag: document.getElementById('lekhokTag'),
    date: document.getElementById('lekhokDate'),
    dateStat: document.getElementById('lekhokDateStat'),
    versionStat: document.getElementById('lekhokVersionStat'),
    heroVersion: document.getElementById('heroVersion'),
    heroNote: document.getElementById('heroVersionNote'),
    status: document.getElementById('releaseStatus'),
    setup: document.getElementById('dlSetup'),
    portable: document.getElementById('dlPortable'),
    apk: document.getElementById('dlApk'),
    release: document.getElementById('lekhokRelease'),
    quick: document.getElementById('quickLatest')
  };

  function fmtDate(iso) {
    if (!iso) return '';
    var p = String(iso).slice(0, 10).split('-');
    if (p.length !== 3) return String(iso);
    var d = Number(p[2]);
    var m = Number(p[1]);
    if (!d || !m) return String(iso);
    return d + ' ' + MONTHS[(m - 1 + 12) % 12] + ' ' + p[0];
  }

  function pick(assets, re) {
    if (!Array.isArray(assets)) return null;
    for (var i = 0; i < assets.length; i++) {
      if (re.test(assets[i].name || '')) return assets[i];
    }
    return null;
  }

  function isAppRelease(rel) {
    return !!(rel && (pick(rel.assets, /_x64-setup\.exe$/i) || pick(rel.assets, /_android[^/]*\.apk$/i) || pick(rel.assets, /_x64-portable\.zip$/i)));
  }

  function published(rel) {
    return Date.parse(rel.published_at || rel.created_at || '') || 0;
  }

  function setLink(node, asset, label) {
    if (!node) return;
    if (!asset || !asset.browser_download_url) {
      node.hidden = true;
      return;
    }
    node.hidden = false;
    node.href = asset.browser_download_url;
    if (label) node.textContent = label;
  }

  function apply(rel) {
    var tag = rel.tag_name || '';
    var setup = pick(rel.assets, /_x64-setup\.exe$/i);
    var portable = pick(rel.assets, /_x64-portable\.zip$/i);
    var apk = pick(rel.assets, /_android[^/]*\.apk$/i) || pick(rel.assets, /\.apk$/i);
    var date = fmtDate(rel.published_at || rel.created_at);
    var preview = rel.prerelease || /preview/i.test(tag);
    var shortVer = tag.replace(/^v/i, '').replace(/-preview$/i, '');

    setLink(el.setup, setup, 'Windows installer (.exe) \u2197');
    setLink(el.portable, portable, 'Portable (.zip) \u2197');
    setLink(el.apk, apk, 'Android APK \u2197');
    if (el.release && rel.html_url) el.release.href = rel.html_url;
    if (el.quick && rel.html_url) el.quick.href = rel.html_url;

    if (el.tag) el.tag.textContent = tag;
    if (el.date) el.date.textContent = 'Published ' + date;
    if (el.dateStat) el.dateStat.textContent = date;
    if (el.versionStat) el.versionStat.textContent = tag;
    if (el.heroVersion) el.heroVersion.textContent = shortVer;
    if (el.heroNote) el.heroNote.textContent = 'Latest Lekhok build \u00b7 ' + (preview ? 'preview' : 'stable');
    if (el.status) el.status.textContent = 'Latest app release: ' + tag + ' \u00b7 live from GitHub';
  }

  if (!('fetch' in window)) return;

  fetch(API, { headers: { 'Accept': 'application/vnd.github+json' } })
    .then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    })
    .then(function (list) {
      if (!Array.isArray(list)) throw new Error('Unexpected payload');
      var apps = list.filter(isAppRelease).sort(function (a, b) { return published(b) - published(a); });
      if (!apps.length) throw new Error('No app release found');
      apply(apps[0]);
    })
    .catch(function () {
      if (el.status) el.status.textContent = 'Latest app release: v0.1.32-preview \u00b7 static fallback';
    });
})();
