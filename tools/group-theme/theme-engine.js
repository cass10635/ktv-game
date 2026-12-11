// 團體專屬風格引擎：?theme=<團名>（測試用）
// 每團設定在 themes-data.js 的 GROUP_THEMES：{ base, c1, c2, font, fan, tagline, motif, fx, fxAnim, fxN, fxSize }
(function(){
  const name = new URLSearchParams(location.search).get('gt');
  const t = name && window.GROUP_THEMES && GROUP_THEMES[name]; if (!t) return;
  const hex = h => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
  const lum = h => { const [r, g, b] = hex(h); return 0.299 * r + 0.587 * g + 0.114 * b; };
  const ink = h => lum(h) > 160 ? '#2b2b2b' : '#ffffff';
  const deep = h => { const [r, g, b] = hex(h), k = lum(h) > 160 ? 0.55 : 0.75; return `rgb(${r*k|0},${g*k|0},${b*k|0})`; };
  const svgUrl = s => `url("data:image/svg+xml,${encodeURIComponent(s)}")`;
  const b = document.body, st = b.style;
  // g-<代號>：每團專屬 CSS 用（團名轉小寫、英數以外換成 -），規則見 DESIGN-BRIEF.md
  const gid = 'g-' + name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  b.classList.add('th', 'b-' + t.base, 'fx-' + (t.fxAnim || 'drift'), gid);
  st.setProperty('--c1', t.c1); st.setProperty('--c2', t.c2);
  st.setProperty('--c1-ink', t.c1ink || ink(t.c1)); st.setProperty('--c2-ink', t.c2ink || ink(t.c2));
  st.setProperty('--c1-deep', deep(t.c1)); st.setProperty('--c2-deep', deep(t.c2));
  st.setProperty('--nf', `'${t.font}'`);
  if (t.hl) st.setProperty('--hl', t.hl);  // 跟底色對比夠的強調色（pack43/convert.py 算的）
  if (t.c1s) st.setProperty('--c1s', t.c1s);  // 放字用的主色（對比不夠時調過）
  if (t.bg) { st.setProperty('--bgc', t.bg); b.classList.add(t.light ? 'bg-light' : 'bg-dark'); }  // 底色（漸層取第一個顏色）、深淺
  if (t.motif) st.setProperty('--motif', svgUrl(ICONS[t.motif](t, true)));
  // 字型：團名用的 Google Font（加上版型需要的中文字型）
  const fams = [t.font.replace(/ /g, '+') + (t.fw ? ':wght@' + t.fw : ''), 'Noto+Sans+TC:wght@400;700;900'];
  if (t.logoFont && new URLSearchParams(location.search).get('logo') === '1') fams.push(t.logoFont.replace(/ /g, '+') + ':ital,wght@0,400;0,700;1,700');
  if (t.base === 'sticker') fams.push('LXGW+WenKai+TC:wght@400;700');
  if (t.base === 'retro') fams.push('Noto+Serif+TC:wght@400;700');
  const lf = document.createElement('link'); lf.rel = 'stylesheet';
  lf.href = 'https://fonts.googleapis.com/css2?' + fams.map(f => 'family=' + f).join('&') + '&display=swap';
  document.head.appendChild(lf);
  // 樣式表：預設只有 themes.css；風格包（pack43）會在 config.js 加上自己的
  (window.GROUP_THEME_CSS || ['themes.css']).forEach(f => { const lc = document.createElement('link'); lc.rel = 'stylesheet'; lc.href = f + '?' + Date.now(); document.head.appendChild(lc); });
  // 飄動的小圖案（固定亂數）
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const layer = document.createElement('div'); layer.className = 'fx-layer';
  const [s0, s1] = t.fxSize || [16, 30];
  for (let i = 0; i < (t.fxN || 12); i++) {
    const d = document.createElement('div'); d.className = 'fx'; const sz = s0 + rnd() * (s1 - s0);
    Object.assign(d.style, { width: sz + 'px', height: sz + 'px', left: (rnd() * 96) + '%', top: (rnd() * 96) + '%',
      backgroundImage: svgUrl(ICONS[t.fx](t, false)), animationDelay: (-rnd() * 12) + 's' });
    layer.appendChild(d);
  }
  b.prepend(layer);
  // 專屬橫幅
  const home = document.getElementById('page-home');
  const ban = document.createElement('div'); ban.className = 'sb';
  ban.innerHTML = '<div class="sb-label"></div><div class="sb-name"></div><div class="sb-faces"></div>';
  ban.querySelector('.sb-label').textContent = t.tagline;
  ban.querySelector('.sb-name').textContent = t.display || (window.groupLabel ? groupLabel(name) : name);
  const nm = t.display || (window.groupLabel ? groupLabel(name) : name), wide = /Syncopate|Orbitron|Rubik Mono|Unbounded|Bungee|Major Mono|Audiowide|Dela|Russo/.test(t.font);
  const len = nm.length * (wide ? 1.4 : 1); ban.querySelector('.sb-name').style.fontSize = (len > 16 ? 26 : len > 11 ? 32 : len > 7 ? 38 : 46) + 'px';
  if (t.fw) ban.querySelector('.sb-name').style.fontWeight = t.fw;
  // 團名字樣（SVG）：網址加 logo=1 才用，沒有字樣的團照舊顯示文字
  const logo = new URLSearchParams(location.search).get('logo') === '1' && window.GROUP_LOGOS && GROUP_LOGOS[name];
  if (logo) { b.classList.add('after-mode'); ban.querySelector('.sb-name').innerHTML = logo.replace(/\{\{c1\}\}/g, t.c1).replace(/\{\{c2\}\}/g, t.c2); }  // 字樣裡的 {{c1}}／{{c2}} 換成那團的主色、副色
  GIRL_GROUPS[name].slice(0, 12).forEach(m => { const i = document.createElement('img'); i.src = getCardThumb(name, m); ban.querySelector('.sb-faces').appendChild(i); });
  home.insertBefore(ban, home.firstChild);
  // 團名一行放不下就縮小（字型載入後再量一次）
  // 字樣 SVG 依實際畫出來的範圍重設 viewBox，置中、不留大片空白
  const fitLogo = () => ban.querySelectorAll('.sb-name svg').forEach(svg => { try { const bb = svg.getBBox(); if (bb.width > 0) {
    const px = Math.max(4, bb.width * .04), py = Math.max(4, bb.height * .1);
    svg.setAttribute('viewBox', `${bb.x - px} ${bb.y - py} ${bb.width + px * 2} ${bb.height + py * 2}`); svg.setAttribute('preserveAspectRatio', 'xMidYMid meet'); } } catch (e) {} });
  if (logo) requestAnimationFrame(fitLogo);
  const fit = () => { if (logo) return; const el = ban.querySelector('.sb-name'); let fs = parseFloat(el.style.fontSize);
    while (el.scrollWidth > el.clientWidth && fs > 16) el.style.fontSize = (fs -= 2) + 'px'; };
  document.fonts.ready.then(fit); setTimeout(fit, 1500); setTimeout(fit, 4000);
  setInterval(() => { const n = document.getElementById('display-name'); if (n && n.textContent && !n.querySelector('.fan-badge')) { const s = document.createElement('span'); s.className = 'fan-badge'; s.textContent = t.fan; n.appendChild(s); } }, 200);
})();
