window.PLOTS = window.PLOTS || {};

(function () {
  // 02 块算例参数（与讲义 4 节一致）：X=0.5, Pm=0.8, Imax=1.2, H=3 s
  var X = 0.5, PM = 0.8, IMAX = 1.2, H0 = 3.0;
  var tcr0 = { 0.10: 266.6, 0.20: 299.0 };   // 讲义数值，H=3 s 基准

  // 限流削顶后的功角曲线：P = min(K_f sinδ, U_f·I_max)，K_f = k/X
  function pcl(k, deg) {
    var d = deg * Math.PI / 180;
    return Math.min(k / X * Math.sin(d), k * IMAX);
  }

  Object.assign(window.PLOTS, {
    gfm_pdelta: {
      xlabel: '功角 δ (°)',
      ylabel: '电磁功率 (pu)',
      xmin: 0, xmax: 180, ymin: 0, ymax: 2.1,
      series: [
        { name: 'k=0.10', color: '#b4531a', fn: function (x) { return pcl(0.10, x); } },
        { name: 'k=0.20', color: '#c98a2e', fn: function (x) { return pcl(0.20, x); } },
        { name: 'k=0.50', color: '#2f8f6b', fn: function (x) { return pcl(0.50, x); } },
        { name: 'k=1.00', color: '#1f6feb', fn: function (x) { return pcl(1.00, x); } },
        { name: 'Pm=0.8（指令）', color: '#6b7280', dash: '6 4', fn: function () { return PM; } }
      ]
    },

    gfm_tcr_h: {
      xlabel: '惯量常数 H (s)',
      ylabel: '临界切除时间 tcr (ms)',
      xmin: 1, xmax: 10, ymin: 0, ymax: 560,
      series: [
        { name: 'k=0.10（无平衡点）', color: '#b4531a', fn: function (h) { return tcr0[0.10] * Math.sqrt(h / H0); } },
        { name: 'k=0.20（无平衡点）', color: '#1f6feb', fn: function (h) { return tcr0[0.20] * Math.sqrt(h / H0); } }
      ]
    },

    gfm_ex: {
      xlabel: '电抗 X (pu)',
      ylabel: '退出边界 δex (°)',
      xmin: 0.05, xmax: 1.6, ymin: 0, ymax: 180,
      series: [
        {
          name: 'Imax=1.2', color: '#b4531a',
          fn: function (x) {
            var v = IMAX * x;
            if (v > 2) return NaN;
            return Math.acos(1 - v * v / 2) * 180 / Math.PI;
          }
        },
        {
          name: 'Imax=1.5', color: '#1f6feb',
          fn: function (x) {
            var v = 1.5 * x;
            if (v > 2) return NaN;
            return Math.acos(1 - v * v / 2) * 180 / Math.PI;
          }
        }
      ]
    }
  });
})();
