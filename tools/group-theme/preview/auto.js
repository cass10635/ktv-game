// 測試用：自動登入、放假資料、切到指定畫面、套用指定風格
(async function(){
  const q = new URLSearchParams(location.search);
  const theme = q.get('theme');
  if (theme) { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'theme-' + theme + '.css?' + Date.now(); document.head.appendChild(l); }
  const view = q.get('view') || 'login';
  const grp = q.get('group');
  if (grp) {
    const c1 = q.get('c1'), c2 = q.get('c2');
    const ink = h => { const n = parseInt(h.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255; return (0.299*r + 0.587*g + 0.114*b) > 165 ? '#352b33' : '#ffffff'; };
    const st = document.documentElement.style;
    st.setProperty('--g1', c1); st.setProperty('--g2', c2); st.setProperty('--g1-ink', ink(c1)); st.setProperty('--g2-ink', ink(c2));
    const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = 'theme-group.css?' + Date.now(); document.head.appendChild(l);
    const b = document.createElement('div'); b.className = 'g-banner';
    b.innerHTML = '<div class="g-crown">👑</div><div class="g-label">專屬風格</div><div class="g-name"></div><div class="g-faces"></div>';
    b.querySelector('.g-name').textContent = grp;
    GIRL_GROUPS[grp].slice(0, 9).forEach(m => { const i = document.createElement('img'); i.src = getCardThumb(grp, m); b.querySelector('.g-faces').appendChild(i); });
    const home = document.getElementById('page-home'); home.insertBefore(b, home.firstChild);
  }
  if (view === 'login') return;
  const all = []; for (const g in GIRL_GROUPS) GIRL_GROUPS[g].forEach(m => all.push([g, m]));
  const col = {}; all.forEach(([g, m], i) => { if (i % 3 !== 1) col[getSafeKey(g, m)] = (i % 5 === 0) ? 3 : 1; });
  // 預覽的團（gt）全部集滿，蒐集冊把那一團移到最上面，卡片畫面開那團的第一位
  const gt = q.get('gt'); if (gt && GIRL_GROUPS[gt]) GIRL_GROUPS[gt].forEach(m => { col[getSafeKey(gt, m)] = col[getSafeKey(gt, m)] || 1; });
  const toTop = () => { const sec = [...document.querySelectorAll('.group-section')].find(s => s.querySelector('.group-name')?.textContent.trim().startsWith(window.groupLabel ? groupLabel(gt) : gt));
    if (sec) sec.parentNode.insertBefore(sec, sec.parentNode.querySelector('.group-section')); };
  await firebase.database().ref('rooms/r1/players/小美').update({ collection: col, rev: 9,
    singers: { m: ['周杰倫', '林俊傑'], f: ['蔡依林', '鄧紫棋', '田馥甄'], g: ['五月天', 'BLACKPINK'] } });
  await firebase.database().ref('rooms/r1/players/阿哲').update({ collection: { x: 1 }, rev: 1 });
  document.getElementById('inName').value = '小美'; document.getElementById('inRoom').value = 'r1';
  initGame();
  await new Promise(r => setTimeout(r, 600));
  if (view === 'book') { showPage('page-book'); renderCollection(); if (gt) toTop(); }
  if (view === 'task') { startTask(true); }
  if (view === 'card') { showPage('page-book'); renderCollection(); if (gt && GIRL_GROUPS[gt]) { toTop(); openCardView(gt, GIRL_GROUPS[gt][0]); } else openCardView('IVE', 'Wonyoung'); }
  if (view === 'draw') { renderDrawResult([{ g: 'aespa', m: 'Karina', isNew: true }, { g: 'TWICE', m: 'Sana', isNew: false }, { g: 'NewJeans', m: 'Hanni', isNew: true }]); const d = document.getElementById('draw-results'); let m = d; while (m && !/modal/i.test(m.id || m.className)) m = m.parentElement; if (m) m.style.display = 'flex'; }
})();
