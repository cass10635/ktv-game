// 預覽用：網址加 audit=1，3 秒後檢查畫面上每段文字和背景的對比度，結果寫在 <body data-audit="…">（用 --dump-dom 讀）
// 背景往上找到不透明為止（半透明一層層疊上去）；漸層取每個色標跟文字比，取最差的。漸層文字（color: transparent）跳過。
(function(){
  if (new URLSearchParams(location.search).get('audit') !== '1') return;
  const parse = s => {
    let m = s.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)/);
    if (m) return [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4]];
    m = s.match(/color\(srgb ([\d.e-]+) ([\d.e-]+) ([\d.e-]+)(?: \/ ([\d.]+))?\)/);
    if (m) return [m[1] * 255, m[2] * 255, m[3] * 255, m[4] === undefined ? 1 : +m[4]];
    return null;
  };
  const stops = s => (s.match(/rgba?\([^)]*\)|color\(srgb[^)]*\)/g) || []).map(parse).filter(Boolean);
  const over = (top, bot) => { const a = top[3]; return [0, 1, 2].map(i => top[i] * a + bot[i] * (1 - a)).concat(1); };
  const lum = c => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }; return .2126 * f(c[0]) + .7152 * f(c[1]) + .0722 * f(c[2]); };
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  // 回傳可能的背景色（漸層會有好幾個）
  const bgOf = el => {
    let layers = [];
    for (let e = el; e; e = e.parentElement) {
      const cs = getComputedStyle(e);
      if (/gradient/.test(cs.backgroundImage)) {
        const ss = stops(cs.backgroundImage).filter(c => c[3] > .3);
        if (ss.length) return ss.map(s => layers.reduceRight((acc, l) => over(l, acc), s[3] < 1 ? over(s, [255, 255, 255, 1]) : s));
      }
      const c = parse(cs.backgroundColor);
      if (c && c[3] > 0) { if (c[3] >= .99) return [layers.reduceRight((acc, l) => over(l, acc), c)]; layers.push(c); }
    }
    return [layers.reduceRight((acc, l) => over(l, acc), [255, 255, 255, 1])];
  };
  setTimeout(() => {
    const bad = [];
    // 卡片彈窗開著時只看彈窗（後面的畫面被遮住了）
    const cv = [...document.querySelectorAll('.card-view-content')].find(e => e.getBoundingClientRect().width > 0);
    const root = cv || document.body;
    root.querySelectorAll('*').forEach(el => {
      if (el.closest('.fx-layer, script, style')) return;
      const own = [...el.childNodes].filter(n => n.nodeType === 3 && n.textContent.trim()).map(n => n.textContent.trim()).join(' ');
      if (!own) return;
      const r = el.getBoundingClientRect(); if (r.width < 1 || r.height < 1) return;
      const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || +cs.opacity === 0) return;
      if (/transparent|rgba\(0, 0, 0, 0\)/.test(cs.webkitTextFillColor) && cs.webkitTextFillColor !== cs.color) return;
      const fg = parse(cs.webkitTextFillColor || cs.color); if (!fg || fg[3] === 0) return;
      const size = parseFloat(cs.fontSize), big = size >= 24 || (size >= 18.6 && +cs.fontWeight >= 700);
      const need = big ? 3 : 4.5;
      const bgs = bgOf(el);
      const worst = Math.min(...bgs.map(b => ratio(fg[3] < 1 ? over(fg, b) : fg, b)));
      if (worst < need) bad.push(`${worst.toFixed(2)}<${need} 「${own.slice(0, 18)}」 ${el.className || el.id || el.tagName}`);
    });
    document.body.setAttribute('data-audit', bad.join(' | ') || 'OK');
  }, 3000);
})();
