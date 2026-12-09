// 本機測試用：記憶體版 Firebase（不連正式資料庫）
(function(){
  const tree = {};
  const get = p => p.split('/').filter(Boolean).reduce((o,k)=>o==null?undefined:o[k], tree);
  const set = (p,v) => { const ks=p.split('/').filter(Boolean); let o=tree; ks.slice(0,-1).forEach(k=>{o[k]=o[k]||{}; o=o[k];}); o[ks[ks.length-1]]=v; };
  const snap = p => ({ val: () => p === '.info/connected' ? true : JSON.parse(JSON.stringify(get(p) ?? null)) });
  const listeners = [];
  const fire = () => listeners.forEach(([p,cb]) => cb(snap(p)));
  const ref = p => ({
    once: () => Promise.resolve(snap(p)),
    on: (ev, cb) => { listeners.push([p, cb]); setTimeout(() => cb(snap(p)), 0); return cb; },
    off: () => {},
    update: obj => { for (const k in obj) set(p + '/' + k, obj[k]); setTimeout(fire, 0); return Promise.resolve(); },
    onDisconnect: () => ({ remove(){}, set(){}, update(){} }),
  });
  window.firebase = {
    initializeApp(){},
    database: () => ({ ref }),
    auth: () => ({ signInAnonymously: () => Promise.resolve(), currentUser: { uid: 'test' } }),
  };
})();
