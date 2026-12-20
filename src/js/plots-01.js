window.PLOTS = window.PLOTS || {};

(function () {
  // 单机 GFL 的临界切除角：(1-15) 的二分求解，参数 U=E=Pm=1
  function dcc(SCR) {
    var X = 1 / SCR;
    var K = 1.5 / X;
    if (K <= 1) return null;
    var d0 = Math.asin(Math.min(1, X / 1.5));
    var f = function (dc) { return (dc - d0) - (K * Math.cos(dc) - (Math.PI / 2 - dc)); };
    var lo = d0, hi = Math.PI / 2;
    if (f(hi) < 0) return null;
    for (var i = 0; i < 80; i++) {
      var m = (lo + hi) / 2;
      if (f(m) <= 0) lo = m; else hi = m;
    }
    return (lo + hi) / 2 * 180 / Math.PI;
  }
  window.__gfl_dcc = dcc;

  Object.assign(window.PLOTS, {
    gfl_dcc: {
      xlabel: '短路比 SCR',
      ylabel: '临界切除角 δcc (°)',
      xmin: 1.2, xmax: 6, ymin: 40, ymax: 95,
      series: [{ name: 'δcc（U=E=Pm=1）', color: '#1f6feb', fn: function (x) { var v = dcc(x); return v === null ? NaN : v; } }]
    },

    gfl_tcr_h: {
      xlabel: '等效惯量 H (s)',
      ylabel: '临界切除时间 tcr (ms)',
      xmin: 1, xmax: 10, ymin: 0, ymax: 420,
      series: [
        {
          name: 'SCR = 2（δcc=65.8°）', color: '#b4531a',
          fn: function (H) {
            var d0 = Math.asin(0.5 / 1.5), dc = 65.8 * Math.PI / 180;
            return Math.sqrt(4 * H * (dc - d0) / (2 * Math.PI * 50)) * 1000;
          }
        },
        {
          name: 'SCR = 5（δcc=79.0°）', color: '#1f6feb',
          fn: function (H) {
            var d0 = Math.asin(0.2 / 1.5), dc = 79.0 * Math.PI / 180;
            return Math.sqrt(4 * H * (dc - d0) / (2 * Math.PI * 50)) * 1000;
          }
        }
      ]
    },

    gfl_basin: {
      xlabel: '误差角 γ (°)',
      ylabel: 'γ̇ / √(kᵢU)（归一化）',
      xmin: -90, xmax: 90, ymin: -1.8, ymax: 1.8,
      series: [
        { name: '上边界 +√(2cosγ)', color: '#1f6feb', fn: function (x) { var c = Math.cos(x * Math.PI / 180); return c < 0 ? NaN : Math.sqrt(2 * c); } },
        { name: '下边界 −√(2cosγ)', color: '#b4531a', fn: function (x) { var c = Math.cos(x * Math.PI / 180); return c < 0 ? NaN : -Math.sqrt(2 * c); } }
      ]
    }
  });
})();
