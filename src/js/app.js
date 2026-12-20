(function () {
  'use strict';

  /* ---------------- 目录与滚动高亮 ---------------- */
  var tocList = document.getElementById('toc-list');
  var heads = [].slice.call(document.querySelectorAll('#doc h2, #doc h3'));
  var links = [];
  heads.forEach(function (h, i) {
    if (!h.id) h.id = 'h-' + i;
    var a = document.createElement('a');
    a.href = '#' + h.id;
    var tagEl = h.querySelector('.tag');
    var tagTxt = tagEl ? tagEl.textContent.trim() + ' · ' : '';
    var body = h.textContent.replace(/\s+/g, ' ').trim();
    if (tagEl) body = body.replace(tagEl.textContent.trim(), '').trim();
    a.textContent = tagTxt + body;
    a.className = h.tagName === 'H3' ? 'lv3' : 'lv2';
    tocList.appendChild(a);
    links.push(a);
  });

  var progress = document.getElementById('progress');
  function onScroll() {
    var st = window.scrollY || document.documentElement.scrollTop;
    var hAll = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (hAll > 0 ? (st / hAll) * 100 : 0) + '%';
    var cur = 0;
    heads.forEach(function (h, i) { if (h.getBoundingClientRect().top <= 120) cur = i; });
    links.forEach(function (a, i) { a.classList.toggle('active', i === cur); });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------- 旁线面板 ---------------- */
  var mask = document.getElementById('panel-mask');
  var panel = document.getElementById('panel');
  var pTitle = panel.querySelector('.panel-title');
  var pBody = panel.querySelector('.panel-body');
  var zoomBtn = document.getElementById('panel-zoom');
  var closeBtn = document.getElementById('panel-close');
  var lastFocus = null;

  function openPanel(key, anchor) {
    var data = (window.PANELS || {})[key];
    if (!data) { console.warn('缺少旁线内容: ' + key); return; }
    lastFocus = anchor || null;
    pTitle.innerHTML = data.title + (data.tag ? '<span class="panel-tag">' + data.tag + '</span>' : '');
    pBody.innerHTML = data.body;
    mask.classList.remove('hidden');
    panel.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    pBody.scrollTop = 0;
    if (window.MathJax && MathJax.typesetPromise) {
      MathJax.typesetPromise([pBody]).catch(function (e) { console.warn(e); });
    }
    closeBtn.focus();
  }
  function closePanel() {
    mask.classList.add('hidden');
    panel.classList.add('hidden');
    panel.classList.remove('wide');
    zoomBtn.textContent = '放大';
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('.term[data-panel]') : null;
    if (t) { e.preventDefault(); openPanel(t.getAttribute('data-panel'), t); }
  });
  mask.addEventListener('click', closePanel);
  closeBtn.addEventListener('click', closePanel);
  zoomBtn.addEventListener('click', function () {
    panel.classList.toggle('wide');
    zoomBtn.textContent = panel.classList.contains('wide') ? '还原' : '放大';
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !panel.classList.contains('hidden')) closePanel();
  });

  /* ---------------- 曲线引擎 ---------------- */
  var NS = 'http://www.w3.org/2000/svg';
  var W = 720, H = 360;
  var M = { l: 64, r: 26, t: 18, b: 46 };

  function niceStep(range, count) {
    var raw = range / count;
    var mag = Math.pow(10, Math.floor(Math.log10(raw)));
    var n = raw / mag;
    var step = (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * mag;
    return step;
  }
  function fmt(v, step) {
    var d = step < 1 ? Math.min(3, Math.ceil(-Math.log10(step))) : 0;
    return (+v.toFixed(d)).toString();
  }

  function drawPlot(host) {
    var key = host.getAttribute('data-plot');
    var spec = (window.PLOTS || {})[key];
    if (!spec) { host.textContent = '缺少曲线定义: ' + key; return; }

    var xmin = spec.xmin, xmax = spec.xmax;
    var samples = [];
    spec.series.forEach(function (s) {
      var pts = [];
      for (var i = 0; i <= 400; i++) {
        var x = xmin + (xmax - xmin) * i / 400;
        var y = s.fn(x);
        pts.push({ x: x, y: (typeof y === 'number' && isFinite(y)) ? y : null });
      }
      samples.push(pts);
    });

    var allY = [];
    samples.forEach(function (pts) { pts.forEach(function (p) { if (p.y !== null) allY.push(p.y); }); });
    var ymin = spec.ymin !== undefined ? spec.ymin : Math.min.apply(null, allY);
    var ymax = spec.ymax !== undefined ? spec.ymax : Math.max.apply(null, allY);
    var pad = (ymax - ymin) * 0.08 || 1;
    ymin -= pad; ymax += pad;

    var pw = W - M.l - M.r, ph = H - M.t - M.b;
    var X = function (x) { return M.l + (x - xmin) / (xmax - xmin) * pw; };
    var Y = function (y) { return M.t + ph - (y - ymin) / (ymax - ymin) * ph; };

    var svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
    svg.setAttribute('role', 'img');

    var xs = niceStep(xmax - xmin, 6), ys = niceStep(ymax - ymin, 5);

    for (var gx = Math.ceil(xmin / xs) * xs; gx <= xmax + 1e-9; gx += xs) {
      var ln = document.createElementNS(NS, 'line');
      ln.setAttribute('x1', X(gx)); ln.setAttribute('x2', X(gx));
      ln.setAttribute('y1', M.t); ln.setAttribute('y2', M.t + ph);
      ln.setAttribute('class', 'grid');
      svg.appendChild(ln);
      var tx = document.createElementNS(NS, 'text');
      tx.setAttribute('x', X(gx)); tx.setAttribute('y', M.t + ph + 18);
      tx.setAttribute('text-anchor', 'middle'); tx.setAttribute('class', 'tick');
      tx.textContent = fmt(gx, xs);
      svg.appendChild(tx);
    }
    for (var gy = Math.ceil(ymin / ys) * ys; gy <= ymax + 1e-9; gy += ys) {
      var l2 = document.createElementNS(NS, 'line');
      l2.setAttribute('x1', M.l); l2.setAttribute('x2', M.l + pw);
      l2.setAttribute('y1', Y(gy)); l2.setAttribute('y2', Y(gy));
      l2.setAttribute('class', 'grid');
      svg.appendChild(l2);
      var t2 = document.createElementNS(NS, 'text');
      t2.setAttribute('x', M.l - 10); t2.setAttribute('y', Y(gy) + 4);
      t2.setAttribute('text-anchor', 'end'); t2.setAttribute('class', 'tick');
      t2.textContent = fmt(gy, ys);
      svg.appendChild(t2);
    }

    var ax = document.createElementNS(NS, 'line');
    ax.setAttribute('x1', M.l); ax.setAttribute('x2', M.l + pw);
    ax.setAttribute('y1', M.t + ph); ax.setAttribute('y2', M.t + ph);
    ax.setAttribute('class', 'axis');
    svg.appendChild(ax);
    var ay = document.createElementNS(NS, 'line');
    ay.setAttribute('x1', M.l); ay.setAttribute('x2', M.l);
    ay.setAttribute('y1', M.t); ay.setAttribute('y2', M.t + ph);
    ay.setAttribute('class', 'axis');
    svg.appendChild(ay);

    var xl = document.createElementNS(NS, 'text');
    xl.setAttribute('x', M.l + pw / 2); xl.setAttribute('y', H - 8);
    xl.setAttribute('text-anchor', 'middle'); xl.setAttribute('class', 'lbl');
    xl.textContent = spec.xlabel;
    svg.appendChild(xl);
    var yl = document.createElementNS(NS, 'text');
    yl.setAttribute('transform', 'rotate(-90)');
    yl.setAttribute('x', -(M.t + ph / 2)); yl.setAttribute('y', 16);
    yl.setAttribute('text-anchor', 'middle'); yl.setAttribute('class', 'lbl');
    yl.textContent = spec.ylabel;
    svg.appendChild(yl);

    var colors = ['#1f6feb', '#b4531a', '#1a7f4b', '#8a4bb0', '#c02a2a'];
    spec.series.forEach(function (s, si) {
      var d = '', pen = false;
      samples[si].forEach(function (p) {
        if (p.y === null) { pen = false; return; }
        d += (pen ? 'L' : 'M') + X(p.x).toFixed(2) + ' ' + Y(p.y).toFixed(2) + ' ';
        pen = true;
      });
      var path = document.createElementNS(NS, 'path');
      path.setAttribute('d', d);
      path.setAttribute('class', 'series');
      path.setAttribute('stroke', s.color || colors[si % colors.length]);
      if (s.dash) path.setAttribute('stroke-dasharray', s.dash);
      svg.appendChild(path);

    });

    var cross = document.createElementNS(NS, 'line');
    cross.setAttribute('class', 'cross');
    cross.setAttribute('y1', M.t); cross.setAttribute('y2', M.t + ph);
    cross.style.opacity = 0;
    svg.appendChild(cross);
    var dots = spec.series.map(function (s, si) {
      var c = document.createElementNS(NS, 'circle');
      c.setAttribute('r', 4);
      c.setAttribute('class', 'dot');
      c.setAttribute('fill', s.color || colors[si % colors.length]);
      c.style.opacity = 0;
      svg.appendChild(c);
      return c;
    });
    var hit = document.createElementNS(NS, 'rect');
    hit.setAttribute('x', M.l); hit.setAttribute('y', M.t);
    hit.setAttribute('width', pw); hit.setAttribute('height', ph);
    hit.setAttribute('class', 'hit');
    svg.appendChild(hit);

    host.innerHTML = '';
    host.appendChild(svg);

    var legend = document.createElement('div');
    legend.className = 'plot-legend';
    spec.series.forEach(function (s, si) {
      var item = document.createElement('span');
      var sw = document.createElement('i');
      sw.style.background = s.color || colors[si % colors.length];
      item.appendChild(sw);
      item.appendChild(document.createTextNode(s.name));
      legend.appendChild(item);
    });
    host.appendChild(legend);

    var ro = document.createElement('div');
    ro.className = 'readout';
    host.appendChild(ro);

    if (!spec.ydesc) spec.ydesc = spec.ylabel;

    function move(evt) {
      var r = svg.getBoundingClientRect();
      var px = (evt.clientX - r.left) / r.width * W;
      if (px < M.l || px > M.l + pw) { out(); return; }
      var xd = xmin + (px - M.l) / pw * (xmax - xmin);
      cross.setAttribute('x1', px); cross.setAttribute('x2', px);
      cross.style.opacity = 1;
      var lines = [spec.xlabel + ' = ' + xd.toFixed(2)];
      var bestY = null;
      samples.forEach(function (pts, si) {
        var best = null, bd = 1e9;
        pts.forEach(function (p) { if (p.y === null) return; var dd = Math.abs(p.x - xd); if (dd < bd) { bd = dd; best = p; } });
        if (!best) return;
        dots[si].setAttribute('cx', X(best.x));
        dots[si].setAttribute('cy', Y(best.y));
        dots[si].style.opacity = 1;
        lines.push(spec.series[si].name + ' = ' + best.y.toFixed(3));
        if (bestY === null || Y(best.y) < bestY) bestY = Y(best.y);
      });
      ro.textContent = lines.join('  ·  ');
      ro.classList.add('on');
      ro.style.left = Math.min(86, Math.max(14, px / W * 100)) + '%';
      ro.style.top = ((bestY === null ? M.t : bestY) / H * 100) + '%';
    }
    function out() {
      cross.style.opacity = 0;
      dots.forEach(function (d) { d.style.opacity = 0; });
      ro.classList.remove('on');
    }
    host.addEventListener('pointermove', move);
    host.addEventListener('pointerleave', out);
    host.addEventListener('touchmove', function (e) {
      if (e.touches[0]) { move(e.touches[0]); e.preventDefault(); }
    }, { passive: false });
    host.addEventListener('touchend', out);
  }

  function initPlots() {
    [].slice.call(document.querySelectorAll('.plot[data-plot]')).forEach(drawPlot);
  }

  function typeset() {
    if (window.MathJax && MathJax.typesetPromise) {
      MathJax.typesetPromise().then(initPlots).catch(function (e) { console.warn(e); initPlots(); });
    } else {
      setTimeout(typeset, 120);
    }
  }
  typeset();
})();
