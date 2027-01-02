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
  /* Gerade online: da/<Zufalls-Id> {g:Spiel oder start, t:Server-Zeit}. Die Id gilt nur für diese geöffnete Seite, steht nirgends auf dem Gerät und sagt nichts über die Person. Weg, sobald die Seite zu oder verdeckt ist. */
  const id=Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>(x%36).toString(36)).join(''),[base,q]=DB.split('?'),url=p=>base+'/da'+p+'.json'+(q?'?'+q:'');
  const O={keepalive:true,credentials:'omit',referrerPolicy:'no-referrer'};let an=false;
  const da=()=>{if(document.visibilityState!=='visible')return;an=true;fetch(url('/'+id),{...O,method:'PUT',body:JSON.stringify({g:game||'start',t:{'.sv':'timestamp'}})}).catch(()=>{})};
  const weg=()=>{if(!an)return;an=false;/* POST statt DELETE: Beim Schließen verwirft der Browser Anfragen, die erst nachfragen müssen (CORS-Preflight) */fetch(url('/'+id)+(q?'&':'?')+'x-http-method-override=DELETE',{...O,method:'POST',mode:'no-cors',headers:{'content-type':'text/plain'}}).catch(()=>{})};
  window.NGDA={id,game:game||'start',url};
  setTimeout(da,600);setInterval(da,30000);document.addEventListener('visibilitychange',()=>document.visibilityState==='visible'?da():weg());addEventListener('pagehide',weg);addEventListener('pageshow',e=>{if(e.persisted)da()});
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
