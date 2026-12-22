/* Serag BoB — store app */
(function () {
  'use strict';

  var WA_NUMBER = '201007730143';
  var ORDER_MSG = 'السلام عليكم، عايز أستفسر عن المتجر';
  var MISSING_MSG = 'السلام عليكم، بدور على حاجة مش لاقيها في المتجر';

  /* ---------------- icons ---------------- */

  var I = {
    search: 'M10.5 3a7.5 7.5 0 0 1 5.9 12.1l4.3 4.3-1.4 1.4-4.3-4.3A7.5 7.5 0 1 1 10.5 3Zm0 2a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11Z',
    bell: 'M12 2.6a5.4 5.4 0 0 0-5.4 5.4v3.4L4.8 15h14.4l-1.8-3.6V8A5.4 5.4 0 0 0 12 2.6Zm0 18.8a2.7 2.7 0 0 0 2.6-2.1H9.4A2.7 2.7 0 0 0 12 21.4Z',
    heart: 'M12 20.6 3.7 12.5a5.1 5.1 0 0 1 7.2-7.2L12 6.4l1.1-1.1a5.1 5.1 0 0 1 7.2 7.2L12 20.6Z',
    cart: 'M7.2 17.4a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm9.6 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4ZM3.4 2.2h3l.8 2.2H21l-2.3 8a2.2 2.2 0 0 1-2.1 1.6H8.9a2.2 2.2 0 0 1-2.1-1.6L4.6 4.4H3.4V2.2Z',
    home: 'M12 2.8 2.4 11.3h2.9V21h4.9v-5.6h3.6V21h4.9v-9.7h2.9L12 2.8Z',
    help: 'M12 2.4A7.6 7.6 0 0 0 4.4 10v4.3A3 3 0 0 0 7.4 17.4h1.4v-5.5H6.5V10a5.5 5.5 0 0 1 11 0v1.9h-2.3v5.5h1.4a3 3 0 0 0 3-3.1V10A7.6 7.6 0 0 0 12 2.4Zm-2.4 15v2.2h4.8v-2.2H9.6Z',
    user: 'M12 12.2a4.2 4.2 0 1 0 0-8.4 4.2 4.2 0 0 0 0 8.4Zm0 2c-4.1 0-7.4 2.3-7.4 5.2V21h14.8v-1.6c0-2.9-3.3-5.2-7.4-5.2Z',
    pot: 'M6.6 4h10.8v2.4H6.6V4ZM3.2 8h17.6v6.6a5 5 0 0 1-5 5H8.2a5 5 0 0 1-5-5V8Zm3.4 13.6h2.2v2.4H6.6v-2.4Zm8.6 0h2.2v2.4h-2.2v-2.4Z',
    plug: 'M7.2 2.2h2.2v6H7.2v-6Zm7.4 0h2.2v6h-2.2v-6ZM5 9.4h14v3a7 7 0 0 1-5.9 6.9v2.5h-2.2v-2.5A7 7 0 0 1 5 12.4v-3Z',
    sofa: 'M3 11.4V8.6A2.6 2.6 0 0 1 5.6 6h12.8A2.6 2.6 0 0 1 21 8.6v2.8h-1.6V8.6a1 1 0 0 0-1-1H5.6a1 1 0 0 0-1 1v2.8H3Zm-1.4 2.2a2.4 2.4 0 0 1 4.8 0v2h11.2v-2a2.4 2.4 0 0 1 4.8 0v6.2h-2.2v-2.2H3.8v2.2H1.6v-6.2Z',
    shirt: 'M8.6 2.6 3.4 6l2.2 4.6 2.2-1.1V21h8.4V9.5l2.2 1.1L20.6 6l-5.2-3.4-1.8 2.1h-3.2L8.6 2.6Z',
    watch: 'M12 6.2a5.8 5.8 0 1 1 0 11.6 5.8 5.8 0 0 1 0-11.6Zm0 2.2v4l3 1.7-1.1 1.9-4.1-2.4V8.4H12ZM9.2 1.6h5.6l.7 4H8.5l.7-4Zm-.7 16.8h7l-.7 4H9.2l-.7-4Z',
    perfume: 'M10 1.6h4v3.2h-4V1.6ZM8.6 6.2h6.8l1 3.2H7.6l1-3.2ZM7.2 11h9.6a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H7.2a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2Z',
    phone: 'M7 1.8h10a2 2 0 0 1 2 2v16.4a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V3.8a2 2 0 0 1 2-2Zm2.8 16.6v2h4.4v-2H9.8Z',
    crown: 'M2.6 6.8 7.4 10 12 3.6 16.6 10l4.8-3.2-2.2 12.4H4.8L2.6 6.8Z',
    shield: 'M12 1.8 3.8 5v6.2c0 5.2 3.5 9.5 8.2 11 4.7-1.5 8.2-5.8 8.2-11V5L12 1.8Zm-1.3 13L7 11.1l1.5-1.5 2.2 2.2 4.8-4.8 1.5 1.5-6.3 6.3Z',
    truck: 'M1.8 5.4h10.6v9.8H1.8V5.4Zm12.2 3.2h3.8l4 4.1v2.5h-7.8V8.6ZM6.2 16.6a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4Zm11.4 0a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4Z',
    ret: 'M12 4.4V1.2L6.6 5.6 12 10V6.6a6.4 6.4 0 1 1-6.4 6.4H3.2A8.8 8.8 0 1 0 12 4.4Z',
    trash: 'M9 2.6h6l.9 1.8H20v2.2H4V4.4h4.1L9 2.6ZM5.8 8.6h12.4l-1 12.8H6.8l-1-12.8Z',
    wa: 'M12 2a10 10 0 0 0-8.5 15.3L2 22l4.8-1.4A10 10 0 1 0 12 2Zm0 2a8 8 0 1 1-4.2 14.8l-.4-.2-2.6.7.7-2.5-.2-.4A8 8 0 0 1 12 4Zm-3.1 4c-.2 0-.5 0-.7.3-.3.3-.9.9-.9 2s.8 2.3 1 2.5c.1.2 1.6 2.5 3.9 3.4 1.9.8 2.3.6 2.7.6.4 0 1.3-.5 1.5-1.1.2-.5.2-1 .1-1.1l-.6-.3-1.4-.7c-.2-.1-.4-.1-.5.1l-.6.8c-.1.2-.3.2-.5.1-.2-.1-.9-.3-1.7-1.1-.6-.6-1-1.3-1.2-1.5-.1-.2 0-.3.1-.4l.4-.5c.1-.2.2-.3.2-.5.1-.2 0-.3 0-.4l-.6-1.4c-.1-.3-.3-.3-.4-.3h-.3Z',
    back: 'M9 4.6 16.4 12 9 19.4l-1.6-1.6L13.2 12 7.4 6.2 9 4.6Z',
    call: 'M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.5.6.6 0 1 .5 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.5-1 1-1h3.4c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.5.1.4 0 .8-.2 1l-2.2 2.3Z',
    plus: 'M10.9 4h2.2v6.9H20v2.2h-6.9V20h-2.2v-6.9H4v-2.2h6.9V4Z'
  };

  function ic(name, cls) {
    return '<svg class="' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true"><path d="' + I[name] + '"/></svg>';
  }

  /* ---------------- categories ---------------- */

  var CATS = [
    { id: 'home', name: 'أدوات منزلية', icon: 'pot', sections: ['home'] },
    { id: 'appliances', name: 'أجهزة كهربائية', icon: 'plug', sections: ['appliances'] },
    { id: 'furniture', name: 'أثاث ومفروشات', icon: 'sofa', sections: ['furniture'] },
    { id: 'clothes', name: 'ملابس', icon: 'shirt', sections: ['women', 'men', 'kids'] },
    { id: 'watches', name: 'ساعات وإكسسوارات', icon: 'watch', sections: [] },
    { id: 'perfumes', name: 'برفانات', icon: 'perfume', sections: [] },
    { id: 'phones', name: 'إكسسوارات تليفونات', icon: 'phone', sections: [] }
  ];

  /* ---------------- state ---------------- */

  var els = {
    view: document.getElementById('view'),
    q: document.getElementById('q'),
    cartBadge: document.getElementById('cartBadge'),
    favBadge: document.getElementById('favBadge'),
    sheet: document.getElementById('sheet'),
    sheetPanel: document.getElementById('sheetPanel'),
    toast: document.getElementById('toast'),
    offline: document.getElementById('offline')
  };

  var state = {
    view: 'home',
    cat: null,
    q: '',
    cart: {},
    fav: [],
    slide: 0
  };

  var catalog = null;
  var products = [];
  var byId = {};
  var catsList = CATS.slice();

  /* ---------------- helpers ---------------- */

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function wa(message) {
    return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(message);
  }

  function fmt(n) {
    return n.toLocaleString('en-US') + ' جنيه';
  }

  // A price we can add up: a plain number, optionally followed by "جنيه".
  function exactPrice(s) {
    if (!s) return null;
    var t = String(s).trim();
    if (!/^[\d,]+(\.\d+)?\s*(جنيه)?$/.test(t)) return null;
    return parseFloat(t.replace(/[^\d.]/g, ''));
  }

  function oldPrice(s) {
    if (!s) return null;
    var t = String(s).trim();
    if (!/^[\d,]+(\.\d+)?\s*(جنيه)?$/.test(t)) return null;
    return parseFloat(t.replace(/[^\d.]/g, ''));
  }

  function discount(p) {
    if (!p.priceNum || !p.wasNum || p.wasNum <= p.priceNum) return 0;
    return Math.round((p.wasNum - p.priceNum) / p.wasNum * 100);
  }

  function store(key, value) {
    try {
      if (value === undefined) {
        var raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : null;
      }
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) { /* private mode */ }
  }

  function cartCount() {
    var n = 0;
    for (var k in state.cart) n += state.cart[k];
    return n;
  }

  function toast(msg) {
    els.toast.textContent = msg;
    els.toast.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { els.toast.hidden = true; }, 1900);
  }

  /* ---------------- data ---------------- */

  function build() {
    var catOf = {};
    catsList = CATS.slice();
    CATS.forEach(function (c) {
      c.sections.forEach(function (s) { catOf[s] = c.id; });
    });

    products = [];
    catalog.sections.forEach(function (sec) {
      // a section the app doesn't know yet still gets its own tile, so nothing hides
      if (!catOf[sec.id]) {
        var extra = { id: 'x-' + sec.id, name: sec.name, icon: 'pot', sections: [sec.id] };
        catsList.push(extra);
        catOf[sec.id] = extra.id;
      }
      sec.items.forEach(function (it) {
        var p = {
          id: it.id,
          name: it.name,
          price: it.price,
          was: it.was,
          meta: it.meta,
          img: it.img,
          sub: sec.name,
          cat: catOf[sec.id] || null,
          priceNum: exactPrice(it.price),
          wasNum: oldPrice(it.was)
        };
        p.disc = discount(p);
        products.push(p);
        byId[p.id] = p;
      });
    });
  }

  function inCat(catId) {
    return products.filter(function (p) { return p.cat === catId; });
  }

  function search(q) {
    var t = q.trim().toLowerCase();
    if (!t) return [];
    return products.filter(function (p) {
      return (p.name + ' ' + (p.meta || '') + ' ' + p.sub + ' ' + (p.price || '')).toLowerCase().indexOf(t) !== -1;
    });
  }

  /* ---------------- product card ---------------- */

  function card(p, opts) {
    opts = opts || {};
    var fav = state.fav.indexOf(p.id) !== -1;
    var shot = p.img
      ? '<img data-src="' + esc(p.img) + '" alt="' + esc(p.name) + '" decoding="async" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7">'
      : '<div class="shot--none" style="width:100%;height:100%">صورة قريبًا</div>';

    var prices = p.priceNum
      ? (p.wasNum && p.wasNum > p.priceNum
        ? '<span class="old">' + fmt(p.wasNum) + '</span><span class="now">' + fmt(p.priceNum) + '</span>'
        : '<span class="now">' + fmt(p.priceNum) + '</span>')
      : '<span class="ask">' + esc(p.price || 'اسأل عن السعر') + '</span>';

    return '<div class="card' + (opts.row ? ' card--row' : '') + '" data-open="' + esc(p.id) + '">' +
      '<div class="shot">' + shot +
        (p.disc ? '<span class="disc">خصم ' + p.disc + '%</span>' : '') +
        '<button class="fav' + (fav ? ' on' : '') + '" type="button" data-fav="' + esc(p.id) + '" aria-label="المفضلة">' + ic('heart') + '</button>' +
      '</div>' +
      '<div class="body">' +
        '<h3 class="name">' + esc(p.name) + '</h3>' +
        '<div class="prices">' + prices + '</div>' +
        '<button class="add" type="button" data-add="' + esc(p.id) + '">' + ic('cart') + 'أضف للسلة</button>' +
      '</div></div>';
  }

  function grid(list, opts) {
    return '<div class="grid">' + list.map(function (p) { return card(p, opts); }).join('') + '</div>';
  }

  /* ---------------- views ---------------- */

  var SLIDES = [
    { ribbon: 'عروض مميزة', title: 'أقوى العروض', text: 'خصومات على أدوات منزلية وأجهزة — لحد ما الكمية تخلص.', cta: 'شوف العروض', go: 'deals' },
    { ribbon: 'توصيل', title: 'لكل محافظات مصر', text: 'الطلب على واتساب، والسعر والتوصيل بيتأكدوا قبل الشحن.', cta: 'اطلب على واتساب', wa: ORDER_MSG },
    { ribbon: 'جديد', title: 'ملابس رجالي وحريمي', text: 'مقاسات وألوان — اسأل على المتاح دلوقتي.', cta: 'شوف ملابس', go: 'clothes' }
  ];

  function banner() {
    var s = SLIDES[state.slide];
    return '<div class="banner">' +
      '<span class="banner-ribbon">' + esc(s.ribbon) + '</span>' +
      '<h2>' + esc(s.title) + '</h2>' +
      '<p>' + esc(s.text) + '</p>' +
      (s.wa
        ? '<a class="banner-btn" href="' + esc(wa(s.wa)) + '" rel="noopener">' + ic('wa') + esc(s.cta) + '</a>'
        : '<button class="banner-btn" type="button" data-go="' + esc(s.go) + '">' + ic('cart') + esc(s.cta) + '</button>') +
      '<div class="dots">' + SLIDES.map(function (_, i) {
        return '<i class="' + (i === state.slide ? 'on' : '') + '"></i>';
      }).join('') + '</div></div>';
  }

  function cats() {
    return '<div class="cats">' + catsList.map(function (c) {
      var n = inCat(c.id).length;
      return '<button class="cat' + (n ? '' : ' cat--soon') + '" type="button" data-cat="' + c.id + '">' +
        '<span class="cat-ico">' + ic(c.icon) + '</span>' +
        '<span class="cat-name">' + esc(c.name) + '</span></button>';
    }).join('') + '</div>';
  }

  function strip() {
    var items = [
      { icon: 'call', text: 'الطلب على واتساب' },
      { icon: 'shield', text: 'السعر بيتأكد قبل الشحن' },
      { icon: 'truck', text: 'توصيل لكل المحافظات' },
      { icon: 'ret', text: 'المقاس والتوفر بيتأكدوا' }
    ];
    return '<div class="strip">' + items.map(function (g) {
      return '<div class="g">' + ic(g.icon) + '<span>' + esc(g.text) + '</span></div>';
    }).join('') + '</div>';
  }

  function viewHome() {
    var deals = products.filter(function (p) { return p.disc > 0; })
      .sort(function (a, b) { return b.disc - a.disc; }).slice(0, 10);

    var html = cats() + banner();

    if (deals.length) {
      html += '<div class="head"><h2>' + ic('crown') + 'أقوى العروض</h2>' +
        '<button class="more" type="button" data-go="deals">عرض الكل</button></div>' +
        '<div class="row">' + deals.map(function (p) { return card(p, { row: true }); }).join('') + '</div>';
    }

    html += strip();

    catsList.forEach(function (c) {
      var list = inCat(c.id);
      if (!list.length) return;
      html += '<div class="head"><h2>' + esc(c.name) + '</h2>' +
        '<button class="more" type="button" data-cat="' + c.id + '">عرض الكل (' + list.length + ')</button></div>' +
        grid(list.slice(0, 4));
    });

    html += '<div class="card-plain" style="margin-top:16px">' +
      '<h3>مش لاقي اللي بتدور عليه؟</h3>' +
      '<p>ابعتلي اللي محتاجه وأنا أدور عليه وأرد عليك بالسعر والتوفر.</p>' +
      '<a class="btn btn--red btn--block" href="' + esc(wa(MISSING_MSG)) + '" rel="noopener">' + ic('wa') + 'ابعتلي على واتساب</a>' +
      '</div>';

    html += '<p class="strip-note">' + catalog.count + ' منتج في المتجر · الأسعار والمنتجات من صفحة المتجر — مفيش دفع في التطبيق، وكل طلب بيتأكد على واتساب.</p>';

    return html;
  }

  function viewDeals() {
    var deals = products.filter(function (p) { return p.disc > 0; })
      .sort(function (a, b) { return b.disc - a.disc; });
    return '<div class="page-title"><button class="back" type="button" data-go="home">' + ic('back') + '</button>' +
      '<h1>أقوى العروض (' + deals.length + ')</h1></div>' +
      '<p class="strip-note" style="margin:0 2px 12px">النسب محسوبة من فرق السعر القديم والجديد اللي على صفحة المتجر.</p>' +
      grid(deals);
  }

  function viewCategory(id) {
    var c = catsList.filter(function (x) { return x.id === id; })[0];
    if (!c) return viewHome();
    var list = inCat(id);
    var head = '<div class="page-title"><button class="back" type="button" data-go="home">' + ic('back') + '</button>' +
      '<h1>' + esc(c.name) + (list.length ? ' (' + list.length + ')' : '') + '</h1></div>';

    if (!list.length) {
      return head + '<div class="soon"><p>القسم ده لسه مفيش فيه منتجات على التطبيق. ابعتلي اللي محتاجه من ' +
        esc(c.name) + ' وأنا أرد عليك بالسعر والتوفر.</p>' +
        '<a class="btn btn--red" href="' + esc(wa('السلام عليكم، عايز أستفسر عن ' + c.name + ' من متجر Serag BoB')) + '" rel="noopener">' +
        ic('wa') + 'اسأل على واتساب</a></div>';
    }

    if (id === 'clothes') {
      var groups = [];
      list.forEach(function (p) {
        var g = groups.filter(function (x) { return x.name === p.sub; })[0];
        if (!g) { g = { name: p.sub, items: [] }; groups.push(g); }
        g.items.push(p);
      });
      return head + groups.map(function (g) {
        return '<div class="head"><h2>' + esc(g.name.replace('ملابس ', '')) + '</h2></div>' + grid(g.items);
      }).join('');
    }

    return head + grid(list);
  }

  function viewSearch() {
    var res = search(state.q);
    var head = '<div class="page-title"><button class="back" type="button" data-go="home">' + ic('back') + '</button>' +
      '<h1>' + (res.length ? res.length + ' نتيجة' : 'نتيجة البحث') + '</h1></div>';
    if (!res.length) {
      return head + '<div class="empty"><p>مفيش حاجة بالاسم «' + esc(state.q) + '» في المتجر.</p>' +
        '<a class="btn btn--red" href="' + esc(wa(MISSING_MSG)) + '" rel="noopener">' + ic('wa') + 'ابعتلي على واتساب</a></div>';
    }
    return head + grid(res);
  }

  function cartLines() {
    var ids = Object.keys(state.cart);
    return ids.map(function (id) { return { p: byId[id], qty: state.cart[id] }; })
      .filter(function (l) { return l.p; });
  }

  function viewCart() {
    var lines = cartLines();
    if (!lines.length) {
      return '<div class="page-title"><h1>سلة التسوق</h1></div>' +
        '<div class="empty"><p>السلة فاضية. اختار اللي يعجبك وأضفه.</p>' +
        '<button class="btn btn--red" type="button" data-go="home">' + ic('home') + 'تصفح المنتجات</button></div>';
    }

    var total = 0, exactCount = 0, loose = 0;
    var rows = lines.map(function (l) {
      var p = l.p;
      if (p.priceNum) { total += p.priceNum * l.qty; exactCount += l.qty; }
      else loose += l.qty;
      return '<div class="line">' +
        '<div class="line-shot">' + (p.img ? '<img data-src="' + esc(p.img) + '" alt="" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7">' : '') + '</div>' +
        '<div class="line-body">' +
          '<p class="line-name">' + esc(p.name) + '</p>' +
          '<div class="prices">' + (p.priceNum ? '<span class="now">' + fmt(p.priceNum) + '</span>' : '<span class="ask">' + esc(p.price || 'السعر على واتساب') + '</span>') + '</div>' +
          '<div class="line-row">' +
            '<div class="qty">' +
              '<button type="button" data-dec="' + esc(p.id) + '" aria-label="أقل">−</button>' +
              '<b>' + l.qty + '</b>' +
              '<button type="button" data-inc="' + esc(p.id) + '" aria-label="أكتر">+</button>' +
            '</div>' +
            '<button class="trash" type="button" data-del="' + esc(p.id) + '" aria-label="حذف">' + ic('trash') + '</button>' +
          '</div>' +
        '</div></div>';
    }).join('');

    return '<div class="page-title"><h1>سلة التسوق</h1></div>' + rows +
      '<div class="summary">' +
        '<div class="sum-row"><span>عدد القطع</span><span>' + (exactCount + loose) + '</span></div>' +
        '<div class="sum-row total"><span>الإجمالي</span><span>' + fmt(total) + '</span></div>' +
        (loose ? '<p class="note">في ' + loose + ' قطعة سعرها «من …» أو بيتأكد على واتساب — مش محسوبة في الإجمالي ده.</p>' : '') +
        '<a class="btn btn--red btn--block" href="' + esc(wa(cartMessage(lines, total, loose))) + '" rel="noopener">' + ic('wa') + 'أرسل الطلب على واتساب</a>' +
        '<p class="note">مفيش دفع في التطبيق. الرسالة بتروح على واتساب والمقاس والسعر والتوصيل بيتأكدوا قبل الشحن.</p>' +
      '</div>';
  }

  function cartMessage(lines, total, loose) {
    var msg = 'السلام عليكم، عايز أطلب من متجر Serag BoB:\n';
    lines.forEach(function (l, i) {
      var p = l.p;
      msg += (i + 1) + ') ' + p.name + ' — عدد ' + l.qty;
      if (p.priceNum) msg += ' — ' + fmt(p.priceNum * l.qty);
      else msg += ' — السعر على واتساب';
      msg += '\n';
    });
    if (total > 0) msg += '\nالإجمالي: ' + fmt(total);
    if (loose) msg += (total > 0 ? ' + ' : '') + loose + ' قطعة سعرها بيتأكد';
    msg += '\n\n(الطلب من تطبيق Serag BoB)';
    return msg;
  }

  function viewFavorites() {
    var list = state.fav.map(function (id) { return byId[id]; }).filter(Boolean);
    if (!list.length) {
      return '<div class="page-title"><h1>المفضلة</h1></div>' +
        '<div class="empty"><p>لسه مفيش حاجة في المفضلة. دوس على القلب في أي منتج.</p>' +
        '<button class="btn btn--red" type="button" data-go="home">' + ic('home') + 'تصفح المنتجات</button></div>';
    }
    return '<div class="page-title"><h1>المفضلة (' + list.length + ')</h1></div>' + grid(list);
  }

  function viewHelp() {
    return '<div class="page-title"><h1>المساعدة</h1></div>' +
      '<div class="card-plain"><h3>اطلب أو اسأل</h3>' +
      '<p>الطلب بالرسائل على واتساب. بنأكد المقاس والسعر والتوصيل قبل الشحن، ومفيش دفع في التطبيق.</p>' +
      '<a class="btn btn--red btn--block" href="' + esc(wa(ORDER_MSG)) + '" rel="noopener">' + ic('wa') + 'كلمني على واتساب</a>' +
      '<a class="btn btn--ghost btn--block" style="margin-top:8px" href="tel:+' + WA_NUMBER + '">' + ic('call') + 'اتصل على 01007730143</a>' +
      '</div>' +
      '<div class="card-plain"><h3>أسئلة متكررة</h3>' +
      '<div class="kv"><span>التوصيل</span><span>لكل محافظات مصر</span></div>' +
      '<div class="kv"><span>الدفع</span><span>بيتأكد على واتساب</span></div>' +
      '<div class="kv"><span>الأسعار</span><span>من صفحة المتجر</span></div>' +
      '</div>' +
      '<div class="card-plain"><h3>تثبيت التطبيق</h3>' +
      '<p>أندرويد: من قائمة كروم ← «تثبيت التطبيق». آيفون: زر المشاركة ← «إضافة إلى الشاشة الرئيسية».</p>' +
      '<button class="btn btn--purple btn--block" type="button" id="installBtn2" hidden>ثبّت التطبيق</button>' +
      '</div>';
  }

  function viewAccount() {
    return '<div class="page-title"><h1>حسابي</h1></div>' +
      '<div class="card-plain"><h3>Serag BoB</h3>' +
      '<p>اختيارك يبدأ من هنا — أجهزة كهربائية وأدوات منزلية وملابس وأثاث.</p>' +
      '<div class="kv"><span>رقم الطلبات</span><span>01007730143</span></div>' +
      '<div class="kv"><span>الطلب</span><span>على واتساب</span></div>' +
      '<div class="kv"><span>الدفع</span><span>مفيش دفع في التطبيق</span></div>' +
      '</div>' +
      '<div class="card-plain"><h3>التطبيق</h3>' +
      '<p>ثبّت التطبيق على شاشة الموبايل عشان يفتح ملء الشاشة.</p>' +
      '<button class="btn btn--purple btn--block" type="button" id="installBtn" hidden>ثبّت التطبيق</button>' +
      '<p class="strip-note">المنتجات من صفحة متجر Serag BoB.</p>' +
      '</div>';
  }

  function viewNotifications() {
    return '<div class="page-title"><button class="back" type="button" data-go="home">' + ic('back') + '</button>' +
      '<h1>الإشعارات</h1></div>' +
      '<div class="empty"><p>مفيش إشعارات جديدة دلوقتي.</p></div>';
  }

  function viewNotFound() { return viewHome(); }

  var VIEWS = {
    home: viewHome,
    deals: viewDeals,
    category: function () { return viewCategory(state.cat); },
    search: viewSearch,
    cart: viewCart,
    favorites: viewFavorites,
    help: viewHelp,
    account: viewAccount,
    notifications: viewNotifications
  };

  /* ---------------- render ---------------- */

  function render() {
    if (!catalog) return;
    var fn = VIEWS[state.view] || viewNotFound;
    els.view.innerHTML = fn();
    loadImages();
    markTabs();
    bindInstall();
  }

  function markTabs() {
    var active = state.view === 'category' || state.view === 'deals' || state.view === 'search' ? 'home' : state.view;
    [].forEach.call(document.querySelectorAll('.tab'), function (t) {
      t.classList.toggle('on', t.getAttribute('data-go') === active);
    });
    var n = cartCount();
    els.cartBadge.hidden = !n;
    els.cartBadge.textContent = n;
    els.favBadge.hidden = !state.fav.length;
    els.favBadge.textContent = state.fav.length;
  }

  function go(view, cat) {
    state.view = view;
    if (cat) state.cat = cat;
    if (view !== 'search') { state.q = ''; els.q.value = ''; }
    window.scrollTo(0, 0);
    render();
  }

  function paintChrome() {
    var map = { cart: 'cart', favorites: 'heart', help: 'help', account: 'user' };
    [].forEach.call(document.querySelectorAll('.tab'), function (t) {
      var g = t.getAttribute('data-go');
      if (g === 'home') {
        var c = t.querySelector('.tab-circle');
        if (c && !c.querySelector('svg')) c.insertAdjacentHTML('afterbegin', ic('home'));
        return;
      }
      var holder = t.querySelector('.tab-ico');
      if (holder && map[g] && !holder.querySelector('svg')) holder.insertAdjacentHTML('afterbegin', ic(map[g]));
    });
    var bell = document.getElementById('bellBtn');
    if (bell && !bell.querySelector('svg')) bell.insertAdjacentHTML('afterbegin', ic('bell'));
    var heart = document.getElementById('heartBtn');
    if (heart && !heart.querySelector('svg')) heart.insertAdjacentHTML('afterbegin', ic('heart'));
  }

  /* ---------------- images ---------------- */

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

  /* ---------------- cart & favorites ---------------- */

  function addToCart(id) {
    state.cart[id] = (state.cart[id] || 0) + 1;
    store('sb-cart', state.cart);
    markTabs();
    if (state.view === 'cart') render();
    toast('تمت الإضافة للسلة');
  }

  function toggleFav(id) {
    var i = state.fav.indexOf(id);
    if (i === -1) { state.fav.push(id); toast('تمت الإضافة للمفضلة'); }
    else { state.fav.splice(i, 1); toast('اتشالت من المفضلة'); }
    store('sb-fav', state.fav);
    render();
  }

  /* ---------------- product sheet ---------------- */

  function openProduct(id) {
    var p = byId[id];
    if (!p) return;
    var fav = state.fav.indexOf(p.id) !== -1;
    var price = p.priceNum
      ? (p.wasNum && p.wasNum > p.priceNum
        ? '<span class="old">' + fmt(p.wasNum) + '</span> <span class="now">' + fmt(p.priceNum) + '</span>'
        : '<span class="now">' + fmt(p.priceNum) + '</span>')
      : '<span class="ask">' + esc(p.price || 'اسأل عن السعر') + '</span>';

    els.sheetPanel.innerHTML =
      (p.img ? '<div class="sheet-shot"><img src="' + esc(p.img) + '" alt="' + esc(p.name) + '"></div>' : '') +
      '<h3>' + esc(p.name) + '</h3>' +
      '<p class="meta">' + (p.disc ? '<span class="disc" style="position:static;display:inline-block;margin-inline-end:6px">خصم ' + p.disc + '%</span>' : '') +
        (p.meta ? esc(p.meta) : '') + '</p>' +
      '<div class="prices" style="font-size:15px">' + price + '</div>' +
      '<div class="sheet-actions">' +
        '<button class="btn btn--red" type="button" data-add="' + esc(p.id) + '">' + ic('cart') + 'أضف للسلة</button>' +
        '<a class="btn btn--ghost" href="' + esc(wa(orderMessage(p))) + '" rel="noopener">' + ic('wa') + 'اسأل</a>' +
      '</div>' +
      '<div class="sheet-actions">' +
        '<button class="btn btn--ghost btn--block" type="button" data-fav="' + esc(p.id) + '">' + ic('heart') + (fav ? 'شيل من المفضلة' : 'ضيف للمفضلة') + '</button>' +
      '</div>';
    els.sheet.hidden = false;
  }

  function closeSheet() { els.sheet.hidden = true; }

  function orderMessage(p) {
    if (!p.priceNum) return 'السلام عليكم، عايز أعرف سعر ' + p.name + ' من متجر Serag BoB';
    return 'السلام عليكم، عايز أطلب ' + p.name + ' من متجر Serag BoB — السعر ' + fmt(p.priceNum);
  }

  /* ---------------- events ---------------- */

  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;

    var add = t.closest('[data-add]');
    if (add) { e.stopPropagation(); addToCart(add.getAttribute('data-add')); return; }

    var fav = t.closest('[data-fav]');
    if (fav) { e.stopPropagation(); toggleFav(fav.getAttribute('data-fav')); return; }

    var inc = t.closest('[data-inc]');
    if (inc) { var a = inc.getAttribute('data-inc'); state.cart[a]++; store('sb-cart', state.cart); render(); return; }

    var dec = t.closest('[data-dec]');
    if (dec) {
      var b = dec.getAttribute('data-dec');
      state.cart[b]--;
      if (state.cart[b] <= 0) delete state.cart[b];
      store('sb-cart', state.cart);
      render();
      return;
    }

    var del = t.closest('[data-del]');
    if (del) { delete state.cart[del.getAttribute('data-del')]; store('sb-cart', state.cart); render(); return; }

    var cat = t.closest('[data-cat]');
    if (cat) { go('category', cat.getAttribute('data-cat')); return; }

    var goBtn = t.closest('[data-go]');
    if (goBtn) { e.preventDefault(); go(goBtn.getAttribute('data-go')); return; }

    var open = t.closest('[data-open]');
    if (open) { openProduct(open.getAttribute('data-open')); return; }

    if (t.closest('[data-close]')) { closeSheet(); return; }
  });

  els.q.addEventListener('input', function () {
    state.q = els.q.value;
    if (state.q.trim()) {
      if (state.view !== 'search') { state.view = 'search'; }
      render();
    } else if (state.view === 'search') {
      go('home');
    }
  });

  els.sheet.addEventListener('click', function (e) {
    if (e.target === els.sheet) closeSheet();
  });

  /* ---------------- banner rotation ---------------- */

  setInterval(function () {
    if (state.view !== 'home') return;
    state.slide = (state.slide + 1) % SLIDES.length;
    var b = document.querySelector('.banner');
    if (!b) return;
    var wrap = document.createElement('div');
    wrap.innerHTML = banner();
    b.parentNode.replaceChild(wrap.firstChild, b);
  }, 6000);

  /* ---------------- install ---------------- */

  var deferred = null;

  function bindInstall() {
    var b1 = document.getElementById('installBtn');
    var b2 = document.getElementById('installBtn2');
    [b1, b2].forEach(function (b) {
      if (!b) return;
      b.hidden = !deferred;
      b.onclick = function () {
        if (!deferred) return;
        deferred.prompt();
        deferred.userChoice.then(function () { deferred = null; });
      };
    });
  }

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferred = e;
    bindInstall();
  });

  /* ---------------- offline ---------------- */

  function syncOnline() { els.offline.hidden = navigator.onLine; }
  window.addEventListener('online', syncOnline);
  window.addEventListener('offline', syncOnline);
  syncOnline();

  /* ---------------- boot ---------------- */

  function boot() {
    paintChrome();
    state.cart = store('sb-cart') || {};
    state.fav = store('sb-fav') || [];
    if (!Array.isArray(state.fav)) state.fav = [];

    fetch('catalog.json', { cache: 'no-cache' })
      .then(function (r) { if (!r.ok) throw new Error('catalog'); return r.json(); })
      .then(function (data) {
        catalog = data;
        build();
        render();
      })
      .catch(function () {
        els.view.innerHTML = '<div class="empty"><p>مش قادر أحمّل المنتجات دلوقتي. جرّب تفتح التطبيق تاني.</p>' +
          '<a class="btn btn--red" href="' + esc(wa(MISSING_MSG)) + '" rel="noopener">' + ic('wa') + 'كلمني على واتساب</a></div>';
      });
  }

  boot();

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }
})();
