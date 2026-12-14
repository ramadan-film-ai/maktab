/* رسم الصفحات من data.js */
(function () {
  var D = window.MAKTAB;
  if (!D) return;

  var DEPTH = +(document.body.getAttribute('data-depth') || 0);
  var P = DEPTH > 0 ? '../'.repeat(DEPTH) : '';
  var PAGED = { alsifr: P + 'projects/alsifr/' };

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function chip(s) {
    var c = el('span', 'chip');
    c.setAttribute('data-tone', s.tone || 'idle');
    c.appendChild(el('span', 'dot'));
    c.appendChild(document.createTextNode(s.label));
    return c;
  }

  function progress(p) {
    var wrap = el('div', 'progress');
    var track = el('div', 'track');
    var fill = el('i');
    fill.style.width = Math.max(0, Math.min(100, p.pct || 0)) + '%';
    track.appendChild(fill);
    wrap.appendChild(track);
    var labels = el('div', 'plabels');
    labels.appendChild(el('span', null, p.line));
    wrap.appendChild(labels);
    return wrap;
  }

  function row(p, opts) {
    opts = opts || {};
    var box = document.createElement(opts.link ? 'a' : 'div');
    box.className = 'row';
    if (opts.link) box.setAttribute('href', opts.link);

    var top = el('div', 'row-top');
    var left = el('div');
    left.appendChild(el('div', 'pname', p.name));
    if (p.kind) left.appendChild(el('div', 'pmeta', p.kind));
    if (opts.showMove && p.lastMove) left.appendChild(el('div', 'pmeta', p.lastMove));
    top.appendChild(left);
    top.appendChild(chip(p.status));
    box.appendChild(top);

    if (p.progress) box.appendChild(progress(p.progress));
    if (opts.link) box.appendChild(el('div', 'row-go', 'افتح الصفحة ←'));
    return box;
  }

  function fillOfficeLinks() {
    document.querySelectorAll('[data-office]').forEach(function (a) {
      a.setAttribute('href', D.office);
    });
  }

  function fillUpdated() {
    document.querySelectorAll('[data-updated]').forEach(function (n) {
      n.textContent = D.updated;
    });
  }

  function home() {
    var list = document.getElementById('rows');
    if (!list) return;
    D.projects.slice(0, 2).forEach(function (p) {
      list.appendChild(row(p, { link: PAGED[p.slug] || null }));
    });
    var count = document.querySelector('[data-count]');
    if (count) count.textContent = toArabicDigits(D.projects.length) + ' مشاريع';
  }

  function projects() {
    var list = document.getElementById('rows');
    if (!list) return;
    D.projects.forEach(function (p) {
      list.appendChild(row(p, { link: PAGED[p.slug] || null, showMove: true }));
    });
    var count = document.querySelector('[data-count]');
    if (count) count.textContent = toArabicDigits(D.projects.length) + ' مشاريع';
  }

  function project() {
    var slug = document.body.getAttribute('data-slug');
    var p = D.projects.filter(function (x) { return x.slug === slug; })[0];
    if (!p) return;
    document.title = p.name + ' · المكتب';
    setText('p-name', p.name);
    setText('p-tagline', p.tagline);
    setText('p-story', p.story);
    setText('p-now', p.now);
    setText('p-how', p.how);

    var meta = document.getElementById('p-meta');
    if (meta) {
      meta.appendChild(chip(p.status));
      var right = el('div', 'count', p.lastMove || '');
      meta.appendChild(right);
    }
    if (p.progress) {
      var bar = document.getElementById('p-progress');
      if (bar) bar.appendChild(progress(p.progress));
    }
    var eps = document.getElementById('p-chapters');
    if (eps && p.chapters) {
      p.chapters.forEach(function (c) {
        var rowEl = el('div', 'ep');
        rowEl.appendChild(el('div', 'n', c.n + ' · ' + c.name));
        rowEl.appendChild(el('div', 's ' + (c.state || 'idle'), c.label));
        eps.appendChild(rowEl);
      });
    }
  }

  function officePage() {
    var o = D.office_page;
    if (!o) return;
    setText('o-intro', o.intro);
    setText('o-note', o.note);
    setText('o-empty', o.empty);
    var list = document.getElementById('o-rooms');
    if (list) {
      D.projects.forEach(function (p) {
        var r = el('div', 'ep');
        r.appendChild(el('div', 'n', p.name));
        var s = el('div', 's ' + (p.status.tone === 'live' ? 'ok' : p.status.tone === 'wait' ? 'wait' : 'idle'), p.status.label);
        r.appendChild(s);
        list.appendChild(r);
      });
    }
    var facts = document.getElementById('o-facts');
    if (facts) {
      o.facts.forEach(function (f) {
        var rowEl = el('div', 'fact');
        rowEl.appendChild(el('div', 'k', f.k));
        rowEl.appendChild(el('div', 'v', f.v));
        facts.appendChild(rowEl);
      });
    }
  }

  function setText(id, value) {
    var n = document.getElementById(id);
    if (n && value) n.textContent = value;
  }

  function toArabicDigits(n) {
    return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; });
  }

  document.addEventListener('DOMContentLoaded', function () {
    fillOfficeLinks();
    fillUpdated();
    var page = document.body.getAttribute('data-page');
    if (page === 'home') home();
    else if (page === 'projects') projects();
    else if (page === 'project') project();
    else if (page === 'office') officePage();
  });
})();
