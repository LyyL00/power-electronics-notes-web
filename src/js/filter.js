/* 06 文献表：主题 / 年份 / 状态 / 关键词 四维筛选 */
(function () {
  'use strict';
  var table = document.getElementById('lit-table');
  if (!table) return;
  var rows = [].slice.call(table.querySelectorAll('tbody tr'));
  var q = document.getElementById('lit-q');
  var count = document.getElementById('lit-count');
  var state = { topic: 'all', year: 'all', status: 'all' };

  function apply() {
    var kw = (q && q.value || '').trim().toLowerCase();
    var shown = 0;
    rows.forEach(function (tr) {
      var topics = (tr.getAttribute('data-topic') || '').split(/\s+/);
      var okTopic = state.topic === 'all' || topics.indexOf(state.topic) >= 0;
      var yv = parseInt(tr.getAttribute('data-year'), 10);
      var okYear = state.year === 'all'
        || (state.year === 'pre' ? yv <= 2020 : tr.getAttribute('data-year') === state.year);
      var okStatus = state.status === 'all' || tr.getAttribute('data-status') === state.status;
      var okKw = !kw || tr.textContent.toLowerCase().indexOf(kw) >= 0;
      var show = okTopic && okYear && okStatus && okKw;
      tr.classList.toggle('off', !show);
      if (show) shown++;
    });
    if (count) count.textContent = shown;
  }

  document.addEventListener('click', function (e) {
    var btn = e.target.closest ? e.target.closest('.chip[data-f]') : null;
    if (!btn) return;
    var group = btn.getAttribute('data-f');
    var val = btn.getAttribute('data-v');
    state[group] = val;
    [].slice.call(document.querySelectorAll('.chip[data-f="' + group + '"]')).forEach(function (b) {
      b.classList.toggle('on', b === btn);
    });
    apply();
  });

  if (q) q.addEventListener('input', apply);
  apply();
})();
