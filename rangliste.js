/* ===== Große Rangliste auf der Startseite (Dion 2026-12-30) =====
   Liest zt-zeit/zt-mal (Spielzeit), <key>-log (Runden je Tag) und <key>-best… (Rekorde) aller Spiele.
   Punkte: 1 je Minute (höchstens 60 am Tag), 5 je verschiedenem Spiel, 10 je Spiel, in dem man der Beste ist (ab 2 Spielern). */
(()=>{
const LB={"aim": "high", "bowl": "high", "bridge": "high", "bs": "low", "chess": "count", "drift": "low", "flip": "high", "footy": "high", "fk": "high", "gflip": "high", "gman": "low", "golf": "low", "hg": "high", "hr": "low", "kar": "high", "lab": "high", "laser": "high", "orb": "high", "pen": "count", "pin": "high", "react": "low", "robo": "high", "run": "high", "sball": "high", "slf": "high", "spin": "high", "strike": "high", "tower": "high", "ttt": "count", "wire": "high", "slfo": "high"},GID={"dm": "memory", "aim": "aim", "bowl": "bowl", "bridge": "bridge", "bs": "ships", "chess": "chess", "drift": "drift", "flip": "flip", "footy": "footy", "fk": "freekick", "gflip": "gflip", "gman": "gman", "golf": "golf", "hg": "hg", "hr": "hrace", "kar": "karate", "lab": "lab", "laser": "laser", "orb": "orb", "pen": "penalty", "pin": "pin", "react": "react", "robo": "robo", "run": "runner", "sball": "sball", "slf": "slf", "spin": "spin", "strike": "strike", "tower": "tower", "ttt": "ttt", "wire": "wire", "slfo": "slfo"};
const $=id=>document.getElementById(id),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const J=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},O=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{};
const has=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const ds=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const back=(d,n)=>new Date(d.getFullYear(),d.getMonth(),d.getDate()-n);
const monday=()=>{const d=new Date();return back(d,(d.getDay()+6)%7)};
const CAP=60,PG=5,PW=10;
function span(t){if(Array.isArray(t))return t;if(t==='month')return[ds(new Date()).slice(0,8)+'01','9'];if(t==='year')return[ds(new Date()).slice(0,4)+'-01-01','9'];const n=new Date();return t==='day'?[ds(n),ds(n)]:t==='week'?[ds(monday()),'9']:t==='last'?[ds(back(monday(),7)),ds(back(monday(),1))]:['0','9']}
/* Beste Spieler je Spiel: Listen (Strecken, Level) sammeln, wer die meisten davon anführt, ist der Beste */
function best(k,t,a,b,names,log){const lists={},low=LB[k]==='low',cnt=LB[k]==='count';
  const put=(u,n,v)=>{if(typeof v!=='number'||!isFinite(v)||!names.has(n))return;const l=lists[u]||(lists[u]=new Map());const o=l.get(n);
    l.set(n,o===undefined?v:cnt&&t!=='all'?o+v:(low||k==='dm')?Math.min(o,v):Math.max(o,v))};
  const val=v=>typeof v==='number'?v:v&&typeof v.moves==='number'?v.moves+(v.time||0)/1e5:NaN;
  if(t==='all'){if(k==='dm'){const B=O(J('dm-best'));for(const u in B)for(const n in O(B[u]))put(u,n,val(B[u][n]))}
    else for(let i=0;i<localStorage.length;i++){const q=localStorage.key(i);if(q===k+'-best'||q.startsWith(k+'-best-')){const B=O(J(q));for(const n in B)put(q,n,val(B[n]))}}}
  else for(const r of log)if(r.d>=a&&r.d<=b)put(r.u||r.k||'',r.n,k==='dm'?val(r):r.s);
  const w=new Map();for(const u in lists){const l=[...lists[u]];if(l.length<2)continue;const v=l.map(x=>x[1]),m=(low||k==='dm')?Math.min(...v):Math.max(...v);if(!m&&cnt)continue;
    const f=l.filter(x=>x[1]===m);if(f.length===1)w.set(f[0][0],(w.get(f[0][0])||0)+1)}
  if(!w.size)return null;const m=Math.max(...w.values()),f=[...w].filter(x=>x[1]===m);return f.length===1?f[0][0]:null}
function stats(t){const [a,b]=span(t),list=window.HUB.names,names=new Set(list),Z=O(J('zt-zeit')),M=O(J('zt-mal')),P=new Map(),G={};
  for(const n of list)P.set(n,{n,sec:0,mal:0,g:{},days:new Set(),win:[],capped:0});
  const cell=(n,k)=>{const p=P.get(n);return p.g[k]||(p.g[k]={sec:0,mal:0})};
  const plays={};   // Name|Tag|Spiel -> Runden aus dem Log
  const logs={};for(const k in GID){const l=J(k+'-log');logs[k]=Array.isArray(l)?l.filter(r=>r&&typeof r.d==='string'&&typeof r.n==='string'):[];
    for(const r of logs[k])if(names.has(r.n)&&r.d>=a&&r.d<=b){const q=r.n+'|'+r.d+'|'+k;plays[q]=(plays[q]||0)+1}}
  for(const n of list){const z=has(Z,n)?O(Z[n]):{},m=has(M,n)?O(M[n]):{};
    for(const d in z)if(d>=a&&d<=b){let s=0;for(const k in O(z[d]))if(z[d][k]>0&&has(GID,k)){cell(n,k).sec+=z[d][k];s+=z[d][k]}
      if(s){const p=P.get(n);p.sec+=s;p.days.add(d);p.capped+=Math.min(CAP,Math.floor(s/60))}}
    for(const d in m)if(d>=a&&d<=b)for(const k in O(m[d]))if(m[d][k]>0&&has(GID,k)){const q=n+'|'+d+'|'+k;plays[q]=Math.max(plays[q]||0,m[d][k])}}
  for(const q in plays){const x=q.split('|'),k=x.pop(),d=x.pop(),n=x.join('|'),p=P.get(n);if(!p)continue;cell(n,k).mal+=plays[q];p.mal+=plays[q];p.days.add(d)}
  for(const k in GID){const w=best(k,t,a,b,names,logs[k]);let s=0,m=0;for(const p of P.values())if(p.g[k]){s+=p.g[k].sec;m+=p.g[k].mal}if(w)P.get(w).win.push(k);if(s||m||w)G[k]={k,sec:s,mal:m,win:w}}
  for(const p of P.values()){p.ng=Object.keys(p.g).length;p.pts=p.capped+p.ng*PG+p.win.length*PW}
  const rank=[...P.values()].sort((x,y)=>y.pts-x.pts||y.sec-x.sec||y.mal-x.mal);rank.forEach((p,i)=>p.r=i&&rank[i-1].pts===p.pts?rank[i-1].r:i+1);
  return{rank,games:Object.values(G).sort((x,y)=>y.sec-x.sec||y.mal-x.mal)}}
/* ---------- Preise: Sieger abgeschlossener Monate/Jahre werden immer frisch aus den Ständen berechnet (nichts Eigenes gespeichert) ----------
   Rahmen: Monats-Sieger den ganzen nächsten Monat, Jahres-Sieger das ganze nächste Jahr. Preis-Figur: für immer. */
let WC=null;
function winners(){if(WC)return WC;const now=ds(new Date()),set=new Set(),days=new Set(),Z=O(J('zt-zeit')),ad=d=>{if(/^\d{4}-\d\d-\d\d$/.test(d)){set.add(d.slice(0,7));days.add(d)}};for(const n in Z)for(const d in O(Z[n]))ad(d);
  for(const k in GID){const l=J(k+'-log');if(Array.isArray(l))for(const r of l)if(r&&typeof r.d==='string')ad(r.d)}
  const W={},one=(a,b)=>{const l=stats([a,b]).rank.filter(p=>p.r===1&&p.pts>0);return l.length===1?l[0].n:null},M={},Y={};
  for(const m of set)if(/^\d{4}-\d\d$/.test(m)&&m<now.slice(0,7)){const w=one(m+'-01',m+'-31');if(w)M[m]=w}
  for(const y of new Set([...set].map(m=>m.slice(0,4))))if(/^\d{4}$/.test(y)&&y<now.slice(0,4)){const w=one(y+'-01-01',y+'-12-31');if(w)Y[y]=w}
  const wk=new Set();for(const x of days){const q=new Date(+x.slice(0,4),+x.slice(5,7)-1,+x.slice(8));wk.add(ds(back(q,(q.getDay()+6)%7)))}
  const tw=ds(monday());for(const m of wk)if(m<tw){const q=new Date(+m.slice(0,4),+m.slice(5,7)-1,+m.slice(8)),w=one(m,ds(back(q,-6)));if(w)W[m]=w}
  const d=new Date(),lm=ds(new Date(d.getFullYear(),d.getMonth()-1,1)).slice(0,7),ly=String(d.getFullYear()-1);
  return WC={W,M,Y,lm,ly,lmW:M[lm]||null,lyW:Y[ly]||null}}
const won=n=>{const w=winners();return{m:Object.values(w.M).filter(x=>x===n).length,y:Object.values(w.Y).filter(x=>x===n).length}};
const frame=n=>{const w=winners();return w.lyW===n?' rf-y':w.lmW===n?' rf-m':''};
/* Preise (Dion 2026-12-30): Woche = Medaille, Monat = silberne Trophäe, Jahr = goldene Trophäe, die jedes Jahr anders aussieht.
   Jahr: 6 Aufsätze x 5 Edelsteine, erst nach 30 Jahren gleich. Reihenfolge nie ändern, sonst sehen alte Trophäen anders aus. */
const Q='#1b1f3b',SG='stroke="#6b3f00" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"',pa=(d,f,x=SG)=>`<path d="${d}" fill="${f}" ${x}/>`,ci=(x,y,r,f,z=SG)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${z}/>`;
const GEM=[['#ff4f8b','#ffb3cf'],['#2fa8ff','#b5e2ff'],['#2fd6a3','#c2ffe9'],['#9b6bff','#dccbff'],['#ff5a3c','#ffc7b0']];
const TOP=[
 /* Krone mit Strahlen */ g=>pa('M60 2V-6M38 8L32 1M82 8L88 1','none','stroke="#ffe14d" stroke-width="4" stroke-linecap="round"')+pa('M36 42L30 12L46 25L60 6L74 25L90 12L84 42Z','#ffe14d')+ci(30,11,4,g[0])+ci(60,6,4.5,g[0])+ci(90,11,4,g[0])+pa('M36 42L35 34H85L84 42Z','#e09a00'),
 /* Rakete */ g=>pa('M48 40Q50 52 60 56Q70 52 72 40Z','#ff7a1a')+pa('M45 26L32 42L46 40ZM75 26L88 42L74 40Z',g[0])+pa('M60 -8Q80 10 74 42H46Q40 10 60 -8Z','#fff3c4')+pa('M60 -8Q70 1 73 11H47Q50 1 60 -8Z',g[0])+ci(60,22,7,'#7fd8ff'),
 /* Drache */ g=>pa('M34 24L10 4Q14 26 4 34Q20 32 34 42ZM86 24L110 4Q106 26 116 34Q100 32 86 42Z',g[0])+pa('M42 16L38 -6L53 8ZM78 16L82 -6L67 8Z','#fff3c4')+pa('M38 44Q34 8 60 6Q86 8 82 44Z','#ffc21a')+pa('M44 44Q46 28 60 28Q74 28 76 44Z','#ffe89a')+ci(50,22,4.5,'#fff')+ci(70,22,4.5,'#fff')+ci(51,23,2,Q,'')+ci(69,23,2,Q,'')+ci(55,36,1.8,Q,'')+ci(65,36,1.8,Q,''),
 /* Gamepad */ g=>pa('M28 16Q30 6 42 8H78Q90 6 92 16L98 36Q98 46 88 44L76 34H44L32 44Q22 46 22 36Z','#ffc21a')+pa('M40 15V27M34 21H46','none',`stroke="${Q}" stroke-width="5" stroke-linecap="round"`)+ci(75,17,4,g[0])+ci(84,24,4,g[1])+pa('M60 8V-4','none')+ci(60,-6,4,g[0]),
 /* Planet */ g=>ci(60,20,22,g[0])+pa('M42 12Q56 18 78 9M40 26Q58 34 80 28','none',`stroke="${g[1]}" stroke-width="5" stroke-linecap="round"`)+pa('M39 27Q14 38 20 42Q34 48 74 28Q106 10 100 2Q95 -3 80 9','none','stroke="#6b3f00" stroke-width="10" stroke-linecap="round"')+pa('M39 27Q14 38 20 42Q34 48 74 28Q106 10 100 2Q95 -3 80 9','none','stroke="#ffe14d" stroke-width="5" stroke-linecap="round"'),
 /* Blitz im Stern */ g=>pa('M60 -10L69 9L90 6L79 23L92 40L70 37L60 48L50 37L28 40L41 23L30 6L51 9Z','#ffe14d')+pa('M64 3L48 25H58L54 41L73 18H62Z',g[0])];
function cup(k,t){
  if(k==='w')return`<svg viewBox="0 0 100 118" class="rl-cup w" role="img" aria-label="Wochen-Medaille"><path d="M22 4H44L56 48L40 58ZM78 4H56L44 48L60 58Z" fill="#ff4f8b" stroke="${Q}" stroke-width="3" stroke-linejoin="round"/><path d="M33 4L48 52M67 4L52 52" stroke="#fff" stroke-width="5"/><circle cx="50" cy="78" r="36" fill="#e8954f" stroke="#6e3a14" stroke-width="3"/><circle cx="50" cy="78" r="28" fill="#ffc48a" stroke="#b5642a" stroke-width="2.500"/><path d="M27 66Q34 53 48 51" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/><path d="M50 55L53 62L60 62L54.500 66.500L56.500 73L50 69L43.500 73L45.500 66.500L40 62L47 62Z" fill="#b5642a"/><text x="50" y="91" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="800" font-size="14.500" fill="#4a2408">${t}</text></svg>`;
  if(k==='m'){const s='stroke="#4d5a78" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
    return`<svg viewBox="0 0 100 118" class="rl-cup m" role="img" aria-label="Monats-Trophäe"><path d="M26 20H8Q8 48 32 50M74 20H92Q92 48 68 50" fill="none" stroke="#4d5a78" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M26 20H8Q8 48 32 50M74 20H92Q92 48 68 50" fill="none" stroke="#dfe6f3" stroke-width="4"/><path d="M22 12H78Q80 60 50 68Q20 60 22 12Z" fill="#eef3fb" ${s}/><path d="M64 14H76Q77 52 54 64Q66 44 64 14Z" fill="#b3c0d8"/><path d="M50 22L55 33L67 34L58 42L61 54L50 47L39 54L42 42L33 34L45 33Z" fill="#7fb8ff" stroke="#4d5a78" stroke-width="2"/><path d="M44 67H56L58 82H42Z" fill="#b3c0d8" ${s}/><rect x="15" y="82" width="70" height="32" rx="6" fill="#2a3358" stroke="${Q}" stroke-width="3"/><rect x="20" y="87" width="60" height="22" rx="3" fill="#eef3fb"/><text x="50" y="103" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="800" font-size="15" fill="${Q}">${t}</text><path d="M31 18Q29 34 36 48" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>`}
  const n=((+t-2026)%30+30)%30,g=GEM[n%5];
  return`<svg viewBox="0 -14 120 184" class="rl-cup y" role="img" aria-label="Jahres-Trophäe">${TOP[n%6](g)}
   ${pa('M30 54Q0 44 2 62Q4 90 38 98L36 86Q16 80 15 64Q20 60 31 66ZM90 54Q120 44 118 62Q116 90 82 98L84 86Q104 80 105 64Q100 60 89 66Z','#ffb000')}
   ${pa('M24 46H96Q98 104 60 114Q22 104 24 46Z','#ffd03a')}${pa('M78 48H94Q95 98 66 110Q80 84 78 48Z','#e89c00','')}${pa('M20 40H100V50H20Z','#ffe98a')}
   ${pa('M60 60L78 74L60 98L42 74Z',g[0])}${pa('M60 60L68 74L60 98L52 74ZM42 74H78','none',`stroke="${g[1]}" stroke-width="2.500" stroke-linejoin="round"`)}${pa('M33 56Q32 78 42 92','none','stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".85"')}
   ${pa('M52 112H68L70 124H50Z','#ffb000')}${pa('M40 124H80L86 134H34Z','#ffe98a')}<rect x="20" y="134" width="80" height="32" rx="6" fill="#2a1245" stroke="${Q}" stroke-width="3"/><rect x="28" y="139" width="64" height="22" rx="3" fill="#ffe14d"/><text x="60" y="156" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="900" font-size="18" fill="${Q}">${t}</text></svg>`}
