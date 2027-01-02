/* ===== Feedback und Kommentare im „i“-Fenster (nur Website, Dion 2027-01-01) =====
   Antippen:   feed/<spiel>/<uid>_<Namens-Kürzel> = Buchstaben aus TAPS (z. B. "aej"), alle sehen nur die Anzahl.
   Kommentare: kom/ok/<spiel>/<uid>_<Namens-Kürzel> = {n,t,z}, sofort für alle sichtbar (Seb 2027-01-02).
   Papa löscht oder schaltet alles ab (kom/aus) auf kommentare.html; täglich eine E-Mail mit den neuen.
   Ohne die neuen Firebase-Regeln bleibt der ganze Teil unsichtbar. Buchstaben nie umbelegen. */
(()=>{
const EN=!!(window.I18N&&I18N.lang==='en'),T=(d,e)=>EN?e:d;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const TAPS=[
 ['👍',T('Richtig gut','Really good'),[['a',T('Macht Spaß','Fun')],['b',T('Sieht toll aus','Looks great')],['c',T('Spannend','Exciting')],['d',T('Lustig','Funny')]]],
 ['🔧',T('Das kann besser werden','Could be better'),[['e',T('Zu schwer','Too hard')],['f',T('Zu leicht','Too easy')],['g',T('Steuerung','Controls')],['h',T('Es hakt','Glitches')]]],
 ['✨',T('Davon möchte ich mehr','I want more of'),[['i',T('Level','Levels')],['j',T('Figuren','Characters')],['k',T('Belohnungen','Rewards')],['l',T('Spielen mit Freunden','Playing with friends')]]]];
const B=window.NGLIKES&&NGLIKES.base;if(!B||!window.HUB)return;
const {m,db,key}=B,H=window.HUB,R=p=>m.ref(db,p);
let id='',el=null,stop=[],all={},mine='',oks={},aus=false,edit=false,note='';
const k=()=>key(H.me);
/* gleiche Prüfung wie in den Regeln: keine Adressen, Links, Nummern */
/* grobe Schimpfwörter schon vor dem Abschicken abfangen */
const FIES=/(^|[^a-zäöüß])(hure|huren|fick|fotze|wichs|nazi|hitler|schlampe|arschloch|missgeburt|spast|behindert|schwuchtel|nigg|fuck|bitch|cunt|faggot|retard|slut|whore)/i;
const bad=t=>/@|http|www/i.test(t)||/[0-9][0-9 \/-]{4,}[0-9]/.test(t);
function taps(){const n={};for(const u in all)for(const c of new Set(String(all[u])))n[c]=(n[c]||0)+1;
  return TAPS.map(([e,t,l])=>`<div class="ftit"><span aria-hidden="true">${e}</span> ${t}</div><div class="fchips">${l.map(([c,x])=>`<button data-f="${c}" aria-pressed="${mine.includes(c)}" class="${mine.includes(c)?'on':''}">${x}${n[c]?`<b>${n[c]}</b>`:''}</button>`).join('')}</div>`).join('')}
function koms(){if(aus)return '';const my=oks[k()];
  const L=Object.entries(oks).sort((a,b)=>b[1].z-a[1].z).slice(0,30);
  return `<h3>💬 ${T('Kommentare','Comments')}</h3>${L.map(([u,c])=>`<div class="fk"><b>${esc(c.n)}</b><p>${esc(c.t)}</p>${u===k()?`<span><button data-ed="1" aria-label="${T('Meinen Kommentar ändern','Edit my comment')}">✎</button><button data-del="ok" aria-label="${T('Meinen Kommentar löschen','Delete my comment')}">✕</button></span>`:''}</div>`).join('')}
  ${my&&!edit?'':`<div class="fneu"><textarea id="fkT" maxlength="200" rows="2" aria-label="${T('Dein Kommentar','Your comment')}" placeholder="${T('Was ist richtig gut? Was fehlt dir noch?','What is really good? What is missing?')}"></textarea><button id="fkS">${T('Abschicken','Send')}</button></div>`}
  <p class="fhint" role="status">${note||T('Sei nett. Schreib keine Nachnamen, Adressen oder Telefonnummern.','Be kind. Don\'t write surnames, addresses or phone numbers.')}</p>`}
function draw(){if(!el||!el.isConnected)return;const t=el.querySelector('#fkT'),v=t?t.value:'',f=t&&document.activeElement===t,a=document.activeElement&&el.contains(document.activeElement)&&document.activeElement.dataset.f;
  el.innerHTML=`<h3>${T('Wie findest du das Spiel?','What do you think of this game?')}</h3><p class="fsub">${T('Tipp an, was für dich stimmt.','Tap everything you agree with.')}</p>${taps()}${koms()}`;
  const n=el.querySelector('#fkT');if(n){n.value=v;if(f)n.focus()}if(a){const b=el.querySelector(`[data-f="${a}"]`);b&&b.focus({preventScroll:true})}}
function close(){stop.forEach(f=>f());stop=[];el=null}
function open(g,box){close();if(!/^[a-z]{2,12}$/.test(g))return;id=g;all={};oks={};aus=edit=false;mine='';note='';
  const d=document.createElement('div');d.className='feed';
  stop.push(m.onValue(R('feed/'+g),s=>{all=s.val()||{};mine=String(all[k()]||'');if(!el){el=d;box.appendChild(d)}draw()},()=>{}));
  stop.push(m.onValue(R('kom/aus'),s=>{aus=s.val()===true;draw()},()=>{}),m.onValue(R('kom/ok/'+g),s=>{oks=s.val()||{};draw()},()=>{}));
  d.onclick=e=>{const b=e.target.closest('button');if(!b)return;
    if(b.dataset.f){const c=b.dataset.f,on=!mine.includes(c);mine=on?[...mine,c].sort().join(''):mine.replace(c,'');
      H.beep(on?784:392,.08);try{navigator.vibrate&&navigator.vibrate(12)}catch(x){}
      m.set(R('feed/'+id+'/'+k()),mine||null).catch(()=>{});return}
    if(b.dataset.del){edit=false;m.set(R('kom/ok/'+id+'/'+k()),null).catch(()=>{});return}
    if(b.dataset.ed){edit=true;draw();const n=el.querySelector('#fkT');n.value=(oks[k()]||{}).t||'';n.focus();return}
    if(b.id==='fkS')send()};
}
function send(){const t=el.querySelector('#fkT').value.replace(/\s+/g,' ').trim();
  const say=x=>{note=x;draw()};
  if(t.length<3)return say(T('Schreib noch ein bisschen mehr.','Write a little more.'));
  if(bad(t))return say(T('Bitte ohne Links, E-Mail-Adressen und Telefonnummern.','Please no links, email addresses or phone numbers.'));
  if(FIES.test(t))return say(T('Das ist nicht nett. Schreib es bitte freundlicher.','That\'s not kind. Please say it in a nicer way.'));
  const was=edit;note='';edit=false;
  m.set(R('kom/ok/'+id+'/'+k()),{n:H.me.slice(0,20),t,z:m.serverTimestamp()}).then(()=>H.beep(988,.12)).catch(()=>{if(el){edit=was;say(T('Das hat nicht geklappt. Versuch es gleich noch mal.','That didn\'t work. Try again in a moment.'));const n=el.querySelector('#fkT');if(n)n.value=t}})}
window.NGFEED={open,close};
if(H.infoOpen)H.infoOpen();
})();
