/* ===== Herzen von allen (nur Website, Seb 2026-12-17) =====
   Firebase RTDB: likes/<spielId>/<uid>_<Namens-Kürzel> = true (ein Herz pro Person und Gerät).
   Die Startseite zeigt die Anzahl, sortiert „🔥 Beliebt“ und gleicht eigene Herzen mit den Lieblingen (ng-favs) ab. */
(async()=>{
  const H=window.HUB;if(!H)return;
  const fail=()=>{try{H.err()}catch(e){}};
  try{
    const cfg=(await import('./online/config.js')).default;
    if(!cfg||!cfg.databaseURL||!cfg.apiKey&&!cfg.emulator)return fail();
    const m=await import('./online/fb.js?v=13.5.1');
    const app=m.initializeApp(cfg,'likes');
    const auth=m.initializeAuth(app,{persistence:[m.browserLocalPersistence,m.inMemoryPersistence]});
    if(cfg.emulator)m.connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true});
    const db=m.getDatabase(app);if(cfg.emulator)m.connectDatabaseEmulator(db,'127.0.0.1',9000);
    await new Promise(r=>{const u=m.onAuthStateChanged(auth,()=>{u();r()})});
    if(!auth.currentUser)await m.signInAnonymously(auth);
    const uid=auth.currentUser.uid,ok=id=>/^[a-z]{2,12}$/.test(id);
    const hsh=s=>{let x=5381;for(const c of String(s).trim().toLowerCase())x=(x*33+c.codePointAt(0))>>>0;return x.toString(36)};
    const key=n=>uid+'_'+hsh(n);
    const put=(g,k,v)=>{if(ok(g))m.set(m.ref(db,'likes/'+g+'/'+k),v).catch(()=>{})};
    window.NGLIKES={uid,key,base:{m,db,key},set(g,n,on){put(g,key(n),on?true:null)},drop(g,k){put(g,k,null)}};
    if(window.NGFEED_SRC){const s=document.createElement('script');s.src=window.NGFEED_SRC;document.head.appendChild(s)}   /* Feedback im i-Fenster */
    m.onValue(m.ref(db,'likes'),s=>{
      const v=s.val()||{},c={},own={};
      for(const g in v){const o=v[g]||{},ks=Object.keys(o);c[g]=ks.length;
        const mine=ks.filter(k=>k===uid||k.startsWith(uid+'_'));if(mine.length)own[g]=mine}
      H.likes(c,own);
    },fail);
  }catch(e){fail()}
})();