const troph=n=>{const w=winners(),f=(o,k,t)=>Object.keys(o).filter(x=>o[x]===n).sort().reverse().map(x=>[k,t(x)]);
  return[...f(w.Y,'y',x=>x),...f(w.M,'m',x=>x.slice(5)+'/'+x.slice(2,4)),...f(w.W,'w',x=>{const e=ds(back(new Date(+x.slice(0,4),+x.slice(5,7)-1,+x.slice(8)),-6));return e.slice(8)+'.'+e.slice(5,7)+'.'})]};
const prz=n=>{const l=troph(n).map(x=>cup(...x));l.splice(troph(n).filter(x=>x[0]==='y').length,0,...(window.RANG.extra?window.RANG.extra(n):[]));return l};
const shelf=(n,mx=12)=>{const l=prz(n);return l.length?`<div class="rl-sh" data-notr>${l.slice(0,mx).join('')}${l.length>mx?`<b>+${l.length-mx}</b>`:''}</div>`:''};
const MON=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
const mname=m=>`${MON[+m.slice(5)-1]} ${m.slice(0,4)}`;
/* Einmal feiern, wenn der Monat oder das Jahr vorbei ist */
function party(){const w=winners(),me=window.HUB.me,k='ng-auf-preis';let s={};s=O(J(k));const y=w.lyW===me&&s.y!==w.ly,m=w.lmW===me&&s.m!==w.lm;if(!y&&!m||document.querySelector('.pf-dlg,.dlg.show,.sy-dlg'))return;
  localStorage.setItem(k,JSON.stringify({y:w.lyW===me?w.ly:s.y,m:w.lmW===me?w.lm:s.m}));
  const p=(t,id,x,f)=>`<h2>${t}</h2><div class="rl-pz">${cup(...(id==='goldhamster'?['m',w.lm.slice(5)+'/'+w.lm.slice(2,4)]:['y',w.ly]))}${window.PROFIL?PROFIL.fig(id):''}</div><p><b>${x}</b></p><p>${f}</p>`;
  win(`${y?p(`Du bist Spieler des Jahres ${w.ly}!`,'diamantdrache','Die Trophäe und der Diamant-Drache gehören jetzt dir.','Dein Bild funkelt das ganze Jahr.'):''}${m?p(`Du bist Spieler des Monats!`,'goldhamster','Die Trophäe und der Gold-Hamster gehören jetzt dir.','Dein Bild hat einen Monat lang einen goldenen Rahmen.'):''}`)}
function win(h){const d=document.createElement('div');d.className='dlg show';d.setAttribute('role','dialog');d.innerHTML=`<div class="box rl-win">${h}<button class="go">🎉 Juhu!</button></div>`;
  document.body.appendChild(d);d.querySelector('.go').onclick=()=>d.remove();[523,659,784,1047].forEach((f,i)=>setTimeout(()=>window.HUB.beep(f,.2),i*130));
  if(!matchMedia('(prefers-reduced-motion:reduce)').matches)for(let i=0;i<70;i++){const c=document.createElement('i');c.className='rl-co';c.style.cssText=`left:${Math.random()*100}vw;background:${['#ffcc1f','#ff4f8b','#2fd6a3','#7fe3ff'][i%4]};animation-duration:${1.6+Math.random()*1.8}s;animation-delay:${Math.random()*.5}s`;document.body.appendChild(c);setTimeout(()=>c.remove(),4200)}}
/* Tage hintereinander gespielt (heute oder gestern noch dabei) */
function streak(n){const D=new Set(),Z=O(O(J('zt-zeit'))[n]);for(const d in Z)if(Object.values(O(Z[d])).some(v=>v>0))D.add(d);for(const k in GID){const l=J(k+'-log');if(Array.isArray(l))for(const r of l)if(r&&r.n===n)D.add(r.d)}
  let d=new Date(),c=0;if(!D.has(ds(d)))d=back(d,1);while(D.has(ds(d))){c++;d=back(d,1)}return c}
