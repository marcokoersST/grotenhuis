// ====================================================================
// Grotenhuis Makelaardij — interactivity + dynamic listings
// ====================================================================

document.addEventListener('DOMContentLoaded', () => {

  // --- Sticky header shadow ---------------------------------------
  const header = document.getElementById('siteHeader');
  const onScroll = () => {
    if (window.scrollY > 24) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // --- Mobile menu -------------------------------------------------
  const burger = document.querySelector('.hamburger');
  const nav    = document.querySelector('.primary-nav');
  if (burger && nav) {
    burger.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('open');
      burger.classList.remove('open');
      burger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }));
  }

  // --- Language toggle (visual only) ------------------------------
  const langBtn = document.querySelector('.lang-toggle');
  if (langBtn) {
    langBtn.addEventListener('click', () => {
      langBtn.querySelectorAll('.lang').forEach(l => l.classList.toggle('active'));
    });
  }

  // ================================================================
  // Dynamic property listings
  // ================================================================

  const COLOR_SCHEMES = {
    'blue-bright':  { from: '#1e4ca8', to: '#4f7cd6', wall: '#f0f4fb', door: '#0f2350', roof: '#0e2e6e', window: '#9ebbe8' },
    'blue-royal':   { from: '#2c5fbe', to: '#6f97d8', wall: '#eef3fa', door: '#0f2350', roof: '#1e4ca8', window: '#a8c0e3' },
    'blue-light':   { from: '#4f7cd6', to: '#9ebbe8', wall: '#fbfcfe', door: '#1e4ca8', roof: '#2c5fbe', window: '#c5d6ee' },
    'navy':         { from: '#0f2350', to: '#2c4474', wall: '#e8edf3', door: '#0f2350', roof: '#0e2e6e', window: '#8aa1c4' },
    'navy-deep':    { from: '#0e2e6e', to: '#2c5fbe', wall: '#eaf0f9', door: '#0f2350', roof: '#0e2e6e', window: '#9ebbe8' },
    'orange':       { from: '#ee7c1e', to: '#fbb375', wall: '#fff4e8', door: '#5e2a18', roof: '#a64a2a', window: '#fbd5a5' }
  };

  const TYPE_GLYPH = {
    'Vrijstaand':           'detached',
    'Twee-onder-één-kap':   'duo',
    'Hoekwoning':           'corner',
    'Tussenwoning':         'terrace',
    'Appartement':          'apartment'
  };

  const formatPrice = (n) => '€ ' + n.toLocaleString('nl-NL');
  const formatM2    = (n) => n == null ? '—' : n.toLocaleString('nl-NL') + ' m²';

  const houseSvg = (type, scheme) => {
    const c = COLOR_SCHEMES[scheme] || COLOR_SCHEMES['blue-royal'];
    const glyph = TYPE_GLYPH[type] || 'terrace';

    if (glyph === 'detached') {
      return `
        <svg class="house-illu" viewBox="0 0 200 140" aria-hidden="true">
          <path d="M30 78 L100 32 L170 78 L170 130 L30 130 Z" fill="${c.wall}" opacity="0.95"/>
          <path d="M30 78 L100 32 L170 78" fill="${c.roof}" opacity="0.25"/>
          <rect x="85" y="92" width="30" height="38" fill="${c.door}"/>
          <rect x="48" y="92" width="22" height="22" fill="${c.window}"/>
          <rect x="130" y="92" width="22" height="22" fill="${c.window}"/>
          <line x1="30" y1="130" x2="170" y2="130" stroke="${c.door}" stroke-width="2"/>
        </svg>`;
    }
    if (glyph === 'duo') {
      return `
        <svg class="house-illu" viewBox="0 0 200 140" aria-hidden="true">
          <path d="M20 70 L100 28 L180 70 L180 130 L20 130 Z" fill="${c.wall}" opacity="0.95"/>
          <line x1="100" y1="28" x2="100" y2="130" stroke="${c.door}" stroke-width="1.5" opacity="0.55"/>
          <rect x="58" y="90" width="22" height="40" fill="${c.door}"/>
          <rect x="120" y="90" width="22" height="40" fill="${c.door}"/>
          <rect x="32" y="90" width="18" height="20" fill="${c.window}"/>
          <rect x="150" y="90" width="18" height="20" fill="${c.window}"/>
          <line x1="20" y1="130" x2="180" y2="130" stroke="${c.door}" stroke-width="2"/>
        </svg>`;
    }
    if (glyph === 'corner') {
      return `
        <svg class="house-illu" viewBox="0 0 200 140" aria-hidden="true">
          <path d="M20 80 L60 50 L100 80 L100 130 L20 130 Z" fill="${c.wall}" opacity="0.85"/>
          <path d="M100 70 L160 38 L180 70 L180 130 L100 130 Z" fill="${c.wall}" opacity="0.95"/>
          <rect x="120" y="92" width="22" height="38" fill="${c.door}"/>
          <rect x="148" y="92" width="20" height="20" fill="${c.window}"/>
          <rect x="34" y="100" width="18" height="18" fill="${c.window}"/>
          <line x1="20" y1="130" x2="180" y2="130" stroke="${c.door}" stroke-width="2"/>
        </svg>`;
    }
    if (glyph === 'apartment') {
      return `
        <svg class="house-illu" viewBox="0 0 200 140" aria-hidden="true">
          <rect x="36" y="34" width="128" height="96" fill="${c.wall}" opacity="0.95"/>
          <rect x="36" y="34" width="128" height="14" fill="${c.roof}" opacity="0.6"/>
          <g fill="${c.window}">
            <rect x="48"  y="56" width="22" height="18"/>
            <rect x="80"  y="56" width="22" height="18"/>
            <rect x="112" y="56" width="22" height="18"/>
            <rect x="144" y="56" width="14" height="18"/>
            <rect x="48"  y="84" width="22" height="18"/>
            <rect x="80"  y="84" width="22" height="18"/>
            <rect x="112" y="84" width="22" height="18"/>
            <rect x="144" y="84" width="14" height="18"/>
          </g>
          <rect x="92" y="110" width="24" height="20" fill="${c.door}"/>
          <line x1="36" y1="130" x2="164" y2="130" stroke="${c.door}" stroke-width="2"/>
        </svg>`;
    }
    // terrace / tussenwoning default
    return `
      <svg class="house-illu" viewBox="0 0 200 140" aria-hidden="true">
        <path d="M30 75 L100 35 L170 75 L170 130 L30 130 Z" fill="${c.wall}" opacity="0.95"/>
        <line x1="68" y1="58" x2="68" y2="130" stroke="${c.door}" stroke-width="1" opacity="0.4"/>
        <line x1="132" y1="58" x2="132" y2="130" stroke="${c.door}" stroke-width="1" opacity="0.4"/>
        <rect x="85" y="95" width="30" height="35" fill="${c.door}"/>
        <rect x="44" y="95" width="20" height="22" fill="${c.window}"/>
        <rect x="136" y="95" width="20" height="22" fill="${c.window}"/>
        <line x1="30" y1="130" x2="170" y2="130" stroke="${c.door}" stroke-width="2"/>
      </svg>`;
  };

  const cardTemplate = (p) => {
    const c = COLOR_SCHEMES[p.scheme] || COLOR_SCHEMES['blue-royal'];
    const tagClass = p.status === 'verkocht' ? 'tag-sold'
                  : p.status === 'onder-bod' ? 'tag-bid'
                  : p.tag === 'Nieuw'        ? 'tag-new'
                  : '';
    return `
      <article class="card" data-status="${p.status}" data-tag="${(p.tag || '').toLowerCase()}">
        <div class="card-media">
          <span class="tag ${tagClass}">${p.tag}</span>
          <span class="tag-fav" aria-label="Favoriet" tabindex="0" role="button">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </span>
          <div class="card-img" style="background-image: linear-gradient(135deg, ${c.from} 0%, ${c.to} 100%);">
            ${houseSvg(p.type, p.scheme)}
          </div>
          <span class="energy-label" aria-label="Energielabel">${p.energyLabel}</span>
        </div>
        <div class="card-body">
          <h3 class="card-title">${p.address}</h3>
          <p class="card-loc">${p.postcode} ${p.city} · ${p.type}</p>
          <p class="card-price">${formatPrice(p.price)} <span>${p.priceNote}</span></p>
          <ul class="card-specs">
            <li title="Woonoppervlak"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21V11l9-7 9 7v10"/><path d="M9 21V13h6v8"/></svg> ${formatM2(p.livingArea)}</li>
            ${p.plotArea ? `<li title="Perceel"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/></svg> ${formatM2(p.plotArea)}</li>` : ''}
            <li title="Kamers"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 4v16M22 4v16M2 12h20M6 8h2M16 8h2M6 16h2M16 16h2"/></svg> ${p.rooms} kmrs</li>
          </ul>
        </div>
      </article>`;
  };

  const listingsContainer = document.getElementById('listingsContainer');
  const listingsCount = document.getElementById('listingsCount');
  let allProperties = [];
  let activeFilter = 'alle';

  const matchesFilter = (p, filter) => {
    if (filter === 'alle')      return true;
    if (filter === 'te-koop')   return p.status === 'te-koop';
    if (filter === 'onder-bod') return p.status === 'onder-bod';
    if (filter === 'nieuw')     return (p.tag || '').toLowerCase() === 'nieuw';
    if (filter === 'verkocht')  return p.status === 'verkocht';
    return true;
  };

  const render = () => {
    if (!listingsContainer) return;
    const filtered = allProperties.filter(p => matchesFilter(p, activeFilter));
    if (!filtered.length) {
      listingsContainer.innerHTML = `<p class="no-results">Geen woningen gevonden in deze categorie. <a href="#contact">Neem contact op</a> voor het volledige aanbod.</p>`;
    } else {
      listingsContainer.innerHTML = filtered.map(cardTemplate).join('');
    }
    if (listingsCount) listingsCount.textContent = filtered.length;
    bindCardInteractions();
    revealNewCards();
  };

  const bindCardInteractions = () => {
    listingsContainer.querySelectorAll('.tag-fav').forEach(fav => {
      fav.addEventListener('click', (e) => {
        e.stopPropagation();
        fav.classList.toggle('active');
      });
    });
    listingsContainer.querySelectorAll('.card').forEach(card => {
      card.addEventListener('click', () => {
        // future: open detail page
      });
    });
  };

  // Load properties (with graceful fallback if fetch fails on file:// or CORS)
  fetch('properties.json')
    .then(r => r.json())
    .then(data => { allProperties = data; render(); })
    .catch(err => {
      console.warn('Could not load properties.json — using inline fallback.', err);
      // fallback handled in HTML if needed
    });

  // Filter buttons
  const filters = document.querySelectorAll('.filter');
  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      filters.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-selected', 'false'); });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      activeFilter = btn.dataset.filter || 'alle';
      render();
    });
  });

  // ================================================================
  // Reveal-on-scroll
  // ================================================================
  const baseRevealTargets = document.querySelectorAll(
    '.section-head, .service-card, .stat-card, .testimonial, .member, .steps li, .valuation-card, .contact-form, .map-card, .why-content, .reasons li'
  );
  baseRevealTargets.forEach(el => el.classList.add('reveal'));

  let io;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    baseRevealTargets.forEach(el => io.observe(el));
  } else {
    baseRevealTargets.forEach(el => el.classList.add('visible'));
  }

  const revealNewCards = () => {
    const cards = listingsContainer ? listingsContainer.querySelectorAll('.card') : [];
    cards.forEach((card, idx) => {
      card.classList.add('reveal');
      card.style.transitionDelay = (idx * 60) + 'ms';
      if (io) io.observe(card);
      else card.classList.add('visible');
    });
  };

  // ================================================================
  // Animated stat counters
  // ================================================================
  const counters = document.querySelectorAll('[data-count]');
  const formatNumber = (val, target, suffix) => {
    let str;
    if (target % 1 !== 0) str = val.toFixed(1).replace('.', ',');
    else if (target >= 1000) str = Math.round(val).toLocaleString('nl-NL');
    else str = Math.round(val).toString();
    return str + (suffix || '');
  };

  const animateCount = (el) => {
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    if (isNaN(target)) return;
    const duration = 1600;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = formatNumber(target * eased, target, suffix);
      if (t < 1) requestAnimationFrame(tick);
      else el.textContent = formatNumber(target, target, suffix);
    };
    requestAnimationFrame(tick);
  };

  if ('IntersectionObserver' in window && counters.length) {
    const co = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          co.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    counters.forEach(c => co.observe(c));
  }

  // ================================================================
  // Smooth focus on hash links
  // ================================================================
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length > 1) {
        const t = document.querySelector(id);
        if (t) {
          e.preventDefault();
          t.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

});
