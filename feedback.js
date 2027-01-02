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
let id='',el=null,stop=[],all={},mine='',oks={},aus=false,edit=false,note='',ziel=false;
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
function close(){ziel=false;stop.forEach(f=>f());stop=[];el=null}
function open(g,box){const zl=ziel;close();ziel=zl;if(!/^[a-z]{2,12}$/.test(g))return;id=g;all={};oks={};aus=edit=false;mine='';note='';
  const d=document.createElement('div');d.className='feed';
  stop.push(m.onValue(R('feed/'+g),s=>{all=s.val()||{};mine=String(all[k()]||'');if(!el){el=d;box.appendChild(d)}draw()},()=>{}));
  stop.push(m.onValue(R('kom/aus'),s=>{aus=s.val()===true;draw()},()=>{}),m.onValue(R('kom/ok/'+g),s=>{oks=s.val()||{};draw();if(ziel&&el){ziel=false;const h=el.querySelector('.fchips+h3');h&&h.scrollIntoView({block:'start'})}},()=>{}));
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
/* ---------- Startseite: neueste Kommentare aus allen Spielen, zuklappbar (Seb 2027-01-02) ----------
   ng-auf-kom {Name:{zu:1, z:Zeit des neuesten gesehenen}} nur auf diesem Gerät. Tipp auf einen Kommentar öffnet das „i“ vom Spiel bei den Kommentaren. */
const KK='ng-auf-kom',kl=()=>{try{const o=JSON.parse(localStorage.getItem(KK));return o&&typeof o==='object'&&!Array.isArray(o)?o:{}}catch(e){return{}}};
const merk=x=>{const o=kl();o[H.me]={...o[H.me],...x};try{localStorage.setItem(KK,JSON.stringify(o))}catch(e){}};
const seit=z=>{const m=Math.max(0,Date.now()-z)/6e4,h=m/60,d=h/24;return m<2?T('gerade eben','just now'):m<60?T(`vor ${m|0} Min.`,`${m|0} min ago`):h<24?T(`vor ${h|0} Std.`,`${h|0} h ago`):d<2?T('gestern','yesterday'):T(`vor ${d|0} Tagen`,`${d|0} days ago`)};
let alleK={},off=false,mehr=false,wer=null,alt=0,letzt='';
function leiste(){const gs=H.games,l=off?[]:Object.entries(alleK).flatMap(([g,o])=>{const s=gs.find(x=>x.id===g);return s?Object.entries(o||{}).filter(([,c])=>c&&c.t).map(([u,c])=>({g,s,u,c})):[]}).sort((a,b)=>b.c.z-a.c.z);
  let b=document.getElementById('komBar');if(!l.length){if(b)b.remove();letzt='';return}
  const st=kl()[H.me]||{};if(wer!==H.me){wer=H.me;alt=+st.z||0;mehr=false}
  const neu=x=>x.c.z>alt&&x.u!==k(),n=l.filter(neu).length,zu=!!st.zu,top=l[0].c.z;if(!zu&&top>(+st.z||0))merk({z:top});
  const h=`<button class="kb-h" aria-expanded="${!zu}" aria-controls="kbL"><span aria-hidden="true">💬</span><b>${T('Kommentare','Comments')}</b>${n?`<em>${n} ${T('neu','new')}</em>`:''}<i aria-hidden="true"></i></button>${zu?'':`<div id="kbL">${l.slice(0,mehr?60:3).map(x=>{const nm=EN&&window.I18N?I18N.tr(x.s.name):x.s.name;return`<button class="kb-k" data-g="${esc(x.g)}"><span class="kb-a" aria-hidden="true">${H.art(x.g)}</span><span class="kb-t"><strong>${esc(nm)}${neu(x)?`<em>${T('Neu','New')}</em>`:''}</strong><span>${esc(x.c.t)}</span><small>${esc(x.c.n)} · ${seit(x.c.z)}</small></span></button>`}).join('')}${l.length>3?`<button class="kb-m">${mehr?T('Weniger zeigen','Show less'):T(`Alle ${l.length} zeigen`,`Show all ${l.length}`)}</button>`:''}</div>`}`;
  if(b&&h===letzt)return;letzt=h;
  if(!b){b=document.createElement('section');b.id='komBar';b.setAttribute('data-notr','');b.setAttribute('aria-label',T('Neueste Kommentare','Latest comments'));document.querySelector('.viewbar').before(b);
    b.onclick=e=>{const t=e.target.closest('button');if(!t)return;
      if(t.dataset.g){ziel=true;H.info(t.dataset.g,t);return}
      const c=t.className;if(c==='kb-h'){const z=!(kl()[H.me]||{}).zu;if(z)alt=Math.max(alt,+(kl()[H.me]||{}).z||0);merk({zu:z?1:0});H.beep(z?392:660,.06)}else mehr=!mehr;
      leiste();const f=b.querySelector('.'+c);f&&f.focus({preventScroll:true})}}
  b.innerHTML=h}
m.onValue(R('kom/aus'),s=>{off=s.val()===true;leiste()},()=>{});
m.onValue(R('kom/ok'),s=>{alleK=s.val()||{};leiste()},()=>{});
new MutationObserver(leiste).observe(document.getElementById('grid'),{childList:true});
if(H.infoOpen)H.infoOpen();
})();