const dur=s=>{if(s<60)return s>0?'unter 1 Min.':'0 Min.';const m=Math.floor(s/60),h=Math.floor(m/60);return h?`${h} Std. ${m%60} Min.`:`${m} Min.`};
const av=n=>window.HUB.avatar(n),nm=n=>`<span data-notr>${esc(n)}</span>`,gname=k=>{const g=window.HUB.games.find(x=>x.id===GID[k]);return g?g.name:k};
const art=k=>window.HUB.art(GID[k]);
const CSS=`.rlb{display:inline-flex;align-items:center;gap:8px;min-height:48px;padding:4px 18px;border-radius:999px;background:var(--sun);color:#14204a;font-size:18px;font-weight:800;box-shadow:0 4px 0 rgba(0,0,0,.18)}.rlb:active{transform:translateY(3px);box-shadow:none}
@media (max-width:640px){.whorow .hi{display:none}}
#rlDlg .box{max-width:560px;padding:0;height:min(94dvh,860px);max-height:94dvh;overflow:auto;overscroll-behavior:contain}
.rl-h{position:sticky;top:0;z-index:3;background:inherit;padding:14px 16px 10px;display:grid;grid-template-columns:1fr auto;gap:8px;align-items:center;border-radius:24px 24px 0 0}.rl-h h2{margin:0!important;font-size:27px!important}.rl-h .seg{grid-column:1/-1;flex-wrap:nowrap}.rl-h .seg button{padding:6px 4px}
.rl-x{width:44px;min-height:44px;padding:0;background:var(--soft);color:var(--ink);border-radius:14px;font-size:18px}
.rl-b{padding:0 16px 20px}.rl-t{text-align:center;font-weight:800;font-size:19px;margin:6px 0 0}
.rl-pod{display:grid;grid-template-columns:1fr 1.15fr 1fr;gap:8px;align-items:end;margin:8px 0 12px;text-align:center}
.rl-p{display:grid;justify-items:center;gap:2px;font-weight:800;min-width:0}.rl-p b{max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.rl-p .av{width:56px;height:56px;font-size:26px}.rl-p.p1 .av{width:78px;height:78px;font-size:36px}
.rl-p .kr{font-size:32px;line-height:1;margin-bottom:-6px;animation:rlk 1.8s ease-in-out infinite;z-index:1}@keyframes rlk{50%{transform:translateY(-5px) rotate(-5deg)}}
.rl-s{width:100%;border-radius:14px 14px 0 0;display:grid;place-content:center;color:#14204a;animation:rls .5s cubic-bezier(.2,1.3,.4,1) both;transform-origin:bottom;line-height:1.1;font-size:22px}@keyframes rls{from{transform:scaleY(.1)}}.rl-s small{font-size:13px;opacity:.8}
.p1 .rl-s{height:92px;background:#ffcc1f}.p2 .rl-s{height:66px;background:#cfd8ea}.p3 .rl-s{height:50px;background:#f0ae78}
.rl-l{display:grid;gap:8px;margin:0;padding:0;list-style:none}.rl-l details,.rl-g{background:var(--soft);border-radius:16px}.rl-l summary{display:grid;grid-template-columns:30px 44px minmax(0,1fr) auto;gap:8px;align-items:center;padding:8px 12px;min-height:60px;cursor:pointer;list-style:none;font-weight:800;font-size:18px}.rl-l summary::-webkit-details-marker{display:none}
.rl-l .me summary{box-shadow:inset 0 0 0 3px var(--sun);border-radius:16px}.rl-l .av{width:42px;height:42px}.rl-l summary>span:nth-child(3){min-width:0;line-height:1.2}.rl-l summary small{display:block;font-size:13px;font-weight:600;opacity:.8}.rl-r{text-align:center}.rl-pt{text-align:right;line-height:1.1}
.rl-d{padding:2px 14px 12px;font-size:15px}.rl-d p{margin:2px 0;display:flex;justify-content:space-between;gap:10px}.rl-bar{height:8px;border-radius:9px;background:rgba(127,140,180,.25);overflow:hidden;margin-bottom:7px}.rl-bar i{display:block;height:100%;background:var(--mint);border-radius:9px}
.rl-ti{display:grid;grid-template-columns:1fr 1fr;gap:8px}.rl-ti>div{background:var(--soft);border-radius:16px;padding:10px;display:grid;justify-items:center;text-align:center;gap:3px;font-weight:800;line-height:1.2;min-width:0;align-content:start}.rl-ti>div:last-child:nth-child(odd){grid-column:1/-1}.rl-ti .ti{font-size:14px;opacity:.85}.rl-ti small{font-weight:600}
.rl-gs{display:grid;gap:8px}.rl-g{display:grid;grid-template-columns:72px minmax(0,1fr);gap:10px;align-items:center;padding:8px;font-weight:800;line-height:1.2}.rl-g svg{display:block;width:72px;height:45px;border-radius:9px}.rl-g small{display:block;font-weight:600;font-size:13.5px}
.rl-n{font-size:14px;opacity:.85;line-height:1.35;margin-top:12px!important}.rl-em{text-align:center;padding:24px 8px;font-weight:700}.rl-em b{display:block;font-size:44px}
.rl-last{background:var(--soft);border-radius:14px;padding:8px 12px;font-weight:700;display:flex;align-items:center;gap:10px;margin:0 0 10px!important}.rl-last .av{width:34px;height:34px;font-size:16px}
.av.rf-m{box-shadow:0 0 0 3px #ffc21a,0 0 0 5px #a86f00,0 0 12px #ffc21a99}.av.rf-y{animation:rfy 3s linear infinite}@keyframes rfy{0%,100%{box-shadow:0 0 0 4px #7fe3ff,0 0 16px #7fe3ff}33%{box-shadow:0 0 0 4px #ff8fe0,0 0 16px #ff8fe0}66%{box-shadow:0 0 0 4px #b28cff,0 0 16px #b28cff}}html.cyber .av.rf-m,html.cyber .av.rf-y{clip-path:none}
.rl-l summary small span{white-space:nowrap}.rl-pr>span:last-child{flex:1 1 210px}.rl-pr.wk>span:last-child{flex-basis:150px}.rl-pr{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:8px 12px;background:var(--soft);border-radius:16px;padding:10px 12px;margin:0 0 12px;line-height:1.25}.rl-pr small{display:block;font-size:14px}.rl-pr .pf-av{width:64px;height:64px}.rl-hl{display:flex;justify-content:space-between;align-items:center;gap:10px;background:var(--soft);border-radius:14px;padding:8px 14px;font-weight:700}.rl-hl>span:last-child{display:flex;align-items:center;gap:10px}.rl-hl .av{width:32px;height:32px;font-size:15px}
.rl-win{text-align:center}.rl-kr{font-size:58px;line-height:1.1}.rl-pz{display:flex;justify-content:center;align-items:center;gap:22px;margin:14px 0}.rl-pr .rl-cup.y{width:76px}.rl-pz .rl-cup{width:126px;animation:rlk 1.8s ease-in-out infinite}.rl-cup{display:block;filter:drop-shadow(0 3px 2px rgba(0,0,0,.25))}.rl-cup.y{filter:drop-shadow(0 0 6px #ffc21a)}.rl-pr .rl-cup{width:52px;flex:none}.rl-sh{display:flex;flex-wrap:wrap;gap:8px;align-items:end;border-bottom:7px solid #8a5a3c;padding:4px 6px 0;border-radius:0 0 5px 5px}.rl-sh .rl-cup{width:56px}.rl-sh .rl-cup.w{width:46px}.rl-sh .rl-cup.y{width:76px}.rl-sh b{align-self:center}.rl-sk{background:var(--soft);border-radius:16px;padding:10px 12px}html.cyber .rl-sk{border-radius:0}html.cyber .rl-sh{border-color:#00f0ff;border-width:3px;border-radius:0}html.edel .rl-sh{border-color:var(--sun);border-width:2px;border-radius:0}.rl-sk>div:first-child{display:flex;align-items:center;gap:8px;margin-bottom:6px}.rl-sk>div:first-child span:last-child{margin-left:auto;font-size:14px}.rl-sk .av{width:34px;height:34px;font-size:16px}.rl-pz .pf-av{width:110px;height:110px;box-shadow:0 0 0 5px #ffc21a,0 0 30px #ffc21a88}.rl-win .go{margin-top:12px;min-width:160px}.rl-co{position:fixed;top:-20px;width:10px;height:16px;z-index:9;pointer-events:none;animation:rlco linear forwards}@keyframes rlco{to{transform:translateY(112vh) rotate(720deg)}}
html.cyber .rl-h .seg button{font-size:13.5px;letter-spacing:0;padding:6px 1px}html.edel .rl-h .seg button{padding:6px 1px;font-size:15px;text-align:center}html.cyber .rl-pr,html.cyber .rl-hl{border-radius:0}.rl-h .seg{gap:5px}@media (max-width:420px){.rl-h .seg button{font-size:15px;padding:6px 1px}}
html.cyber .rlb{border-radius:0;background:#0d0f12;color:#ff2bd6;box-shadow:inset 0 0 0 2px #ff2bd6,0 0 14px #ff2bd644;font-family:Orbitron,sans-serif;font-size:14px;text-transform:uppercase;clip-path:polygon(10px 0,100% 0,100% calc(100% - 10px),calc(100% - 10px) 100%,0 100%,0 10px)}
html.cyber .rl-h{border-radius:0}html.cyber .rl-x,html.cyber .rl-l details,html.cyber .rl-g,html.cyber .rl-ti>div,html.cyber .rl-last,html.cyber .rl-s,html.cyber .rl-g svg,html.cyber .rl-l .me summary{border-radius:0}html.cyber .rl-s{background:#14171b;color:#00f0ff;box-shadow:inset 0 3px 0 #00f0ff;font-family:Orbitron,sans-serif;font-size:18px}html.cyber .p1 .rl-s{color:#ff2bd6;box-shadow:inset 0 3px 0 #ff2bd6,0 0 22px #ff2bd633}html.cyber .p3 .rl-s{color:#39ff88;box-shadow:inset 0 3px 0 #39ff88}html.cyber .rl-bar,html.cyber .rl-bar i{border-radius:0}
html.edel .rlb{background:transparent;color:var(--sun);box-shadow:inset 0 0 0 1px var(--sun);border-radius:12px;font-size:16px;font-weight:600}html.edel .rl-h{border-radius:16px 16px 0 0}html.edel .rl-s{border-radius:8px 8px 0 0;background:var(--soft);color:var(--ink);box-shadow:inset 0 2px 0 var(--dim)}html.edel .p1 .rl-s{color:var(--sun);box-shadow:inset 0 2px 0 var(--sun)}html.edel .rl-l details,html.edel .rl-g,html.edel .rl-ti>div,html.edel .rl-last{border-radius:12px}html.edel .rl-l summary,html.edel .rl-p,html.edel .rl-ti>div,html.edel .rl-g{font-weight:600}
@media (prefers-reduced-motion:reduce){.rl-p .kr,.rl-s{animation:none}}`;
let tab='week';
const wl=()=>{const n=7-(new Date().getDay()+6)%7;return n===1?'⏳ Heute ist der letzte Tag!':`⏳ Noch ${n} Tage`};
const left=mo=>{const d=new Date(),e=mo?new Date(d.getFullYear(),d.getMonth()+1,1):new Date(d.getFullYear()+1,0,1),n=Math.round((e-back(d,0))/864e5);return n===1?'⏳ Heute ist der letzte Tag!':`⏳ Noch ${n} Tage`};
const cr=['🥇','🥈','🥉'];
function draw(){window.RANG.neu();const W=winners(),S=stats(tab),act=S.rank.filter(p=>p.pts>0||p.sec>0||p.mal>0),T={day:'Spieler des Tages',week:'Spieler der Woche',month:'Spieler des Monats',year:'Spieler des Jahres',all:'Bester Spieler insgesamt'}[tab];
  for(const b of $('rlSeg').children){b.classList.toggle('on',b.dataset.t===tab);b.setAttribute('aria-pressed',b.dataset.t===tab)}
  let h='';
  if(tab==='week'){h+=`<div class="rl-pr wk">${cup('w',ds(back(monday(),-6)).slice(8)+'.'+ds(back(monday(),-6)).slice(5,7)+'.')}<span><b>🎁 Preis für den Spieler der Woche</b><small>Eine Medaille für deinen Trophäen-Schrank.</small><small>${wl()}</small></span></div>`;const L=stats('last').rank.filter(p=>p.r===1&&p.pts>0);if(L.length===1)h+=`<p class="rl-last">${av(L[0].n)}<span><span>Letzte Woche:</span> ${nm(L[0].n)} 👑</span></p>`}
  if(tab==='month'||tab==='year'){const mo=tab==='month',w=mo?W.lmW:W.lyW;
    if(w)h+=`<p class="rl-last">${av(w)}<span><span>${mo?mname(W.lm):W.ly}:</span> ${nm(w)} 👑</span></p>`;
    h+=`<div class="rl-pr">${cup(mo?'m':'y',mo?ds(new Date()).slice(5,7)+'/'+ds(new Date()).slice(2,4):ds(new Date()).slice(0,4))}${window.PROFIL?PROFIL.fig(mo?'goldhamster':'diamantdrache'):''}<span><b>${mo?'🎁 Preis für den Spieler des Monats':'🎁 Preis für den Spieler des Jahres'}</b><small>${mo?'Die silberne Trophäe und der Gold-Hamster für immer. Dazu einen Monat lang ein goldener Rahmen.':'Die goldene Trophäe und der Diamant-Drache für immer. Jedes Jahr sieht sie anders aus! Dazu ein Jahr lang ein funkelnder Rahmen.'}</small><small>${left(mo)}</small></span></div>`}
  if(window.RANG.schrank)h=`<button class="pf-me alt ts-open" data-ts="${window.HUB.names.indexOf(window.HUB.me)}">🏆 Mein Trophäen-Schrank</button>`+h;
  if(!act.length){$('rlB').innerHTML=h+`<div class="rl-em"><b>🎮</b>${tab==='day'?'Heute hat noch niemand gespielt.':'Hier ist noch nichts.'}<br>Spiel eine Runde, dann geht es los!</div>`;return}
  const po=(p,i)=>p?`<div class="rl-p p${i}">${i===1?'<span class="kr">👑</span>':''}${av(p.n)}<b>${nm(p.n)}</b><div class="rl-s"><span>${p.pts}</span><small>Punkte</small></div></div>`:'<div></div>';
  h+=`<p class="rl-t">${act[1]&&act[1].r===1?'Gleichstand!':T}</p><div class="rl-pod">${po(act[1],2)}${po(act[0],1)}${po(act[2],3)}</div>`;
  h+=`<ul class="rl-l">${act.map(p=>{const g=Object.entries(p.g).sort((a,b)=>b[1].sec-a[1].sec||b[1].mal-a[1].mal),mx=g[0]?Math.max(1,g[0][1].sec):1;
    return`<li class="${p.n===window.HUB.me?'me':''}"><details><summary><span class="rl-r">${cr[p.r-1]||p.r+'.'}</span>${av(p.n)}<span>${nm(p.n)}<small><span>⏱️ ${dur(p.sec)}</span> · <span>🎮 ${p.ng} ${p.ng===1?'Spiel':'Spiele'}</span></small></span><span class="rl-pt">${p.pts}<small>Punkte</small></span></summary><div class="rl-d">
     <p><span>⏱️ Spielzeit</span><b>+${p.capped}</b></p><p><span>🎮 Verschiedene Spiele: ${p.ng}</span><b>+${p.ng*PG}</b></p><p><span>🥇 Bester in ${p.win.length} ${p.win.length===1?'Spiel':'Spielen'}</span><b>+${p.win.length*PW}</b></p>
     ${shelf(p.n)?`<p style="margin-top:10px"><b>🏆 Preise: ${prz(p.n).length}</b></p>${shelf(p.n)}`:''}${g.length?'<p style="margin-top:10px"><b>Am meisten gespielt</b></p>':''}${g.slice(0,5).map(([k,v])=>`<p><span>${esc(gname(k))}</span><span>${v.sec?dur(v.sec):v.mal+'-mal'}</span></p><div class="rl-bar"><i style="width:${v.sec?Math.max(4,100*v.sec/mx):4}%"></i></div>`).join('')}</div></details></li>`}).join('')}</ul>`;
  const top=(f)=>{const s=act.map(p=>[p,f(p)]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]);return s.length&&(s.length<2||s[0][1]>s[1][1])?s[0]:null};
  const ti=[['⏱️ Längste Spielzeit',top(p=>p.sec),v=>dur(v)],['🔁 Am häufigsten gespielt',top(p=>p.mal),v=>v+'-mal'],['🧭 Entdecker',top(p=>p.ng),v=>`${v} ${v===1?'Spiel':'Spiele'}`],['🥇 Rekord-Jäger',top(p=>p.win.length),v=>`Bester in ${v} ${v===1?'Spiel':'Spielen'}`],['🔥 Längste Serie',top(p=>streak(p.n)),v=>`${v} ${v===1?'Tag':'Tage'} am Stück`]].filter(x=>x[1]);
  if(ti.length)h+=`<h3>🏅 Besondere Titel</h3><div class="rl-ti">${ti.map(([t,[p,v],f])=>`<div><span class="ti">${t}</span>${av(p.n)}<span>${nm(p.n)}</span><small>${f(v)}</small></div>`).join('')}</div>`;
  const hm=Object.entries(W.M).sort().reverse(),hy=Object.entries(W.Y).sort().reverse();
  const wt=window.HUB.names.map(n=>[n,prz(n)]).filter(x=>x[1].length).sort((a,b)=>b[1].length-a[1].length);
  if(wt.length)h+=`<h3>🏆 Trophäen-Schränke</h3><div class="rl-gs">${wt.map(([n,l])=>`<div class="rl-sk" role="button" tabindex="0" style="cursor:pointer" data-ts="${window.HUB.names.indexOf(n)}"><div>${av(n)}<b>${nm(n)}</b><span>${l.length===1?'1 Preis':l.length+' Preise'} ›</span></div>${shelf(n)}</div>`).join('')}</div>`;
  else h+=`<p class="rl-n">🏅 Am Montag bekommt der Spieler der Woche die erste Medaille!</p>`;
  if((tab==='all'||tab==='month'||tab==='year')&&(hm.length||hy.length))h+=`<h3>🏆 Ruhmeshalle</h3><div class="rl-gs">${[...hy.map(([y,n])=>['💎',y,n]),...hm.slice(0,12).map(([m,n])=>['🥇',mname(m),n])].map(([i,t,n])=>`<div class="rl-hl"><span>${i} <span>${t}</span></span><span>${av(n)}${nm(n)}</span></div>`).join('')}</div>`;
  if(S.games.length)h+=`<h3>🎮 Beliebteste Spiele</h3><div class="rl-gs">${S.games.slice(0,8).map(g=>`<div class="rl-g">${art(g.k)}<span><span>${esc(gname(g.k))}</span><small>${[g.sec?`<span>⏱️ ${dur(g.sec)}</span>`:'',g.mal?`<span>🔁 ${g.mal}-mal</span>`:''].filter(Boolean).join(' · ')}</small>${g.win?`<small><span>🥇 Bester:</span> ${nm(g.win)}</small>`:''}</span></div>`).join('')}</div>`;
  const Z=O(J('zt-zeit'));let f='';for(const n in Z)for(const d in O(Z[n]))if(!f||d<f)f=d;
  h+=`<h3>❓ So gibt es Punkte</h3><p class="rl-n" style="margin-top:0!important">1 Punkt für jede Minute (höchstens 60 am Tag). 5 Punkte für jedes verschiedene Spiel. 10 Punkte für jedes Spiel, in dem du der Beste bist.</p><p class="rl-n">${f?`<span>Die Spielzeit wird seit dem ${f.slice(8)}.${f.slice(5,7)}. gezählt.</span> `:''}<span>Hier stehen alle Spieler von diesem Gerät und von verbundenen Geräten.</span></p>`;
  $('rlB').innerHTML=h}
