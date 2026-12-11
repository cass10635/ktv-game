// 團體專屬風格引擎：GroupTheme.apply(團名) 換上、GroupTheme.clear() 換回預設風格
// 每團設定在 themes-data.js 的 GROUP_THEMES：{ base, c1, c2, font, fan, tagline, motif, fx, fxAnim, fxN, fxSize, hl, c1s, bg, light… }
// 樣式表清單在 window.GROUP_THEME_CSS（第一次換上時才載入），團名字樣在 window.GROUP_LOGOS
window.GroupTheme = (function(){
  const hex = h => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
  const lum = h => { const [r, g, b] = hex(h); return 0.299 * r + 0.587 * g + 0.114 * b; };
  const ink = h => lum(h) > 160 ? '#2b2b2b' : '#ffffff';
  const deep = h => { const [r, g, b] = hex(h), k = lum(h) > 160 ? 0.55 : 0.75; return `rgb(${r*k|0},${g*k|0},${b*k|0})`; };
  const svgUrl = s => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
  const PROPS = ['--c1', '--c2', '--c1-ink', '--c2-ink', '--c1-deep', '--c2-deep', '--nf', '--hl', '--c1s', '--bgc', '--motif'];
  const CLASS_RE = /^(th|b-.+|fx-.+|g-.+|bg-light|bg-dark|after-mode)$/;
  let current = null, cssLoaded = false, timers = [];
  // 風格加進頁面的東西都標 data-gt，換掉時一起移除
  const mark = el => { el.setAttribute('data-gt', ''); return el; };

  function loadCss() {
    if (cssLoaded) return; cssLoaded = true;
    (window.GROUP_THEME_CSS || ['themes.css']).forEach(f => {
      const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = f; document.head.appendChild(l); });
  }

  function clear() {
    const b = document.body;
    [...b.classList].filter(c => CLASS_RE.test(c)).forEach(c => b.classList.remove(c));
    PROPS.forEach(p => b.style.removeProperty(p));
    document.querySelectorAll('[data-gt]').forEach(el => el.remove());
    document.querySelectorAll('.fan-badge').forEach(el => el.remove());
    timers.forEach(clearInterval); timers = [];
    if (window.UIIcons) UIIcons.off();
    current = null;
  }

  // opt.logo：橫幅用團名字樣（預設開；沒有字樣的團照舊顯示文字）
  function apply(name, opt) {
    const t = window.GROUP_THEMES && GROUP_THEMES[name];
    clear();
    if (!t || typeof GIRL_GROUPS === 'undefined' || !GIRL_GROUPS[name]) return false;  // GIRL_GROUPS 是遊戲的 const，不在 window 上
    opt = opt || {};
    loadCss();
    const b = document.body, st = b.style;
    // g-<代號>：每團專屬 CSS 用（團名轉小寫、英數以外換成 -）
    const gid = 'g-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    b.classList.add('th', 'b-' + t.base, 'fx-' + (t.fxAnim || 'drift'), gid);
    st.setProperty('--c1', t.c1); st.setProperty('--c2', t.c2);
    st.setProperty('--c1-ink', t.c1ink || ink(t.c1)); st.setProperty('--c2-ink', t.c2ink || ink(t.c2));
    st.setProperty('--c1-deep', deep(t.c1)); st.setProperty('--c2-deep', deep(t.c2));
    st.setProperty('--nf', `'${t.font}'`);
    if (t.hl) st.setProperty('--hl', t.hl);    // 跟底色對比夠的強調色
    if (t.c1s) st.setProperty('--c1s', t.c1s); // 放字用的主色（對比不夠時調過）
    if (t.bg) { st.setProperty('--bgc', t.bg); b.classList.add(t.light ? 'bg-light' : 'bg-dark'); }
    if (t.motif && window.ICONS) st.setProperty('--motif', svgUrl(ICONS[t.motif](t, true)));
    const logo = opt.logo !== false && window.GROUP_LOGOS && GROUP_LOGOS[name];
    // 字型：團名用的 Google Font（加上版型需要的中文字型）
    const fams = [t.font.replace(/ /g, '+') + (t.fw ? ':wght@' + t.fw : ''), 'Noto+Sans+TC:wght@400;700;900'];
    if (t.logoFont && logo) fams.push(t.logoFont.replace(/ /g, '+') + ':ital,wght@0,400;0,700;1,700');
    if (t.base === 'sticker') fams.push('LXGW+WenKai+TC:wght@400;700');
    if (t.base === 'retro') fams.push('Noto+Serif+TC:wght@400;700');
    const lf = mark(document.createElement('link')); lf.rel = 'stylesheet';
    lf.href = 'https://fonts.googleapis.com/css2?' + fams.map(f => 'family=' + f).join('&') + '&display=swap';
    document.head.appendChild(lf);
    // 飄動的小圖案（固定亂數）
    if (t.fx && window.ICONS) {
      let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      const layer = mark(document.createElement('div')); layer.className = 'fx-layer';
      const [s0, s1] = t.fxSize || [16, 30];
      for (let i = 0; i < (t.fxN || 12); i++) {
        const d = document.createElement('div'); d.className = 'fx'; const sz = s0 + rnd() * (s1 - s0);
        Object.assign(d.style, { width: sz + 'px', height: sz + 'px', left: (rnd() * 96) + '%', top: (rnd() * 96) + '%',
          backgroundImage: svgUrl(ICONS[t.fx](t, false)), animationDelay: (-rnd() * 12) + 's' });
        layer.appendChild(d);
      }
      b.prepend(layer);
    }
    // 主畫面上方的專屬橫幅
    const home = document.getElementById('page-home');
    const ban = mark(document.createElement('div')); ban.className = 'sb';
    ban.innerHTML = '<div class="sb-label"></div><div class="sb-name"></div><div class="sb-faces"></div>';
    const label = window.groupLabel ? groupLabel(name) : name, nm = t.display || label;
    ban.querySelector('.sb-label').textContent = t.tagline || '';
    const nameEl = ban.querySelector('.sb-name');
    nameEl.textContent = nm;
    const wide = /Syncopate|Orbitron|Rubik Mono|Unbounded|Bungee|Major Mono|Audiowide|Dela|Russo/.test(t.font);
    const len = nm.length * (wide ? 1.4 : 1);
    nameEl.style.fontSize = (len > 16 ? 26 : len > 11 ? 32 : len > 7 ? 38 : 46) + 'px';
    if (t.fw) nameEl.style.fontWeight = t.fw;
    if (logo) { b.classList.add('after-mode'); nameEl.innerHTML = logo.replace(/\{\{c1\}\}/g, t.c1).replace(/\{\{c2\}\}/g, t.c2); }
    GIRL_GROUPS[name].slice(0, 12).forEach(m => { const i = document.createElement('img'); i.src = getCardThumb(name, m); i.alt = ''; ban.querySelector('.sb-faces').appendChild(i); });
    if (home) home.insertBefore(ban, home.firstChild);
    // 字樣 SVG 依實際畫出來的範圍重設 viewBox，置中、不留大片空白（橫幅要看得到才量得出來）
    const fitLogo = () => ban.querySelectorAll('.sb-name svg').forEach(svg => { try { const bb = svg.getBBox(); if (bb.width > 0) {
      const px = Math.max(4, bb.width * .04), py = Math.max(4, bb.height * .1);
      svg.setAttribute('viewBox', `${bb.x - px} ${bb.y - py} ${bb.width + px * 2} ${bb.height + py * 2}`); svg.setAttribute('preserveAspectRatio', 'xMidYMid meet'); svg.dataset.fit = 1; } } catch (e) {} });
    // 團名一行放不下就縮小（字型載入後再量一次）
    const fit = () => { if (logo) return; let fs = parseFloat(nameEl.style.fontSize);
      while (nameEl.scrollWidth > nameEl.clientWidth && fs > 16) nameEl.style.fontSize = (fs -= 2) + 'px'; };
    if (document.fonts) document.fonts.ready.then(fit);
    // 粉絲稱號接在暱稱後面；暱稱、橫幅會被遊戲重畫，所以定時補上
    timers.push(setInterval(() => {
      const n = document.getElementById('display-name');
      if (t.fan && n && n.textContent && !n.querySelector('.fan-badge')) { const s = document.createElement('span'); s.className = 'fan-badge'; s.textContent = t.fan; n.appendChild(s); }
      if (logo && ban.offsetParent && !ban.querySelector('svg[data-fit]')) fitLogo();
      if (!logo && ban.offsetParent && nameEl.scrollWidth > nameEl.clientWidth) fit();
    }, 300));
    if (window.UIIcons) UIIcons.on();
    current = name;
    return true;
  }

  return { apply, clear, get current() { return current; } };
})();
