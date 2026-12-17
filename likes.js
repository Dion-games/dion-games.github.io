/* ===== Herzen von allen (nur Website, Seb 2026-12-17) =====
   Firebase RTDB: likes/<spielId>/<anonyme uid> = true. Die Startseite zeigt die Anzahl und sortiert „🔥 Beliebt“.
   Eigene Herzen (ng-fav) bleiben auf dem Gerät; hier wird nur beim Tippen ein Herz gesetzt bzw. entfernt. */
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
    window.NGLIKES={set(id,on){if(!ok(id))return;m.set(m.ref(db,'likes/'+id+'/'+uid),on?true:null).catch(()=>{})}};
    /* Startseite entfernt eigene Herzen wieder, wenn das Spiel kein Liebling mehr ist (z. B. per Geräte-Abgleich auf einem anderen Gerät abgewählt) */
    m.onValue(m.ref(db,'likes'),s=>{
      const v=s.val()||{},c={},mine={};
      for(const g in v){const o=v[g]||{};c[g]=Object.keys(o).length;if(o[uid])mine[g]=1}
      H.likes(c,mine);
    },fail);
  }catch(e){fail()}
})();