async function open(){let d=$('rlDlg');if(!d){d=document.createElement('div');d.className='dlg';d.id='rlDlg';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-labelledby','rlT');
    d.innerHTML=`<div class="box"><div class="rl-h"><h2 id="rlT">🏆 Rangliste</h2><button class="rl-x" aria-label="Schließen">✕</button><div class="seg" id="rlSeg" role="group" aria-label="Zeitraum"><button data-t="day">Heute</button><button data-t="week">Woche</button><button data-t="month">Monat</button><button data-t="year">Jahr</button><button data-t="all">Immer</button></div></div><div class="rl-b" id="rlB"></div></div>`;
    document.body.appendChild(d);const cl=()=>d.classList.remove('show');
    d.addEventListener('click',e=>{if(e.target===d||e.target.closest('.rl-x'))return cl();const b=e.target.closest('[data-t]');if(b){tab=b.dataset.t;window.HUB.beep(740,.06);draw();d.firstElementChild.scrollTop=0}});
    addEventListener('keydown',e=>{if(e.key==='Escape')cl()})}
  draw();d.classList.add('show');d.firstElementChild.scrollTop=0;window.HUB.beep(660,.07);setTimeout(()=>window.HUB.beep(990,.1),80);
  /* Stände der verbundenen Geräte holen, dann neu zeichnen (nicht, wenn gerade etwas aufgeklappt ist) */
  if(window.NGSYNC&&NGSYNC.fam&&await NGSYNC.pull(k=>/^zt-|-(log|best)$|-best-/.test(k))&&d.classList.contains('show')&&!d.querySelector('details[open]')){const y=d.firstElementChild.scrollTop;draw();d.firstElementChild.scrollTop=y}}
