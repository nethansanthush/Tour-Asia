/**
 * Tour Asia — Internal i18n Engine
 * Manages 5 languages (en, si, ta, ar, zh) with full RTL support for Arabic.
 */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'tourasia_lang';

  const LANG_META = {
    en: { htmlLang: 'en', dir: 'ltr', flag: 'gb' },
    si: { htmlLang: 'si', dir: 'ltr', flag: 'lk' },
    ta: { htmlLang: 'ta', dir: 'ltr', flag: 'lk' },
    ar: { htmlLang: 'ar', dir: 'rtl', flag: 'sa' },
    zh: { htmlLang: 'zh-CN', dir: 'ltr', flag: 'cn' }
  };

  let currentLang = 'en';
  const listeners = new Set();

  function getNestedValue(obj, path) {
    if (!obj || !path) return undefined;
    return path.split('.').reduce(function (acc, key) {
      return acc && acc[key] !== undefined ? acc[key] : undefined;
    }, obj);
  }

  function t(key) {
    const dicts = global.TourAsiaI18nData || {};
    const activeVal = getNestedValue(dicts[currentLang], key);
    if (activeVal !== undefined) return activeVal;
    const fallbackVal = getNestedValue(dicts.en, key);
    return fallbackVal !== undefined ? fallbackVal : key;
  }

  function hydrateFlags() {
    if (!global.TourAsiaFlags) return;
    document.querySelectorAll('[data-flag]').forEach(function (el) {
      const code = el.getAttribute('data-flag');
      el.innerHTML = global.TourAsiaFlags.get(code);
    });
    const activeFlagEl = document.getElementById('activeLangFlag');
    if (activeFlagEl) {
      activeFlagEl.innerHTML = global.TourAsiaFlags.get(LANG_META[currentLang].flag);
    }
  }

  function translateDestinationSelects() {
    const selects = [
      document.getElementById('searchDestination'),
      document.getElementById('inquiryDestination')
    ];
    selects.forEach(function (selectEl) {
      if (!selectEl) return;
      Array.from(selectEl.options).forEach(function (opt) {
        if (opt.value === 'all') {
          opt.textContent = t('search.destinationAll');
          return;
        }
        const name = t('destinations.items.' + opt.value + '.name');
        if (opt.value === 'dubai') {
          const country = t('destinations.items.dubai.country');
          opt.textContent = name + ' (' + country + ')';
        } else {
          opt.textContent = name;
        }
      });
    });
  }

  function applyDomTranslations() {
    const meta = LANG_META[currentLang] || LANG_META.en;
    document.documentElement.lang = meta.htmlLang;
    document.documentElement.dir = meta.dir;

    document.title = t('meta.title');
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', t('meta.description'));
    }

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (typeof val === 'string') {
        el.textContent = val;
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-placeholder');
      el.setAttribute('placeholder', t(key));
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      const key = el.getAttribute('data-i18n-aria');
      el.setAttribute('aria-label', t(key));
    });

    document.querySelectorAll('.lang-option').forEach(function (btn) {
      const isSelected = btn.getAttribute('data-lang') === currentLang;
      btn.classList.toggle('is-active', isSelected);
      const parentLi = btn.closest('li[role="option"]');
      if (parentLi) {
        parentLi.setAttribute('aria-selected', isSelected ? 'true' : 'false');
      }
    });

    document.querySelectorAll('.footer-lang-btn').forEach(function (btn) {
      btn.classList.toggle('is-active', btn.getAttribute('data-lang') === currentLang);
    });

    translateDestinationSelects();
    hydrateFlags();
  }

  function setLanguage(langCode) {
    if (!LANG_META[langCode]) langCode = 'en';
    currentLang = langCode;
    try {
      localStorage.setItem(STORAGE_KEY, langCode);
    } catch (e) {
      // Ignore storage restrictions
    }
    applyDomTranslations();
    listeners.forEach(function (cb) {
      cb(currentLang);
    });
  }

  function getLanguage() {
    return currentLang;
  }

  function init() {
    let initial = 'en';
    try {
      const params = new URLSearchParams(global.location.search);
      const urlLang = params.get('lang');
      const savedLang = localStorage.getItem(STORAGE_KEY);
      if (urlLang && LANG_META[urlLang]) {
        initial = urlLang;
      } else if (savedLang && LANG_META[savedLang]) {
        initial = savedLang;
      }
    } catch (e) {
      initial = 'en';
    }
    setLanguage(initial);
  }

  function onChange(cb) {
    listeners.add(cb);
  }

  global.TourAsiaI18n = {
    init: init,
    setLanguage: setLanguage,
    getLanguage: getLanguage,
    t: t,
    onChange: onChange
  };
})(window);
