/* ===== Anonymer Zähler (nur Website) =====
   Zählt pro Tag nur Summen in Firebase: stats/<JJJJ-MM-TT>/v (Besuche) und stats/<Tag>/g/<Spiel> (gespielt).
   Es wird nichts auf dem Gerät gespeichert und nichts über die Person gesendet: kein Name, keine Kennung, keine Anmeldung.
   Besuch  = Seite von außen geöffnet (Wechsel zwischen Startseite und Spielen und Neuladen zählen nicht).
   Gespielt = Spiel war mindestens 10 Sekunden sichtbar und wurde angetippt (einmal pro Öffnen). */
(()=>{
  const me=document.currentScript,game=me.dataset.g||'',TEST=me.dataset.test||'';
  if(!TEST&&!['dion-games.github.io','dion-games.web.app'].includes(location.hostname))return;
  if(!TEST&&navigator.webdriver)return;
  if(navigator.globalPrivacyControl||navigator.doNotTrack==='1')return;
  const DB=TEST||'https://dion-games-default-rtdb.europe-west1.firebasedatabase.app';
  const day=()=>new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Berlin'}).format(new Date());
  const add=path=>{try{
    const [base,q]=DB.split('?');
    fetch(base+'/stats/'+day()+'.json'+(q?'?'+q:''),{method:'PATCH',keepalive:true,credentials:'omit',referrerPolicy:'no-referrer',
      body:JSON.stringify({[path]:{'.sv':{increment:1}}})}).catch(()=>{});
  }catch(e){}};
  const nav=(performance.getEntriesByType('navigation')[0]||{}).type||'navigate';
  let inside=false;try{inside=!!document.referrer&&new URL(document.referrer).origin===location.origin}catch(e){}
  if(nav==='navigate'&&!inside)add('v');
  if(!/^[a-z]{2,12}$/.test(game))return;
  let sec=0,tapped=false;
  const tap=()=>{tapped=true};
  addEventListener('pointerdown',tap,{capture:true,passive:true});addEventListener('keydown',tap,{capture:true});
  const t=setInterval(()=>{
    if(document.visibilityState==='visible')sec++;
    if(sec<10||!tapped)return;
    clearInterval(t);removeEventListener('pointerdown',tap,{capture:true});removeEventListener('keydown',tap,{capture:true});
    add('g/'+game);
  },1000);
})();