const s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s);
const b=document.createElement('button');b.className='rlb';b.id='rlBtn';b.setAttribute('aria-haspopup','dialog');b.textContent='🏆 Rangliste';b.onclick=open;$('whoBtn').after(b);
window.RANG={win,_:{esc,ds,back,dur,nm,av,gname,GID,cup,mname},cup,shelf,stats,open,won,frame,winners,neu(){WC=null;if(window.RANG.evNeu)window.RANG.evNeu()}};
window.HUB.redraw();setTimeout(party,900);
})();
/* ===== Events und Wochen-Challenges (Dion 2026-12-30), hängt hinter rangliste.js =====
   Event: ein Tag, erster Samstag im Januar, März, Mai, Juli, September, November (Dion: „nur so einen Event für einen Tag“), ab 2027-01.
   Woche: jeden Montag 3 neue Challenges, ab Woche 2026-12-28. Je geschaffte Challenge 1 Stern (Wochen und Events zusammen).
   Preise: Event ab 1 Stern Abzeichen, alle 3 = Event-Figur für immer. Sterne schalten Schrank-Aussehen frei (LOOK in schrank.js).
   Alles wird wie die Preise nur aus den Spielständen berechnet. Listen, Reihenfolge und Ziele NIE ändern, sonst ändern sich alte Sterne! */
