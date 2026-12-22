/* Serag BoB app */
(function () {
  'use strict';

  var WA_NUMBER = '201007730143';
  var ORDER_MSG = 'السلام عليكم، عايز أستفسر عن المتجر';
  var MISSING_MSG = 'السلام عليكم، بدور على حاجة مش لاقيها في المتجر';

  var els = {
    grid: document.getElementById('grid'),
    chips: document.getElementById('chips'),
    meta: document.getElementById('meta'),
    q: document.getElementById('q'),
    clear: document.getElementById('clear'),
    install: document.getElementById('install'),
    offline: document.getElementById('offline'),
    barWa: document.getElementById('barWa'),
    barCall: document.getElementById('barCall')
  };

  var catalog = null;
  var active = 'all';
  var query = '';

  function wa(message) {
    return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(message);
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function productMessage(p) {
    if (!p.price || !/\d/.test(p.price)) {
      return 'السلام عليكم، عايز أعرف سعر ' + p.name + ' من متجر Serag BoB';
    }
    return 'السلام عليكم، عايز أطلب ' + p.name + ' من متجر Serag BoB — السعر ' + p.price;
  }

  var WA_SVG = '<svg class="wa-ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.5 15.3L2 22l4.8-1.4A10 10 0 1 0 12 2Zm0 2a8 8 0 1 1-4.2 14.8l-.4-.2-2.6.7.7-2.5-.2-.4A8 8 0 0 1 12 4Zm-3.1 4c-.2 0-.5 0-.7.3-.3.3-.9.9-.9 2s.8 2.3 1 2.5c.1.2 1.6 2.5 3.9 3.4 1.9.8 2.3.6 2.7.6.4 0 1.3-.5 1.5-1.1.2-.5.2-1 .1-1.1l-.6-.3-1.4-.7c-.2-.1-.4-.1-.5.1l-.6.8c-.1.2-.3.2-.5.1-.2-.1-.9-.3-1.7-1.1-.6-.6-1-1.3-1.2-1.5-.1-.2 0-.3.1-.4l.4-.5c.1-.2.2-.3.2-.5.1-.2 0-.3 0-.4l-.6-1.4c-.1-.3-.3-.3-.4-.3h-.3Z"/></svg>';

  function card(p) {
    var shot = p.img
      ? '<div class="card-shot"><img data-src="' + esc(p.img) + '" alt="' + esc(p.name) + '" decoding="async" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"></div>'
      : '<div class="card-shot card-shot--empty">صورة قريبًا</div>';

    var price = p.price
      ? '<p class="price"><span class="now">' + esc(p.price) + '</span>' + (p.was ? '<span class="was">كان ' + esc(p.was) + '</span>' : '') + '</p>'
      : '<p class="price price--ask">اسأل عن السعر</p>';

    return '<article class="card">' + shot +
      '<div class="card-body">' +
        '<h3 class="card-name">' + esc(p.name) + '</h3>' +
        price +
        (p.meta ? '<p class="card-meta">' + esc(p.meta) + '</p>' : '') +
        '<a class="order" href="' + esc(wa(productMessage(p))) + '" rel="noopener">' + WA_SVG + 'اطلب</a>' +
      '</div></article>';
  }

  function promo() {
    return '<div class="promo"><h3>عرض جهاز العروسة</h3>' +
      '<p>13 جهاز أساسي: تلاجة، غسالة، بوتاجاز، ديب فريزر، شاشتين، مكنسة، سخان، خلاط، كبة، مروحة، شفاط، مكواة. السعر والتوفر بيتأكدوا على واتساب قبل أي حجز.</p>' +
      '<a href="' + esc(wa('السلام عليكم، عايز أعرف تفاصيل عرض جهاز العروسة (13 جهاز)')) + '" rel="noopener">' + WA_SVG + 'اطلب عرض السعر</a></div>';
  }

  // Deterministic lazy loading: fetch each photo when it gets close to the viewport.
  var io = null;
  function loadImages() {
    var imgs = [].slice.call(document.querySelectorAll('img[data-src]'));
    if (!imgs.length) return;
    if (!('IntersectionObserver' in window)) {
      imgs.forEach(function (i) { i.src = i.getAttribute('data-src'); i.removeAttribute('data-src'); });
      return;
    }
    if (!io) {
      io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          var i = e.target;
          i.src = i.getAttribute('data-src');
          i.removeAttribute('data-src');
          io.unobserve(i);
        });
      }, { rootMargin: '700px 0px' });
    }
    imgs.forEach(function (i) { io.observe(i); });
  }

  function sectionTitle(name, count) {
    return '<div class="section-title"><h2>' + esc(name) + '</h2><span>' + count + ' منتج</span></div>';
  }

  function render() {
    if (!catalog) return;

    var q = query.trim();
    var html = '';

    if (q) {
      var hits = [];
      catalog.sections.forEach(function (s) {
        s.items.forEach(function (p) {
          var hay = (p.name + ' ' + (p.meta || '') + ' ' + (p.price || '') + ' ' + s.name).toLowerCase();
          if (hay.indexOf(q.toLowerCase()) !== -1) hits.push(p);
        });
      });
      els.meta.textContent = hits.length
        ? hits.length + ' نتيجة لـ «' + q + '»'
        : '';
      html = hits.length
        ? '<div class="grid">' + hits.map(card).join('') + '</div>'
        : '<div class="empty"><p>مفيش حاجة بالاسم ده في المتجر.</p>' +
          '<a href="' + esc(wa(MISSING_MSG)) + '" rel="noopener">ابعتلي على واتساب</a></div>';
      els.grid.innerHTML = html;
      loadImages();
      return;
    }

    if (active === 'all') {
      els.meta.textContent = catalog.count + ' منتج · توصيل لكل محافظات مصر';
      catalog.sections.forEach(function (s) {
        html += sectionTitle(s.name, s.items.length);
        html += '<div class="grid">' + s.items.map(card).join('') +
          (s.id === 'appliances' ? promo() : '') + '</div>';
      });
    } else {
      var sec = catalog.sections.filter(function (s) { return s.id === active; })[0];
      if (!sec) return;
      els.meta.textContent = sec.items.length + ' منتج في ' + sec.name;
      html = '<div class="grid">' + sec.items.map(card).join('') +
        (sec.id === 'appliances' ? promo() : '') + '</div>';
    }

    els.grid.innerHTML = html;
    loadImages();
  }

  function renderChips() {
    var chips = [{ id: 'all', name: 'الكل' }].concat(catalog.sections.map(function (s) {
      return { id: s.id, name: s.name };
    }));
    els.chips.innerHTML = chips.map(function (c) {
      return '<button type="button" class="chip" data-id="' + esc(c.id) + '" aria-pressed="' +
        (c.id === active ? 'true' : 'false') + '">' + esc(c.name) + '</button>';
    }).join('');
  }

  els.chips.addEventListener('click', function (e) {
    var b = e.target.closest('.chip');
    if (!b) return;
    active = b.getAttribute('data-id');
    Array.prototype.forEach.call(els.chips.querySelectorAll('.chip'), function (c) {
      c.setAttribute('aria-pressed', c === b ? 'true' : 'false');
    });
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  els.q.addEventListener('input', function () {
    query = els.q.value;
    els.clear.hidden = !query;
    render();
  });

  els.clear.addEventListener('click', function () {
    els.q.value = '';
    query = '';
    els.clear.hidden = true;
    render();
    els.q.focus();
  });

  els.barWa.href = wa(ORDER_MSG);

  // ---------- install ----------

  var deferred = null;

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferred = e;
    els.install.hidden = false;
  });

  els.install.addEventListener('click', function () {
    if (!deferred) return;
    deferred.prompt();
    deferred.userChoice.then(function () {
      deferred = null;
      els.install.hidden = true;
    });
  });

  window.addEventListener('appinstalled', function () {
    els.install.hidden = true;
    deferred = null;
  });

  var standalone = window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;

  if (!standalone && /iphone|ipad|ipod/i.test(navigator.userAgent) && !localStorage.getItem('sb-ios-tip')) {
    var tip = document.createElement('div');
    tip.className = 'tip';
    tip.innerHTML = 'لتثبيت التطبيق على الآيفون: اضغط زر <strong>المشاركة</strong> في سفاري، وبعدها <strong>إضافة إلى الشاشة الرئيسية</strong>.';
    document.getElementById('app').parentNode.insertBefore(tip, document.getElementById('app'));
    localStorage.setItem('sb-ios-tip', '1');
  }

  // ---------- offline ----------

  function syncOnline() {
    els.offline.hidden = navigator.onLine;
  }
  window.addEventListener('online', syncOnline);
  window.addEventListener('offline', syncOnline);
  syncOnline();

  // ---------- data ----------

  function load() {
    return fetch('catalog.json', { cache: 'no-cache' })
      .then(function (r) {
        if (!r.ok) throw new Error('catalog ' + r.status);
        return r.json();
      })
      .then(function (data) {
        catalog = data;
        renderChips();
        render();
      })
      .catch(function () {
        els.grid.innerHTML = '<div class="empty"><p>مش قادر أحمّل المنتجات دلوقتي. جرّب تفتح التطبيق تاني.</p>' +
          '<a href="' + esc(wa(MISSING_MSG)) + '" rel="noopener">كلمني على واتساب</a></div>';
      });
  }

  load();

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () { /* offline support only */ });
    });
  }
})();
