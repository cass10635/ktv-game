// 測試用：自動登入、放假資料、換上指定團的風格、切到指定畫面
// 網址：?view=home|book|card|task|settle|draw|themes|unlock&gt=<團名>（&logo=0 不用團名字樣）
(async function(){
  const q = new URLSearchParams(location.search);
  const view = q.get('view') || 'login';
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
  // 等雲端資料讀完、風格打包檔載完（theme.js 是 defer）
  for (let i = 0; i < 100 && !(cloudLoaded && themeReady()); i++) await new Promise(r => setTimeout(r, 100));
  await new Promise(r => setTimeout(r, 200));
  // 走遊戲真的流程換上風格（存在本機、applyMyTheme）；logo=0 直接叫引擎、不用字樣
  if (gt && GIRL_GROUPS[gt] && view !== 'unlock') {
    if (q.get('logo') === '0') GroupTheme.apply(gt, { logo: false }); else { lsWrite('theme', gt); applyMyTheme(); }
  }
  // &check=clear：換上風格後再換回預設，把有沒有清乾淨寫在 body 的 data-check（測試用）
  if (q.get('check') === 'clear') {
    const before = { th: document.body.classList.contains('th'), gt: document.querySelectorAll('[data-gt]').length, ti: document.querySelectorAll('span.ti').length };
    await new Promise(r => setTimeout(r, 800));
    setMyTheme('');
    await new Promise(r => setTimeout(r, 800));
    const left = [...document.body.classList].filter(c => /^(th|b-|fx-|g-|bg-light|bg-dark|after-mode)/.test(c));
    const after = { cls: left, gt: document.querySelectorAll('[data-gt]').length, ti: document.querySelectorAll('span.ti').length,
      badge: document.querySelectorAll('.fan-badge').length, vars: ['--c1','--hl','--bgc'].map(v => document.body.style.getPropertyValue(v)).join(''),
      saved: lsRead('theme'), current: GroupTheme.current };
    document.body.dataset.check = JSON.stringify({ before, after });
  }
  // &check=newunlock：模擬抽卡抽到這團最後一張，按「收進口袋」後應該跳解鎖視窗
  if (q.get('check') === 'newunlock' && gt) {
    const k = getSafeKey(gt, GIRL_GROUPS[gt][0]); delete collection[k];
    themeSeenComplete = new Set(Object.keys(GIRL_GROUPS).filter(isGroupComplete));
    collection[k] = 1; closeDrawModal();
    const m = document.getElementById('theme-modal');
    document.body.dataset.check = JSON.stringify({ shown: m.style.display, title: m.querySelector('.tm-title')?.textContent });
  }
  if (view === 'book') { showPage('page-book'); renderCollection(); if (gt) toTop(); }
  // &task=<題目文字的一部分>：指定要抽哪一題（例 task=植物、task=歌詞、task=1-2）
  if (view === 'task') { const want = q.get('task'); if (want) { const t = TASKS.find(x => x.t.includes(want)); if (t) pickTask = () => t; } startTask(true); }
  if (view === 'settle' && q.get('task')) { const t = TASKS.find(x => x.t.includes(q.get('task'))); if (t) currentTask = { t: t.t, n: t.n, type: t.type || null, extra: '', st: t.st || null, ck: t.ck || null, ans: null, ok: null }; }
  if (view === 'settle') { showPage('page-settle'); renderCollectBox(); document.getElementById('singer-input-container').innerHTML = ''; addSingerInputRow(); }
  if (view === 'card') { showPage('page-book'); renderCollection(); if (gt && GIRL_GROUPS[gt]) { toTop(); openCardView(gt, GIRL_GROUPS[gt][0]); } else openCardView('IVE', 'Wonyoung'); }
  if (view === 'draw') { renderDrawResult([{ g: 'aespa', m: 'Karina', isNew: true }, { g: 'TWICE', m: 'Sana', isNew: false }, { g: 'NewJeans', m: 'Hanni', isNew: true }]); document.getElementById('draw-modal').style.display = 'flex'; }
  if (view === 'themes') openThemeModal();
  if (view === 'unlock' && gt) openThemeModal(gt);
})();