(()=>{
const R=window.RANG,H=window.HUB,{esc,ds,back,dur,nm,av,gname,GID,cup}=R._;
const FIRST='2027-01-01',WFIRST='2026-12-28';
/* M = Minuten, N = so oft spielen, V = verschiedene aus einer Liste, A = verschiedene insgesamt, D = Tage, T = Familie zusammen */
const M=(k,z)=>({k,z,u:'m',t:`Spiele ${z} Minuten ${gname(k)}`,v:p=>(p.g[k]?p.g[k].sec:0)/60}),N=(k,z)=>({k,z,t:`Spiele ${z}-mal ${gname(k)}`,v:p=>p.g[k]?p.g[k].mal:0}),
 V=(l,z)=>({l,z,t:`Spiele ${z} von diesen Spielen:`,v:p=>l.filter(k=>p.g[k]).length}),A=z=>({z,t:`Probiere ${z} verschiedene Spiele aus`,v:p=>p.ng}),D=z=>({z,t:`Spiele an ${z} verschiedenen Tagen`,v:p=>p.days.size}),
 T=z=>({z,u:'m',team:1,t:`Spielt alle zusammen ${z} Minuten`,v:(p,S)=>S.rank.reduce((a,x)=>a+x.sec,0)/60});
/* m = Spiele für die Minuten-Challenge, l = Spiele-Liste, x = dritte Challenge; wechselt jedes Jahr */
const EV=[
 {id:'e1',n:'Winter-Spiele',i:'❄️',f:'frostyeti',c:['#2a6fd6','#8fe0ff'],d:'Es schneit bei Dion Games!',m:['hr','bowl','drift'],l:['chess','dm','ttt','bs','wire'],x:['drift','wire','hr']},
 {id:'e2',n:'Weltraum-Tag',i:'🚀',f:'weltraumwal',c:['#3a1f8f','#c86bff'],d:'Flieg los zu den Sternen!',m:['gman','orb','pin'],l:['gman','pin','laser','gflip','orb'],x:['pin','gflip','laser']},
 {id:'e3',n:'Sport-Fest',i:'🏅',f:'tortiger',c:['#12875f','#ffd84a'],d:'Auf die Plätze, fertig, los!',m:['sball','footy','bowl'],l:['pen','fk','footy','bowl','golf','strike'],x:['pen','aim','fk']},
 {id:'e4',n:'Sommer-Party',i:'🏖️',f:'surfkroete',c:['#0091b8','#ffd257'],d:'Sonne, Strand und Spiele!',m:['golf','flip','pin'],l:['flip','golf','bowl','aim','run'],x:['flip','run','golf']},
 {id:'e5',n:'Roboter-Alarm',i:'🤖',f:'turborobo',c:['#3d4763','#39ffb0'],d:'Die Roboter sind los!',m:['robo','lab','gman'],l:['robo','lab','laser','bridge','wire'],x:['laser','react','robo']},
 {id:'e6',n:'Hamster-Festival',i:'🐹',f:'partyhamster',c:['#c94f1f','#ffc04d'],d:'Alle Hamster feiern mit!',m:['hg','kar','hr'],l:['hr','run','kar','hg'],x:['run','hr','kar']}];
const WM=['gman','golf','kar','sball','pin','robo','bowl','hr','flip','footy','run','aim','orb'],WN=['tower','drift','dm','laser','fk','gflip','ttt','pen','bridge','react','strike'],WX=[()=>D(3),()=>A(5),()=>T(60),()=>D(4),()=>A(6)];
const WE={n:'Wochen-Challenges',i:'🎯',c:['#3b4fd8','#ff6fae'],d:'Jeden Montag gibt es 3 neue!'};
const pd=s=>new Date(+s.slice(0,4),+s.slice(5,7)-1,+s.slice(8)),days=(a,b)=>Math.round((pd(b)-pd(a))/864e5),mod=(a,n)=>(a%n+n)%n;
function mk(y,i){const d=new Date(y,i*2,1),a=ds(back(d,-mod(6-d.getDay(),7))),E=EV[i],j=mod(y-2027,3);return{E,y,a,b:a,key:`${y}-${E.id}`,q:()=>[M(E.m[j],10),V(E.l,3),j===1?N(E.x[j],3):j===2?A(5):N(E.x[j],2)]}}
function week(d){const a=ds(back(d,mod(d.getDay()-1,7))),i=Math.round(days(WFIRST,a)/7);return{E:WE,w:1,i,a,b:ds(back(pd(a),-6)),key:'w'+a,q:()=>[M(WM[mod(i,WM.length)],10),N(WN[mod(i,WN.length)],3),WX[mod(i,WX.length)]()]}}
function around(){const n=ds(new Date()),y=+n.slice(0,4),l=[];for(const Y of [y,y+1])for(let i=0;i<6;i++){const e=mk(Y,i);if(e.a>=FIRST)l.push(e)}
  return{now:l.find(e=>e.a===n)||null,next:l.find(e=>e.a>n),plan:l.filter(e=>e.a>=n).slice(0,6),week:week(new Date())}}
const cache={};
function result(ev){if(cache[ev.key])return cache[ev.key];const S=R.stats([ev.a,ev.b]),q=ev.q(),m={},g={};for(const p of S.rank){m[p.n]=q.map(c=>{const v=c.v(p,S);return{v,ok:v>=c.z&&(!c.team||p.sec>0||p.mal>0)}});g[p.n]=p.g}return cache[ev.key]={q,m,g,stars:n=>m[n]?m[n].filter(x=>x.ok).length:0}}
/* Alle bisherigen Events eines Spielers: [{ev,s}] */
function history(n){const t=ds(new Date()),o=[];for(let y=2027;y<=+t.slice(0,4);y++)for(let i=0;i<6;i++){const ev=mk(y,i);if(ev.a>t)continue;const s=result(ev).stars(n);if(s)o.push({ev,s})}return o}
function stars(n){let s=history(n).reduce((a,x)=>a+x.s,0);const t=ds(new Date());for(let d=pd(WFIRST);ds(d)<=t;d=back(d,-7))s+=result(week(d)).stars(n);return s}
const badge=(ev,full)=>`<span class="ev-bd${full?' full':''}" style="--a:${ev.E.c[0]};--b:${ev.E.c[1]}" role="img" aria-label="Event-Abzeichen"><i>${ev.E.i}</i><small>${ev.y}</small></span>`;
R.extra=n=>history(n).reverse().map(x=>badge(x.ev,x.s===3));
R.evWon=(n,id)=>history(n).some(x=>x.ev.E.id===id&&x.s===3);
R.evNow=()=>{const a=around();return(a.now||a.next).E.id};
const CSS=`.ev-ban{position:relative;overflow:hidden;display:grid;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:12px;width:100%;max-width:1100px;margin:0 auto 12px;padding:10px 14px;min-height:76px;text-align:left;color:#fff;border-radius:20px;background:linear-gradient(110deg,var(--a),color-mix(in srgb,var(--a) 55%,var(--b)));box-shadow:0 4px 0 rgba(0,0,0,.2);font-weight:800;line-height:1.2}
.ev-ban .pf-av{width:56px;height:56px;box-shadow:0 0 0 3px #ffffffcc}.ev-ban b{font-size:19px;display:block}.ev-ban small span{white-space:nowrap}html.cyber .ev-ban b{font-size:15px}html.cyber .ev-ban small{font-size:12.5px;letter-spacing:0}.ev-ban small{font-size:14px;font-weight:600;opacity:1!important;color:#fff!important}.ev-ban .go{white-space:nowrap;background:#fff;color:#14204a;padding:8px 12px;border-radius:12px;font-size:15px}
.ev-fl{position:absolute;inset:0;pointer-events:none;overflow:hidden}.ev-fl i{position:absolute;top:-24px;font-style:normal;font-size:16px;opacity:.55;animation:evf linear infinite}@keyframes evf{to{transform:translateY(330px) rotate(200deg)}}
#evDlg .box{max-width:540px;padding:0;max-height:94dvh;overflow:auto;overscroll-behavior:contain}.ev-h{position:relative;overflow:hidden;color:#fff;background:linear-gradient(160deg,var(--a),color-mix(in srgb,var(--a) 40%,var(--b)));padding:16px;display:grid;justify-items:center;text-align:center;gap:4px}.ev-h h2{margin:0!important;color:#fff!important;font-size:28px!important;text-shadow:0 2px 0 rgba(0,0,0,.25)}.ev-h p{margin:0!important;font-weight:700;color:#fff!important}.ev-h .pf-av{width:104px;height:104px;box-shadow:0 0 0 5px #ffffffd0;margin:2px 0 6px}
.ev-x{position:absolute;right:10px;top:10px;z-index:2;width:44px;min-height:44px;padding:0;border-radius:14px;background:rgba(0,0,0,.28);color:#fff;font-size:18px}
.ev-st{font-size:28px;letter-spacing:3px;line-height:1.2}.ev-st i{font-style:normal;filter:grayscale(1) brightness(1.4);opacity:.45}.ev-b{padding:12px 16px 18px}
.ev-q{display:grid;grid-template-columns:34px minmax(0,1fr) auto;gap:4px 10px;align-items:center;background:var(--soft);border-radius:16px;padding:10px 12px;margin-bottom:8px;font-weight:700;line-height:1.25}.ev-q>span:first-child{font-size:25px;align-self:start}.ev-q.ok{box-shadow:inset 0 0 0 3px var(--mint)}.ev-q .rl-bar{grid-column:2/-1;margin:0}.ev-q small{display:block;font-weight:600}.ev-q a{color:inherit}
.ev-q a.pl{background:var(--mint);color:#08372a;text-decoration:none;border-radius:12px;padding:9px 12px;font-size:15px;min-height:44px;display:grid;place-items:center;box-sizing:border-box}
.ev-ch{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 6px -44px}.ev-ch a{font-size:14px;padding:11px 9px;border-radius:10px;background:var(--panel);text-decoration:none}.ev-ch a.d::before{content:"✓ "}
.ev-w{display:grid;grid-template-columns:1fr 1fr;gap:8px}.ev-w>div{background:var(--soft);border-radius:16px;padding:12px 8px;display:grid;justify-items:center;text-align:center;gap:4px;font-weight:700;font-size:15px;line-height:1.2;align-content:start}.ev-w .pf-av{width:64px;height:64px}
.ev-bd{position:relative;display:grid;place-items:center;width:64px;height:68px;background:linear-gradient(160deg,var(--b),var(--a));clip-path:polygon(50% 0,100% 22%,100% 74%,50% 100%,0 74%,0 22%);color:#fff}.ev-bd i{font-style:normal;font-size:27px;line-height:1;margin-top:-12px}.ev-bd small{position:absolute;bottom:13px;font-size:12px!important;font-weight:800;opacity:1!important;color:#fff!important;text-shadow:0 1px 2px #000}.rl-sh .ev-bd{width:52px;height:56px;margin-bottom:3px}.rl-sh .ev-bd i{font-size:21px}.rl-sh .ev-bd small{font-size:10px!important;bottom:10px}
.ev-r{display:flex;align-items:center;gap:10px;font-weight:700;padding:5px 2px}.ev-r .av{width:36px;height:36px;font-size:17px}.ev-r span:last-child{margin-left:auto}
.ev-to{position:fixed;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:8;background:#14204a;color:#fff;border-radius:18px;padding:12px 18px;font-weight:800;box-shadow:0 6px 20px #0006;width:max-content;max-width:calc(100vw - 24px);box-sizing:border-box;text-align:center}

.ev-sec{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:18px 0 8px!important}.ev-sec small{font-weight:700}.ev-pl{display:grid;gap:6px}.ev-pl>div{display:grid;grid-template-columns:44px minmax(0,1fr) auto;gap:10px;align-items:center;background:var(--soft);border-radius:14px;padding:7px 12px 7px 8px;font-weight:700;line-height:1.2}.ev-pl .pf-av{width:42px;height:42px}.ev-pl>div:first-child{box-shadow:inset 0 0 0 3px var(--sun)}.ev-lo{display:grid;grid-template-columns:84px minmax(0,1fr);gap:12px;align-items:center;background:var(--soft);border-radius:16px;padding:10px 12px;font-weight:700;line-height:1.3}.ev-lo i{display:grid;place-items:center;height:52px;border-radius:9px;font-style:normal;font-size:24px;background:var(--bg);border-bottom:7px solid var(--bo)}.ev-lo .rl-bar{margin:6px 0 0}.ev-lo small{display:block;font-weight:600}
html.cyber .ev-pl>div,html.cyber .ev-lo,html.cyber .ev-lo i,html.cyber .ev-ban,html.cyber .ev-q,html.cyber .ev-w>div,html.cyber .ev-x,html.cyber .ev-q a.pl,html.cyber .ev-ban .go,html.cyber .ev-ch a,html.cyber .ev-to{border-radius:0}html.cyber .ev-ban{background:linear-gradient(110deg,#0d0f12 35%,color-mix(in srgb,#0d0f12 55%,var(--a)));box-shadow:inset 0 0 0 2px var(--b);clip-path:polygon(12px 0,100% 0,100% calc(100% - 12px),calc(100% - 12px) 100%,0 100%,0 12px)}html.cyber .ev-ban .go,html.cyber .ev-q a.pl{background:#00f0ff;color:#050607}html.cyber .ev-h{background:radial-gradient(circle at 50% 30%,color-mix(in srgb,var(--a) 75%,#000),#0d0f12 75%)}
html.edel .ev-ban{border-radius:14px;box-shadow:inset 0 0 0 1px var(--line);background:linear-gradient(110deg,var(--panel),color-mix(in srgb,var(--panel) 68%,var(--a)));font-weight:600}html.edel .ev-ban .go,html.edel .ev-q a.pl{background:var(--sun);color:var(--on);border-radius:10px}html.edel .ev-h{background:linear-gradient(160deg,color-mix(in srgb,var(--panel) 60%,var(--a)),var(--panel))}html.edel .ev-q,html.edel .ev-w>div{border-radius:12px;font-weight:600}
@media (prefers-reduced-motion:reduce){.ev-fl i{animation:none;top:20%}}`;
{const s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s)}
const flakes=(ev,n)=>`<span class="ev-fl" aria-hidden="true">${Array.from({length:n},(_,i)=>`<i style="left:${(i*37+11)%97}%;animation-duration:${6+i%4*1.7}s;animation-delay:-${i*1.9}s">${ev.E.i}</i>`).join('')}</span>`;
const fig=id=>window.PROFIL?PROFIL.fig(id):'',col=ev=>`--a:${ev.E.c[0]};--b:${ev.E.c[1]}`;
const st=n=>'⭐'.repeat(n)+(n<3?`<i>${'⭐'.repeat(3-n)}</i>`:'');
const url=k=>{const g=H.games.find(x=>x.id===GID[k]);return g?g.url:'#'};
const fd=x=>`${+x.slice(8)}.${+x.slice(5,7)}.`,wleft=ev=>{const n=days(ds(new Date()),ev.b)+1;return n===1?'Letzter Tag!':`Noch ${n} Tage`},soon=n=>n===1?'Morgen!':`in ${n} Tagen`;
/* Eine Leiste auf der Startseite: am Event-Tag das Event, sonst die Wochen-Challenges */
function banner(){let b=document.getElementById('evBan');if(b)b.remove();const X=around(),ev=X.now||X.week,n=days(ds(new Date()),X.next.a);
  b=document.createElement('button');b.id='evBan';b.className='ev-ban';b.style.cssText=col(ev);b.setAttribute('aria-haspopup','dialog');b.onclick=()=>open();
  b.innerHTML=`${flakes(ev,X.now?8:4)}${fig((X.now||X.next).E.f)}<span><b>${X.now?`${ev.E.i} <span>${ev.E.n}</span>`:'🎯 Challenges'}</b><small><span data-notr>⭐ ${result(ev).stars(H.me)}/3</span> · ${X.now?'<span>Nur heute!</span>':`<span>${wleft(ev)}</span>`}</small>${!X.now&&n<=7?`<small style="display:block">${X.next.E.i} <span>${X.next.E.n}</span> <span>${soon(n)}</span></small>`:''}</span><span class="go">Los!</span>`;
  document.querySelector('main').prepend(b)}
const quests=ev=>{const r=result(ev),mine=r.m[H.me]||[],g=r.g[H.me]||{};return r.q.map((c,i)=>{const m=mine[i]||{v:0,ok:false},v=Math.min(c.z,Math.floor(m.v)),l=c.l?`<div class="ev-ch">${c.l.map(k=>`<a href="${url(k)}" class="${g[k]?'d':''}">${esc(gname(k))}</a>`).join('')}</div>`:'';
  return`<div class="ev-q${m.ok?' ok':''}"><span>${m.ok?'⭐':c.team?'👨‍👩‍👦':'🎯'}</span><span><span>${esc(c.t)}</span>${l}<small data-notr>${v} / ${c.z}${c.u?' min':''}</small></span>${c.k&&!m.ok?`<a class="pl" href="${url(c.k)}">Los!</a>`:'<span></span>'}<div class="rl-bar"><i style="width:${100*v/c.z}%"></i></div></div>`}).join('')};
const who=ev=>{const r=result(ev),l=H.names.map(x=>[x,r.stars(x)]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]);return l.map(([x,y])=>`<div class="ev-r">${av(x)}${nm(x)}<span data-notr>${'⭐'.repeat(y)}</span></div>`).join('')};
function draw(){R.neu();const X=around(),ev=X.now||X.week,s=result(ev).stars(H.me),all=stars(H.me),t=ds(new Date()),nx=(R.looks||[]).find(l=>l[6]>all),d=document.getElementById('evDlg').firstElementChild;d.style.cssText=col(ev);
  d.innerHTML=`<div class="ev-h">${flakes(ev,X.now?14:6)}<button class="ev-x" aria-label="Schließen">✕</button>${X.now?fig(ev.E.f):''}<h2>${ev.E.i} <span>${ev.E.n}</span></h2><p>${ev.E.d}</p><p>${X.now?'<span>Nur heute!</span>':`<span data-notr>${fd(ev.a)} – ${fd(ev.b)}</span> · <span>${wleft(ev)}</span>`}</p><div class="ev-st" role="img" aria-label="${s} von 3 Sternen">${st(s)}</div></div>
   <div class="ev-b">${quests(ev)}${X.now?`<div class="ev-w"><div>${badge(ev)}<span>Ab 1 Stern</span><small>Das Event-Abzeichen</small></div><div>${fig(ev.E.f)}<span>Mit allen 3 Sternen</span><small>${PFIG.find(f=>f[0]===ev.E.f)[1]}</small></div></div>`:''}${who(ev)}
   ${X.now?`<h3 class="ev-sec"><span>🎯 Wochen-Challenges</span><small>${wleft(X.week)}</small></h3>${quests(X.week)}`:''}
   <h3 class="ev-sec"><span>🎁 Deine Sterne</span><small data-notr>⭐ ${all}</small></h3>${nx?`<div class="ev-lo" style="--bg:${nx[2]};--bo:${nx[3]}"><i>${nx[5]}</i><span><span>Neues Aussehen für deinen Schrank:</span> <span>${nx[1]}</span><small data-notr>⭐ ${all} / ${nx[6]}</small><div class="rl-bar"><i style="width:${100*all/nx[6]}%;height:100%;border:0"></i></div></span></div>`:'<p class="rl-n">Du hast alle Schränke freigeschaltet!</p>'}
   <h3>🎪 Alle Events</h3><div class="ev-pl">${X.plan.map(e=>{const n=days(t,e.a);return`<div>${fig(e.E.f)}<span>${e.E.i} <span>${e.E.n}</span><small style="display:block"><span data-notr>${pd(e.a).toLocaleDateString(document.documentElement.lang==='en'?'en-GB':'de-DE',{weekday:'short',day:'numeric',month:'long'})}</span></small></span><small>${n===0?'Heute!':n<=60?soon(n):''}</small></div>`}).join('')}</div>
   <p class="rl-n">Alle zwei Monate gibt es an einem Samstag ein Event. Schaff alle 3 Challenges, dann gehört dir die Figur.</p></div>`}
