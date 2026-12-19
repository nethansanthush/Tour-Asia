/**
 * Tour Asia — Interactive Application Controller
 */
(function (global) {
  'use strict';

  const data = global.TourAsiaData;
  const flags = global.TourAsiaFlags;
  const i18n = global.TourAsiaI18n;

  const state = {
    destinationRegion: 'all',
    stayCategory: 'all',
    activeSearch: null,
    activeModal: null
  };

  function arrowSvg() {
    return '<svg class="arrow-icon" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  }

  function renderDestinationCard(dest) {
    const t = i18n.t;
    const name = t('destinations.items.' + dest.id + '.name');
    const country = t('destinations.items.' + dest.id + '.country');
    const tag = t('destinations.items.' + dest.id + '.tag');
    const shortDesc = t('destinations.items.' + dest.id + '.shortDesc');
    const showCountrySub = dest.id === 'dubai';

    return `
      <article class="travel-card" data-destination-id="${dest.id}">
        <div class="card-media">
          <img src="${dest.image}" alt="${name} — ${country}" loading="lazy" width="800" height="600">
          <span class="card-badge-top">${tag}</span>
          <span class="card-rating-pill"><span class="star" aria-hidden="true">★</span> ${dest.rating}</span>
        </div>
        <div class="card-body">
          <div class="card-location-row">
            ${flags.get(dest.flag)}
            <span class="card-country-sub">${showCountrySub ? country : dest.toursCount + ' ' + t('destinations.toursUnit')}</span>
          </div>
          <h3 class="card-title">${name}</h3>
          <p class="card-desc">${shortDesc}</p>
          <div class="card-footer">
            <div class="card-price">
              <small>${t('destinations.fromPrefix')}</small>
              <strong>$${dest.priceFrom.toLocaleString()}</strong>
            </div>
            <button type="button" class="card-action-btn" data-explore-dest="${dest.id}">
              <span>${t('destinations.exploreBtn')}</span>
              ${arrowSvg()}
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderDestinations() {
    const grid = document.getElementById('destinationsGrid');
    if (!grid) return;
    const filtered = state.destinationRegion === 'all'
      ? data.destinations
      : data.destinations.filter(function (d) {
          return d.region === state.destinationRegion;
        });
    grid.innerHTML = filtered.map(renderDestinationCard).join('');
  }

  function renderTourCard(tour) {
    const t = i18n.t;
    const destName = t('destinations.items.' + tour.destinationId + '.name');
    const badge = t('tours.items.' + tour.id + '.badge');
    const title = t('tours.items.' + tour.id + '.title');
    const summary = t('tours.items.' + tour.id + '.summary');

    return `
      <article class="travel-card">
        <div class="card-media">
          <img src="${tour.image}" alt="${title}" loading="lazy" width="800" height="600">
          <span class="card-badge-top">${badge} · ${tour.days} ${t('tours.daysUnit')}</span>
          <span class="card-rating-pill"><span class="star" aria-hidden="true">★</span> ${tour.rating}</span>
        </div>
        <div class="card-body">
          <div class="card-location-row">
            ${flags.get(tour.flag)}
            <span class="card-country-sub">${destName}</span>
          </div>
          <h3 class="card-title card-title-tour">${title}</h3>
          <p class="card-desc">${summary}</p>
          <div class="card-footer">
            <div class="card-price">
              <strong>$${tour.price.toLocaleString()}</strong>
              <small>${t('tours.perPerson')}</small>
            </div>
            <button type="button" class="card-action-btn" data-inquire-dest="${tour.destinationId}" data-inquire-type="${tour.travelType}" data-inquire-label="${title}">
              <span>${t('tours.inquireBtn')}</span>
              ${arrowSvg()}
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderTours() {
    const grid = document.getElementById('toursGrid');
    if (!grid) return;
    grid.innerHTML = data.tours.map(renderTourCard).join('');
  }

  function renderExperiences() {
    const grid = document.getElementById('experiencesGrid');
    if (!grid) return;
    const t = i18n.t;

    grid.innerHTML = data.experiences.map(function (exp) {
      const destName = t('destinations.items.' + exp.destinationId + '.name');
      const title = t('experiences.items.' + exp.id + '.title');
      const desc = t('experiences.items.' + exp.id + '.desc');
      return `
        <article class="exp-card ${exp.featured ? 'is-featured' : ''}" tabindex="0" role="button" data-explore-dest="${exp.destinationId}">
          <img src="${exp.image}" alt="${title}" loading="lazy" width="900" height="600">
          <div class="exp-scrim" aria-hidden="true"></div>
          <div class="exp-content">
            <span class="exp-meta">
              ${flags.get(exp.flag)}
              <span>${destName} · ${t('experiences.exploreTag')}</span>
            </span>
            <h3>${title}</h3>
            <p>${desc}</p>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderStayCard(stay) {
    const t = i18n.t;
    const destName = t('destinations.items.' + stay.destinationId + '.name');
    const name = t('stays.items.' + stay.id + '.name');
    const amenities = t('stays.items.' + stay.id + '.amenities');

    return `
      <article class="travel-card">
        <div class="card-media">
          <img src="${stay.image}" alt="${name}" loading="lazy" width="800" height="600">
          <span class="card-badge-top">${'★'.repeat(stay.stars)}</span>
          <span class="card-rating-pill"><span class="star" aria-hidden="true">★</span> ${stay.rating}</span>
        </div>
        <div class="card-body">
          <div class="card-location-row">
            ${flags.get(stay.flag)}
            <span class="card-country-sub">${destName}</span>
          </div>
          <h3 class="card-title card-title-tour">${name}</h3>
          <p class="card-amenities">${amenities}</p>
          <div class="card-footer">
            <div class="card-price">
              <strong>$${stay.pricePerNight.toLocaleString()}</strong>
              <small>${t('stays.perNight')}</small>
            </div>
            <button type="button" class="card-action-btn" data-inquire-dest="${stay.destinationId}" data-inquire-type="luxury" data-inquire-label="${name}">
              <span>${t('stays.bookStayBtn')}</span>
              ${arrowSvg()}
            </button>
          </div>
        </div>
      </article>
    `;
  }

  function renderStays() {
    const grid = document.getElementById('staysGrid');
    if (!grid) return;
    const filtered = state.stayCategory === 'all'
      ? data.stays
      : data.stays.filter(function (s) {
          return s.category === state.stayCategory;
        });
    grid.innerHTML = filtered.map(renderStayCard).join('');
  }

  function renderGuides() {
    const grid = document.getElementById('guidesGrid');
    if (!grid) return;
    const t = i18n.t;

    grid.innerHTML = data.guides.map(function (guide) {
      const category = t('guide.items.' + guide.id + '.category');
      const title = t('guide.items.' + guide.id + '.title');
      const excerpt = t('guide.items.' + guide.id + '.excerpt');
      return `
        <article class="guide-card">
          <div class="guide-media">
            <img src="${guide.image}" alt="${title}" loading="lazy" width="600" height="500">
          </div>
          <div class="guide-body">
            <div>
              <div class="guide-meta-row">
                <span>${category}</span>
                <span>${guide.readMinutes} ${t('guide.minRead')}</span>
              </div>
              <h3 style="margin-top: 8px; margin-bottom: 8px;">${title}</h3>
              <p>${excerpt}</p>
            </div>
            <div>
              <button type="button" class="card-action-btn" data-read-guide="${guide.id}">
                <span>${t('guide.readBtn')}</span>
                ${arrowSvg()}
              </button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderFooterDestinations() {
    const list = document.getElementById('footerDestinationsList');
    if (!list) return;
    const t = i18n.t;
    list.innerHTML = data.destinations.map(function (dest) {
      const name = t('destinations.items.' + dest.id + '.name');
      return `
        <li>
          <button type="button" class="footer-dest-btn" data-explore-dest="${dest.id}">
            ${flags.get(dest.flag)}
            <span>${name}</span>
          </button>
        </li>
      `;
    }).join('');
  }

  function renderSearchResults() {
    const panel = document.getElementById('searchResultsPanel');
    const grid = document.getElementById('searchResultsGrid');
    const meta = document.getElementById('searchResultsMeta');
    if (!panel || !grid || !meta) return;

    if (!state.activeSearch) {
      panel.hidden = true;
      return;
    }

    const t = i18n.t;
    const destFilter = state.activeSearch.destination;
    const typeFilter = state.activeSearch.type;

    const matchingDests = data.destinations.filter(function (d) {
      const matchDest = destFilter === 'all' || d.id === destFilter;
      const matchType = typeFilter === 'all' || d.travelTypes.indexOf(typeFilter) !== -1;
      return matchDest && matchType;
    });

    const matchingTours = data.tours.filter(function (tour) {
      const matchDest = destFilter === 'all' || tour.destinationId === destFilter;
      const matchType = typeFilter === 'all' || tour.travelType === typeFilter;
      return matchDest && matchType;
    });

    const total = matchingDests.length + matchingTours.length;
    meta.textContent = total + ' ' + t('search.resultsCountSuffix');

    if (total === 0) {
      grid.innerHTML = `<div class="search-empty-box">${t('search.resultsEmpty')}</div>`;
    } else {
      grid.innerHTML =
        matchingDests.map(renderDestinationCard).join('') +
        matchingTours.map(renderTourCard).join('');
    }
    panel.hidden = false;
  }

  function openDestinationModal(destId) {
    const dest = data.destinations.find(function (d) { return d.id === destId; });
    if (!dest) return;
    const t = i18n.t;
    const modal = document.getElementById('detailModal');
    const body = document.getElementById('modalBody');
    if (!modal || !body) return;

    state.activeModal = { kind: 'destination', id: destId };

    const name = t('destinations.items.' + dest.id + '.name');
    const country = t('destinations.items.' + dest.id + '.country');
    const overview = t('destinations.items.' + dest.id + '.overview');
    const bestTime = t('destinations.items.' + dest.id + '.bestTime');
    const currency = t('destinations.items.' + dest.id + '.currency');
    const highlights = t('destinations.items.' + dest.id + '.highlights');
    const highlightItems = Array.isArray(highlights) ? highlights : [];

    body.innerHTML = `
      <img class="modal-hero-img" src="${dest.image}" alt="${name}">
      <div class="modal-content-inner">
        <div class="card-location-row">
          ${flags.get(dest.flag)}
          <span class="card-country-sub">${country}</span>
        </div>
        <h2 class="section-title" id="modalTitle" style="margin-bottom: 10px;">${name}</h2>
        <p style="color: var(--ink-secondary); margin: 0;">${overview}</p>

        <div class="modal-facts-grid">
          <div class="modal-fact-box">
            <small>${t('destinations.bestTimeLabel')}</small>
            <strong>${bestTime}</strong>
          </div>
          <div class="modal-fact-box">
            <small>${t('destinations.currencyLabel')}</small>
            <strong>${currency}</strong>
          </div>
        </div>

        <h3 style="margin: 0 0 6px; font-size: 1rem;">${t('destinations.highlightsLabel')}</h3>
        <ul class="modal-highlights-list">
          ${highlightItems.map(function (h) { return '<li>' + h + '</li>'; }).join('')}
        </ul>

        <button type="button" class="btn btn-primary" data-modal-plan="${dest.id}">
          ${t('destinations.planBtn')}
        </button>
      </div>
    `;

    modal.hidden = false;
    document.getElementById('modalCloseBtn').focus();
  }

  function openGuideModal(guideId) {
    const guide = data.guides.find(function (g) { return g.id === guideId; });
    if (!guide) return;
    const t = i18n.t;
    const modal = document.getElementById('detailModal');
    const body = document.getElementById('modalBody');
    if (!modal || !body) return;

    state.activeModal = { kind: 'guide', id: guideId };

    const category = t('guide.items.' + guide.id + '.category');
    const title = t('guide.items.' + guide.id + '.title');
    const fullBody = t('guide.items.' + guide.id + '.body');

    body.innerHTML = `
      <img class="modal-hero-img" src="${guide.image}" alt="${title}">
      <div class="modal-content-inner">
        <div class="guide-meta-row" style="margin-bottom: 10px;">
          <span>${category}</span>
          <span>${guide.readMinutes} ${t('guide.minRead')}</span>
        </div>
        <h2 class="section-title" id="modalTitle" style="font-size: 2rem; margin-bottom: 14px;">${title}</h2>
        <p style="color: var(--ink-secondary); font-size: 1.02rem; line-height: 1.75; margin: 0 0 22px;">${fullBody}</p>
        <a href="#contact" class="btn btn-primary" data-close-and-jump="contact">${t('nav.cta')}</a>
      </div>
    `;

    modal.hidden = false;
    document.getElementById('modalCloseBtn').focus();
  }

  function closeModal() {
    const modal = document.getElementById('detailModal');
    if (modal) modal.hidden = true;
    state.activeModal = null;
  }

  function prefillContactPlanner(destId, travelType, label) {
    const destSelect = document.getElementById('inquiryDestination');
    const typeSelect = document.getElementById('inquiryType');
    const msgField = document.getElementById('inquiryMessage');
    const contactSection = document.getElementById('contact');

    if (destSelect && destId) destSelect.value = destId;
    if (typeSelect && travelType) typeSelect.value = travelType;
    if (msgField && label) msgField.value = label;

    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function renderAllDynamicSections() {
    renderDestinations();
    renderTours();
    renderExperiences();
    renderStays();
    renderGuides();
    renderFooterDestinations();
    renderSearchResults();

    if (state.activeModal) {
      if (state.activeModal.kind === 'destination') {
        openDestinationModal(state.activeModal.id);
      } else if (state.activeModal.kind === 'guide') {
        openGuideModal(state.activeModal.id);
      }
    }
  }

  function bindEvents() {
    // Sticky header border on scroll
    const header = document.getElementById('siteHeader');
    global.addEventListener('scroll', function () {
      if (header) {
        header.classList.toggle('is-scrolled', global.scrollY > 12);
      }
    }, { passive: true });

    // Language Dropdown
    const langSwitcher = document.getElementById('langSwitcher');
    const langTrigger = document.getElementById('langTrigger');
    if (langSwitcher && langTrigger) {
      langTrigger.addEventListener('click', function () {
        const nextOpen = !langSwitcher.classList.contains('is-open');
        langSwitcher.classList.toggle('is-open', nextOpen);
        langTrigger.setAttribute('aria-expanded', nextOpen ? 'true' : 'false');
      });

      document.addEventListener('click', function (e) {
        if (!langSwitcher.contains(e.target)) {
          langSwitcher.classList.remove('is-open');
          langTrigger.setAttribute('aria-expanded', 'false');
        }
      });
    }

    // Language selection buttons (Header + Footer)
    document.addEventListener('click', function (e) {
      const langBtn = e.target.closest('[data-lang]');
      if (langBtn && (langBtn.classList.contains('lang-option') || langBtn.classList.contains('footer-lang-btn'))) {
        const chosen = langBtn.getAttribute('data-lang');
        i18n.setLanguage(chosen);
        if (langSwitcher && langTrigger) {
          langSwitcher.classList.remove('is-open');
          langTrigger.setAttribute('aria-expanded', 'false');
        }
      }
    });

    // Mobile Menu Drawer
    const mobileToggle = document.getElementById('mobileToggle');
    const mobileDrawer = document.getElementById('mobileDrawer');
    if (mobileToggle && mobileDrawer) {
      mobileToggle.addEventListener('click', function () {
        const isOpen = !mobileDrawer.hidden;
        mobileDrawer.hidden = isOpen;
        mobileToggle.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
        mobileToggle.setAttribute('aria-label', i18n.t(isOpen ? 'nav.menuOpen' : 'nav.menuClose'));
      });

      mobileDrawer.addEventListener('click', function (e) {
        if (e.target.closest('a')) {
          mobileDrawer.hidden = true;
          mobileToggle.setAttribute('aria-expanded', 'false');
        }
      });
    }

    // Destination region filters
    const destFilters = document.getElementById('destinationFilters');
    if (destFilters) {
      destFilters.addEventListener('click', function (e) {
        const btn = e.target.closest('[data-region]');
        if (!btn) return;
        state.destinationRegion = btn.getAttribute('data-region');
        destFilters.querySelectorAll('.filter-pill').forEach(function (pill) {
          pill.classList.toggle('is-active', pill === btn);
        });
        renderDestinations();
      });
    }

    // Stay category filters
    const stayFilters = document.getElementById('stayFilters');
    if (stayFilters) {
      stayFilters.addEventListener('click', function (e) {
        const btn = e.target.closest('[data-stay-cat]');
        if (!btn) return;
        state.stayCategory = btn.getAttribute('data-stay-cat');
        stayFilters.querySelectorAll('.filter-pill').forEach(function (pill) {
          pill.classList.toggle('is-active', pill === btn);
        });
        renderStays();
      });
    }

    // Hero Search Form
    const heroSearchForm = document.getElementById('heroSearchForm');
    if (heroSearchForm) {
      heroSearchForm.addEventListener('submit', function (e) {
        e.preventDefault();
        state.activeSearch = {
          destination: document.getElementById('searchDestination').value,
          type: document.getElementById('searchType').value,
          date: document.getElementById('searchDate').value
        };
        renderSearchResults();
        const panel = document.getElementById('searchResultsPanel');
        if (panel && !panel.hidden) {
          panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      });
    }

    const clearSearchBtn = document.getElementById('clearSearchBtn');
    if (clearSearchBtn) {
      clearSearchBtn.addEventListener('click', function () {
        state.activeSearch = null;
        if (heroSearchForm) heroSearchForm.reset();
        renderSearchResults();
      });
    }

    // Delegated card & modal actions
    document.addEventListener('click', function (e) {
      const destBtn = e.target.closest('[data-explore-dest]');
      if (destBtn) {
        openDestinationModal(destBtn.getAttribute('data-explore-dest'));
        return;
      }

      const guideBtn = e.target.closest('[data-read-guide]');
      if (guideBtn) {
        openGuideModal(guideBtn.getAttribute('data-read-guide'));
        return;
      }

      const inquireBtn = e.target.closest('[data-inquire-dest]');
      if (inquireBtn) {
        prefillContactPlanner(
          inquireBtn.getAttribute('data-inquire-dest'),
          inquireBtn.getAttribute('data-inquire-type'),
          inquireBtn.getAttribute('data-inquire-label')
        );
        return;
      }

      const modalPlanBtn = e.target.closest('[data-modal-plan]');
      if (modalPlanBtn) {
        const destId = modalPlanBtn.getAttribute('data-modal-plan');
        closeModal();
        prefillContactPlanner(destId, 'cultural', '');
        return;
      }

      if (e.target.closest('[data-close-and-jump]')) {
        closeModal();
      }
    });

    // Keyboard activation for Experience cards
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        const expCard = e.target.closest('.exp-card[data-explore-dest]');
        if (expCard) {
          e.preventDefault();
          openDestinationModal(expCard.getAttribute('data-explore-dest'));
        }
      }
      if (e.key === 'Escape') {
        closeModal();
        if (langSwitcher && langTrigger) {
          langSwitcher.classList.remove('is-open');
          langTrigger.setAttribute('aria-expanded', 'false');
        }
      }
    });

    // Modal close events
    const modal = document.getElementById('detailModal');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target === modal) closeModal();
      });
    }

    // Contact Trip Inquiry Form
    const tripInquiryForm = document.getElementById('tripInquiryForm');
    const inquiryFeedback = document.getElementById('inquiryFeedback');
    if (tripInquiryForm && inquiryFeedback) {
      tripInquiryForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const nameVal = document.getElementById('inquiryName').value.trim();
        const emailVal = document.getElementById('inquiryEmail').value.trim();
        const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);

        inquiryFeedback.hidden = false;
        if (!nameVal || !isValidEmail) {
          inquiryFeedback.className = 'form-feedback is-error';
          inquiryFeedback.textContent = i18n.t('contact.errorMsg');
          return;
        }

        inquiryFeedback.className = 'form-feedback is-success';
        inquiryFeedback.textContent = i18n.t('contact.successMsg');
        tripInquiryForm.reset();
      });
    }

    // Footer Newsletter Form
    const newsletterForm = document.getElementById('newsletterForm');
    const newsletterFeedback = document.getElementById('newsletterFeedback');
    if (newsletterForm && newsletterFeedback) {
      newsletterForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const emailVal = document.getElementById('newsletterEmail').value.trim();
        const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal);

        newsletterFeedback.hidden = false;
        if (!isValidEmail) {
          newsletterFeedback.className = 'newsletter-feedback is-error';
          newsletterFeedback.textContent = i18n.t('footer.newsletterError');
          return;
        }

        newsletterFeedback.className = 'newsletter-feedback';
        newsletterFeedback.textContent = i18n.t('footer.newsletterSuccess');
        newsletterForm.reset();
      });
    }
  }

  function init() {
    // Set default search date to 30 days from today
    const searchDate = document.getElementById('searchDate');
    if (searchDate) {
      const target = new Date();
      target.setDate(target.getDate() + 30);
      searchDate.value = target.toISOString().split('T')[0];
    }

    i18n.onChange(renderAllDynamicSections);
    bindEvents();
    i18n.init();
  }

  document.addEventListener('DOMContentLoaded', init);
})(window);
