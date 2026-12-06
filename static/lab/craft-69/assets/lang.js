// Shared language auto-detection (navigator.languages) + token-styled dropdown menu + zero-FOUC redirect
// Runs synchronously in <head> via <script src=".../assets/lang.js" data-lang="zh|en" data-page="index|demos"></script>
(function () {
  var KEY = 'craft-lang-pref';
  var VALID = ['auto', 'zh', 'en'];
  var scriptEl = document.currentScript;
  var pageLang = (scriptEl && scriptEl.dataset.lang) === 'en' ? 'en' : 'zh';
  var pageKind = (scriptEl && scriptEl.dataset.page) === 'demos' ? 'demos' : 'index';
  var memPref = null;
  var storageWritable = false;

  function readStorage() {
    try {
      var v = localStorage.getItem(KEY);
      if (VALID.indexOf(v) >= 0) return v;
    } catch (e) {}
    try {
      var sv = sessionStorage.getItem(KEY);
      if (VALID.indexOf(sv) >= 0) return sv;
    } catch (e) {}
    return memPref;
  }

  function writeStorage(val) {
    memPref = val;
    var ok = false;
    try { localStorage.setItem(KEY, val); ok = true; } catch (e) {}
    try { sessionStorage.setItem(KEY, val); ok = true; } catch (e) {}
    storageWritable = ok;
    return ok;
  }

  function detectBrowserLang() {
    var langs = (navigator.languages && navigator.languages.length)
      ? navigator.languages
      : [navigator.language || navigator.userLanguage || 'en'];
    for (var i = 0; i < langs.length; i++) {
      var l = String(langs[i] || '').toLowerCase();
      if (!l) continue;
      if (l === 'zh' || l.indexOf('zh-') === 0 || l.indexOf('zh_') === 0) return 'zh';
      if (l === 'en' || l.indexOf('en-') === 0 || l.indexOf('en_') === 0) return 'en';
    }
    return 'en';
  }

  function resolveLang(pref) {
    return pref === 'zh' || pref === 'en' ? pref : detectBrowserLang();
  }

  function counterpartPath(targetLang) {
    if (targetLang === pageLang) return null;
    if (pageKind === 'index') return targetLang === 'en' ? './en/index.html' : '../index.html';
    return targetLang === 'en' ? '../en/demos/index.html' : '../../demos/index.html';
  }

  function buildTargetUrl(targetLang, includeLangParam) {
    var rel = counterpartPath(targetLang);
    if (!rel) return null;
    var sp = new URLSearchParams(window.location.search);
    if (includeLangParam) sp.set('lang', includeLangParam);
    else sp.delete('lang');
    var qs = sp.toString();
    return rel + (qs ? '?' + qs : '') + (window.location.hash || '');
  }

  var initParams = new URLSearchParams(window.location.search);
  var urlLang = initParams.get('lang');
  var pref = 'auto';

  if (VALID.indexOf(urlLang) >= 0) {
    pref = urlLang;
    var wrote = writeStorage(pref);
    if (wrote && resolveLang(pref) === pageLang) {
      try {
        initParams.delete('lang');
        var cleanQs = initParams.toString();
        history.replaceState(null, '', window.location.pathname + (cleanQs ? '?' + cleanQs : '') + (window.location.hash || ''));
      } catch (e) {}
    }
  } else {
    pref = readStorage() || 'auto';
  }

  var effective = resolveLang(pref);
  if (effective !== pageLang) {
    var dest = buildTargetUrl(effective, storageWritable ? null : (pref === 'auto' ? null : pref));
    if (dest) {
      window.location.replace(dest);
      return;
    }
  }

  var boundBtn = null;
  var boundMenu = null;

  function syncUI(currentPref) {
    if (boundBtn) {
      var lbl = boundBtn.querySelector('.lang-lbl');
      var text = currentPref === 'auto'
        ? (pageLang === 'en' ? 'Auto' : '自动')
        : (currentPref === 'en' ? 'EN' : '中文');
      if (lbl) lbl.textContent = text;
      boundBtn.setAttribute(
        'aria-label',
        pageLang === 'en' ? ('Language (current: ' + text + ')') : ('选择语言（当前：' + text + '）')
      );
    }
    if (boundMenu) {
      var opts = boundMenu.querySelectorAll('[data-lang-opt]');
      for (var i = 0; i < opts.length; i++) {
        opts[i].setAttribute('aria-checked', String(opts[i].dataset.langOpt === currentPref));
      }
    }
  }

  function closeMenu(restoreFocus) {
    if (!boundMenu || !boundMenu.classList.contains('open')) return;
    boundMenu.classList.remove('open');
    if (boundBtn) {
      boundBtn.setAttribute('aria-expanded', 'false');
      if (restoreFocus) boundBtn.focus();
    }
  }

  function openMenu(focusSelected) {
    if (!boundMenu || !boundBtn) return;
    boundMenu.classList.add('open');
    boundBtn.setAttribute('aria-expanded', 'true');
    if (focusSelected) {
      var cur = boundMenu.querySelector('[aria-checked="true"]') || boundMenu.querySelector('[data-lang-opt]');
      if (cur) cur.focus();
    }
  }

  function setPref(nextPref) {
    if (VALID.indexOf(nextPref) < 0) nextPref = 'auto';
    pref = nextPref;
    var wrote = writeStorage(pref);
    syncUI(pref);
    closeMenu(false);
    var target = resolveLang(pref);
    if (target !== pageLang) {
      var dest = buildTargetUrl(target, wrote ? null : pref);
      if (dest) window.location.assign(dest);
    }
  }

  window.addEventListener('storage', function (e) {
    if (e.key !== KEY) return;
    var next = VALID.indexOf(e.newValue) >= 0 ? e.newValue : 'auto';
    pref = next;
    syncUI(pref);
    var target = resolveLang(pref);
    if (target !== pageLang) {
      var dest = buildTargetUrl(target, null);
      if (dest) window.location.replace(dest);
    }
  });

  window.CRAFT_LANG = {
    pageLang: pageLang,
    pageKind: pageKind,
    getPref: function () { return pref; },
    getEffective: function () { return resolveLang(pref); },
    detectBrowserLang: detectBrowserLang,
    setPref: setPref,
    bindMenu: function (btnEl, menuEl) {
      if (!btnEl || !menuEl) return;
      boundBtn = btnEl;
      boundMenu = menuEl;
      syncUI(pref);

      btnEl.addEventListener('click', function (e) {
        e.stopPropagation();
        if (menuEl.classList.contains('open')) closeMenu(false);
        else openMenu(false);
      });

      btnEl.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
          if (!menuEl.classList.contains('open')) {
            e.preventDefault();
            openMenu(true);
          }
        }
      });

      var opts = Array.prototype.slice.call(menuEl.querySelectorAll('[data-lang-opt]'));
      opts.forEach(function (opt, idx) {
        opt.addEventListener('click', function () {
          setPref(opt.dataset.langOpt);
        });
        opt.addEventListener('keydown', function (e) {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            opts[(idx + 1) % opts.length].focus();
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            opts[(idx - 1 + opts.length) % opts.length].focus();
          } else if (e.key === 'Home') {
            e.preventDefault();
            opts[0].focus();
          } else if (e.key === 'End') {
            e.preventDefault();
            opts[opts.length - 1].focus();
          } else if (e.key === 'Escape') {
            e.preventDefault();
            closeMenu(true);
          } else if (e.key === 'Tab') {
            closeMenu(false);
          }
        });
      });

      document.addEventListener('pointerdown', function (e) {
        if (!menuEl.classList.contains('open')) return;
        if (!menuEl.contains(e.target) && !btnEl.contains(e.target)) closeMenu(false);
      });

      window.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && menuEl.classList.contains('open')) {
          e.preventDefault();
          closeMenu(true);
        }
      });
    },
  };
})();
