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
const shelf=(n,mx=12)=>{const l=troph(n);return l.length?`<div class="rl-sh" data-notr>${l.slice(0,mx).map(x=>cup(...x)).join('')}${l.length>mx?`<b>+${l.length-mx}</b>`:''}</div>`:''};
const MON=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
const mname=m=>`${MON[+m.slice(5)-1]} ${m.slice(0,4)}`;
/* Einmal feiern, wenn der Monat oder das Jahr vorbei ist */
function party(){const w=winners(),me=window.HUB.me,k='ng-auf-preis';let s={};s=O(J(k));const y=w.lyW===me&&s.y!==w.ly,m=w.lmW===me&&s.m!==w.lm;if(!y&&!m||document.querySelector('.pf-dlg,.dlg.show,.sy-dlg'))return;
  localStorage.setItem(k,JSON.stringify({y:w.lyW===me?w.ly:s.y,m:w.lmW===me?w.lm:s.m}));
  const d=document.createElement('div');d.className='dlg show';d.setAttribute('role','dialog');const p=(t,id,x,f)=>`<h2>${t}</h2><div class="rl-pz">${cup(...(id==='goldhamster'?['m',w.lm.slice(5)+'/'+w.lm.slice(2,4)]:['y',w.ly]))}${window.PROFIL?PROFIL.fig(id):''}</div><p><b>${x}</b></p><p>${f}</p>`;
  d.innerHTML=`<div class="box rl-win">${y?p(`Du bist Spieler des Jahres ${w.ly}!`,'diamantdrache','Die Trophäe und der Diamant-Drache gehören jetzt dir.','Dein Bild funkelt das ganze Jahr.'):''}${m?p(`Du bist Spieler des Monats!`,'goldhamster','Die Trophäe und der Gold-Hamster gehören jetzt dir.','Dein Bild hat einen Monat lang einen goldenen Rahmen.'):''}<button class="go">🎉 Juhu!</button></div>`;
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
function draw(){WC=null;const W=winners(),S=stats(tab),act=S.rank.filter(p=>p.pts>0||p.sec>0||p.mal>0),T={day:'Spieler des Tages',week:'Spieler der Woche',month:'Spieler des Monats',year:'Spieler des Jahres',all:'Bester Spieler insgesamt'}[tab];
  for(const b of $('rlSeg').children){b.classList.toggle('on',b.dataset.t===tab);b.setAttribute('aria-pressed',b.dataset.t===tab)}
  let h='';
  if(tab==='week'){h+=`<div class="rl-pr wk">${cup('w',ds(back(monday(),-6)).slice(8)+'.'+ds(back(monday(),-6)).slice(5,7)+'.')}<span><b>🎁 Preis für den Spieler der Woche</b><small>Eine Medaille für deinen Preis-Schrank.</small><small>${wl()}</small></span></div>`;const L=stats('last').rank.filter(p=>p.r===1&&p.pts>0);if(L.length===1)h+=`<p class="rl-last">${av(L[0].n)}<span><span>Letzte Woche:</span> ${nm(L[0].n)} 👑</span></p>`}
  if(tab==='month'||tab==='year'){const mo=tab==='month',w=mo?W.lmW:W.lyW;
    if(w)h+=`<p class="rl-last">${av(w)}<span><span>${mo?mname(W.lm):W.ly}:</span> ${nm(w)} 👑</span></p>`;
    h+=`<div class="rl-pr">${cup(mo?'m':'y',mo?ds(new Date()).slice(5,7)+'/'+ds(new Date()).slice(2,4):ds(new Date()).slice(0,4))}${window.PROFIL?PROFIL.fig(mo?'goldhamster':'diamantdrache'):''}<span><b>${mo?'🎁 Preis für den Spieler des Monats':'🎁 Preis für den Spieler des Jahres'}</b><small>${mo?'Die silberne Trophäe und der Gold-Hamster für immer. Dazu einen Monat lang ein goldener Rahmen.':'Die goldene Trophäe und der Diamant-Drache für immer. Jedes Jahr sieht sie anders aus! Dazu ein Jahr lang ein funkelnder Rahmen.'}</small><small>${left(mo)}</small></span></div>`}
  if(!act.length){$('rlB').innerHTML=h+`<div class="rl-em"><b>🎮</b>${tab==='day'?'Heute hat noch niemand gespielt.':'Hier ist noch nichts.'}<br>Spiel eine Runde, dann geht es los!</div>`;return}
  const po=(p,i)=>p?`<div class="rl-p p${i}">${i===1?'<span class="kr">👑</span>':''}${av(p.n)}<b>${nm(p.n)}</b><div class="rl-s"><span>${p.pts}</span><small>Punkte</small></div></div>`:'<div></div>';
  h+=`<p class="rl-t">${act[1]&&act[1].r===1?'Gleichstand!':T}</p><div class="rl-pod">${po(act[1],2)}${po(act[0],1)}${po(act[2],3)}</div>`;
  h+=`<ul class="rl-l">${act.map(p=>{const g=Object.entries(p.g).sort((a,b)=>b[1].sec-a[1].sec||b[1].mal-a[1].mal),mx=g[0]?Math.max(1,g[0][1].sec):1;
    return`<li class="${p.n===window.HUB.me?'me':''}"><details><summary><span class="rl-r">${cr[p.r-1]||p.r+'.'}</span>${av(p.n)}<span>${nm(p.n)}<small><span>⏱️ ${dur(p.sec)}</span> · <span>🎮 ${p.ng} ${p.ng===1?'Spiel':'Spiele'}</span></small></span><span class="rl-pt">${p.pts}<small>Punkte</small></span></summary><div class="rl-d">
     <p><span>⏱️ Spielzeit</span><b>+${p.capped}</b></p><p><span>🎮 Verschiedene Spiele: ${p.ng}</span><b>+${p.ng*PG}</b></p><p><span>🥇 Bester in ${p.win.length} ${p.win.length===1?'Spiel':'Spielen'}</span><b>+${p.win.length*PW}</b></p>
     ${shelf(p.n)?`<p style="margin-top:10px"><b>🏆 Preise: ${troph(p.n).length}</b></p>${shelf(p.n)}`:''}${g.length?'<p style="margin-top:10px"><b>Am meisten gespielt</b></p>':''}${g.slice(0,5).map(([k,v])=>`<p><span>${esc(gname(k))}</span><span>${v.sec?dur(v.sec):v.mal+'-mal'}</span></p><div class="rl-bar"><i style="width:${v.sec?Math.max(4,100*v.sec/mx):4}%"></i></div>`).join('')}</div></details></li>`}).join('')}</ul>`;
  const top=(f)=>{const s=act.map(p=>[p,f(p)]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]);return s.length&&(s.length<2||s[0][1]>s[1][1])?s[0]:null};
  const ti=[['⏱️ Längste Spielzeit',top(p=>p.sec),v=>dur(v)],['🔁 Am häufigsten gespielt',top(p=>p.mal),v=>v+'-mal'],['🧭 Entdecker',top(p=>p.ng),v=>`${v} ${v===1?'Spiel':'Spiele'}`],['🥇 Rekord-Jäger',top(p=>p.win.length),v=>`Bester in ${v} ${v===1?'Spiel':'Spielen'}`],['🔥 Längste Serie',top(p=>streak(p.n)),v=>`${v} ${v===1?'Tag':'Tage'} am Stück`]].filter(x=>x[1]);
  if(ti.length)h+=`<h3>🏅 Besondere Titel</h3><div class="rl-ti">${ti.map(([t,[p,v],f])=>`<div><span class="ti">${t}</span>${av(p.n)}<span>${nm(p.n)}</span><small>${f(v)}</small></div>`).join('')}</div>`;
  const hm=Object.entries(W.M).sort().reverse(),hy=Object.entries(W.Y).sort().reverse();
  const wt=window.HUB.names.map(n=>[n,troph(n)]).filter(x=>x[1].length).sort((a,b)=>b[1].length-a[1].length);
  if(wt.length)h+=`<h3>🏆 Preis-Schrank</h3><div class="rl-gs">${wt.map(([n,l])=>`<div class="rl-sk"><div>${av(n)}<b>${nm(n)}</b><span>${l.length===1?'1 Preis':l.length+' Preise'}</span></div>${shelf(n)}</div>`).join('')}</div>`;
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
window.RANG={cup,shelf,stats,open,won,frame,winners,neu(){WC=null}};
window.HUB.redraw();setTimeout(party,900);
})();
