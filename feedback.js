/* ===== Feedback und Kommentare im „i“-Fenster (nur Website, Dion 2027-01-01) =====
   Antippen:   feed/<spiel>/<uid>_<Namens-Kürzel> = Buchstaben aus TAPS (z. B. "aej"), alle sehen nur die Anzahl.
   Kommentare: kom/ein/… (wartet, nur Schreiber + Freigeber lesen es) und kom/ok/… (freigegeben, alle lesen es).
   Freigabe auf kommentare.html. KOMM: 'frei' = nach Freigabe öffentlich, 'post' = nur an Papa/Dion, '' = aus.
   Ohne die neuen Firebase-Regeln bleibt der ganze Teil unsichtbar. Buchstaben nie umbelegen. */
(()=>{
const KOMM='frei';
const EN=!!(window.I18N&&I18N.lang==='en'),T=(d,e)=>EN?e:d;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const TAPS=[
 ['👍',T('Richtig gut','Really good'),[['a',T('Macht Spaß','Fun')],['b',T('Sieht toll aus','Looks great')],['c',T('Spannend','Exciting')],['d',T('Lustig','Funny')]]],
 ['🔧',T('Das kann besser werden','Could be better'),[['e',T('Zu schwer','Too hard')],['f',T('Zu leicht','Too easy')],['g',T('Steuerung','Controls')],['h',T('Es hakt','Glitches')]]],
 ['✨',T('Davon möchte ich mehr','I want more of'),[['i',T('Level','Levels')],['j',T('Figuren','Characters')],['k',T('Belohnungen','Rewards')],['l',T('Spielen mit Freunden','Playing with friends')]]]];
const B=window.NGLIKES&&NGLIKES.base;if(!B||!window.HUB)return;
const {m,db,key}=B,H=window.HUB,R=p=>m.ref(db,p);
let id='',el=null,stop=[],all={},mine='',oks={},wait=null,note='';
const k=()=>key(H.me);
/* gleiche Prüfung wie in den Regeln: keine Adressen, Links, Nummern */
const bad=t=>/@|http|www/i.test(t)||/[0-9][0-9 \/-]{4,}[0-9]/.test(t);
function taps(){const n={};for(const u in all)for(const c of new Set(String(all[u])))n[c]=(n[c]||0)+1;
  return TAPS.map(([e,t,l])=>`<div class="ftit"><span aria-hidden="true">${e}</span> ${t}</div><div class="fchips">${l.map(([c,x])=>`<button data-f="${c}" aria-pressed="${mine.includes(c)}" class="${mine.includes(c)?'on':''}">${x}${n[c]?`<b>${n[c]}</b>`:''}</button>`).join('')}</div>`).join('')}
function koms(){if(!KOMM)return '';
  const L=Object.entries(oks).sort((a,b)=>b[1].z-a[1].z).slice(0,30);
  return `<h3>💬 ${T('Kommentare','Comments')}</h3>${L.map(([u,c])=>`<div class="fk"><b>${esc(c.n)}</b><p>${esc(c.t)}</p>${u===k()?`<button data-del="ok" aria-label="${T('Meinen Kommentar löschen','Delete my comment')}">✕</button>`:''}</div>`).join('')}
  ${wait?`<div class="fk wait"><b>⏳ ${KOMM==='frei'?T('Papa schaut kurz drüber','Waiting for approval'):T('Angekommen, danke!','Received, thank you!')}</b><p>${esc(wait.t)}</p><button data-del="ein" aria-label="${T('Meinen Kommentar löschen','Delete my comment')}">✕</button></div>`
  :`<div class="fneu"><textarea id="fkT" maxlength="200" rows="2" aria-label="${T('Dein Kommentar','Your comment')}" placeholder="${T('Was ist richtig gut? Was fehlt dir noch?','What is really good? What is missing?')}"></textarea><button id="fkS">${T('Abschicken','Send')}</button></div>`}
  <p class="fhint" role="status">${note||T('Sei nett. Schreib keine Nachnamen, Adressen oder Telefonnummern.','Be kind. Don\'t write surnames, addresses or phone numbers.')}</p>`}
function draw(){if(!el||!el.isConnected)return;const t=el.querySelector('#fkT'),v=t?t.value:'',f=t&&document.activeElement===t,a=document.activeElement&&el.contains(document.activeElement)&&document.activeElement.dataset.f;
  el.innerHTML=`<h3>${T('Wie findest du das Spiel?','What do you think of this game?')}</h3><p class="fsub">${T('Tipp an, was für dich stimmt.','Tap everything you agree with.')}</p>${taps()}${koms()}`;
  const n=el.querySelector('#fkT');if(n){n.value=v;if(f)n.focus()}if(a){const b=el.querySelector(`[data-f="${a}"]`);b&&b.focus({preventScroll:true})}}
function close(){stop.forEach(f=>f());stop=[];el=null}
function open(g,box){close();if(!/^[a-z]{2,12}$/.test(g))return;id=g;all={};oks={};wait=null;mine='';note='';
  const d=document.createElement('div');d.className='feed';
  stop.push(m.onValue(R('feed/'+g),s=>{all=s.val()||{};mine=String(all[k()]||'');if(!el){el=d;box.appendChild(d)}draw()},()=>{}));
  if(KOMM){if(KOMM==='frei')stop.push(m.onValue(R('kom/ok/'+g),s=>{oks=s.val()||{};draw()},()=>{}));
    stop.push(m.onValue(R('kom/ein/'+g+'/'+k()),s=>{wait=s.val();draw()},()=>{}))}
  d.onclick=e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.f){const c=b.dataset.f,on=!mine.includes(c);mine=on?[...mine,c].sort().join(''):mine.replace(c,'');
      H.beep(on?784:392,.08);try{navigator.vibrate&&navigator.vibrate(12)}catch(x){}
      m.set(R('feed/'+id+'/'+k()),mine||null).catch(()=>{});return}
    if(b.dataset.del){m.set(R('kom/'+b.dataset.del+'/'+id+'/'+k()),null).catch(()=>{});return}
    if(b.id==='fkS')send()};
}
function send(){const t=el.querySelector('#fkT').value.replace(/\s+/g,' ').trim();
  const say=x=>{note=x;draw()};
  if(t.length<3)return say(T('Schreib noch ein bisschen mehr.','Write a little more.'));
  if(bad(t))return say(T('Bitte ohne Links, E-Mail-Adressen und Telefonnummern.','Please no links, email addresses or phone numbers.'));
  note='';const ta=el.querySelector('#fkT');
  m.set(R('kom/ein/'+id+'/'+k()),{n:H.me.slice(0,20),t,z:m.serverTimestamp()}).then(()=>H.beep(988,.12)).catch(()=>{if(el){say(T('Das hat nicht geklappt. Versuch es gleich noch mal.','That didn\'t work. Try again in a moment.'));const n=el.querySelector('#fkT');if(n)n.value=t}})}
window.NGFEED={open,close};
if(H.infoOpen)H.infoOpen();
})();