async function open(){let d=document.getElementById('evDlg');if(!d){d=document.createElement('div');d.className='dlg';d.id='evDlg';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label','Challenges');d.innerHTML='<div class="box"></div>';document.body.appendChild(d);const cl=()=>{if(d.classList.contains('show')){d.classList.remove('show');banner()}};d.addEventListener('click',e=>{if(e.target===d||e.target.closest('.ev-x'))cl()});addEventListener('keydown',e=>{if(e.key==='Escape')cl()})}
  draw();d.classList.add('show');d.firstElementChild.scrollTop=0;H.beep(660,.07);setTimeout(()=>H.beep(990,.1),80);
  if(window.NGSYNC&&NGSYNC.fam&&await NGSYNC.pull(k=>/^zt-|-log$/.test(k))&&d.classList.contains('show')){const y=d.firstElementChild.scrollTop;draw();d.firstElementChild.scrollTop=y}}
/* Neue Sterne feiern (ng-auf-ev, nur dieses Gerät): je Zeitraum merken, wie viele schon gefeiert sind */
function party(){if(document.querySelector('.pf-dlg,.dlg.show,.sy-dlg'))return;const X=around(),k='ng-auf-ev';let o={};try{o=JSON.parse(localStorage.getItem(k))||{}}catch(e){}
  const keep={},msg=[];let big=null;for(const ev of [X.now,X.week]){if(!ev)continue;const id=ev.key+'|'+H.me,s=result(ev).stars(H.me),w=o[id]||0;if(s<=w)continue;o[id]=s;if(ev===X.now&&s===3)big=ev;else msg.push(ev===X.now&&!w?'🎖️ Du hast das Event-Abzeichen!':s===3?'🌟 Alle 3 Wochen-Challenges geschafft!':'⭐ Challenge geschafft!')}
  if(!big&&!msg.length)return;for(const x in o)if([X.now,X.week].some(e=>e&&x.startsWith(e.key+'|')))keep[x]=o[x];try{localStorage.setItem(k,JSON.stringify(keep))}catch(e){}
  if(big){R.win(`<h2>${big.E.i} <span>Alle Challenges geschafft!</span></h2><div class="rl-pz">${badge(big,1)}${fig(big.E.f)}</div><p><b>Die Event-Figur gehört jetzt dir.</b></p><p>Du findest sie bei „Mein Bild & Passwort“.</p>`);return}
  const t=document.createElement('div');t.className='ev-to';t.setAttribute('role','status');t.textContent=msg[0];document.body.appendChild(t);setTimeout(()=>t.remove(),4500);[660,880,1175].forEach((f,i)=>setTimeout(()=>H.beep(f,.14),i*90))}
R.evNeu=()=>{for(const x in cache)delete cache[x]};
R.events={badge,around,result,mk,week,history,stars,open};
H.onDraw=()=>{R.neu();banner()};banner();H.redraw();setTimeout(party,1300);
})();
/* ===== Trophäen-Schrank (Dion 2026-12-30: „Jeder kann sein eigenes Trophäen Schrank haben“), hängt hinter events.js =====
   Zeigt alle Preise eines Spielers auf Regalen. Aussehen je Spieler in ng-prof[Name].s (Id aus LOOK, Ids nie umbenennen). */
