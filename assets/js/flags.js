/**
 * Tour Asia — Inline SVG Country & Language Flags
 * Ensures crisp, consistent flag rendering across Windows, macOS, Android, and iOS.
 */
(function (global) {
  'use strict';

  const FLAG_SVGS = {
    gb: `<svg viewBox="0 0 24 18" class="flag-svg" aria-hidden="true" focusable="false">
      <rect width="24" height="18" rx="2.5" fill="#012169"/>
      <path d="M0 0L24 18M24 0L0 18" stroke="#FFF" stroke-width="3"/>
      <path d="M0 0L24 18M24 0L0 18" stroke="#C8102E" stroke-width="1.5"/>
      <path d="M12 0V18M0 9H24" stroke="#FFF" stroke-width="5"/>
      <path d="M12 0V18M0 9H24" stroke="#C8102E" stroke-width="3"/>
    </svg>`,

    sg: `<svg viewBox="0 0 24 18" class="flag-svg" aria-hidden="true" focusable="false">
      <rect width="24" height="18" rx="2.5" fill="#FFFFFF"/>
      <path d="M0 2.5C0 1.12 1.12 0 2.5 0H21.5C22.88 0 24 1.12 24 2.5V9H0V2.5Z" fill="#EF3340"/>
      <circle cx="6.2" cy="4.5" r="2.7" fill="#FFFFFF"/>
      <circle cx="7.1" cy="4.5" r="2.2" fill="#EF3340"/>
      <circle cx="8.6" cy="3.2" r="0.45" fill="#FFFFFF"/>
      <circle cx="10.1" cy="4.2" r="0.45" fill="#FFFFFF"/>
      <circle cx="9.6" cy="5.9" r="0.45" fill="#FFFFFF"/>
      <circle cx="7.8" cy="5.9" r="0.45" fill="#FFFFFF"/>
      <circle cx="7.3" cy="4.2" r="0.45" fill="#FFFFFF"/>
    </svg>`,

    ae: `<svg viewBox="0 0 24 18" class="flag-svg" aria-hidden="true" focusable="false">
      <rect width="24" height="18" rx="2.5" fill="#FFFFFF"/>
      <rect x="6" y="0" width="18" height="6" fill="#00732F"/>
      <rect x="6" y="12" width="18" height="6" fill="#000000"/>
      <rect x="0" y="0" width="6.5" height="18" rx="1.5" fill="#FF0000"/>
    </svg>`,

    th: `<svg viewBox="0 0 24 18" class="flag-svg" aria-hidden="true" focusable="false">
      <rect width="24" height="18" rx="2.5" fill="#A51931"/>
      <rect y="3" width="24" height="12" fill="#F4F5F8"/>
      <rect y="6" width="24" height="6" fill="#2D2A4A"/>
    </svg>`,

    vn: `<svg viewBox="0 0 24 18" class="flag-svg" aria-hidden="true" focusable="false">
      <rect width="24" height="18" rx="2.5" fill="#DA251D"/>
      <polygon points="12,3.6 13.3,7.6 17.5,7.6 14.1,10.1 15.4,14.1 12,11.6 8.6,14.1 9.9,10.1 6.5,7.6 10.7,7.6" fill="#FFFF00"/>
    </svg>`,

    cn: `<svg viewBox="0 0 24 18" class="flag-svg" aria-hidden="true" focusable="false">
      <rect width="24" height="18" rx="2.5" fill="#DE2910"/>
      <polygon points="5.2,3 5.9,5.1 8.1,5.1 6.3,6.4 7,8.5 5.2,7.2 3.4,8.5 4.1,6.4 2.3,5.1 4.5,5.1" fill="#FFDE00"/>
      <circle cx="9.6" cy="2.6" r="0.65" fill="#FFDE00"/>
      <circle cx="11.1" cy="4.2" r="0.65" fill="#FFDE00"/>
      <circle cx="11.1" cy="6.4" r="0.65" fill="#FFDE00"/>
      <circle cx="9.6" cy="8.0" r="0.65" fill="#FFDE00"/>
    </svg>`,

    lk: `<svg viewBox="0 0 24 18" class="flag-svg" aria-hidden="true" focusable="false">
      <rect width="24" height="18" rx="2.5" fill="#FFBE29"/>
      <rect x="1.5" y="1.5" width="3.2" height="15" fill="#00534E"/>
      <rect x="4.7" y="1.5" width="3.2" height="15" fill="#EB7400"/>
      <rect x="9" y="1.5" width="13.5" height="15" fill="#8D153A"/>
      <path d="M13 6.2h5.2c1 0 1.8.8 1.8 1.8v2.5c0 1-.8 1.8-1.8 1.8H13V6.2z" fill="#FFBE29"/>
      <circle cx="10.4" cy="3" r="0.6" fill="#FFBE29"/>
      <circle cx="21" cy="3" r="0.6" fill="#FFBE29"/>
      <circle cx="10.4" cy="15" r="0.6" fill="#FFBE29"/>
      <circle cx="21" cy="15" r="0.6" fill="#FFBE29"/>
    </svg>`,

    mv: `<svg viewBox="0 0 24 18" class="flag-svg" aria-hidden="true" focusable="false">
      <rect width="24" height="18" rx="2.5" fill="#D21034"/>
      <rect x="4" y="3.5" width="16" height="11" rx="1" fill="#007E3A"/>
      <circle cx="13" cy="9" r="3.4" fill="#FFFFFF"/>
      <circle cx="14.2" cy="9" r="3.0" fill="#007E3A"/>
    </svg>`,

    bd: `<svg viewBox="0 0 24 18" class="flag-svg" aria-hidden="true" focusable="false">
      <rect width="24" height="18" rx="2.5" fill="#006A4E"/>
      <circle cx="10.8" cy="9" r="4.8" fill="#F42A41"/>
    </svg>`,

    om: `<svg viewBox="0 0 24 18" class="flag-svg" aria-hidden="true" focusable="false">
      <rect width="24" height="18" rx="2.5" fill="#FFFFFF"/>
      <rect x="6" y="12" width="18" height="6" fill="#008000"/>
      <rect x="6" y="6" width="18" height="6" fill="#DB161B"/>
      <rect x="0" y="0" width="7" height="18" rx="1.5" fill="#DB161B"/>
      <path d="M2.2 3.2L4.8 5.8M4.8 3.2L2.2 5.8" stroke="#FFF" stroke-width="0.9"/>
    </svg>`,

    sa: `<svg viewBox="0 0 24 18" class="flag-svg" aria-hidden="true" focusable="false">
      <rect width="24" height="18" rx="2.5" fill="#006C35"/>
      <path d="M5.5 6.8h13M6.5 9h11M7.5 11.8h9" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round"/>
      <path d="M6 13.5h12" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round"/>
    </svg>`
  };

  function getFlagSvg(code) {
    return FLAG_SVGS[code] || FLAG_SVGS.gb;
  }

  global.TourAsiaFlags = {
    get: getFlagSvg,
    codes: Object.keys(FLAG_SVGS)
  };
})(window);
