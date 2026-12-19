/**
 * Tour Asia / Tripadvisor2u — Click-Triggered Maintenance Popup Controller
 * Keeps the normal website visible and intact while intercepting interactions
 * when window.MAINTENANCE_MODE === true.
 */
(function (global) {
  'use strict';

  var INTERACTIVE_SELECTOR = [
    'a',
    'button',
    'input',
    'select',
    'textarea',
    'label',
    '[role="button"]',
    '[role="link"]',
    '.travel-card',
    '.exp-card',
    '.guide-card',
    '[data-explore-dest]',
    '[data-inquire-dest]',
    '[data-read-guide]',
    '[data-region]',
    '[data-stay-cat]',
    '[data-lang]'
  ].join(', ');

  var lastFocusedEl = null;

  function getModal() {
    return document.getElementById('maintenanceOverlay');
  }

  function getCloseBtn() {
    return document.getElementById('maintenanceCloseBtn');
  }

  function isOpen() {
    var modal = getModal();
    return Boolean(modal && !modal.hidden);
  }

  function openPopup(triggerEl) {
    var modal = getModal();
    if (!modal) return;
    lastFocusedEl = triggerEl || document.activeElement;
    modal.hidden = false;
    document.body.classList.add('has-maint-modal');
    var closeBtn = getCloseBtn();
    if (closeBtn) {
      closeBtn.focus();
    }
  }

  function closePopup() {
    var modal = getModal();
    if (!modal) return;
    modal.hidden = true;
    document.body.classList.remove('has-maint-modal');
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      try {
        lastFocusedEl.focus({ preventScroll: true });
      } catch (e) {
        // Ignore focus errors
      }
    }
    lastFocusedEl = null;
  }

  function bindMaintenanceLock() {
    if (!global.MAINTENANCE_MODE) return;

    // Prevent native OS dropdown/calendar popups on select/date controls before click fires
    document.addEventListener('mousedown', function (e) {
      if (!global.MAINTENANCE_MODE) return;
      var modal = getModal();
      if (modal && modal.contains(e.target)) return;
      if (e.target.closest('select, input[type="date"]')) {
        e.preventDefault();
      }
    }, true);

    // Capture all clicks across the website before normal handlers or navigation execute
    document.addEventListener('click', function (e) {
      if (!global.MAINTENANCE_MODE) return;

      var modal = getModal();
      var closeBtn = getCloseBtn();

      // Allow closing the popup via X button or clicking the dimmed backdrop
      if (closeBtn && (e.target === closeBtn || closeBtn.contains(e.target))) {
        e.preventDefault();
        e.stopPropagation();
        closePopup();
        return;
      }

      if (modal && isOpen()) {
        if (e.target === modal) {
          e.preventDefault();
          e.stopPropagation();
          closePopup();
          return;
        }
        if (modal.contains(e.target)) {
          e.stopPropagation();
          return;
        }
      }

      var targetInteractive = e.target.closest(INTERACTIVE_SELECTOR);
      if (targetInteractive) {
        e.preventDefault();
        e.stopPropagation();
        if (typeof e.stopImmediatePropagation === 'function') {
          e.stopImmediatePropagation();
        }
        if (typeof targetInteractive.blur === 'function') {
          targetInteractive.blur();
        }
        openPopup(targetInteractive);
      }
    }, true);

    // Block form submissions
    document.addEventListener('submit', function (e) {
      if (!global.MAINTENANCE_MODE) return;
      e.preventDefault();
      e.stopPropagation();
      if (typeof e.stopImmediatePropagation === 'function') {
        e.stopImmediatePropagation();
      }
      openPopup(e.target);
    }, true);

    // Keyboard support: Escape closes popup; Enter/Space on interactive items opens popup
    document.addEventListener('keydown', function (e) {
      if (!global.MAINTENANCE_MODE) return;

      if (e.key === 'Escape' && isOpen()) {
        e.preventDefault();
        e.stopPropagation();
        closePopup();
        return;
      }

      if (!isOpen() && (e.key === 'Enter' || e.key === ' ')) {
        var targetInteractive = e.target.closest(INTERACTIVE_SELECTOR);
        if (targetInteractive) {
          e.preventDefault();
          e.stopPropagation();
          if (typeof e.stopImmediatePropagation === 'function') {
            e.stopImmediatePropagation();
          }
          openPopup(targetInteractive);
        }
      }
    }, true);

    // Guard against accidental hash/route changes
    global.addEventListener('hashchange', function (e) {
      if (!global.MAINTENANCE_MODE) return;
      e.preventDefault();
      try {
        global.history.replaceState(null, '', global.location.pathname + global.location.search);
      } catch (err) {
        // Ignore history restrictions
      }
      openPopup();
    }, true);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindMaintenanceLock, { once: true });
  } else {
    bindMaintenanceLock();
  }
})(window);
