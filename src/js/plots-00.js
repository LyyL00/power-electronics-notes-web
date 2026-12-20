window.PLOTS = window.PLOTS || {};
Object.assign(window.PLOTS, {
  scr_p: {
    xlabel: '功角 δ (°)',
    ylabel: '电磁功率 P (p.u.)',
    xmin: 0, xmax: 180, ymin: 0, ymax: 3.3,
    series: [
      { name: 'SCR = 1（极弱网）', color: '#c02a2a', fn: x => Math.sin(x * Math.PI / 180) * 1.0 },
      { name: 'SCR = 2（弱网）', color: '#b4531a', fn: x => Math.sin(x * Math.PI / 180) * 2.0 },
      { name: 'SCR = 3（较强）', color: '#1f6feb', fn: x => Math.sin(x * Math.PI / 180) * 3.0 }
    ]
  }
});
