// 樣品：?sample=aespa|blackpink|twice|mamamoo
(function(){
  const S = {
    aespa: { group:'aespa', fan:'MY', label:'MY · 專屬風格',
      fx:"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20'><path d='M10 0 L12 8 L20 10 L12 12 L10 20 L8 12 L0 10 L8 8 Z' fill='#ffffff'/></svg>", fxN:28, fxSize:[6,16] },
    blackpink: { group:'BLACKPINK', fan:'BLINK', label:'BLINK ONLY',
      motif:"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'><path d='M32 44 C20 36 14 30 14 23 C14 18 18 15 22 15 C26 15 29 17 32 21 C35 17 38 15 42 15 C46 15 50 18 50 23 C50 30 44 36 32 44 Z' fill='none' stroke='#f7a7bb' stroke-opacity='.12' stroke-width='2'/></svg>",
      fx:"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 18'><path d='M10 17 C4 13 0 10 0 5.5 C0 2.5 2.3 0.5 5 0.5 C7 0.5 8.8 1.6 10 3.4 C11.2 1.6 13 0.5 15 0.5 C17.7 0.5 20 2.5 20 5.5 C20 10 16 13 10 17 Z' fill='#f7a7bb'/></svg>", fxN:10, fxSize:[8,14] },
    twice: { group:'TWICE', fan:'ONCE', label:'ONCE 的糖果罐',
      motif:"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 80 80'><g transform='rotate(-20 40 40)' opacity='.35'><path d='M22 40 L12 32 L12 48 Z M58 40 L68 32 L68 48 Z' fill='#ffb3cf'/><ellipse cx='40' cy='40' rx='18' ry='12' fill='#ffd0b0'/><path d='M30 31 Q40 40 30 49 M40 28 Q50 40 40 52' stroke='#ff8fbf' stroke-width='3' fill='none'/></g></svg>",
      fx:"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 18'><path d='M10 17 C4 13 0 10 0 5.5 C0 2.5 2.3 0.5 5 0.5 C7 0.5 8.8 1.6 10 3.4 C11.2 1.6 13 0.5 15 0.5 C17.7 0.5 20 2.5 20 5.5 C20 10 16 13 10 17 Z' fill='#ff5fa2'/></svg>", fxN:14, fxSize:[10,22] },
    mamamoo: { group:'MAMAMOO', fan:'MOOMOO', label:'무무 MOOMOO 的蘿蔔田',
      motif:"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 90 90'><g transform='rotate(15 45 45)' opacity='.28'><path d='M45 30 C52 30 56 36 54 46 C52 58 48 66 45 70 C42 66 38 58 36 46 C34 36 38 30 45 30 Z' fill='#ffffff' stroke='#3b3a2a' stroke-width='2'/><path d='M45 31 C40 22 34 20 30 22 C34 26 38 28 44 31 M45 31 C46 20 50 15 54 15 C53 21 50 26 46 31 M45 31 C52 24 58 24 61 27 C56 30 51 31 46 32' fill='#6bbf59' stroke='#3b3a2a' stroke-width='1.5'/></g></svg>",
      fx:"<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 50'><path d='M20 16 C27 16 31 22 29 31 C27 41 23 47 20 50 C17 47 13 41 11 31 C9 22 13 16 20 16 Z' fill='#ffffff' stroke='#3b3a2a' stroke-width='2'/><path d='M20 17 C15 8 9 6 5 8 C9 12 13 14 19 17 M20 17 C21 6 25 1 29 1 C28 7 25 12 21 17 M20 17 C27 10 33 10 36 13 C31 16 26 17 21 18' fill='#6bbf59' stroke='#3b3a2a' stroke-width='1.5'/></svg>", fxN:9, fxSize:[16,28] },
  };
  const key = new URLSearchParams(location.search).get('sample');
  const s = S[key]; if (!s) return;
  const url = svg => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'samples.css?' + Date.now(); document.head.appendChild(css);
  document.body.classList.add('th', 'th-' + key);
  if (s.motif) document.body.style.setProperty('--motif', url(s.motif));
  // 飄動的小圖案（固定的亂數，每次一樣）
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const layer = document.createElement('div'); layer.className = 'fx-layer';
  for (let i = 0; i < s.fxN; i++) {
    const d = document.createElement('div'); d.className = 'fx';
    const sz = s.fxSize[0] + rnd() * (s.fxSize[1] - s.fxSize[0]);
    Object.assign(d.style, { width: sz + 'px', height: sz + 'px', left: (rnd() * 100) + '%', top: (rnd() * 100) + '%', backgroundImage: url(s.fx), animationDelay: (-rnd() * 12) + 's' });
    layer.appendChild(d);
  }
  document.body.prepend(layer);
  // 專屬橫幅
  const home = document.getElementById('page-home');
  const b = document.createElement('div'); b.className = 'sb';
  b.innerHTML = '<div class="sb-label"></div><div class="sb-name"></div><div class="sb-faces"></div>';
  b.querySelector('.sb-label').textContent = s.label;
  b.querySelector('.sb-name').textContent = s.group;
  GIRL_GROUPS[s.group].forEach(m => { const i = document.createElement('img'); i.src = getCardThumb(s.group, m); b.querySelector('.sb-faces').appendChild(i); });
  home.insertBefore(b, home.firstChild);
  // 粉絲名稱號（登入後名字才會出現）
  const tag = () => { const n = document.getElementById('display-name'); if (n && n.textContent && !n.querySelector('.fan-badge')) { const t = document.createElement('span'); t.className = 'fan-badge'; t.textContent = s.fan; n.appendChild(t); } };
  setInterval(tag, 200);
})();
