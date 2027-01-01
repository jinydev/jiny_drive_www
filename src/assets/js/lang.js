(function () {
  'use strict';

  var SUPPORTED = ['ko', 'en', 'jp', 'zh', 'de', 'es', 'fr'];
  var STORAGE_KEY = 'jinydrive_lang';

  function normalizePath(pathname) {
    var decoded = pathname;
    try {
      decoded = decodeURIComponent(pathname);
    } catch (e) {}
    if (decoded.endsWith('/index.html')) {
      decoded = decoded.slice(0, -'index.html'.length);
    }
    return decoded || '/';
  }

  function stripLangPrefix(path) {
    var m = path.match(/^\/(en|jp|zh|de|es|fr)(\/.*)?$/);
    if (m) {
      return { lang: m[1], bare: m[2] || '/' };
    }
    return { lang: 'ko', bare: path };
  }

  function resolveTargetUrl(targetLang) {
    if (SUPPORTED.indexOf(targetLang) === -1) return '/';

    var current = normalizePath(window.location.pathname);
    var parsed = stripLangPrefix(current);
    var bare = parsed.bare;

    // Deep Korean manual pages (/start/server/..., /start/client/...) map to /<lang>/start/
    if (targetLang !== 'ko' && bare.indexOf('/start/') === 0 && bare !== '/start/') {
      if (bare.indexOf('/start/server') === 0) return '/' + targetLang + '/start/#server-manual';
      if (bare.indexOf('/start/client') === 0) return '/' + targetLang + '/start/#client-manual';
      if (bare.indexOf('/start/multisync') === 0) return '/' + targetLang + '/start/#multisync-manual';
      if (bare.indexOf('/start/security') === 0) return '/' + targetLang + '/start/#security-manual';
      return '/' + targetLang + '/start/';
    }

    var prefix = targetLang === 'ko' ? '' : '/' + targetLang;
    if (bare === '/') {
      return prefix ? prefix + '/' : '/';
    }
    return prefix + bare;
  }

  function getFallbackUrl(targetLang, candidate) {
    var prefix = targetLang === 'ko' ? '' : '/' + targetLang;
    if (candidate.indexOf('/start/') !== -1) return prefix + '/start/';
    if (candidate.indexOf('/server/') !== -1) return prefix + '/server/';
    if (candidate.indexOf('/client/') !== -1) return prefix + '/client/';
    if (candidate.indexOf('/pricing') !== -1) return prefix + '/pricing.html';
    return prefix ? prefix + '/' : '/';
  }

  function switchLanguage(targetLang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, targetLang);
    } catch (e) {}

    var targetUrl = resolveTargetUrl(targetLang);
    var hasOwnHash = targetUrl.indexOf('#') !== -1;
    var cleanPath = hasOwnHash ? targetUrl.split('#')[0] : targetUrl;
    var hash = hasOwnHash ? '#' + targetUrl.split('#')[1] : (window.location.hash || '');

    if (typeof window.fetch === 'function') {
      window.fetch(cleanPath, { method: 'HEAD' })
        .then(function (res) {
          if (res.ok) {
            window.location.href = cleanPath + hash;
          } else {
            window.location.href = getFallbackUrl(targetLang, cleanPath);
          }
        })
        .catch(function () {
          window.location.href = cleanPath + hash;
        });
    } else {
      window.location.href = cleanPath + hash;
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    var buttons = document.querySelectorAll('.jd-lang-btn[data-lang], .jd-footer-lang-link[data-lang]');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        var lang = btn.getAttribute('data-lang');
        if (!lang) return;
        e.preventDefault();
        switchLanguage(lang);
      });
    });
  });
})();
