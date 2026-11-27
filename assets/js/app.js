/* ============================================================================
   APP — renders every section from content.js, then wires up interactions.
   Plain script, no build step, no dependencies. Works from file:// too.
   ========================================================================== */

(function () {
  'use strict';

  var P = window.PORTFOLIO;
  if (!P) return;

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------------------- */
  /* Helpers                                                                 */
  /* ---------------------------------------------------------------------- */

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  /** True when a value is an unfilled [placeholder]. */
  function isPh(s) {
    return typeof s === 'string' && /^\s*\[[\s\S]*\]\s*$/.test(s);
  }

  /** Escape, then mark any [bracketed] run so unfilled copy is visible. */
  function txt(s) {
    return esc(s).replace(/\[[^\]]*\]/g, function (m) {
      return '<span class="ph">' + m + '</span>';
    });
  }

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }

  var ARROW =
    '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true">' +
    '<path d="M3 13L13 3M13 3H5.5M13 3V10.5" stroke="currentColor" stroke-width="1.6" ' +
    'stroke-linecap="square"/></svg>';

  var CHEVRON =
    '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true">' +
    '<path d="M6 3L11 8L6 13" stroke="currentColor" stroke-width="1.6" ' +
    'stroke-linecap="square"/></svg>';

  var LOCATION_ICON =
    '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true" width="16" height="16" class="polaroid-frame__loc-icon">' +
    '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<circle cx="12" cy="10" r="3" stroke="currentColor" stroke-width="1.8"/></svg>';

  function arrowBtn(label, href, cls, attrs) {
    return '<a class="btn ' + (cls || '') + '" href="' + esc(href) + '"' + (attrs || '') + '>' +
      esc(label) +
      '<span class="btn__arrow" aria-hidden="true">' + ARROW + ARROW + '</span></a>';
  }

  /* ---------------------------------------------------------------------- */
  /* Frames — the mockup + placeholder system                                */
  /* ---------------------------------------------------------------------- */

  var DIMS = {
    mobile: '1170 × 2532',
    web: '2560 × 1600',
    desktop: '2560 × 1600',
    banner: '2400 × 900',
    cover: '1600 × 1000',
    wide: '2400 × 1500',
    email: '1200 × 1600',
    detail: '1600 × 1200'
  };

  /**
   * media = { src, kind, alt, url }   url: optional label for the 'web' address bar
   * hint  = suggested filename shown in the empty state
   */
  function frame(media, hint) {
    media = media || {};
    var kind = media.kind || 'wide';
    var src = (media.src || '').trim();
    var alt = media.alt || '';
    var chrome = '';

    if (kind === 'web') {
      chrome =
        '<div class="frame__chrome" aria-hidden="true">' +
        '<div class="frame__dots"><i></i><i></i><i></i></div>' +
        '<div class="frame__url">' + esc(media.url || P.site.url).replace(/^\[|\]$/g, '') + '</div>' +
        '</div>';
    }
    /* Emails show bare, with no inbox bar above them. */

    var inner;
    if (src && !isPh(src)) {
      inner =
        '<div class="frame__screen">' +
        '<img src="' + esc(asset(src)) + '" alt="' + esc(alt) + '" loading="lazy" decoding="async">' +
        '</div>';
    } else {
      inner =
        '<div class="frame__screen frame__screen--empty">' +
        '<div class="skeleton" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>' +
        '<div class="drop">' +
        '<span class="drop__label">Add image</span>' +
        '<code>' + esc(hint || 'assets/img/work/…') + '</code>' +
        '<span class="drop__dim">' + (DIMS[kind] || '') + '</span>' +
        '</div></div>';
    }

    if (kind === 'desktop') {
      return '<div class="frame frame--desktop">' +
        '<div class="frame__bezel">' + inner + '</div>' +
        '<div class="frame__stand" aria-hidden="true"></div>' +
        '<div class="frame__base" aria-hidden="true"></div>' +
        '</div>';
    }

    return '<div class="frame frame--' + kind + '">' + chrome + inner + '</div>';
  }

  /* ---------------------------------------------------------------------- */
  /* Shared chrome: nav + footer                                             */
  /* ---------------------------------------------------------------------- */

  function mailHref() {
    return 'mailto:' + P.contact.email +
      '?subject=' + encodeURIComponent(P.contact.emailSubject || 'Hello');
  }

  /** Home-relative prefix so case-study pages can link back up two levels. */
  var ROOT = document.body.getAttribute('data-root') || '';

  /** Resolve a content.js asset path against the page it's rendering on. */
  function asset(path) {
    if (!path) return '';
    return /^(https?:)?\/\//.test(path) ? path : ROOT + path;
  }

  /** Same, but fully absolute. A relative url() inside a custom property is
      resolved against the stylesheet that consumes it, not the document, so
      masks and other CSS-side references have to be absolute. */
  function assetURL(path) {
    try { return new URL(asset(path), document.baseURI).href; }
    catch (e) { return asset(path); }
  }

  function navLink(item) {
    var h = item.href;
    var href = isPh(h) ? h
      : h.charAt(0) === '#' ? ROOT + 'index.html' + h
      : /^[a-z]+:/i.test(h) ? h
      : asset(h);
    return { label: item.label, href: href, newTab: !!item.newTab };
  }

  /** One nav link. An unfilled [placeholder] href shows as a marked label,
      not a dead link. */
  function navA(l, cls) {
    if (isPh(l.href)) {
      return '<span class="' + (cls ? cls + ' ' : '') + 'ph" title="Add this file in content.js">' + esc(l.label) + '</span>';
    }
    return '<a' + (cls ? ' class="' + cls + '"' : '') + ' href="' + esc(l.href) + '"' +
      (l.newTab ? ' target="_blank" rel="noopener"' : '') + '>' + esc(l.label) + '</a>';
  }

  function renderNav() {
    var host = $('[data-nav]');
    if (!host) return;
    var links = P.nav.map(navLink);

    host.innerHTML =
      '<div class="shell nav__inner">' +
      '<a class="wordmark" href="' + ROOT + 'index.html">' + esc(P.site.name) + '<span>.</span></a>' +
      '<ul class="nav__links">' +
      links.map(function (l) {
        return '<li>' + navA(l, 'nav__link') + '</li>';
      }).join('') +
      '</ul>' +
      '<div class="nav__right">' +
      '<button class="theme-toggle" type="button" data-theme-toggle aria-label="Switch to dark theme">' +
      '<svg class="theme-toggle__moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>' +
      '<svg class="theme-toggle__sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/></svg>' +
      '</button>' +
      arrowBtn('Let’s work', mailHref()) +
      '<button class="nav__toggle" aria-expanded="false" aria-controls="menu" aria-label="Open menu">' +
      '<span></span><span></span><span></span></button>' +
      '</div></div>';

    var menu = $('#menu');
    if (menu) {
      menu.innerHTML =
        '<nav aria-label="Mobile"><ul class="menu__list">' +
        links.map(function (l) {
          return '<li>' + navA(l) + '</li>';
        }).join('') +
        '</ul></nav>' +
        '<div class="menu__foot">' +
        '<a href="' + mailHref() + '">' + esc(P.contact.email) + '</a>' +
        P.socials.map(function (s) {
          return isPh(s.url) ? '' : '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.platform) + '</a>';
        }).join('') +
        '</div>';
    }
  }

  function renderFooter() {
    var host = $('[data-footer]');
    if (!host) return;
    var year = new Date().getFullYear();

    /* On the homepage the contact block already carries the socials and the
       © line, so the footer would be empty: drop it. */
    if ($('[data-contact]')) { host.remove(); return; }

    host.innerHTML =
      '<div class="shell footer__inner">' +
        '<ul class="socials">' +
        P.socials.map(function (s) {
          return '<li>' + (isPh(s.url)
            ? '<span class="ph" title="Add this URL in content.js">' + esc(s.platform) + '</span>'
            : '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.platform) + '</a>') + '</li>';
        }).join('') +
        '</ul>' +
      '<p class="label">© ' + year + '</p>' +
      '</div>';
  }

  /* ---------------------------------------------------------------------- */
  /* Homepage sections                                                       */
  /* ---------------------------------------------------------------------- */

  /** Split a headline into per-word reveal wrappers, handling *emphasis*. */
  function headlineHTML(raw) {
    return raw.split(' ').map(function (word, i) {
      var body;
      var m = word.match(/^(.*?)\*([^*]+)\*(.*)$/);
      if (m) {
        var letters = m[2].split('').map(function (ch) {
          return '<span>' + esc(ch) + '</span>';
        }).join('');
        body = esc(m[1]) +
          '<span class="misbehave serif" data-misbehave>' + letters + '</span>' +
          esc(m[3]);
      } else {
        body = esc(word);
      }
      return '<span class="line" style="--line-delay:' + (i * 55) + 'ms">' +
        '<span class="line-inner">' + body + '</span></span>';
    }).join(' ');
  }

  function renderHero() {
    var host = $('[data-hero]');
    if (!host) return;
    var h = P.hero;

    host.innerHTML =
      '<div class="hero__grid-bg" aria-hidden="true"></div>' +
      '<div class="hero__grid-glow" aria-hidden="true"></div>' +
      '<div class="hero__grid-cells" aria-hidden="true"></div>' +
      '<div class="shell">' +
      '<div class="hero__layout">' +
      /* Left Column */
      '<div class="hero__col-left">' +
      '<div class="hero__eyebrow-tag reveal" style="--reveal-delay:60ms">' + esc(h.eyebrow || 'Product designer') + '</div>' +
      '<h1 class="hero__title reveal" style="--reveal-delay:120ms">' +
      'Crafting ' +
      '<span class="hero__title-line2">experiences' +
      '<svg class="hero__title-underline" viewBox="0 0 180 14" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<path d="M2 7C30 2 80 10 120 4C145 2 168 7 178 5" stroke="var(--hero-accent, var(--signal))" stroke-width="3.2" stroke-linecap="round"/>' +
      '<path d="M8 10C40 6 90 11 130 6C150 4 170 9 176 8" stroke="var(--hero-accent, var(--signal))" stroke-width="2" stroke-linecap="round" opacity="0.6"/>' +
      '</svg>' +
      '</span><br>' +
      'that matter.' +
      '</h1>' +
      '<p class="hero__intro-desc reveal" style="--reveal-delay:180ms">' + txt(h.intro) + '</p>' +
      '<div class="hero__actions reveal" style="--reveal-delay:210ms">' +
      (h.primaryCta ? arrowBtn(h.primaryCta.label, h.primaryCta.href) : '') +
      (h.secondaryCta ? arrowBtn(h.secondaryCta.label, h.secondaryCta.href, 'btn--ghost') : '') +
      '</div>' +
      '</div>' +

      /* Right Column */
      '<div class="hero__col-right reveal" style="--reveal-delay:140ms">' +
      '<div class="hero__polaroid-stage">' +

      /* Organic background blob */
      '<div class="hero__blob" aria-hidden="true">' +
      '<svg viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '<path d="M250 25C365 5 470 60 485 190C500 320 420 460 280 480C140 500 25 420 10 280C-10 150 135 45 250 25Z" fill="var(--hero-blob-color, var(--tint-signal))" opacity="0.85"/>' +
      '</svg>' +
      '</div>' +

      /* Main Polaroid */
      '<div class="polaroid-frame polaroid-frame--hero">' +
      '<div class="polaroid-frame__tape polaroid-frame__tape--orange" aria-hidden="true"></div>' +

      /* Smiley doodle at bottom-right corner of Polaroid frame */
      '<div class="hero__doodle hero__doodle--smiley" aria-hidden="true">' +
      '<svg width="34" height="34" viewBox="0 0 34 34" fill="none">' +
      '<circle cx="17" cy="17" r="14" stroke="var(--hero-accent, var(--signal))" stroke-width="1.8"/>' +
      '<circle cx="12" cy="14" r="1.5" fill="var(--hero-accent, var(--signal))"/>' +
      '<circle cx="22" cy="14" r="1.5" fill="var(--hero-accent, var(--signal))"/>' +
      '<path d="M11 20 C 14 24, 20 24, 23 20" stroke="var(--hero-accent, var(--signal))" stroke-width="1.8" stroke-linecap="round"/>' +
      '<path d="M27 24 Q 30 28 25 30" stroke="var(--hero-accent, var(--signal))" stroke-width="1.5" stroke-linecap="round" fill="none"/>' +
      '</svg>' +
      '</div>' +

      '<div class="polaroid-frame__photo">' +
      '<img src="' + esc(asset((h.portrait || P.about.portrait).src)) + '" alt="' + esc((h.portrait || P.about.portrait).alt) + '" fetchpriority="high" decoding="async">' +
      '</div>' +
      '<div class="polaroid-frame__caption">' +
      LOCATION_ICON +
      '<span>' + esc(P.site.location || 'Pokhara, Nepal') + '</span>' +
      '</div>' +
      '</div>' +

      '</div>' +
      '</div>' +

      '</div>' +
      '</div>';
  }

  function tickerHTML(items) {
    var group = '<div class="ticker__group">' +
      items.map(function (i) { return '<span class="ticker__item">' + esc(i) + '</span>'; }).join('') +
      '</div>';
    return '<div class="ticker" aria-hidden="true"><div class="ticker__track">' + group + group + '</div></div>';
  }

  /* Selected work: one spread per project. The details column on the left
     stays pinned while its gallery scrolls past: title, category, one line
     on the project, a Year / Role / Scope table and the case-study link. The
     gallery is three tiles, one wide and two below. Dots on the right edge
     show which project is in view and jump between them. */
  function renderWork() {
    var host = $('[data-work]');
    if (!host) return;
    var w = P.workIntro;
    var real = function (m) { return m && m.src && !isPh(m.src) && m.src.trim(); };

    /* The three gallery images: `showcase` if the project sets it, otherwise
       the hero and the first two gallery shots. Missing ones show an empty
       tile with the file name to add. */
    function picks(p) {
      var list = (p.showcase && p.showcase.length ? p.showcase : [p.hero].concat(p.gallery || []))
        .filter(real).slice(0, 3);
      while (list.length < 3) list.push(null);
      return list;
    }

    function tile(m, i, p) {
      var cls = 'wshow__tile' + (i === 0 ? ' wshow__tile--wide' : '');
      if (!m) {
        return '<div class="' + cls + ' wshow__tile--empty">' +
          frame({ kind: i === 0 ? 'wide' : 'mobile' }, 'assets/img/work/' + p.slug + '-' + (i + 1) + '.jpg') + '</div>';
      }
      /* Every image is shown whole, centred in the card's padding. */
      var fit = m.kind === 'mobile' ? 'phone' : 'screen';
      return '<div class="' + cls + ' wshow__tile--' + fit + '">' +
        '<img src="' + esc(asset(m.src)) + '" alt="' + esc(isPh(m.alt) ? '' : (m.alt || '')) + '" loading="lazy" decoding="async">' +
        '</div>';
    }

    function item(p, i) {
      var href = ROOT + 'work/' + p.slug + '/';
      var role = (p.role || []).slice(0, 2).join(', ');
      var scope = (p.disciplines || []).join(', ');
      var tone = p.showcaseTone ? ' wshow__item--' + esc(p.showcaseTone) : '';
      return '<article class="wshow__item' + tone + '" id="work-' + esc(p.slug) + '" data-wshow-item="' + i + '">' +
        '<div class="wshow__info reveal">' +
        '<h3 class="wshow__title"><a href="' + esc(href) + '">' + txt(p.title) + '</a></h3>' +
        '<p class="wshow__kicker">' + txt(p.category) + '</p>' +
        '<p class="wshow__desc">' + txt(p.subtitle) + '</p>' +
        '<dl class="wshow__meta">' +
        '<div><dt>Year</dt><dd>' + txt(p.year) + '</dd></div>' +
        (role ? '<div><dt>Role</dt><dd>' + txt(role) + '</dd></div>' : '') +
        (scope ? '<div><dt>Scope</dt><dd>' + txt(scope) + '</dd></div>' : '') +
        '</dl>' +
        '<a class="wshow__btn" href="' + esc(href) + '">View case study' + ARROW + '</a>' +
        '</div>' +
        /* The gallery repeats the case-study link for pointer users; the
           button above is the one keyboards and screen readers use. */
        '<a class="wshow__gallery reveal" style="--reveal-delay:80ms" href="' + esc(href) + '" data-cursor="View case" tabindex="-1" aria-hidden="true">' +
        picks(p).map(function (m, j) { return tile(m, j, p); }).join('') +
        '</a>' +
        '</article>';
    }

    var dots = P.projects.length > 1
      ? '<nav class="wshow__dots" aria-label="Jump to project" data-wshow-dots>' +
        P.projects.map(function (p, i) {
          return '<a href="#work-' + esc(p.slug) + '" data-wshow-dot="' + i + '" aria-label="' + esc(p.title) + '"></a>';
        }).join('') + '</nav>'
      : '';

    host.innerHTML =
      '<div class="shell">' +
      '<header class="sec-head">' +
      '<div class="sec-head__title">' +
      (w.eyebrow ? '<p class="eyebrow reveal">' + esc(w.eyebrow) + '</p>' : '') +
      '<h2 class="h2 reveal" style="--reveal-delay:60ms">' + txt(w.heading) + '</h2></div>' +
      (w.body ? '<p class="sec-head__body reveal" style="--reveal-delay:80ms">' + txt(w.body) + '</p>' : '') +
      '</header>' +
      '<div class="wshow">' + P.projects.map(item).join('') + '</div>' +
      '</div>' + dots;
  }

  /* Shows the dots while the project spreads are on screen and marks the
     project crossing the middle of the viewport. */
  function initWorkDots() {
    var nav = $('[data-wshow-dots]');
    var list = $('.wshow');
    if (!nav || !list || !('IntersectionObserver' in window)) return;
    var dots = $$('[data-wshow-dot]', nav);
    new IntersectionObserver(function (es) {
      es.forEach(function (e) { nav.classList.toggle('is-on', e.isIntersecting); });
    }, { rootMargin: '-45% 0px -45% 0px' }).observe(list);
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var n = e.target.getAttribute('data-wshow-item');
        dots.forEach(function (d) {
          var on = d.getAttribute('data-wshow-dot') === n;
          d.classList.toggle('is-active', on);
          if (on) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-50% 0px -50% 0px' });
    $$('[data-wshow-item]', list).forEach(function (el) { io.observe(el); });
  }

  /* A browsable strip, not a case study — email is the secondary discipline
     here, so it gets a light gallery rather than the full spread treatment. */
  function renderEmail() {
    var host = $('[data-email]');
    if (!host) return;
    var e = P.email;

    /* A plain strip: one copy of the set, no endless loop or drift. (set(true)
       would render a screen-reader-hidden copy, if looping comes back.) */
    function set(clone) {
      return e.items.map(function (it) {
        var src = (it.media && it.media.src || '').trim();
        var open = src && !isPh(src)
          ? '<button type="button" class="rail__open" data-email-open="' + esc(it.id) + '"' +
            (clone ? ' tabindex="-1"' : '') + '>' +
            '<span class="sr-only">View the full email: ' + esc(it.label) + '</span></button>'
          : '';
        return '<li class="rail__item"' + (clone ? ' aria-hidden="true" data-clone' : '') + '>' +
          frame(it.media, 'assets/img/work/' + it.id + '.png') + open +
          '<p class="rail__label label">' + txt(it.label) + '</p>' +
          '</li>';
      }).join('');
    }
    var slides = set(false);

    host.innerHTML =
      '<div class="shell">' +
      '<header class="sec-head">' +
      '<div class="sec-head__title">' +
      '<p class="eyebrow reveal">' + esc(e.eyebrow) + '</p>' +
      '<h2 class="h2 reveal" style="--reveal-delay:80ms">' + txt(e.heading) + '</h2>' +
      '</div>' +
      '<p class="sec-head__body reveal" style="--reveal-delay:160ms">' + txt(e.body) + '</p>' +
      '</header></div>' +
      '<div data-rail-root>' +
      '<div class="rail rail--glass reveal">' +
      '<ul class="rail__track" tabindex="0" role="list" aria-label="Email designs">' +
      slides + '</ul>' +
      /* One glass arrow on each side, floating over the cards. */
      '<button class="rail__glass rail__glass--prev" data-rail="prev" aria-label="Previous emails">' +
      CHEVRON + '</button>' +
      '<button class="rail__glass rail__glass--next" data-rail="next" aria-label="Next emails">' +
      CHEVRON + '</button>' +
      '</div></div>';
  }

  function renderServices() {
    var host = $('[data-services]');
    if (!host) return;
    var s = P.services;

    host.innerHTML =
      '<div class="shell">' +
      '<header class="sec-head">' +
      '<div class="sec-head__title">' +
      '<p class="eyebrow reveal">' + esc(s.eyebrow) + '</p>' +
      '<h2 class="h2 reveal" style="--reveal-delay:80ms">' + txt(s.heading) + '</h2>' +
      '</div></header>' +
      '<ul class="services__list">' +
      s.items.map(function (it, i) {
        return '<li class="service reveal" style="--reveal-delay:' + (i * 60) + 'ms">' +
          '<span class="num service__num" aria-hidden="true">' + String(i + 1).padStart(2, '0') + '</span>' +
          '<h3 class="h3 service__title">' + esc(it.title) + '</h3>' +
          '<p class="service__body">' + txt(it.body) + '</p>' +
          '<div class="service__tags">' +
          it.tags.map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join('') +
          '</div></li>';
      }).join('') +
      '</ul></div>';
  }

  /* Same markup and classes the philosophy section used — only the content
     and the data key changed. */
  function renderProcess() {
    var host = $('[data-process]');
    if (!host) return;
    var pr = P.process;

    host.innerHTML =
      '<div class="shell">' +
      /* h2 rather than p: the steps below are h3s and need a parent. */
      '<h2 class="eyebrow reveal">' + esc(pr.eyebrow) + '</h2>' +
      '<div class="principles">' +
      pr.steps.map(function (st, i) {
        return '<div class="principle reveal">' +
          '<span class="num principle__num" aria-hidden="true">' + String(i + 1).padStart(2, '0') + '</span>' +
          '<h3 class="h2 principle__title">' + txt(st.title) + '</h3>' +
          '<p class="principle__body">' + txt(st.body) + '</p>' +
          '</div>';
      }).join('') +
      '</div></div>';
  }

  /* About as a bento grid: a centred heading, then three rows.
     Context + portrait, education + a horizontal work timeline,
     and two personal cards (tilted snaps, photo carousel). */
  function renderAbout() {
    var host = $('[data-about]');
    if (!host) return;
    var a = P.about;
    var og = a.offGrid;

    function photo(ph, cls) {
      var src = (ph.src || '').trim();
      return src && !isPh(src)
        ? '<img class="' + cls + '" src="' + esc(asset(src)) + '" alt="' + esc(ph.alt) + '"' +
          (ph.focus ? ' style="object-position:' + esc(ph.focus) + '"' : '') + ' loading="lazy" decoding="async">'
        : '<span class="' + cls + ' ab-empty" role="img" aria-label="' + esc(ph.alt) + ' (photo coming soon)"></span>';
    }

    /* Education and experience as an editorial list: dates, role, place,
       most recent first. */
    function list(group, extra) {
      return '<div class="ab-list reveal">' +
        '<div class="ab-list__head">' +
        '<h3 class="ab-list__title">' + txt(group.title) + '</h3>' + (extra || '') +
        '</div>' +
        '<ol class="ab-list__rows">' +
        group.items.slice().reverse().map(function (it) {
          return '<li class="ab-row">' +
            '<span class="ab-row__years">' + txt(it.years) + '</span>' +
            '<span class="ab-row__role">' + txt(it.role) + '</span>' +
            '<span class="ab-row__org">' + txt(it.org) + '</span>' +
            '</li>';
        }).join('') +
        '</ol></div>';
    }

    var resume = (P.nav || []).filter(function (n) { return /resume/i.test(n.label); })[0];
    var hob = og.hobby;
    var gal = og.gallery;
    var resumeLink = resume
      ? '<a class="link-arrow" href="' + esc(asset(resume.href)) + '"' +
        (resume.newTab ? ' target="_blank" rel="noopener"' : '') + '>' +
        esc(a.experience.linkLabel || resume.label) + '<span aria-hidden="true">↗</span></a>'
      : '';

    host.innerHTML =
      '<div class="shell"><div class="about">' +
      '<header class="sec-head">' +
      '<div class="sec-head__title about__title">' +
      '<p class="eyebrow reveal">' + esc(a.eyebrow) + '</p>' +
      '<h2 class="h2 about__heading reveal" style="--reveal-delay:60ms">' + txt(a.heading) + '</h2>' +
      '</div>' +
      '</header>' +

      /* 1. Portrait and introduction */
      '<div class="ab-intro">' +
      '<figure class="ab-portrait-wrap reveal">' +
      '<div class="portrait ab-portrait" style="--portrait-src:url(&quot;' + esc(assetURL(a.portrait.src)) + '&quot;)' +
      (a.portrait.srcDark ? ';--portrait-src-dark:url(&quot;' + esc(assetURL(a.portrait.srcDark)) + '&quot;)' : '') + '">' +
      '<img class="portrait__light" src="' + esc(asset(a.portrait.src)) + '" alt="' + esc(a.portrait.alt) + '" ' +
      'width="1085" height="1450" loading="lazy" decoding="async">' +
      (a.portrait.srcDark ?
        '<img class="portrait__dark" src="' + esc(asset(a.portrait.srcDark)) + '" alt="" ' +
        'width="1085" height="1450" loading="lazy" decoding="async">' : '') +
      '</div>' +
      '</figure>' +
      '<div class="ab-text reveal" style="--reveal-delay:60ms">' +
      '<h3 class="ab-kicker">' + txt(a.context.title) + '</h3>' +
      a.context.paragraphs.map(function (t, i) {
        return '<p class="' + (i === 0 ? 'ab-text__lead' : 'ab-text__body') + '">' + txt(t) + '</p>';
      }).join('') +
      '</div>' +
      '</div>' +

      /* 2. Experience and education */
      '<div class="ab-cv">' +
      list(a.experience, resumeLink) +
      list(a.education) +
      '</div>' +

      /* 3. Personal: the mandalas, then the photographs */
      '<div class="ab-personal">' +
      '<section class="ab-art reveal" aria-labelledby="ab-art-title">' +
      '<h3 class="ab-kicker" id="ab-art-title">' + txt(hob.title) + '</h3>' +
      '<p class="ab-art__body">' + txt(hob.body) + '</p>' +
      '<div class="ab-art__row">' +
      hob.photos.map(function (ph, i) {
        return '<figure class="ab-art__piece">' + photo(ph, 'ab-art__img') + '</figure>';
      }).join('') +
      '</div>' +
      (hob.note ? '<p class="ab-note">' + txt(hob.note) + '</p>' : '') +
      '</section>' +

      '<section class="ab-moments reveal" style="--reveal-delay:60ms" aria-labelledby="ab-mom-title">' +
      '<h3 class="ab-kicker" id="ab-mom-title">' + txt(gal.title) + '</h3>' +
      '<div class="ab-gallery" tabindex="0" aria-label="' + esc(gal.title) + ', photos">' +
      gal.photos.map(function (ph) {
        return '<figure class="ab-gallery__slide">' + photo(ph, 'ab-gallery__img') +
          (ph.caption ? '<figcaption class="ab-gallery__cap">' + txt(ph.caption) + '</figcaption>' : '') +
          '</figure>';
      }).join('') +
      '</div>' +
      (gal.photos.length > 1 ? '<div class="ab-dots">' +
        gal.photos.map(function (_, i) {
          return '<button class="ab-dot" type="button" aria-label="Photo ' + (i + 1) + '"' +
            (i === 0 ? ' aria-current="true"' : '') + '></button>';
        }).join('') + '</div>' : '') +
      '</section>' +
      '</div>' +

      '</div></div>';

    /* Carousel: native scroll-snap; dots follow the scroll and jump on click. */
    var track = $('.ab-gallery', host);
    var dots = Array.prototype.slice.call(host.querySelectorAll('.ab-dot'));
    if (track && dots.length) {
      var go = function (i) { track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' }); };
      dots.forEach(function (d, i) { d.addEventListener('click', function () { go(i); }); });
      var raf;
      track.addEventListener('scroll', function () {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(function () {
          var i = Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
          dots.forEach(function (d, j) {
            if (j === i) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
          });
        });
      }, { passive: true });
    }
  }

  function renderContact() {
    var host = $('[data-contact]');
    if (!host) return;
    var c = P.contact;

    host.innerHTML =
      '<div class="shell">' +
      /* Heading on the left, a divider, and the email pill on the right. */
      '<div class="contact__row">' +
      '<div class="contact__lede">' +
      /* Eyebrow and body are optional: leave them empty for a one-line close. */
      (c.eyebrow ? '<p class="eyebrow reveal">' + esc(c.eyebrow) + '</p>' : '') +
      '<h2 class="h1 contact__heading reveal" style="--reveal-delay:60ms' +
      (c.eyebrow ? ';margin-top:var(--eyebrow-gap)' : '') + '">' +
      txt(c.heading) + '</h2>' +
      (c.body ? '<p class="lead reveal" style="--reveal-delay:140ms;margin-top:var(--sp-6);max-width:52ch">' +
      txt(c.body) + '</p>' : '') +
      '</div>' +
      '<span class="contact__divider" aria-hidden="true"></span>' +
      '<a class="contact__mail reveal" style="--reveal-delay:200ms" href="' + mailHref() + '">' +
      '<svg class="contact__mail-icon" viewBox="0 0 24 24" aria-hidden="true">' +
      '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 6.5l8.5 6.5 8.5-6.5"/></svg>' +
      '<span class="contact__mail-text">' + esc(c.email) + '</span>' +
      '<span class="contact__mail-go" aria-hidden="true">' +
      '<svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a>' +
      '</div>' +
      '<div class="contact__foot">' +
      '<p class="label">' + txt(c.responseNote) + '</p>' +
      '<ul class="socials">' +
      P.socials.map(function (s) {
        return '<li>' + (isPh(s.url)
          ? '<span class="ph" title="Add this URL in content.js">' + esc(s.platform) + '</span>'
          : '<a class="link-arrow" href="' + esc(s.url) + '" target="_blank" rel="noopener">' +
          esc(s.platform) + '<span aria-hidden="true">↗</span></a>') + '</li>';
      }).join('') +
      '</ul>' +
      '<p class="label contact__copy">© ' + new Date().getFullYear() + '</p>' +
      '</div></div>';
  }

  /* ---------------------------------------------------------------------- */
  /* Case study page                                                         */
  /* ---------------------------------------------------------------------- */

  function renderCase() {
    var host = $('[data-case]');
    if (!host) return;
    var slug = document.body.getAttribute('data-project');
    var idx = -1;
    P.projects.forEach(function (p, i) { if (p.slug === slug) idx = i; });
    if (idx < 0) {
      host.innerHTML = '<div class="shell section"><h1 class="h2">Project “' + esc(slug) +
        '” isn’t in content.js</h1><p class="lead">Add a project with that slug, or change the ' +
        '<code>data-project</code> attribute on this page.</p></div>';
      return;
    }
    var p = P.projects[idx];
    var next = P.projects[(idx + 1) % P.projects.length];

    document.title = (isPh(p.title) ? 'Case study' : p.title) + ' — ' + P.site.name;

    /* Headline metrics only show once they hold real numbers. */
    var stats = (p.metrics || []).filter(function (m) { return m && m.value && !isPh(m.value); });

    var meta = [
      ['Role', esc(p.role.join(', '))],
      ['Year', txt(p.year)],
      ['Platform', txt(p.platform)],
      ['Timeline', txt(p.timeline)],
      ['Team', txt(p.team)],
      ['Focus', '<ul class="case-tags">' + (p.disciplines || []).map(function (d) {
        return '<li>' + esc(d) + '</li>';
      }).join('') + '</ul>']
    ];

    var html =
      /* Hero: one panel holding title, outcome line, numbers and facts. */
      '<header class="case-hero"><div class="shell">' +
      '<div class="case-card">' +
      '<a class="case-back label" href="' + ROOT + 'index.html#work">' +
      '<span aria-hidden="true">←</span> Back</a>' +
      '<h1 class="case-card__title">' + txt(p.title) + '</h1>' +
      '<p class="case-card__sub">' + txt(p.subtitle) + '</p>' +
      (stats.length
        ? '<div class="case-stats">' + stats.map(function (m) {
          return '<div class="case-stat"><span class="case-stat__value">' + txt(m.value) + '</span>' +
            '<span class="case-stat__label">' + txt(m.label) + '</span></div>';
        }).join('') + '</div>'
        : '') +
      '<dl class="case-meta">' +
      meta.map(function (f) {
        return '<div><dt class="label">' + esc(f[0]) + '</dt><dd>' + f[1] + '</dd></div>';
      }).join('') +
      '</dl>' +
      '</div>' +
      '</div></header>' +

      '<div class="shell case-body">' +

      chapter('overview', 'Overview', '<p>' + txt(p.overview) + '</p>',
        '<div class="chapter__media reveal">' +
        frame(p.hero, 'assets/img/work/' + p.slug + '-hero.png') + '</div>') +

      chapter('challenge', 'The challenge', '<p>' + txt(p.challenge) + '</p>') +

      chapter('role', 'My role',
        '<p>' + txt(p.approach) + '</p>' +
        '<ul class="chapter__list">' +
        p.role.map(function (r) { return '<li>' + esc(r) + '</li>'; }).join('') +
        '</ul>') +

      stepChapters(p.process, 'Process', 'process') +

      stepChapters(p.decisions, 'Design decision', 'decision') +

      (p.solution
        ? chapter('solution', 'The solution', '<p>' + txt(p.solution) + '</p>')
        : '') +

      chapter('final', 'Final UI', '',
        '<div class="gallery gallery--grid chapter__media">' +
        p.gallery.map(function (g, i) {
          return '<figure class="gallery__item gallery__item--' + (g.kind || 'wide') + ' reveal">' +
            frame(g, 'assets/img/work/' + p.slug + '-' + (i + 1) + '.png') +
            (g.caption ? '<figcaption class="gallery__cap">' + txt(g.caption) + '</figcaption>' : '') +
            '</figure>';
        }).join('') +
        '</div>') +

      chapter('outcome', 'Outcome',
        (stats.length
          ? '<div class="chapter__stats">' + stats.map(function (m) {
            return '<div><span class="chapter__stat-value">' + txt(m.value) + '</span>' +
              '<span class="chapter__stat-label">' + txt(m.label) + '</span></div>';
          }).join('') + '</div>'
          : '') +
        '<p>' + txt(p.outcome) + '</p>') +

      chapter('reflection', 'What I learned', '<p>' + txt(p.reflection) + '</p>') +

      '</div>' +

      /* Next project */
      '<section class="case-next"><div class="shell">' +
      '<a class="case-next__link" href="' + ROOT + 'work/' + next.slug + '/">' +
      '<div class="case-next__text">' +
      '<p class="label">Next project</p>' +
      '<h2 class="case-next__title">' + txt(next.title) + '</h2>' +
      '<p class="case-next__sub">' + txt(next.subtitle) + '</p>' +
      '</div>' +
      '<span class="case-next__go"><span class="label">Next</span>' +
      '<span class="case-next__disc" aria-hidden="true">' + ARROW + '</span></span>' +
      '</a></div></section>';

    host.innerHTML = html;

    /* A chapter: small eyebrow and headline on the left, text on the right,
       media full width underneath. Set p.headlines.<key> to give a chapter a
       sentence headline; the chapter name then moves up into the eyebrow.
       Without one, the eyebrow is the chapter number. */
    function chapter(key, title, body, below, label) {
      if (!label) chapter.n = (chapter.n || 0) + 1;
      var H = p.headlines || {};
      var head = H[key] && !isPh(H[key]) ? H[key] : '';
      var eyebrow = label || (head ? esc(title) : String(chapter.n).padStart(2, '0'));
      var heading = head ? txt(head) : label ? txt(title) : esc(title);
      return '<section class="chapter' + (body ? '' : ' chapter--solo') + '">' +
        '<div class="chapter__top">' +
        '<div class="chapter__intro reveal">' +
        '<p class="chapter__eyebrow label">' + eyebrow + '</p>' +
        '<h2 class="chapter__title">' + heading + '</h2>' +
        '</div>' +
        (body ? '<div class="chapter__body reveal">' + body + '</div>' : '') +
        '</div>' +
        (below || '') +
        '</section>';
    }

    /* Process steps and design decisions each become a chapter: a small
       label ("Process 01"), the step title as the headline, the text on the
       right and the image full width underneath. */
    function stepChapters(items, label, kind) {
      return (items || []).map(function (st, i) {
        var n = String(i + 1).padStart(2, '0');
        return chapter(kind + '-' + n, st.title, '<p>' + txt(st.body) + '</p>',
          '<div class="chapter__media reveal">' +
          frame(st.media, 'assets/img/work/' + p.slug + '-' + kind + '-' + (i + 1) + '.png') +
          '</div>',
          esc(label) + ' <span class="chapter__eyebrow-n">' + n + '</span>');
      }).join('');
    }
  }

  /* ---------------------------------------------------------------------- */
  /* Interactions                                                            */
  /* ---------------------------------------------------------------------- */

  /* Theme: the head script already set data-theme before first paint. This
     wires the toggle, remembers an explicit choice, and keeps following the
     OS setting until the visitor makes one. */
  function initTheme() {
    var root = document.documentElement;
    var btn = $('[data-theme-toggle]');
    var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

    function stored() {
      try { return localStorage.getItem('theme'); } catch (e) { return null; }
    }

    function apply(theme) {
      root.setAttribute('data-theme', theme);
      var meta = $('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', theme === 'dark' ? '#131A15' : '#FAFAF8');
      if (btn) {
        btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
        btn.setAttribute('aria-pressed', String(theme === 'dark'));
      }
    }

    apply(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light');

    if (btn) {
      btn.addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        try { localStorage.setItem('theme', next); } catch (e) { }
        apply(next);
      });
    }

    if (mq) {
      var onChange = function (e) {
        var s = stored();
        if (s !== 'light' && s !== 'dark') apply(e.matches ? 'dark' : 'light');
      };
      if (mq.addEventListener) mq.addEventListener('change', onChange);
      else if (mq.addListener) mq.addListener(onChange);
    }
  }

  function initNavBehaviour() {
    var nav = $('[data-nav]');
    var toggle = $('.nav__toggle');
    var menu = $('#menu');
    if (!nav) return;

    /* Sections the nav has to read against when it floats over them. */
    var darkAreas = $$('.on-dark, .footer');

    var ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        nav.classList.toggle('is-stuck', window.scrollY > 24);

        var probe = nav.offsetHeight * 0.6;
        var overDark = darkAreas.some(function (s) {
          var r = s.getBoundingClientRect();
          return r.top <= probe && r.bottom >= probe;
        });
        nav.classList.toggle('is-inverted', overDark);

        ticking = false;
      });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (toggle && menu) {
      toggle.addEventListener('click', function () {
        var open = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', String(!open));
        toggle.setAttribute('aria-label', open ? 'Open menu' : 'Close menu');
        menu.classList.toggle('is-open', !open);
        document.body.classList.toggle('menu-open', !open);
      });
      menu.addEventListener('click', function (e) {
        if (e.target.closest('a')) toggle.click();
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && menu.classList.contains('is-open')) toggle.click();
      });
    }
  }

  /** Highlight the nav item for the section currently in view. */
  function initScrollSpy() {
    var links = $$('.nav__link');
    if (!links.length || !('IntersectionObserver' in window)) return;
    var map = {};
    links.forEach(function (a) {
      var id = (a.getAttribute('href') || '').split('#')[1];
      if (id) map[id] = a;
    });
    var targets = Object.keys(map).map(function (id) { return document.getElementById(id); }).filter(Boolean);
    if (!targets.length) return;

    var hero = $('[data-hero]');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (l) { l.removeAttribute('aria-current'); });
        if (map[en.target.id]) map[en.target.id].setAttribute('aria-current', 'true');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    targets.forEach(function (t) { io.observe(t); });
    if (hero) io.observe(hero);
  }

  function initReveals() {
    var items = $$('.reveal, .reveal-lines');
    if (!('IntersectionObserver' in window) || reduceMotion) {
      items.forEach(function (i) { i.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-in');
        io.unobserve(en.target);
      });
      /* threshold 0 rather than a ratio: a gallery taller than the viewport
         can never reach a fractional ratio, so it would never reveal. */
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0 });
    items.forEach(function (i) { io.observe(i); });

    /* Fail-safe. If nothing at all has revealed after three seconds the
       observer isn't running, and hidden copy is worse than no animation. */
    setTimeout(function () {
      if (!document.querySelector('.reveal.is-in, .reveal-lines.is-in')) {
        items.forEach(function (i) { i.classList.add('is-in'); });
      }
    }, 3000);
  }

  /** The one joke on the site: the word "behave" briefly doesn't. */
  function initMisbehave() {
    if (reduceMotion) return;
    $$('[data-misbehave]').forEach(function (word) {
      var letters = $$('span', word);
      function scatter() {
        letters.forEach(function (l) {
          var x = (Math.random() - 0.5) * 10;
          var y = (Math.random() - 0.5) * 14;
          var r = (Math.random() - 0.5) * 16;
          l.style.transform = 'translate(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px) rotate(' + r.toFixed(2) + 'deg)';
        });
      }
      function settle() {
        letters.forEach(function (l) { l.style.transform = ''; });
      }
      word.addEventListener('mouseenter', scatter);
      word.addEventListener('mouseleave', settle);
      word.addEventListener('focus', scatter);
      word.addEventListener('blur', settle);
    });
  }

  /* Email cards are static previews; a click opens the whole email in a
     full-length lightbox, which is the only place it scrolls. */
  function initEmailViewer() {
    var host = $('[data-email]');
    if (!host) return;

    var dlg = document.createElement('dialog');
    dlg.className = 'lightbox';
    dlg.setAttribute('aria-label', 'Email design');
    dlg.innerHTML =
      '<div class="lightbox__bar">' +
      '<p class="lightbox__title label"></p>' +
      '<p class="lightbox__hint" aria-live="polite">Click to zoom</p>' +
      '<button type="button" class="lightbox__close" aria-label="Close">' +
      '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
      '</div>' +
      '<div class="lightbox__scroll"><img alt=""></div>';
    document.body.appendChild(dlg);
    var title = $('.lightbox__title', dlg);
    var scroll = $('.lightbox__scroll', dlg);
    var big = $('img', dlg);
    var hint = $('.lightbox__hint', dlg);

    /* Whole email at once by default; a click on it zooms to full width. */
    function zoom(on) {
      dlg.classList.toggle('is-zoomed', on);
      hint.textContent = on ? 'Click to fit' : 'Click to zoom';
      scroll.scrollTop = 0;
    }
    big.addEventListener('click', function () {
      zoom(!dlg.classList.contains('is-zoomed'));
    });

    function close() { if (dlg.open) dlg.close(); }
    dlg.addEventListener('close', function () {
      document.documentElement.classList.remove('is-locked');
    });
    $('.lightbox__close', dlg).addEventListener('click', close);
    /* A tap on the dimmed backdrop (the dialog box itself) closes it. */
    dlg.addEventListener('click', function (e) { if (e.target === dlg) close(); });

    host.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-email-open]');
      if (!btn) return;
      var it = P.email.items.filter(function (x) { return x.id === btn.getAttribute('data-email-open'); })[0];
      if (!it) return;
      title.textContent = it.label;
      big.src = asset(it.media.src);
      big.alt = it.media.alt || '';
      zoom(false);
      document.documentElement.classList.add('is-locked');
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    });
  }

  /* Horizontal rails (selected work, email). Native scroll-snap does touch
     and momentum; the buttons nudge one card at a time, and a mouse can
     drag the track. A drag that moves more than a few pixels swallows the
     click, so letting go over a card doesn't open it. */
  function initRails() {
    $$('[data-rail-root]').forEach(function (root) {
      var track = $('.rail__track', root);
      var prev = $('[data-rail="prev"]', root);
      var next = $('[data-rail="next"]', root);
      var count = $('[data-rail-count]', root);
      if (!track || !prev || !next) return;
      var items = $$('.rail__item', track);
      var loop = root.hasAttribute('data-rail-loop');
      var real = loop ? items.filter(function (el) { return !el.hasAttribute('data-clone'); }) : items;
      var n = real.length;

      function step() {
        var item = items[0];
        if (!item) return track.clientWidth;
        var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
        return item.getBoundingClientRect().width + gap;
      }

      /* Width of one full set, and where the middle (real) set starts. */
      function setWidth() { return n * step(); }
      function home() { return real[0].offsetLeft - items[0].offsetLeft; }

      /* Keep the view inside the middle set by jumping one set width. The
         sets are identical, so the jump can't be seen. Returns the shift so
         a drag in progress can move its anchor by the same amount. */
      function wrap() {
        if (!loop) return 0;
        var w = setWidth(), h = home(), x = track.scrollLeft, d = 0;
        if (x < h - w / 2) d = w;
        else if (x > h + w / 2) d = -w;
        if (d) {
          track.style.scrollBehavior = 'auto';
          track.scrollLeft = x + d;
          track.style.scrollBehavior = '';
        }
        return d;
      }

      function sync() {
        if (count && n) {
          var i = Math.round((track.scrollLeft - (loop ? home() : 0)) / step());
          i = ((i % n) + n) % n + 1;
          if (!loop && track.scrollLeft >= track.scrollWidth - track.clientWidth - 2) i = n;
          count.textContent = String(i).padStart(2, '0') + ' / ' + String(n).padStart(2, '0');
        }
        if (loop) return;
        var max = track.scrollWidth - track.clientWidth - 2;
        prev.disabled = track.scrollLeft <= 2;
        next.disabled = track.scrollLeft >= max;
      }

      if (loop) {
        track.style.scrollBehavior = 'auto';
        track.scrollLeft = home();
        track.style.scrollBehavior = '';
      }

      function nudge(dir) {
        wrap();
        track.scrollBy({ left: dir * step(), behavior: reduceMotion ? 'auto' : 'smooth' });
      }

      prev.addEventListener('click', function () { nudge(-1); });
      next.addEventListener('click', function () { nudge(1); });
      var raf = 0, idle = 0, down = false, moved, startX, startLeft;
      track.addEventListener('scroll', function () {
        if (!raf) raf = requestAnimationFrame(function () { raf = 0; sync(); });
        /* Wrap once scrolling settles, so touch momentum and snapping
           aren't interrupted mid-flight. */
        if (loop && !down) {
          clearTimeout(idle);
          idle = setTimeout(wrap, 140);
        }
      }, { passive: true });
      window.addEventListener('resize', function () {
        if (loop) {
          var i = Math.round((track.scrollLeft - home()) / step());
          track.style.scrollBehavior = 'auto';
          track.scrollLeft = home() + (((i % n) + n) % n) * step();
          track.style.scrollBehavior = '';
        }
        sync();
      }, { passive: true });

      moved = false; startX = 0; startLeft = 0;
      track.addEventListener('pointerdown', function (e) {
        if (e.pointerType !== 'mouse' || e.button !== 0) return;
        down = true; moved = false;
        startX = e.clientX; startLeft = track.scrollLeft;
      });
      window.addEventListener('pointermove', function (e) {
        if (!down) return;
        var dx = e.clientX - startX;
        if (!moved && Math.abs(dx) > 5) {
          moved = true;
          track.classList.add('is-dragging');
        }
        if (moved) {
          track.scrollLeft = startLeft - dx;
          /* Keep wrapping during a long drag, shifting the anchor too. */
          startLeft += wrap();
        }
      });
      window.addEventListener('pointerup', function () {
        if (!down) return;
        down = false;
        if (!moved) return;
        track.classList.remove('is-dragging');
        var s = step(), o = loop ? home() % s : 0;
        track.scrollTo({ left: Math.round((track.scrollLeft - o) / s) * s + o, behavior: reduceMotion ? 'auto' : 'smooth' });
      });
      track.addEventListener('click', function (e) {
        if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
      }, true);

      /* Auto-scroll: a slow, endless drift for rails marked data-rail-auto.
         It stops while the pointer is over the strip (so an email can be
         read or hover-scrolled), while dragging, while something inside has
         keyboard focus, for a few seconds after any manual scroll, button
         press or touch, when the strip is off screen, and entirely for
         visitors who ask for reduced motion. */
      if (loop && root.hasAttribute('data-rail-auto') && !reduceMotion) {
        var SPEED = 36;              /* px per second */
        var hover = false, focus = false, visible = true, holdUntil = 0;
        var pos = track.scrollLeft, last = 0, vel = SPEED;
        track.classList.add('is-auto');

        function hold(ms) { holdUntil = performance.now() + (ms || 2500); }

        var hoverEl = track.parentNode;   /* the strip plus its arrows */
        hoverEl.addEventListener('mouseenter', function () { hover = true; });
        hoverEl.addEventListener('mouseleave', function () { hover = false; });
        root.addEventListener('focusin', function () { focus = true; });
        root.addEventListener('focusout', function () { focus = false; });
        track.addEventListener('wheel', function () { hold(); }, { passive: true });
        track.addEventListener('touchstart', function () { hold(4000); }, { passive: true });
        track.addEventListener('touchmove', function () { hold(4000); }, { passive: true });
        prev.addEventListener('click', function () { hold(); });
        next.addEventListener('click', function () { hold(); });

        if ('IntersectionObserver' in window) {
          new IntersectionObserver(function (en) { visible = en[0].isIntersecting; })
            .observe(track);
        }

        (function tick(now) {
          var dt = last ? Math.min(now - last, 64) / 1000 : 0;
          last = now;
          /* Hover eases the drift to a stop (and back up on leave) rather
             than freezing it mid-frame; the other pauses are immediate,
             since the visitor has taken over the scroll. */
          var stopped = focus || down || !visible || document.hidden || now < holdUntil;
          vel += ((hover ? 0 : SPEED) - vel) * Math.min(1, dt * 4);
          if (stopped || vel < 0.5) {
            if (stopped) vel = 0;
            pos = track.scrollLeft;   /* pick up wherever the visitor left it */
          } else {
            if (Math.abs(track.scrollLeft - pos) > 2) pos = track.scrollLeft;
            pos += vel * dt;
            track.scrollLeft = pos;
            pos += wrap();
          }
          requestAnimationFrame(tick);
        })(performance.now());
      }

      sync();
    });
  }

  /* Interactive hero grid (mouse / trackpad only). The grid lines light up
     in sage around the pointer, and the cell under it fills softly and
     fades, leaving a short trail. Cells are snapped to the same 32px grid
     as the background, which is centred in the hero. */
  function initHeroGrid() {
    var hero = $('[data-hero]');
    var glow = $('.hero__grid-glow');
    var layer = $('.hero__grid-cells');
    if (!hero || !glow || !layer) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    var SIZE = 32, POOL = 14;
    var cells = [], next = 0, lastKey = '';
    if (!reduceMotion) {
      for (var i = 0; i < POOL; i++) {
        var c = document.createElement('i');
        c.className = 'hero__cell';
        layer.appendChild(c);
        cells.push(c);
      }
    }

    function light(x, y) {
      var w = hero.clientWidth, h = hero.clientHeight;
      /* A centred repeating background places its first tile at
         (size of box - tile) / 2, so line up with that origin. */
      var ox = ((w - SIZE) / 2) % SIZE, oy = ((h - SIZE) / 2) % SIZE;
      var cx = Math.floor((x - ox) / SIZE) * SIZE + ox;
      var cy = Math.floor((y - oy) / SIZE) * SIZE + oy;
      var key = cx + ',' + cy;
      if (key === lastKey) return;
      lastKey = key;
      var c = cells[next];
      next = (next + 1) % cells.length;
      c.classList.remove('is-on');
      c.style.transform = 'translate(' + cx + 'px,' + cy + 'px)';
      void c.offsetWidth;            /* restart the fade */
      c.classList.add('is-on');
    }

    var raf = 0, px = 0, py = 0;
    hero.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      var r = hero.getBoundingClientRect();
      px = e.clientX - r.left; py = e.clientY - r.top;
      if (raf) return;
      raf = requestAnimationFrame(function () {
        raf = 0;
        hero.style.setProperty('--gx', px + 'px');
        hero.style.setProperty('--gy', py + 'px');
        hero.classList.add('is-pointing');
        if (cells.length) light(px, py);
      });
    });
    hero.addEventListener('pointerleave', function () {
      hero.classList.remove('is-pointing');
      lastKey = '';
    });
  }

  /** Small trailing dot; becomes a labelled disc over project media. */
  function initCursor() {
    if (reduceMotion) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    var dot = document.createElement('div');
    dot.className = 'cursor';
    dot.setAttribute('aria-hidden', 'true');
    dot.innerHTML = '<span class="cursor__label"></span>';
    document.body.appendChild(dot);
    var label = $('.cursor__label', dot);

    var tx = 0, ty = 0, cx = 0, cy = 0, started = false;

    window.addEventListener('mousemove', function (e) {
      tx = e.clientX; ty = e.clientY;
      if (!started) { cx = tx; cy = ty; started = true; dot.classList.add('is-visible'); }
    }, { passive: true });

    document.addEventListener('mouseleave', function () { dot.classList.remove('is-visible'); });
    document.addEventListener('mouseenter', function () { if (started) dot.classList.add('is-visible'); });

    (function loop() {
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      dot.style.transform = 'translate3d(' + cx.toFixed(2) + 'px,' + cy.toFixed(2) + 'px,0)';
      requestAnimationFrame(loop);
    })();

    document.addEventListener('mouseover', function (e) {
      var t = e.target.closest('[data-cursor]');
      if (t) {
        label.textContent = t.getAttribute('data-cursor');
        dot.classList.add('is-big');
      } else {
        dot.classList.remove('is-big');
      }
    });
  }

  /** Counts the [placeholders] left in content.js and lists where they are. */
  function initDraftBadge() {
    if (!P.draftMode) return;
    var found = [];

    (function walk(node, path) {
      if (typeof node === 'string') {
        if (/\[[^\]]+\]/.test(node)) found.push({ path: path, value: node });
        return;
      }
      if (Array.isArray(node)) {
        node.forEach(function (v, i) { walk(v, path + '[' + i + ']'); });
        return;
      }
      if (node && typeof node === 'object') {
        Object.keys(node).forEach(function (k) { walk(node[k], path ? path + '.' + k : k); });
      }
    })(P, '');

    if (!found.length) return;

    var wrap = document.createElement('div');
    wrap.className = 'draft';
    wrap.innerHTML =
      '<button class="draft__toggle" aria-expanded="false" aria-controls="draft-panel">' +
      'Draft <b>' + found.length + '</b> to fill</button>' +
      '<div class="draft__panel" id="draft-panel" hidden>' +
      '<h2>Placeholders left</h2>' +
      '<p>Each one is a key in <code>assets/js/content.js</code>. Set <code>draftMode: false</code> ' +
      'at the bottom of that file to hide this badge.</p>' +
      '<ol>' + found.map(function (f) {
        return '<li><code>' + esc(f.path) + '</code><br>' + esc(f.value.slice(0, 110)) +
          (f.value.length > 110 ? '…' : '') + '</li>';
      }).join('') + '</ol></div>';

    document.body.appendChild(wrap);

    var btn = $('.draft__toggle', wrap);
    var panel = $('.draft__panel', wrap);
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      panel.hidden = open;
    });
  }

  /* ---------------------------------------------------------------------- */
  /* Boot                                                                    */
  /* ---------------------------------------------------------------------- */

  function boot() {
    renderNav();
    renderHero();
    renderWork();
    renderEmail();
    renderServices();
    renderProcess();
    renderAbout();
    renderContact();
    renderCase();
    renderFooter();

    initTheme();
    initNavBehaviour();
    initScrollSpy();
    initReveals();
    initMisbehave();
    initRails();
    initEmailViewer();
    initWorkDots();
    initCursor();
    initDraftBadge();
    initHeroGrid();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
