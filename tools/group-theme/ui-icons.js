// 介面圖示：把表情符號換成自己畫的圖示（剪影，顏色、效果由各版型的 CSS 決定）
// UIIcons.on() 開始換（換上風格時），UIIcons.off() 換回表情符號（換回預設風格時）
window.UIIcons = (function(){
  const S = {
    mic: '<rect x="8" y="1.5" width="8" height="13" rx="4"/><path d="M4.5 10.5h2a5.5 5.5 0 0011 0h2a7.5 7.5 0 01-6.5 7.4V21h3.5v2h-9v-2H11v-3.1a7.5 7.5 0 01-6.5-7.4z"/>',
    book: '<path d="M3 3.5C6 2.5 9 2.7 11.2 4.4V21c-2.3-1.5-5.2-1.7-8.2-.8zM12.8 4.4C15 2.7 18 2.5 21 3.5v16.7c-3-.9-5.9-.7-8.2.8z"/>',
    cloud: '<path d="M6.5 20a5.5 5.5 0 01-.8-10.9A7 7 0 0119.2 8.6 5.7 5.7 0 0118 20z"/>',
    cards: '<rect x="2.5" y="5" width="12" height="16" rx="2" transform="rotate(-12 8.5 13)"/><rect x="9.5" y="3" width="12" height="16" rx="2" transform="rotate(8 15.5 11)"/>',
    recycle: '<path d="M12 2.5l4 4-4 4V8a5 5 0 00-4.6 3L5.2 9.8A7.5 7.5 0 0112 5.5zM21 12.5a9 9 0 01-9 9v2.5l-4-4 4-4V18.5a6 6 0 006-6zM3 12.5h3a6 6 0 003 5.2l-1.5 2.6A9 9 0 013 12.5z"/>',
    chart: '<rect x="3" y="13" width="4.5" height="8" rx="1"/><rect x="9.75" y="8" width="4.5" height="13" rx="1"/><rect x="16.5" y="3" width="4.5" height="18" rx="1"/>',
    crown: '<path d="M2 7l5 4.5L12 3l5 8.5L22 7l-2 12H4zM4 20.5h16V22H4z"/>',
    dice: '<path fill-rule="evenodd" d="M6 2.5h12A3.5 3.5 0 0121.5 6v12a3.5 3.5 0 01-3.5 3.5H6A3.5 3.5 0 012.5 18V6A3.5 3.5 0 016 2.5zM8 6.3a1.7 1.7 0 100 3.4 1.7 1.7 0 000-3.4zm8 0a1.7 1.7 0 100 3.4 1.7 1.7 0 000-3.4zm-4 4a1.7 1.7 0 100 3.4 1.7 1.7 0 000-3.4zm-4 4a1.7 1.7 0 100 3.4 1.7 1.7 0 000-3.4zm8 0a1.7 1.7 0 100 3.4 1.7 1.7 0 000-3.4z"/>',
    sparkle: '<path d="M10 1c.8 5 3.5 7.7 8.5 8.5-5 .8-7.7 3.5-8.5 8.5-.8-5-3.5-7.7-8.5-8.5C6.5 8.7 9.2 6 10 1zM19 14c.4 2.4 1.6 3.6 4 4-2.4.4-3.6 1.6-4 4-.4-2.4-1.6-3.6-4-4 2.4-.4 3.6-1.6 4-4z"/>',
  };
  const EMO = { '🎤':'mic', '📕':'book', '☁️':'cloud', '☁':'cloud', '🃏':'cards', '♻️':'recycle', '♻':'recycle', '📊':'chart', '👑':'crown', '🎲':'dice', '✨':'sparkle' };
  const css = Object.entries(S).map(([k, p]) => {
    const u = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${p}</svg>`)}")`;
    return `.ti-${k}::before{-webkit-mask-image:${u};mask-image:${u}}`; }).join('\n');
  let st = null, obs = null;
  const re = /(☁️|☁|♻️|♻|🎤|📕|🃏|📊|👑|🎲|✨)/u;
  const swap = node => {
    // 同一批變動裡先被移出畫面（或已經換過）的文字節點沒有 parentNode，跳過
    if (node.nodeType !== 3 || !node.parentNode || !re.test(node.nodeValue) || node.parentNode?.closest?.('script,style,textarea,input')) return;
    const frag = document.createDocumentFragment();
    node.nodeValue.split(re).forEach(part => {
      if (EMO[part]) { const s = document.createElement('span'); s.className = 'ti ti-' + EMO[part]; s.setAttribute('aria-hidden', 'true'); s.dataset.e = part; frag.appendChild(s); }
      else if (part) frag.appendChild(document.createTextNode(part.replace(/^\s+/, ' ')));
    });
    node.parentNode.replaceChild(frag, node);
  };
  const walk = root => { const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); const list = []; while (w.nextNode()) list.push(w.currentNode); list.forEach(swap); };
  function on() {
    if (obs) return;
    if (!st) { st = document.createElement('style'); st.textContent = css; document.head.appendChild(st); }
    walk(document.body);
    obs = new MutationObserver(ms => ms.forEach(m => { if (m.type === 'characterData') swap(m.target); else m.addedNodes.forEach(n => n.nodeType === 3 ? swap(n) : n.nodeType === 1 && walk(n)); }));
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  function off() {
    if (!obs) return;
    obs.disconnect(); obs = null;
    // 圖示換回原本的表情符號（後面接的空白是換的時候加的，照舊）
    document.querySelectorAll('span.ti[data-e]').forEach(s => s.replaceWith(document.createTextNode(s.dataset.e)));
  }
  return { on, off };
})();
