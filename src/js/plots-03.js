window.PLOTS = window.PLOTS || {};

(function () {
  // 03 块算例：Pref=0.7, Pe-=0.1, Pe+=2.2 sinδ, δ0=0.324 rad, δu=2.818 rad
  var D0 = 0.324, DU = Math.PI - D0, PRE = 0.7, PF = 0.1, KP = 2.2;

  function aacc(deg) {
    var d = deg * Math.PI / 180;
    if (d <= D0) return 0;
    return (PRE - PF) * (d - D0);
  }
  function adec(deg) {
    var d = deg * Math.PI / 180;
    if (d >= DU) return 0;
    return (-KP * Math.cos(DU) - PRE * DU) - (-KP * Math.cos(d) - PRE * d);
  }
  window.__mix_adec = adec;
  window.__mix_aacc = aacc;

  Object.assign(window.PLOTS, {
    mix_area: {
      xlabel: '切除角 δc (°)',
      ylabel: '面积 (pu·rad)',
      xmin: 0, xmax: 180, ymin: 0, ymax: 2.5,
      series: [
        { name: '加速面积 Aacc', color: '#b4531a', fn: function (x) { return aacc(x); } },
        { name: '减速面积 Adec', color: '#1f6feb', fn: function (x) { return adec(x); } }
      ]
    },

    mix_tc_h: {
      xlabel: '惯量常数 H (s)',
      ylabel: '临界切除时间 tcr (ms)',
      xmin: 1, xmax: 10, ymin: 0, ymax: 600,
      series: [
        { name: 'tcr = 306·√(H/3)', color: '#1f6feb', fn: function (h) { return 306 * Math.sqrt(h / 3); } }
      ]
    },

    // 边界层时间 t_bl≈3τf/(2π) 占临界切除时间的比例
    mix_bl: {
      xlabel: 'PLL 时间常数 τf (ms)',
      ylabel: '边界层占比 tbl/tcr (%)',
      xmin: 5, xmax: 200, ymin: 0, ymax: 35,
      series: [
        {
          name: 'tcr=306 ms', color: '#1f6feb',
          fn: function (x) { return 3 * x / (2 * Math.PI) / 306 * 100; }
        },
        {
          name: 'tcr=150 ms（快切除）', color: '#b4531a',
          fn: function (x) { return 3 * x / (2 * Math.PI) / 150 * 100; }
        },
        { name: '10% 门槛', color: '#6b7280', dash: '6 4', fn: function () { return 10; } }
      ]
    }
  });
})();
