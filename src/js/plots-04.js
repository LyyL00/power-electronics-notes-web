window.PLOTS = window.PLOTS || {};

(function () {
  // 04 块算例：E=1, Pm=0.6, H=4, K=3（X=0.5），δ0=11.5°
  var K = 3.0, PM = 0.6;

  Object.assign(window.PLOTS, {
    // 两机无损耗：S=K cosδ [[1,-1],[-1,1]]，λ2 = 2K cosδ（K=1.5E1E2B）
    mm_lambda2: {
      xlabel: '运行角 δ0 (°)',
      ylabel: 'λ2(S) (pu)',
      xmin: 0, xmax: 90, ymin: 0, ymax: 7,
      series: [
        {
          name: 'X=0.5（SCR=2）', color: '#1f6feb',
          fn: function (x) { return 3 * 2 * Math.cos(x * Math.PI / 180); }
        },
        {
          name: 'X=1.0（SCR=1）', color: '#b4531a',
          fn: function (x) { return 3 * 1 * Math.cos(x * Math.PI / 180); }
        }
      ]
    },

    // tcr 与单机估计之比 = sqrt(M1/(M1+M2)) = sqrt(1/(1+r))，r=H2/H1
    mm_ratio: {
      xlabel: '惯量比 H2/H1',
      ylabel: 'tcr / tcr(单机)',
      xmin: 0, xmax: 10, ymin: 0, ymax: 1.05,
      series: [
        {
          name: '√(1/(1+H2/H1))', color: '#1f6feb',
          fn: function (r) { return Math.sqrt(1 / (1 + r)); }
        },
        { name: '0.707（两机相同）', color: '#6b7280', dash: '6 4', fn: function () { return Math.SQRT1_2; } }
      ]
    },

    // 相位跳变后 Pe=3 sin(17°+Δθ)
    mm_jump: {
      xlabel: '相位跳变 Δθ (°)',
      ylabel: '电磁功率 Pe (pu)',
      xmin: -60, xmax: 60, ymin: -3.2, ymax: 3.2,
      series: [
        {
          name: 'Pe(0+) = 3·sin(17°+Δθ)', color: '#1f6feb',
          fn: function (x) { return K * Math.sin((17 + x) * Math.PI / 180); }
        },
        { name: '跳变前 Pe=0.88', color: '#6b7280', dash: '6 4', fn: function () { return K * Math.sin(17 * Math.PI / 180); } },
        { name: 'Pm=0.6', color: '#b4531a', dash: '2 4', fn: function () { return PM; } }
      ]
    }
  });
})();