(()=>{
const R=window.RANG,H=window.HUB,P=window.PROFIL;if(!P)return;const {esc,ds,back,nm,av,cup,mname}=R._;
/* id, Name, Rückwand, Brett, Rahmen, Deko, nötige Sterne (Challenges) */
const LOOK=[['holz','Holz','linear-gradient(#7a4a2b,#5b341c)','#c98a4e','#8f5a30','🪵',0],['eis','Eis-Palast','linear-gradient(#2f7fc4,#173f86)','#d5f3ff','#7cc8f2','❄️',0],['stadion','Stadion','repeating-linear-gradient(90deg,#1f8a4c 0 44px,#1a7a42 44px 88px)','#ffffff','#125c32','⚽',0],
 ['weltall','Weltall','radial-gradient(circle at 25% 20%,#5a2fb0,#160a38 70%)','#b28cff','#4b2f9e','🪐',3],['lava','Vulkan','radial-gradient(circle at 50% 100%,#d8400f,#2b0d10 75%)','#ff9a2e','#5a1a14','🔥',8],['bonbon','Süßigkeiten','repeating-linear-gradient(45deg,#d9468c 0 18px,#c93a7e 18px 36px)','#fff0b8','#ff9ccb','🍭',15],
 ['dschungel','Dschungel','radial-gradient(circle at 80% 15%,#3f9a3a,#0d3b22 75%)','#a8713c','#2c6b2f','🌴',25],['schatz','Schatzkammer','linear-gradient(135deg,#a8741a,#5e3a08)','#ffe14d','#d99a12','👑',40],['regenbogen','Regenbogen','linear-gradient(160deg,#d43c5e,#c9762b 25%,#2f8f57 50%,#2f6fc4 75%,#7a3fc0)','#ffffff','#5b3fd1','🌈',60]];
R.looks=LOOK;
let who=null,all=false;
const day=x=>new Date(+x.slice(0,4),+x.slice(5,7)-1,+x.slice(8));
function list(n){const w=R.winners(),f=o=>Object.keys(o).filter(k=>o[k]===n).sort().reverse(),E=R.events.history(n).slice().reverse(),Y=f(w.Y),M=f(w.M),W=f(w.W);
  const fg=[];if(Y.length)fg.push('diamantdrache');if(M.length)fg.push('goldhamster');for(const x of E)if(x.s===3&&!fg.includes(x.ev.E.f))fg.push(x.ev.E.f);
  return{y:Y.map(x=>({h:cup('y',x),t:'Spieler des Jahres',d:x})),m:M.map(x=>({h:cup('m',x.slice(5)+'/'+x.slice(2,4)),t:'Spieler des Monats',d:mname(x)})),
   w:W.map(x=>{const e=ds(back(day(x),-6));return{h:cup('w',e.slice(8)+'.'+e.slice(5,7)+'.'),t:'Spieler der Woche',d:`${x.slice(8)}.${x.slice(5,7)}. – ${e.slice(8)}.${e.slice(5,7)}.${e.slice(0,4)}`}}),
   e:E.map(x=>({h:R.events.badge(x.ev,x.s===3),t:x.ev.E.n,d:'⭐'.repeat(x.s)})),f:fg.map(id=>({h:P.fig(id),t:PFIG.find(q=>q[0]===id)[1],d:''}))}}
const CSS=`#tsDlg .box{max-width:560px;padding:0;max-height:94dvh;overflow:auto;overscroll-behavior:contain}.ts-b{padding:0 14px 18px}
.ts-w{display:flex;gap:8px;overflow-x:auto;padding:4px 14px 10px;scrollbar-width:none}.ts-w button{flex:none;display:flex;align-items:center;gap:8px;min-height:48px;padding:4px 14px 4px 6px;border-radius:999px;background:var(--soft);color:var(--ink);font-weight:800;font-size:16px}.ts-w button.on{background:var(--sun);color:#14204a}.ts-w .av{width:36px;height:36px;font-size:17px}
.ts-c{border-radius:20px;background:var(--fr);padding:10px;box-shadow:0 5px 0 rgba(0,0,0,.25)}.ts-top{display:flex;align-items:center;justify-content:center;gap:10px;color:#fff;font-weight:800;font-size:20px;line-height:1.15;padding:4px 6px 12px;text-shadow:0 2px 3px rgba(0,0,0,.7)}.ts-top .av{width:52px;height:52px;font-size:24px;text-shadow:none}.ts-top small{display:block;font-size:14px;color:#fff!important;opacity:1!important}
.ts-in{border-radius:12px;background:var(--bg);box-shadow:inset 0 4px 18px rgba(0,0,0,.55);padding:8px 8px 12px;overflow:hidden}
.ts-l{color:#fff;font-weight:800;font-size:14px;margin:8px 2px 2px;display:flex;justify-content:space-between;text-shadow:0 1px 3px #000}
.ts-r{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));align-items:end;justify-items:center;gap:4px;padding:4px 4px 0;border-bottom:10px solid var(--bo);border-radius:0 0 4px 4px;box-shadow:0 5px 6px -2px rgba(0,0,0,.5)}.ts-r+.ts-r{margin-top:12px}
.ts-r button{background:none;padding:0;min-height:48px;width:100%;display:grid;justify-items:center;align-items:end;border-radius:8px;box-shadow:none}.ts-r button:active{transform:scale(.94)}.ts-r .rl-cup{width:100%;max-width:92px}.ts-r .rl-cup.y{max-width:134px}.ts-r .rl-cup.w{max-width:70px}.ts-r .ev-bd{width:64px;height:68px;margin-bottom:3px}.ts-r .ev-bd i{font-size:27px}.ts-r .ev-bd small{bottom:10px;font-size:11px!important}.ts-r .pf-av{width:62px;height:62px;margin-bottom:4px;box-shadow:0 0 0 3px #ffffffc0}
.ts-g{width:100%;display:grid;justify-items:center;filter:brightness(0) invert(1);opacity:.2}.ts-g .rl-cup{filter:none}.ts-q{width:60px;height:60px;margin-bottom:4px;border-radius:50%;display:grid;place-items:center;font-weight:800;font-size:24px;color:#ffffffb0;box-shadow:inset 0 0 0 3px #ffffff55}
.ts-h{text-align:center;font-weight:700;margin:12px 0 0!important;line-height:1.35}.ts-lk{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.ts-lk button{display:grid;justify-items:center;gap:4px;min-height:76px;padding:6px;border-radius:14px;background:var(--soft);color:var(--ink);font-size:14px;font-weight:700;line-height:1.15}.ts-lk button.on{box-shadow:0 0 0 4px var(--sun)}.ts-lk i{display:grid;place-items:center;width:100%;height:42px;border-radius:9px;font-style:normal;font-size:22px;background:var(--bg);border-bottom:6px solid var(--bo);box-sizing:border-box}
#tsDlg h2{font-size:22px!important}.ts-lk .zu i{filter:saturate(.45) brightness(.75)}.ts-lk small{opacity:1!important}.ts-z{position:fixed;inset:0;z-index:9;background:rgba(8,10,30,.86);display:grid;place-content:center;justify-items:center;gap:8px;color:#fff;font-weight:800;font-size:20px;text-align:center;padding:16px}.ts-z>span:first-child{animation:rlk 1.8s ease-in-out infinite}.ts-z .rl-cup{width:min(74vw,46vh,340px)}.ts-z .pf-av{width:190px;height:190px}.ts-z .ev-bd{width:190px;height:204px}.ts-z .ev-bd i{font-size:84px;margin-top:-34px}.ts-z .ev-bd small{font-size:32px!important;bottom:36px}.ts-z b{font-size:26px;margin-top:10px}.ts-z .go{margin-top:12px;min-width:150px}
.ts-open{margin-bottom:12px}html.cyber .ts-w button,html.cyber .ts-c,html.cyber .ts-in,html.cyber .ts-lk button,html.cyber .ts-lk i,html.cyber .ts-r{border-radius:0}html.cyber .ts-w button.on{background:#ff2bd6;color:#050607}html.cyber .ts-c{box-shadow:0 0 0 2px #00f0ff,0 0 18px #00f0ff44}html.edel .ts-w button{font-weight:600;border-radius:12px}html.edel .ts-w button.on{color:var(--on)}html.edel .ts-c{border-radius:14px}
@media (prefers-reduced-motion:reduce){.ts-z>span:first-child{animation:none}}`;
{const s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s)}
const look=n=>LOOK.find(l=>l[0]===P.look(n))||LOOK[0],vars=l=>`--bg:${l[2]};--bo:${l[3]};--fr:${l[4]}`;
let L=null;
function draw(){const n=who,d=document.getElementById('tsDlg'),k=look(n),me=n===H.me,y=ds(new Date()).slice(0,4);L=list(n);const sr=R.events.stars(n);const sum=L.y.length+L.m.length+L.w.length+L.e.length;
  const row=(id,t,per,ghost)=>{const a=L[id],mx=all?a.length:per*2,v=a.slice(0,mx),cells=v.map((x,i)=>`<button data-z="${id}|${i}" aria-label="${esc(x.t)}">${x.h}</button>`);while(!cells.length||cells.length%per)cells.push(ghost);
    let h=`<div class="ts-l"><span>${t}</span><span data-notr>${a.length}</span></div>`;for(let i=0;i<cells.length;i+=per)h+=`<div class="ts-r" style="--n:${per}">${cells.slice(i,i+per).join('')}</div>`;return h};
  const g=x=>`<span class="ts-g" aria-hidden="true">${x}</span>`,q='<span class="ts-q" aria-hidden="true">?</span>',more=!all&&[['y',2],['m',3],['w',4],['e',4],['f',4]].some(([i,p])=>L[i].length>p*2);
  d.firstElementChild.innerHTML=`<div class="rl-h"><h2>🏆 Trophäen-Schrank</h2><button class="rl-x" aria-label="Schließen">✕</button></div>
   ${H.names.length>1?`<div class="ts-w" role="group" aria-label="Spieler">${H.names.map((x,i)=>`<button data-w="${i}" class="${x===n?'on':''}" aria-pressed="${x===n}">${av(x)}${nm(x)}</button>`).join('')}</div>`:''}
   <div class="ts-b"><div class="ts-c" style="${vars(k)}"><div class="ts-top">${k[5]} ${av(n)}<span>${nm(n)}<small><span>${sum===1?'1 Preis':sum+' Preise'}</span> · <span data-notr>⭐ ${sr}</span></small></span> ${k[5]}</div><div class="ts-in">
   ${row('y','🥇 Spieler des Jahres',2,g(cup('y',y)))}${row('m','🥈 Spieler des Monats',3,g(cup('m','')))}${row('w','🏅 Spieler der Woche',4,g(cup('w','')))}${row('e','🎪 Events',4,q)}${row('f','🐹 Preis-Figuren',4,q)}</div></div>
   ${more?'<button class="pf-me alt" data-a="all" style="margin:12px 0 0">Alle Preise zeigen</button>':''}
   <p class="ts-h">${sum?'Tipp auf einen Preis, dann wird er groß.':me?'Noch leer? Werde Spieler der Woche, dann kommt die erste Medaille!':'Hier ist noch Platz für Preise.'}</p>
   ${me?`<h3>🎨 So sieht dein Schrank aus</h3><div class="ts-lk">${LOOK.map(l=>{const zu=l[6]>sr&&l!==k;return`<button data-l="${zu?'':l[0]}" class="${l===k?'on':''}${zu?' zu':''}" aria-pressed="${l===k}" ${zu?'aria-disabled="true"':''} style="${vars(l)}"><i>${zu?'🔒':l[5]}</i><span>${l[1]}</span>${zu?`<small data-notr>⭐ ${l[6]}</small>`:''}</button>`}).join('')}</div><p class="ts-h">Sterne bekommst du bei den Challenges.</p>`:''}</div>`}
function zoom(x){const z=document.createElement('div');z.className='ts-z';z.setAttribute('role','dialog');z.innerHTML=`<span>${x.h}</span><b>${esc(x.t)}</b><span>${esc(x.d)}</span><button class="go">Zurück</button>`;
  const cl=()=>{z.remove();removeEventListener('keydown',k,true)},k=e=>{if(e.key==='Escape'){e.stopImmediatePropagation();cl()}};z.onclick=cl;addEventListener('keydown',k,true);document.body.appendChild(z);z.querySelector('.go').focus();[660,880,1175].forEach((f,i)=>setTimeout(()=>H.beep(f,.12),i*90))}
async function open(n){who=H.names.includes(n)?n:H.me;all=false;R.neu();let d=document.getElementById('tsDlg');
  if(!d){d=document.createElement('div');d.className='dlg';d.id='tsDlg';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label','Trophäen-Schrank');d.innerHTML='<div class="box"></div>';
    const cl=()=>d.classList.remove('show');d.addEventListener('click',e=>{if(e.target===d||e.target.closest('.rl-x'))return cl();const b=e.target.closest('button');if(!b)return;const D=b.dataset,box=d.firstElementChild,y=box.scrollTop,sw=box.querySelector('.ts-w'),sx=sw?sw.scrollLeft:0;
      if(D.z){const [k,i]=D.z.split('|');return zoom(L[k][+i])}
      if(D.w){who=H.names[+D.w];all=false}else if(D.a==='all')all=true;else if(D.l&&who===H.me)P.look(who,D.l);else return;
      H.beep(740,.06);draw();box.scrollTop=D.w?0:y;if(sw)box.querySelector('.ts-w').scrollLeft=sx});
    addEventListener('keydown',e=>{if(e.key==='Escape')cl()})}
  document.body.appendChild(d);draw();d.classList.add('show');d.firstElementChild.scrollTop=0;H.beep(660,.07);setTimeout(()=>H.beep(990,.1),80);
  if(window.NGSYNC&&NGSYNC.fam&&await NGSYNC.pull(k=>/^zt-|^ng-prof$|-(log|best)$|-best-/.test(k))&&d.classList.contains('show')&&!document.querySelector('.ts-z')){R.neu();const y=d.firstElementChild.scrollTop;draw();d.firstElementChild.scrollTop=y}}
R.schrank=open;
/* Knopf unter „Wer spielt?“ */
const m=document.querySelector('.pf-me');if(m){const b=document.createElement('button');b.className='pf-me alt';b.id='tsBtn';b.textContent='🏆 Mein Trophäen-Schrank';b.onclick=()=>{const w=document.getElementById('whoDlg');if(w)w.classList.remove('show');open(H.me)};m.after(b)}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-ts]');if(b)open(H.names[+b.dataset.ts])});
})();
