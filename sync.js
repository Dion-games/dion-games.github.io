/* QR-Code: qrcode-generator 2.0.4, (c) Kazuhiko Arase, MIT-Lizenz */
var QRLIB=(()=>{var F=Object.defineProperty;var V=Object.getOwnPropertyDescriptor;var q=Object.getOwnPropertyNames;var z=Object.prototype.hasOwnProperty;var tt=(a,w)=>{for(var g in w)F(a,g,{get:w[g],enumerable:!0})},et=(a,w,g,i)=>{if(w&&typeof w=="object"||typeof w=="function")for(let o of q(w))!z.call(a,o)&&o!==g&&F(a,o,{get:()=>w[o],enumerable:!(i=V(w,o))||i.enumerable});return a};var nt=a=>et(F({},"__esModule",{value:!0}),a);var gt={};tt(gt,{default:()=>at,qrcode:()=>U,stringToBytes:()=>ht});var U=function(a,w){let o=a,l=j[w],e=null,t=0,u=null,x=[],y={},d=function(r,c){t=o*4+17,e=(function(n){let f=new Array(n);for(let s=0;s<n;s+=1){f[s]=new Array(n);for(let p=0;p<n;p+=1)f[s][p]=null}return f})(t),h(0,0),h(t-7,0),h(0,t-7),D(),P(),I(r,c),o>=7&&E(r),u==null&&(u=$(o,l,x)),m(u,c)},h=function(r,c){for(let n=-1;n<=7;n+=1)if(!(r+n<=-1||t<=r+n))for(let f=-1;f<=7;f+=1)c+f<=-1||t<=c+f||(0<=n&&n<=6&&(f==0||f==6)||0<=f&&f<=6&&(n==0||n==6)||2<=n&&n<=4&&2<=f&&f<=4?e[r+n][c+f]=!0:e[r+n][c+f]=!1)},_=function(){let r=0,c=0;for(let n=0;n<8;n+=1){d(!0,n);let f=O.getLostPoint(y);(n==0||r>f)&&(r=f,c=n)}return c},P=function(){for(let r=8;r<t-8;r+=1)e[r][6]==null&&(e[r][6]=r%2==0);for(let r=8;r<t-8;r+=1)e[6][r]==null&&(e[6][r]=r%2==0)},D=function(){let r=O.getPatternPosition(o);for(let c=0;c<r.length;c+=1)for(let n=0;n<r.length;n+=1){let f=r[c],s=r[n];if(e[f][s]==null)for(let p=-2;p<=2;p+=1)for(let A=-2;A<=2;A+=1)p==-2||p==2||A==-2||A==2||p==0&&A==0?e[f+p][s+A]=!0:e[f+p][s+A]=!1}},E=function(r){let c=O.getBCHTypeNumber(o);for(let n=0;n<18;n+=1){let f=!r&&(c>>n&1)==1;e[Math.floor(n/3)][n%3+t-8-3]=f}for(let n=0;n<18;n+=1){let f=!r&&(c>>n&1)==1;e[n%3+t-8-3][Math.floor(n/3)]=f}},I=function(r,c){let n=l<<3|c,f=O.getBCHTypeInfo(n);for(let s=0;s<15;s+=1){let p=!r&&(f>>s&1)==1;s<6?e[s][8]=p:s<8?e[s+1][8]=p:e[t-15+s][8]=p}for(let s=0;s<15;s+=1){let p=!r&&(f>>s&1)==1;s<8?e[8][t-s-1]=p:s<9?e[8][15-s-1+1]=p:e[8][15-s-1]=p}e[t-8][8]=!r},m=function(r,c){let n=-1,f=t-1,s=7,p=0,A=O.getMaskFunction(c);for(let B=t-1;B>0;B-=2)for(B==6&&(B-=1);;){for(let M=0;M<2;M+=1)if(e[f][B-M]==null){let T=!1;p<r.length&&(T=(r[p]>>>s&1)==1),A(f,B-M)&&(T=!T),e[f][B-M]=T,s-=1,s==-1&&(p+=1,s=7)}if(f+=n,f<0||t<=f){f-=n,n=-n;break}}},Z=function(r,c){let n=0,f=0,s=0,p=new Array(c.length),A=new Array(c.length);for(let b=0;b<c.length;b+=1){let C=c[b].dataCount,L=c[b].totalCount-C;f=Math.max(f,C),s=Math.max(s,L),p[b]=new Array(C);for(let R=0;R<p[b].length;R+=1)p[b][R]=255&r.getBuffer()[R+n];n+=C;let Q=O.getErrorCorrectPolynomial(L),S=K(p[b],Q.getLength()-1).mod(Q);A[b]=new Array(Q.getLength()-1);for(let R=0;R<A[b].length;R+=1){let Y=R+S.getLength()-A[b].length;A[b][R]=Y>=0?S.getAt(Y):0}}let B=0;for(let b=0;b<c.length;b+=1)B+=c[b].totalCount;let M=new Array(B),T=0;for(let b=0;b<f;b+=1)for(let C=0;C<c.length;C+=1)b<p[C].length&&(M[T]=p[C][b],T+=1);for(let b=0;b<s;b+=1)for(let C=0;C<c.length;C+=1)b<A[C].length&&(M[T]=A[C][b],T+=1);return M},$=function(r,c,n){let f=G.getRSBlocks(r,c),s=J();for(let A=0;A<n.length;A+=1){let B=n[A];s.put(B.getMode(),4),s.put(B.getLength(),O.getLengthInBits(B.getMode(),r)),B.write(s)}let p=0;for(let A=0;A<f.length;A+=1)p+=f[A].dataCount;if(s.getLengthInBits()>p*8)throw"code length overflow. ("+s.getLengthInBits()+">"+p*8+")";for(s.getLengthInBits()+4<=p*8&&s.put(0,4);s.getLengthInBits()%8!=0;)s.putBit(!1);for(;!(s.getLengthInBits()>=p*8||(s.put(236,8),s.getLengthInBits()>=p*8));)s.put(17,8);return Z(s,f)};y.addData=function(r,c){c=c||"Byte";let n=null;switch(c){case"Numeric":n=rt(r);break;case"Alphanumeric":n=ot(r);break;case"Byte":n=it(r);break;case"Kanji":n=st(r);break;default:throw"mode:"+c}x.push(n),u=null},y.isDark=function(r,c){if(r<0||t<=r||c<0||t<=c)throw r+","+c;return e[r][c]},y.getModuleCount=function(){return t},y.make=function(){if(o<1){let r=1;for(;r<40;r++){let c=G.getRSBlocks(r,l),n=J();for(let s=0;s<x.length;s++){let p=x[s];n.put(p.getMode(),4),n.put(p.getLength(),O.getLengthInBits(p.getMode(),r)),p.write(n)}let f=0;for(let s=0;s<c.length;s++)f+=c[s].dataCount;if(n.getLengthInBits()<=f*8)break}o=r}d(!1,_())},y.createTableTag=function(r,c){r=r||2,c=typeof c>"u"?r*4:c;let n="";n+='<table style="',n+=" border-width: 0px; border-style: none;",n+=" border-collapse: collapse;",n+=" padding: 0px; margin: "+c+"px;",n+='">',n+="<tbody>";for(let f=0;f<y.getModuleCount();f+=1){n+="<tr>";for(let s=0;s<y.getModuleCount();s+=1)n+='<td style="',n+=" border-width: 0px; border-style: none;",n+=" border-collapse: collapse;",n+=" padding: 0px; margin: 0px;",n+=" width: "+r+"px;",n+=" height: "+r+"px;",n+=" background-color: ",n+=y.isDark(f,s)?"#000000":"#ffffff",n+=";",n+='"/>';n+="</tr>"}return n+="</tbody>",n+="</table>",n},y.createSvgTag=function(r,c,n,f){let s={};typeof arguments[0]=="object"&&(s=arguments[0],r=s.cellSize,c=s.margin,n=s.alt,f=s.title),r=r||2,c=typeof c>"u"?r*4:c,n=typeof n=="string"?{text:n}:n||{},n.text=n.text||null,n.id=n.text?n.id||"qrcode-description":null,f=typeof f=="string"?{text:f}:f||{},f.text=f.text||null,f.id=f.text?f.id||"qrcode-title":null;let p=y.getModuleCount()*r+c*2,A,B,M,T,b="",C;for(C="l"+r+",0 0,"+r+" -"+r+",0 0,-"+r+"z ",b+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',b+=s.scalable?"":' width="'+p+'px" height="'+p+'px"',b+=' viewBox="0 0 '+p+" "+p+'" ',b+=' preserveAspectRatio="xMinYMin meet"',b+=f.text||n.text?' role="img" aria-labelledby="'+v([f.id,n.id].join(" ").trim())+'"':"",b+=">",b+=f.text?'<title id="'+v(f.id)+'">'+v(f.text)+"</title>":"",b+=n.text?'<description id="'+v(n.id)+'">'+v(n.text)+"</description>":"",b+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',b+='<path d="',M=0;M<y.getModuleCount();M+=1)for(T=M*r+c,A=0;A<y.getModuleCount();A+=1)y.isDark(M,A)&&(B=A*r+c,b+="M"+B+","+T+C);return b+='" stroke="transparent" fill="black"/>',b+="</svg>",b},y.createDataURL=function(r,c){r=r||2,c=typeof c>"u"?r*4:c;let n=y.getModuleCount()*r+c*2,f=c,s=n-c;return lt(n,n,function(p,A){if(f<=p&&p<s&&f<=A&&A<s){let B=Math.floor((p-f)/r),M=Math.floor((A-f)/r);return y.isDark(M,B)?0:1}else return 1})},y.createImgTag=function(r,c,n){r=r||2,c=typeof c>"u"?r*4:c;let f=y.getModuleCount()*r+c*2,s="";return s+="<img",s+=' src="',s+=y.createDataURL(r,c),s+='"',s+=' width="',s+=f,s+='"',s+=' height="',s+=f,s+='"',n&&(s+=' alt="',s+=v(n),s+='"'),s+="/>",s};let v=function(r){let c="";for(let n=0;n<r.length;n+=1){let f=r.charAt(n);switch(f){case"<":c+="&lt;";break;case">":c+="&gt;";break;case"&":c+="&amp;";break;case'"':c+="&quot;";break;default:c+=f;break}}return c},W=function(r){r=typeof r>"u"?2:r;let n=y.getModuleCount()*1+r*2,f=r,s=n-r,p,A,B,M,T,b={"\u2588\u2588":"\u2588","\u2588 ":"\u2580"," \u2588":"\u2584","  ":" "},C={"\u2588\u2588":"\u2580","\u2588 ":"\u2580"," \u2588":" ","  ":" "},L="";for(p=0;p<n;p+=2){for(B=Math.floor((p-f)/1),M=Math.floor((p+1-f)/1),A=0;A<n;A+=1)T="\u2588",f<=A&&A<s&&f<=p&&p<s&&y.isDark(B,Math.floor((A-f)/1))&&(T=" "),f<=A&&A<s&&f<=p+1&&p+1<s&&y.isDark(M,Math.floor((A-f)/1))?T+=" ":T+="\u2588",L+=r<1&&p+1>=s?C[T]:b[T];L+=`
`}return n%2&&r>0?L.substring(0,L.length-n-1)+Array(n+1).join("\u2580"):L.substring(0,L.length-1)};return y.createASCII=function(r,c){if(r=r||1,r<2)return W(c);r-=1,c=typeof c>"u"?r*2:c;let n=y.getModuleCount()*r+c*2,f=c,s=n-c,p,A,B,M,T=Array(r+1).join("\u2588\u2588"),b=Array(r+1).join("  "),C="",L="";for(p=0;p<n;p+=1){for(B=Math.floor((p-f)/r),L="",A=0;A<n;A+=1)M=1,f<=A&&A<s&&f<=p&&p<s&&y.isDark(B,Math.floor((A-f)/r))&&(M=0),L+=M?T:b;for(B=0;B<r;B+=1)C+=L+`
`}return C.substring(0,C.length-1)},y.renderTo2dContext=function(r,c){c=c||2;let n=y.getModuleCount();for(let f=0;f<n;f++)for(let s=0;s<n;s++)r.fillStyle=y.isDark(f,s)?"black":"white",r.fillRect(s*c,f*c,c,c)},y};U.stringToBytes=function(a){let w=[];for(let g=0;g<a.length;g+=1){let i=a.charCodeAt(g);w.push(i&255)}return w};U.createStringToBytes=function(a,w){let g=(function(){let o=ct(a),l=function(){let u=o.read();if(u==-1)throw"eof";return u},e=0,t={};for(;;){let u=o.read();if(u==-1)break;let x=l(),y=l(),d=l(),h=String.fromCharCode(u<<8|x),_=y<<8|d;t[h]=_,e+=1}if(e!=w)throw e+" != "+w;return t})(),i=63;return function(o){let l=[];for(let e=0;e<o.length;e+=1){let t=o.charCodeAt(e);if(t<128)l.push(t);else{let u=g[o.charAt(e)];typeof u=="number"?(u&255)==u?l.push(u):(l.push(u>>>8),l.push(u&255)):l.push(i)}}return l}};var k={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},j={L:1,M:0,Q:3,H:2},N={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},O=(function(){let a=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],w=1335,g=7973,i=21522,o={},l=function(e){let t=0;for(;e!=0;)t+=1,e>>>=1;return t};return o.getBCHTypeInfo=function(e){let t=e<<10;for(;l(t)-l(w)>=0;)t^=w<<l(t)-l(w);return(e<<10|t)^i},o.getBCHTypeNumber=function(e){let t=e<<12;for(;l(t)-l(g)>=0;)t^=g<<l(t)-l(g);return e<<12|t},o.getPatternPosition=function(e){return a[e-1]},o.getMaskFunction=function(e){switch(e){case N.PATTERN000:return function(t,u){return(t+u)%2==0};case N.PATTERN001:return function(t,u){return t%2==0};case N.PATTERN010:return function(t,u){return u%3==0};case N.PATTERN011:return function(t,u){return(t+u)%3==0};case N.PATTERN100:return function(t,u){return(Math.floor(t/2)+Math.floor(u/3))%2==0};case N.PATTERN101:return function(t,u){return t*u%2+t*u%3==0};case N.PATTERN110:return function(t,u){return(t*u%2+t*u%3)%2==0};case N.PATTERN111:return function(t,u){return(t*u%3+(t+u)%2)%2==0};default:throw"bad maskPattern:"+e}},o.getErrorCorrectPolynomial=function(e){let t=K([1],0);for(let u=0;u<e;u+=1)t=t.multiply(K([1,H.gexp(u)],0));return t},o.getLengthInBits=function(e,t){if(1<=t&&t<10)switch(e){case k.MODE_NUMBER:return 10;case k.MODE_ALPHA_NUM:return 9;case k.MODE_8BIT_BYTE:return 8;case k.MODE_KANJI:return 8;default:throw"mode:"+e}else if(t<27)switch(e){case k.MODE_NUMBER:return 12;case k.MODE_ALPHA_NUM:return 11;case k.MODE_8BIT_BYTE:return 16;case k.MODE_KANJI:return 10;default:throw"mode:"+e}else if(t<41)switch(e){case k.MODE_NUMBER:return 14;case k.MODE_ALPHA_NUM:return 13;case k.MODE_8BIT_BYTE:return 16;case k.MODE_KANJI:return 12;default:throw"mode:"+e}else throw"type:"+t},o.getLostPoint=function(e){let t=e.getModuleCount(),u=0;for(let d=0;d<t;d+=1)for(let h=0;h<t;h+=1){let _=0,P=e.isDark(d,h);for(let D=-1;D<=1;D+=1)if(!(d+D<0||t<=d+D))for(let E=-1;E<=1;E+=1)h+E<0||t<=h+E||D==0&&E==0||P==e.isDark(d+D,h+E)&&(_+=1);_>5&&(u+=3+_-5)}for(let d=0;d<t-1;d+=1)for(let h=0;h<t-1;h+=1){let _=0;e.isDark(d,h)&&(_+=1),e.isDark(d+1,h)&&(_+=1),e.isDark(d,h+1)&&(_+=1),e.isDark(d+1,h+1)&&(_+=1),(_==0||_==4)&&(u+=3)}for(let d=0;d<t;d+=1)for(let h=0;h<t-6;h+=1)e.isDark(d,h)&&!e.isDark(d,h+1)&&e.isDark(d,h+2)&&e.isDark(d,h+3)&&e.isDark(d,h+4)&&!e.isDark(d,h+5)&&e.isDark(d,h+6)&&(u+=40);for(let d=0;d<t;d+=1)for(let h=0;h<t-6;h+=1)e.isDark(h,d)&&!e.isDark(h+1,d)&&e.isDark(h+2,d)&&e.isDark(h+3,d)&&e.isDark(h+4,d)&&!e.isDark(h+5,d)&&e.isDark(h+6,d)&&(u+=40);let x=0;for(let d=0;d<t;d+=1)for(let h=0;h<t;h+=1)e.isDark(h,d)&&(x+=1);let y=Math.abs(100*x/t/t-50)/5;return u+=y*10,u},o})(),H=(function(){let a=new Array(256),w=new Array(256);for(let i=0;i<8;i+=1)a[i]=1<<i;for(let i=8;i<256;i+=1)a[i]=a[i-4]^a[i-5]^a[i-6]^a[i-8];for(let i=0;i<255;i+=1)w[a[i]]=i;let g={};return g.glog=function(i){if(i<1)throw"glog("+i+")";return w[i]},g.gexp=function(i){for(;i<0;)i+=255;for(;i>=256;)i-=255;return a[i]},g})(),K=function(a,w){if(typeof a.length>"u")throw a.length+"/"+w;let g=(function(){let o=0;for(;o<a.length&&a[o]==0;)o+=1;let l=new Array(a.length-o+w);for(let e=0;e<a.length-o;e+=1)l[e]=a[e+o];return l})(),i={};return i.getAt=function(o){return g[o]},i.getLength=function(){return g.length},i.multiply=function(o){let l=new Array(i.getLength()+o.getLength()-1);for(let e=0;e<i.getLength();e+=1)for(let t=0;t<o.getLength();t+=1)l[e+t]^=H.gexp(H.glog(i.getAt(e))+H.glog(o.getAt(t)));return K(l,0)},i.mod=function(o){if(i.getLength()-o.getLength()<0)return i;let l=H.glog(i.getAt(0))-H.glog(o.getAt(0)),e=new Array(i.getLength());for(let t=0;t<i.getLength();t+=1)e[t]=i.getAt(t);for(let t=0;t<o.getLength();t+=1)e[t]^=H.gexp(H.glog(o.getAt(t))+l);return K(e,0).mod(o)},i},G=(function(){let a=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],w=function(o,l){let e={};return e.totalCount=o,e.dataCount=l,e},g={},i=function(o,l){switch(l){case j.L:return a[(o-1)*4+0];case j.M:return a[(o-1)*4+1];case j.Q:return a[(o-1)*4+2];case j.H:return a[(o-1)*4+3];default:return}};return g.getRSBlocks=function(o,l){let e=i(o,l);if(typeof e>"u")throw"bad rs block @ typeNumber:"+o+"/errorCorrectionLevel:"+l;let t=e.length/3,u=[];for(let x=0;x<t;x+=1){let y=e[x*3+0],d=e[x*3+1],h=e[x*3+2];for(let _=0;_<y;_+=1)u.push(w(d,h))}return u},g})(),J=function(){let a=[],w=0,g={};return g.getBuffer=function(){return a},g.getAt=function(i){let o=Math.floor(i/8);return(a[o]>>>7-i%8&1)==1},g.put=function(i,o){for(let l=0;l<o;l+=1)g.putBit((i>>>o-l-1&1)==1)},g.getLengthInBits=function(){return w},g.putBit=function(i){let o=Math.floor(w/8);a.length<=o&&a.push(0),i&&(a[o]|=128>>>w%8),w+=1},g},rt=function(a){let w=k.MODE_NUMBER,g=a,i={};i.getMode=function(){return w},i.getLength=function(e){return g.length},i.write=function(e){let t=g,u=0;for(;u+2<t.length;)e.put(o(t.substring(u,u+3)),10),u+=3;u<t.length&&(t.length-u==1?e.put(o(t.substring(u,u+1)),4):t.length-u==2&&e.put(o(t.substring(u,u+2)),7))};let o=function(e){let t=0;for(let u=0;u<e.length;u+=1)t=t*10+l(e.charAt(u));return t},l=function(e){if("0"<=e&&e<="9")return e.charCodeAt(0)-48;throw"illegal char :"+e};return i},ot=function(a){let w=k.MODE_ALPHA_NUM,g=a,i={};i.getMode=function(){return w},i.getLength=function(l){return g.length},i.write=function(l){let e=g,t=0;for(;t+1<e.length;)l.put(o(e.charAt(t))*45+o(e.charAt(t+1)),11),t+=2;t<e.length&&l.put(o(e.charAt(t)),6)};let o=function(l){if("0"<=l&&l<="9")return l.charCodeAt(0)-48;if("A"<=l&&l<="Z")return l.charCodeAt(0)-65+10;switch(l){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+l}};return i},it=function(a){let w=k.MODE_8BIT_BYTE,g=a,i=U.stringToBytes(a),o={};return o.getMode=function(){return w},o.getLength=function(l){return i.length},o.write=function(l){for(let e=0;e<i.length;e+=1)l.put(i[e],8)},o},st=function(a){let w=k.MODE_KANJI,g=a,i=U.stringToBytes;(function(e,t){let u=i(e);if(u.length!=2||(u[0]<<8|u[1])!=t)throw"sjis not supported."})("\u53CB",38726);let o=i(a),l={};return l.getMode=function(){return w},l.getLength=function(e){return~~(o.length/2)},l.write=function(e){let t=o,u=0;for(;u+1<t.length;){let x=(255&t[u])<<8|255&t[u+1];if(33088<=x&&x<=40956)x-=33088;else if(57408<=x&&x<=60351)x-=49472;else throw"illegal char at "+(u+1)+"/"+x;x=(x>>>8&255)*192+(x&255),e.put(x,13),u+=2}if(u<t.length)throw"illegal char at "+(u+1)},l},X=function(){let a=[],w={};return w.writeByte=function(g){a.push(g&255)},w.writeShort=function(g){w.writeByte(g),w.writeByte(g>>>8)},w.writeBytes=function(g,i,o){i=i||0,o=o||g.length;for(let l=0;l<o;l+=1)w.writeByte(g[l+i])},w.writeString=function(g){for(let i=0;i<g.length;i+=1)w.writeByte(g.charCodeAt(i))},w.toByteArray=function(){return a},w.toString=function(){let g="";g+="[";for(let i=0;i<a.length;i+=1)i>0&&(g+=","),g+=a[i];return g+="]",g},w},ft=function(){let a=0,w=0,g=0,i="",o={},l=function(t){i+=String.fromCharCode(e(t&63))},e=function(t){if(t<0)throw"n:"+t;if(t<26)return 65+t;if(t<52)return 97+(t-26);if(t<62)return 48+(t-52);if(t==62)return 43;if(t==63)return 47;throw"n:"+t};return o.writeByte=function(t){for(a=a<<8|t&255,w+=8,g+=1;w>=6;)l(a>>>w-6),w-=6},o.flush=function(){if(w>0&&(l(a<<6-w),a=0,w=0),g%3!=0){let t=3-g%3;for(let u=0;u<t;u+=1)i+="="}},o.toString=function(){return i},o},ct=function(a){let w=a,g=0,i=0,o=0,l={};l.read=function(){for(;o<8;){if(g>=w.length){if(o==0)return-1;throw"unexpected end of file./"+o}let u=w.charAt(g);if(g+=1,u=="=")return o=0,-1;if(u.match(/^\s$/))continue;i=i<<6|e(u.charCodeAt(0)),o+=6}let t=i>>>o-8&255;return o-=8,t};let e=function(t){if(65<=t&&t<=90)return t-65;if(97<=t&&t<=122)return t-97+26;if(48<=t&&t<=57)return t-48+52;if(t==43)return 62;if(t==47)return 63;throw"c:"+t};return l},ut=function(a,w){let g=a,i=w,o=new Array(a*w),l={};l.setPixel=function(x,y,d){o[y*g+x]=d},l.write=function(x){x.writeString("GIF87a"),x.writeShort(g),x.writeShort(i),x.writeByte(128),x.writeByte(0),x.writeByte(0),x.writeByte(0),x.writeByte(0),x.writeByte(0),x.writeByte(255),x.writeByte(255),x.writeByte(255),x.writeString(","),x.writeShort(0),x.writeShort(0),x.writeShort(g),x.writeShort(i),x.writeByte(0);let y=2,d=t(y);x.writeByte(y);let h=0;for(;d.length-h>255;)x.writeByte(255),x.writeBytes(d,h,255),h+=255;x.writeByte(d.length-h),x.writeBytes(d,h,d.length-h),x.writeByte(0),x.writeString(";")};let e=function(x){let y=x,d=0,h=0,_={};return _.write=function(P,D){if(P>>>D)throw"length over";for(;d+D>=8;)y.writeByte(255&(P<<d|h)),D-=8-d,P>>>=8-d,h=0,d=0;h=P<<d|h,d=d+D},_.flush=function(){d>0&&y.writeByte(h)},_},t=function(x){let y=1<<x,d=(1<<x)+1,h=x+1,_=u();for(let m=0;m<y;m+=1)_.add(String.fromCharCode(m));_.add(String.fromCharCode(y)),_.add(String.fromCharCode(d));let P=X(),D=e(P);D.write(y,h);let E=0,I=String.fromCharCode(o[E]);for(E+=1;E<o.length;){let m=String.fromCharCode(o[E]);E+=1,_.contains(I+m)?I=I+m:(D.write(_.indexOf(I),h),_.size()<4095&&(_.size()==1<<h&&(h+=1),_.add(I+m)),I=m)}return D.write(_.indexOf(I),h),D.write(d,h),D.flush(),P.toByteArray()},u=function(){let x={},y=0,d={};return d.add=function(h){if(d.contains(h))throw"dup key:"+h;x[h]=y,y+=1},d.size=function(){return y},d.indexOf=function(h){return x[h]},d.contains=function(h){return typeof x[h]<"u"},d};return l},lt=function(a,w,g){let i=ut(a,w);for(let t=0;t<w;t+=1)for(let u=0;u<a;u+=1)i.setPixel(u,t,g(u,t));let o=X();i.write(o);let l=ft(),e=o.toByteArray();for(let t=0;t<e.length;t+=1)l.writeByte(e[t]);return l.flush(),"data:image/gif;base64,"+l},at=U,ht=U.stringToBytes;return nt(gt);})();


/* ===== Geräte-Abgleich (nur Website): Familien-Code verbindet Geräte, Stände werden zusammengeführt =====
   Daten: Firebase RTDB sync/<CODE>/p/<prefix>/<key> = {v: JSON-Text, t: Zeit, d: Gerät}; sync/<CODE>/dev/<id> = {n, t}
   Regeln je Key (classOf): best = besserer Rekord, log = Einträge vereinigen, cnt = Zähler addieren,
   set = Namenslisten (Hinzufügen/Löschen), max/min = Fortschritt, lww = Einstellungen/Spielstand (neuere Änderung gewinnt).
   Offene Seite: eigene Keys werden NICHT live überschrieben (Spiel hält sie im Speicher), sondern beim nächsten Laden angewendet. */
(()=>{
const S=document.currentScript,ROOT=new URL('./',S&&S.src||location.href).href,PK=(S&&S.dataset.k)||'';
const LB={"aim": "high", "blk": "high", "bowl": "high", "bridge": "high", "bs": "low", "card": "high", "chess": "count", "drift": "low", "flip": "high", "footy": "high", "fk": "high", "gflip": "high", "gman": "low", "golf": "low", "hg": "high", "hr": "low", "kar": "high", "lab": "high", "laser": "high", "orb": "high", "pen": "count", "pin": "high", "react": "low", "robo": "high", "run": "high", "sball": "high", "slf": "high", "spin": "high", "strike": "high", "tower": "high", "ttt": "count", "wire": "high", "slfo": "high"};
const ls=window.localStorage;if(!ls)return;
const SP=Storage.prototype,set0=SP.setItem,rem0=SP.removeItem;
const FAMK='ng-sync-fam',METK='ng-sync-meta',PENDK='ng-sync-pend',TK='ng-sync-t',DEVK='ng-sync-dev';
const J=JSON.stringify;
const parse=s=>{if(s==null)return null;try{return JSON.parse(s)}catch(e){return s}};
const rd=(k,d)=>{try{const v=JSON.parse(ls.getItem(k));return v==null?d:v}catch(e){return d}};
const wr=(k,v)=>{try{set0.call(ls,k,J(v));return true}catch(e){return false}};
const isO=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
function canon(x){if(x===undefined)return'';if(Array.isArray(x))return'['+x.map(canon).join(',')+']';
  if(isO(x))return'{'+Object.keys(x).sort().map(k=>J(k)+':'+canon(x[k])).join(',')+'}';return J(x)}
function hs(s){s=s==null?'':String(s);let a=0xdeadbeef,b=0x41c6ce57;for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677)}
  a=Math.imul(a^(a>>>16),2246822507)^Math.imul(b^(b>>>13),3266489909);b=Math.imul(b^(b>>>16),2246822507)^Math.imul(a^(a>>>13),3266489909);
  return(b>>>0).toString(36)+(a>>>0).toString(36)}
const hc=x=>x==null?'':hs(canon(x));
const subh=x=>{if(!isO(x))return null;const o={};for(const k in x)o[k]=hc(x[k]);return o};
const eligible=k=>/^[a-z]{2,8}-/.test(k)&&!/^ng-(sync|lang|sound$|me$|edel$|auf|foto$)/.test(k)&&!/-(nofull|room|style)$/.test(k)&&k!=='dm-mine';
const pre=k=>k.slice(0,k.indexOf('-'));
const own=k=>!!PK&&pre(k)===PK;
const enc=k=>encodeURIComponent(k).replace(/\./g,'%2E');
const dec=k=>{try{return decodeURIComponent(k)}catch(e){return k}};

/* ---------- Zusammenführen ---------- */
function classOf(k){const p=pre(k),s=k.slice(p.length+1);
  if(s==='best'||s.startsWith('best-'))return LB[p]==='count'?'cnt':'best';
  if(s==='log')return'log';
  if(p==='zt'||s==='wins'||(p==='pin'&&s==='total')||(p==='strike'&&s==='goals')||(p==='footy'&&s==='goals')||(p==='sball'&&(s==='goals'||s==='siege'))||(p==='kar'&&s==='stats')||(p==='hg'&&s==='won')||(p==='gman'&&(s==='rp'||s==='krx')))return'cnt';
  if(s==='names'||s==='matelist')return'set';
  if(/^(prog|belt|arc|own|sol|v)$/.test(s)||p==='gman'&&(s==='erf'||s==='crew'||s==='bx'||s==='sd'||s==='ra'||s==='rei'||s==='lag')||p==='card'&&(s==='st'||s==='alb'||s==='quiz'||s==='cnt'))return'max';
  if(k==='ng-eins')return'max';
  if(s==='troph'||(p==='hr'&&s==='cups'))return'min';
  return'lww'}
function unionArr(a,b){const A=new Set(a.map(canon)),B=new Set(b.map(canon));
  if(b.every(x=>A.has(canon(x))))return a;if(a.every(x=>B.has(canon(x))))return b;
  return a.concat(b.filter(x=>!A.has(canon(x))))}
function join(a,b,L){if(a==null)return b;if(b==null)return a;
  if(isO(a)&&isO(b)){if(L.obj){const r=L.obj(a,b);if(r!==undefined)return r}const o=Object.assign({},a);for(const k in b)o[k]=k in a?join(a[k],b[k],L):b[k];return o}
  if(Array.isArray(a)&&Array.isArray(b))return L.arr?L.arr(a,b):a;
  if(isO(a)||isO(b)||Array.isArray(a)||Array.isArray(b))return a;
  return L.v(a,b)}
const MAXL={v:(a,b)=>typeof a==='number'&&typeof b==='number'?Math.max(a,b):typeof a==='boolean'&&typeof b==='boolean'?a||b:a,arr:unionArr};
const MINL={v:(a,b)=>typeof a==='number'&&typeof b==='number'?(a&&b?Math.min(a,b):a||b):a,arr:unionArr};
const bestL=low=>({obj:(a,b)=>typeof a.moves==='number'&&typeof b.moves==='number'?((b.moves<a.moves||(b.moves===a.moves&&(b.time||0)<(a.time||0)))?b:a):undefined,
  v:(a,b)=>typeof a==='number'&&typeof b==='number'?(low?Math.min(a,b):Math.max(a,b)):a,arr:unionArr});
/* erstes Verbinden: alles behalten, bei Zahlen gilt der höhere Wert, eigene Listen (Level, Teams, Strecken) werden vereinigt */
const FIRST={v:(a,b)=>typeof a==='number'&&typeof b==='number'?Math.max(a,b):a,arr:(a,b)=>a.length&&b.length&&a.concat(b).every(x=>x!==null&&typeof x==='object')?unionArr(a,b):a.length?a:b};
function cnt(l,r,p){
  if(typeof l==='number'||typeof r==='number'){if(l!==undefined&&typeof l!=='number')return l;if(r!==undefined&&typeof r!=='number')return r;
    return Math.max(0,(+r||0)+(+l||0)-(typeof p==='number'?p:0))}
  if(isO(l)||isO(r)){const o=Object.assign({},isO(r)?r:{}),L=isO(l)?l:{},P=isO(p)?p:{};
    for(const k of new Set(Object.keys(L).concat(Object.keys(P)))){const v=cnt(L[k],o[k],P[k]);if(v===undefined)delete o[k];else o[k]=v}return o}
  return l!==undefined?l:r}
function setM(l,r,p){p=Array.isArray(p)?p:[];const P=new Set(p.map(canon)),Lc=new Set(l.map(canon)),R=new Set(r.map(canon));
  const del=new Set(p.map(canon).filter(x=>!Lc.has(x)));
  return r.filter(x=>!del.has(canon(x))).concat(l.filter(x=>!P.has(canon(x))&&!R.has(canon(x))))}
function logM(l,r,cap){cap=cap||1500;const cl=new Map(),cr=new Map();for(const x of l){const s=canon(x);cl.set(s,(cl.get(s)||0)+1)}for(const x of r){const s=canon(x);cr.set(s,(cr.get(s)||0)+1)}
  let lin=true,rin=true;for(const[s,n]of cl)if(n>(cr.get(s)||0)){lin=false;break}for(const[s,n]of cr)if(n>(cl.get(s)||0)){rin=false;break}
  if(lin)return r;if(rin)return l;
  const seen=new Map(),out=l.slice();for(const x of r){const s=canon(x),n=(seen.get(s)||0)+1;seen.set(s,n);if(n>(cl.get(s)||0))out.push(x)}
  const d=x=>x&&typeof x.d==='string'?x.d:'';
  return out.map((x,i)=>[x,i]).sort((a,b)=>d(a[0])<d(b[0])?-1:d(a[0])>d(b[0])?1:a[1]-b[1]).map(a=>a[0]).slice(-cap)}
function lww(l,r,m,lt,rt){
  if(!m||!m.rh&&!m.lh)return join(l,r,FIRST);
  const lc=hc(l)!==m.lh,rc=hc(r)!==m.rh;
  if(!lc)return r;if(!rc)return l;
  if(isO(l)&&isO(r)&&m.lb&&m.rb){const o={};for(const k of new Set(Object.keys(r).concat(Object.keys(l)))){
      const lk=hc(l[k])!==(m.lb[k]||''),rk=hc(r[k])!==(m.rb[k]||'');const v=!lk?r[k]:!rk?l[k]:(lt>=rt?l[k]:r[k]);if(v!==undefined)o[k]=v}return o}
  return lt>=rt?l:r}
/* ---------- Zwei Profile sind dieselbe Person (Seb 2027-01-01: Papa + Seb) ----------
   Key ng-eins {AlterName:{m:NeuerName, t:Zeit, pk:{Key:1}, W:{Zeitraum:Sieger}}} wird mit abgeglichen und nie gelöscht.
   fold(Key,Wert) legt den alten Namen in den neuen. Läuft beim Laden jeder Seite (vor dem Spielstart) und bei jedem Abgleich auf beiden Seiten.
   Muss wiederholbar sein: auf schon zusammengelegten Werten ändert fold nichts. Zähler bleiben richtig, weil fold(R)+fold(L)-fold(Basis)=fold(R+L-Basis).
   pk: bei diesen Karrieren war die des alten Namens weiter und gilt. W: schon vergebene Wochen-/Monats-/Jahres-Sieger bleiben. */
const EINSK='ng-eins',own1=(o,k)=>Object.prototype.hasOwnProperty.call(o,k),setP=(o,k,v)=>Object.defineProperty(o,k,{value:v,enumerable:true,configurable:true,writable:true});
let EINS={};
const loadEins=()=>{const e=rd(EINSK,{});if(isO(e))EINS=Object.assign({},EINS,e)};
const ziel=n=>{let s=0;while(own1(EINS,n)&&EINS[n]&&typeof EINS[n].m==='string'&&EINS[n].m!==n&&s++<20)n=EINS[n].m;return n};
const ADDL={v:(a,b)=>typeof a==='number'&&typeof b==='number'?a+b:a,arr:unionArr};
/* Liste je Key: was passiert, wenn beide Namen etwas haben? a = neuer Name, b = alter Name */
const over=(a,b,f)=>isO(a)&&isO(b)?Object.assign({},b,a,f&&f(a,b)):a;
const neuer=(x)=>(a,b,pk)=>pk?b:a;
const COMB={
  'kar-wallet':(a,b)=>join(a,b,ADDL),'hr-kern':(a,b)=>join(a,b,ADDL),'sball-titles':(a,b)=>join(a,b,ADDL),'orb-tip':(a,b)=>join(a,b,ADDL),'sball-fan':(a,b)=>join(a,b,ADDL),
  'gman-sd':(a,b)=>over(a,b,()=>{const o={};for(const k in a)if(k in b)o[k]=/^t/.test(k)?a[k]||b[k]:(+a[k]||0)+(+b[k]||0);return o}),
  'gman-erz':(a,b)=>over(a,b,()=>{const o={};for(const k of ['o','f'])if(a[k]||b[k])o[k]=(+a[k]||0)+(+b[k]||0);if(a.tp||b.tp)o.tp=Object.assign({},b.tp,a.tp);return o}),
  'gman-sb':(a,b)=>over(a,b,()=>a.own||b.own?{own:Object.assign({},b.own,a.own)}:null),
  'gman-ham':(a,b)=>over(a,b,()=>a.own||b.own?{own:Object.assign({},b.own,a.own)}:null),
  'gman-bau':(a,b)=>over(a,b,()=>({L:Object.assign({},b.L,a.L)})),
  'gman-lvo':(a,b)=>{const o={};for(const k in a)if(k in b)o[k]=Math.max(a[k],b[k]);return o},
  'hr-hams':(a,b)=>over(a,b,()=>a.st||b.st?{st:join(a.st,b.st,MAXL)}:null),
  'hr-ghost':(a,b)=>b&&a&&b.t<a.t?b:a,'chess-save':(a,b)=>(b&&b.ts||0)>(a&&a.ts||0)?b:a,
  'robo-codes':(a,b)=>over(a,b),'sball-goat':neuer(),'sball-kingc':neuer(),
  'sball-season':(a,b)=>a&&a.done&&b&&!b.done?b:a,'sball-cup':(a,b)=>a&&(a.out||a.won)&&b&&!b.out&&!b.won?b:a,
  'ng-prof':(a,b)=>over(a,b,()=>{const o={};for(const k of ['o','j'])if(a[k]||b[k])o[k]=join(a[k],b[k],MAXL);return o})};
for(const k of ['gman-lv','gman-ende','gman-film','gman-frei9','gman-reh','gman-rat','ng-favs'])COMB[k]=(a,b)=>join(a,b,MAXL);
const comb=(k,a,b,pk)=>{if(a==null)return b;if(b==null)return a;if(COMB[k])return COMB[k](a,b,pk);
  const c=classOf(k);return c==='cnt'?join(a,b,ADDL):c==='best'?join(a,b,bestL(LB[pre(k)]==='low')):c==='max'?join(a,b,MAXL):c==='min'?join(a,b,MINL):a};
const hatN=(s,n)=>String(s).includes(J(n).slice(1,-1));
function fold1(k,v,f,first){
  const e=EINS[f]||{},t=ziel(f),s=k.slice(pre(k).length+1);if(t===f)return v;
  const one=x=>x===f?t:x,arr=a=>{const o=[];for(const x of a){const y=one(x);if(y===t&&o.includes(t))continue;o.push(y)}return o};
  if(typeof v==='string')return s==='p1'||s==='p2'||k==='ng-me'?one(v):v;
  if(Array.isArray(v)){
    if(s==='names'||s==='off'||s==='matelist')return v.includes(f)?arr(v):v;
    if(s==='mates')return v.map(one);
    if(s==='log'){if(!v.some(r=>r&&r.n===f))return v;
      /* erstes Mal: alle Runden behalten. Später (ein Gerät schickt alte Einträge nochmal): nichts doppelt */
      const c=new Map();if(!first)for(const r of v)if(r&&r.n===t){const q=canon(r);c.set(q,(c.get(q)||0)+1)}
      const o=[];for(const r of v){if(!r||r.n!==f){o.push(r);continue}const x=Object.assign({},r,{n:t}),q=canon(x),m=c.get(q)||0;if(m)c.set(q,m-1);else o.push(x)}return o}
    return v}
  if(!isO(v)||k===EINSK)return v;
  if(k==='spin-cur'){const c=v.c;if(!Array.isArray(c)||!c.includes(f))return v;return c.includes(t)?null:v}
  const key=q=>{if(q===f)return t;if(!q.includes(f))return q;if(q==='👑'+f)return'👑'+t;
    if(q.includes(' – ')){const p=q.split(' – ');if(p.includes(f))return p.map(one).sort().join(' – ')}
    if(q.includes('|')){const p=q.split('|');if(p.includes(f)||p[0]==='👑'+f)return p.map(x=>x==='👑'+f?'👑'+t:one(x)).join('|')}return q};
  const walk=(o,d)=>{let ch=false;const r={},late=[];
    for(const q of Object.keys(o)){let w=o[q];if(d<2&&isO(w)&&q!==f&&q!==t){const z=walk(w,d+1);if(z!==w){w=z;ch=true}}
      const m=key(q);if(m!==q){ch=true;late.push([m,w])}else setP(r,q,w)}
    for(const[m,w]of late)setP(r,m,own1(r,m)?comb(k,r[m],w,e.pk&&e.pk[k]):w);return ch?r:o};
  return walk(v,0)}
function fold(k,v,first){if(v==null||k===EINSK)return v;for(const f in EINS)if(k==='ng-me'||typeof v==='string'||hatN(J(v),f))v=fold1(k,v,f,first);return v}
const foldable=k=>k===('ng-me')||k==='ng-foto'||eligible(k)&&k!==EINSK;
/* Alle Stände auf diesem Gerät zusammenlegen. T (Änderungs-Zeit) bleibt, damit eine echte neuere Änderung gewinnt */
function foldLocal(first){const n=Object.keys(EINS);if(!n.length)return[];const ks=[];for(let i=0;i<ls.length;i++)ks.push(ls.key(i));const done=[];
  for(const k of ks){if(!foldable(k))continue;const s=ls.getItem(k);if(!s||!n.some(f=>hatN(s,f)))continue;const v=parse(s),o=fold(k,v,first);if(o===v)continue;
    try{if(o==null)rem0.call(ls,k);else set0.call(ls,k,J(o));done.push(k)}catch(e){}}
  return done}
/* Ohne gespeicherte Namensliste würde das Spiel mit ['Dion','Papa'] starten */
function foldStart(){if(!PK||ziel('Papa')==='Papa')return;const k=PK+'-names';if(ls.getItem(k)==null){const l=[...new Set(['Dion',ziel('Papa')])];if(l.length>1)try{set0.call(ls,k,J(l))}catch(e){}}}

function merge(k,l,r,m,lt,rt){
  const c=classOf(k);
  if(Object.keys(EINS).length){const l0=l,r0=r;l=fold(k,l);r=fold(k,r);
    if(c==='lww'&&l!=null&&r!=null&&m&&m.rh&&m.lh){if(hc(r0)===m.rh)return l;if(hc(l0)===m.lh)return r}   // nur eine Seite geändert
    if(m&&m.lp!==undefined)m=Object.assign({},m,{lp:fold(k,m.lp)})}
  // r===undefined: auf dem Server (noch) nicht vorhanden; r===null: dort gelöscht (Grabstein)
  if(r===undefined)return l;
  if(c==='lww'){
    if(l==null&&r==null)return null;
    if(l==null)return m&&m.lh&&hc(r)===m.rh?null:r;     // lokal gelöscht
    if(r==null)return m&&m.rh&&hc(l)===m.lh?null:l;     // auf anderem Gerät gelöscht
    return lww(l,r,m,lt,rt)}
  if(l==null)return r;if(r==null)return l;
  let o;
  if(c==='log')o=Array.isArray(l)&&Array.isArray(r)?logM(l,r,pre(k)==='dm'?800:1500):lww(l,r,m,lt,rt);
  else if(c==='set')o=Array.isArray(l)&&Array.isArray(r)?setM(l,r,m&&m.lp):lww(l,r,m,lt,rt);
  else if(c==='cnt')o=cnt(l,r,m?m.lp:undefined);
  else if(c==='best')o=join(l,r,bestL(LB[pre(k)]==='low'));
  else if(c==='max')o=join(l,r,MAXL);
  else o=join(l,r,MINL);
  const co=canon(o);return co===canon(r)?r:co===canon(l)?l:o}

/* ---------- Zustand ---------- */
let fam=rd(FAMK,null);
let meta=rd(METK,{});if(!isO(meta)||!isO(meta.k))meta={k:{}};
if(meta.fam&&fam&&meta.fam!==fam)meta={k:{}};
const T=rd(TK,{});
let dev=rd(DEVK,null);if(!dev){dev=Math.random().toString(36).slice(2,10)+Date.now().toString(36).slice(-4);wr(DEVK,dev)}
const saveMeta=()=>{meta.fam=fam;if(!wr(METK,meta)){/* Platz voll: Basis-Werte weglassen */for(const k in meta.k)delete meta.k[k].lp;wr(METK,meta)}};
const setBase=(k,lv,rv)=>{const m=meta.k[k]||(meta.k[k]={}),c=classOf(k);
  if(lv!==undefined){m.lh=hc(lv);m.lb=c==='lww'?subh(lv):null;if(c==='cnt'||c==='set')m.lp=lv;else delete m.lp}
  if(rv!==undefined){m.rh=hc(rv);m.rb=c==='lww'?subh(rv):null}
  if(!m.lb)delete m.lb;if(!m.rb)delete m.rb};

/* Vorgemerkte Stände vom anderen Gerät jetzt (vor dem Spielstart) übernehmen */
function applyPend(){if(!fam)return;const P=rd(PENDK,null);if(!isO(P))return;let ch=false;
  for(const k in P){const e=P[k];if(!e)continue;const cur=ls.getItem(k);
    if(hs(cur)===e.lh){try{if(e.v==null)rem0.call(ls,k);else set0.call(ls,k,e.v);const v=parse(e.v);setBase(k,v,v);ch=true}catch(x){}}
    delete P[k]}
  try{rem0.call(ls,PENDK)}catch(e){}if(ch)saveMeta()}
applyPend();loadEins();foldLocal();foldStart();

/* Jede Änderung merken (Zeit + Abgleich anstoßen) */
let tT=0,ownW=0;
const touched=k=>{if(!eligible(k))return;T[k]=Date.now();if(own(k))ownW++;clearTimeout(tT);tT=setTimeout(()=>wr(TK,T),400);if(fam)queue(k,600)};
SP.setItem=function(k,v){set0.call(this,k,v);if(this===ls)try{touched(String(k))}catch(e){}};
SP.removeItem=function(k){rem0.call(this,k);if(this===ls)try{touched(String(k))}catch(e){}};
addEventListener('pagehide',()=>{wr(TK,T)});

/* ---------- Verbindung ---------- */
let FB=null,db=null,conn=false,state=fam?'wait':'off',lastOk=rd('ng-sync-last',0),err='',unsub=null,cfgOk=true;
const V=Math.floor(Date.now()/36e5);
async function connect(){
  if(FB)return true;
  let cfg=null;try{cfg=(await import(ROOT+'online/config.js?v='+V)).default}catch(e){}
  if(!cfg||!cfg.databaseURL||!cfg.apiKey&&!cfg.emulator){cfgOk=false;throw new Error('nocfg')}
  const m=await import(ROOT+'online/fb.js?v=13.5.1');
  const app=m.initializeApp(cfg,'sync');
  const auth=m.initializeAuth(app,{persistence:[m.browserLocalPersistence,m.inMemoryPersistence]});
  if(cfg.emulator)m.connectAuthEmulator(auth,'http://127.0.0.1:9099',{disableWarnings:true});
  db=m.getDatabase(app);if(cfg.emulator)m.connectDatabaseEmulator(db,'127.0.0.1',9000);
  await auth.authStateReady();
  if(!auth.currentUser)await m.signInAnonymously(auth);
  m.onValue(m.ref(db,'.info/connected'),s=>{conn=!!s.val();if(conn&&fam){einsZuerst().then(()=>{scanAll();hello()})}ui()});
  FB=m;return true}
/* Vor jedem anderen Abgleich wissen, welche Profile zusammengehören (sonst kämen alte Einträge doppelt zurück) */
let einsP=null;
function einsZuerst(){return einsP||(einsP=(async()=>{const s=await FB.get(KR(EINSK)),c=s.val(),r=c&&typeof c.v==='string'?parse(c.v):null;
  if(isO(r))EINS=join(EINS,r,MAXL);if(isO(r)||ls.getItem(EINSK))await syncKey(EINSK,r===null?undefined:r)})().catch(e=>{einsP=null;fail(e)}))}
const R=(p)=>FB.ref(db,'sync/'+fam+(p?'/'+p:''));
const KR=k=>R('p/'+pre(k)+'/'+enc(k));
/* Wer ist gerade online? Nur für Geräte mit demselben Familien-Code: p/on/<Gerät>. Gerätenamen haben keinen Bindestrich, der Abgleich übersieht sie (eligible) */
let onF=null,onU=null,onK='';
const onR=()=>R('p/on/'+dev);
function onSag(){if(!FB||!fam||!conn||!PK)return;try{if(document.hidden){FB.remove(onR()).catch(()=>{});return}
    const n=rd('ng-me',''),D=window.NGDA||{};if(typeof n!=='string'||!n)return;if(window.PROFIL&&!PROFIL.isOpen(n)){FB.remove(onR()).catch(()=>{});return}
    FB.onDisconnect(onR()).remove().catch(()=>{});FB.set(onR(),{v:J({n:n.slice(0,20),g:D.game||'start',i:D.id||''}),t:FB.serverTimestamp()}).catch(()=>{})}catch(e){}}
function onHor(){if(!onF||!FB||!fam||onK===fam)return;if(onU)onU();onK=fam;onU=FB.onValue(R('p/on'),s=>{const v=s.val()||{},o={};for(const k in v){const x=parse(v[k]&&v[k].v);if(isO(x))o[k]={n:String(x.n||''),g:String(x.g||''),i:String(x.i||''),t:+v[k].t||0}}onF(o)},()=>{})}
setInterval(onSag,30000);document.addEventListener('visibilitychange',()=>{onSag()});addEventListener('pagehide',()=>{if(FB&&fam&&conn)try{FB.remove(onR()).catch(()=>{})}catch(e){}});
function hello(){if(!FB||!fam)return;setTimeout(onSag,800);onHor();FB.update(R('dev/'+dev),{n:devName(),t:FB.serverTimestamp()}).catch(fail)}
function devName(){const u=navigator.userAgent||'';const app=matchMedia&&matchMedia('(display-mode: standalone)').matches||navigator.standalone;
  const n=/iPad/.test(u)||/Macintosh/.test(u)&&navigator.maxTouchPoints>1?'iPad':/iPhone/.test(u)?'iPhone':/Android/.test(u)?(/Mobile/.test(u)?'Android-Handy':'Android-Tablet'):/Windows/.test(u)?'Windows-PC':/Mac/.test(u)?'Mac':/Linux/.test(u)?'Linux-PC':'Gerät';
  return n+(app?' (App)':'')}
function fail(e){const s=String(e&&(e.code||e.message)||e);err=/permission|PERMISSION/i.test(s)?'perm':/nocfg/.test(s)?'cfg':'net';ui()}

/* ---------- Abgleich einzelner Keys ---------- */
const Q=new Set();let qT=0,running=0,pendOwn=false,busyN=0;
function queue(k,ms){if(!eligible(k))return;Q.add(k);clearTimeout(qT);qT=setTimeout(pump,ms||0)}
function pump(){if(!FB||!fam)return;while(Q.size&&running<6){const k=Q.values().next().value;Q.delete(k);running++;busyN++;ui();
  syncKey(k).catch(fail).finally(()=>{running--;busyN--;if(!Q.size&&!running){if(!err){lastOk=Date.now();wr('ng-sync-last',lastOk)}ui()}pump()})}}
const IN=new Map();
function syncKey(k,known){   // je Key immer nur ein Abgleich gleichzeitig (sonst würden Zähler doppelt addiert)
  const prev=IN.get(k)||Promise.resolve();
  const p=prev.catch(()=>{}).then(()=>syncKey0(k,known));
  IN.set(k,p);p.finally(()=>{if(IN.get(k)===p)IN.delete(k)}).catch(()=>{});return p}
async function syncKey0(k,known){
  const Ls=ls.getItem(k),l=parse(Ls),lt=T[k]||0,m=meta.k[k];
  let r,fremd=false;
  if(l==null&&known!==undefined&&!(m&&m.lh)&&fold(k,known)===known){r=known;fremd=true}            // nur auf anderem Gerät vorhanden
  else{
    const res=await FB.runTransaction(KR(k),cur=>{
      const rv=cur?parse(cur.v):undefined,rt=cur&&cur.t||0,o=merge(k,l,rv,m,lt,rt);fremd=!!cur&&cur.d!==dev&&hc(rv)!==(m&&m.rh||'');
      if(cur?canon(o)===canon(rv):o==null)return;                  // nichts zu schreiben (leerer Cache wird nie als „gelöscht“ gewertet)
      return{v:J(o==null?null:o),t:Math.max(lt,rt,1),d:dev}},{applyLocally:false});
    const c=res.snapshot.val();if(!c)return;r=parse(c.v)}
  err='';
  if(ls.getItem(k)!==Ls){setBase(k,l,r);saveMeta();queue(k,300);return}   // inzwischen lokal geändert → Basis merken, nochmal
  if(canon(r)===canon(l)){setBase(k,l,r);saveMeta();return}
  if(own(k)){const P=rd(PENDK,{});P[k]={v:r==null?null:J(r),lh:hs(Ls)};wr(PENDK,P);setBase(k,l,r);saveMeta();if(fremd){pendOwn=true;reloadHint()}return}
  try{if(r==null)rem0.call(ls,k);else set0.call(ls,k,J(r))}catch(e){return}
  setBase(k,r,r);saveMeta()}
function scanAll(){for(let i=0;i<ls.length;i++){const k=ls.key(i);if(!eligible(k))continue;const m=meta.k[k];if(!m||hc(parse(ls.getItem(k)))!==m.lh)Q.add(k)}
  for(const k in meta.k)if(ls.getItem(k)==null&&meta.k[k].lh)Q.add(k);pump()}
function listen(){if(!PK||!FB||!fam||unsub)return;
  unsub=FB.onValue(R('p/'+PK),s=>{const v=s.val()||{};for(const ek in v){const k=dec(ek),c=v[ek];if(!eligible(k)||!c||typeof c.v!=='string')continue;
      const m=meta.k[k],rv=parse(c.v);if(!m||hc(rv)!==m.rh){if(ls.getItem(k)==null&&!(m&&m.lh)){busyN++;syncKey(k,rv).catch(fail).finally(()=>{busyN--;ui()})}else Q.add(k)}}
    pump()},fail)}
/* Vor dem Zusammenlegen zweier Profile: wirklich alles vom Server holen und warten, bis nichts mehr läuft */
const ruhe=async()=>{for(let i=0;i<100&&(Q.size||running||busyN||IN.size);i++)await new Promise(r=>setTimeout(r,100));if(Q.size||running||IN.size)throw new Error('net')};
async function holAlles(){if(!fam)return;for(let i=0;i<40&&!(FB&&conn);i++)await new Promise(r=>setTimeout(r,200));if(!FB||!conn)throw new Error('net');
  err='';await einsZuerst();scanAll();await ruhe();const all=(await FB.get(R('p'))).val()||{},todo=[];
  for(const p in all)for(const ek in all[p]){const k=dec(ek),c=all[p][ek];if(!eligible(k)||!c||typeof c.v!=='string')continue;const m=meta.k[k],rv=parse(c.v);if(!m||hc(rv)!==m.rh)todo.push([k,rv])}
  for(let i=0;i<todo.length;i+=8)await Promise.all(todo.slice(i,i+8).map(([k,rv])=>syncKey(k,ls.getItem(k)==null&&!(meta.k[k]&&meta.k[k].lh)?rv:undefined)));
  await ruhe();if(err)throw new Error(err);applyPend()}
/* Sicherheitskopie aller betroffenen Stände (nur auf diesem Gerät, IndexedDB ng-sicher) */
const sicher=d=>new Promise((res,rej)=>{const q=indexedDB.open('ng-sicher',1);q.onupgradeneeded=()=>q.result.createObjectStore('k',{keyPath:'t'});q.onerror=()=>rej(new Error('sicher'));
  q.onsuccess=()=>{const x=q.result.transaction('k','readwrite');x.objectStore('k').put(d);x.oncomplete=()=>{q.result.close();res()};x.onerror=x.onabort=()=>rej(new Error('sicher'))}});
/* Altes Profil f in t zusammenlegen. W = bisherige Sieger. Danach muss die Seite neu laden */
async function eins(f,t,W){
  if(f===t||ziel(t)!==t||typeof f!=='string'||typeof t!=='string'||!f||!t)throw new Error('name');
  await holAlles();const keys={};for(let i=0;i<ls.length;i++){const k=ls.key(i),s=ls.getItem(k);if((foldable(k)||k===EINSK)&&s&&(hatN(s,f)||hatN(s,t)))keys[k]=s}
  await sicher({t:Date.now(),von:f,zu:t,keys});
  const g=rd('sball-goat',{}),q=rd('sball-kingc',{}),pk={},spiele=x=>x&&(x.games||0)||0;
  if(spiele(g[f])>spiele(g[t]))pk['sball-goat']=1;if(spiele(q[f])>spiele(q[t]))pk['sball-kingc']=1;
  const beide=[g,q].map((o,i)=>o[f]&&o[t]?i:-1).filter(i=>i>=0);
  const alt=EINS,E=Object.assign({},EINS);setP(E,f,{m:t,t:Date.now(),pk,W:typeof W==='function'?W():W||{}});EINS=E;
  try{ls.setItem(EINSK,J(E))}catch(e){EINS=alt;throw new Error('voll')}
  const done=foldLocal(true);return{n:done.length,beide}}
/* Für die Rangliste: Stände anderer Geräte jetzt holen (sonst kommt jedes Spiel erst beim Öffnen dran). true = etwas ist neu */
let pullT=0;
async function pull(f){if(!fam||Date.now()-pullT<20000)return false;pullT=Date.now();
  try{for(let i=0;i<40&&!FB;i++)await new Promise(r=>setTimeout(r,200));if(!FB)return false;
    const all=(await FB.get(R('p'))).val()||{},todo=[];
    for(const p in all)for(const ek in all[p]){const k=dec(ek),c=all[p][ek];if(!eligible(k)||own(k)||!f(k)||!c||typeof c.v!=='string')continue;
      const m=meta.k[k],rv=parse(c.v);if(!m||hc(rv)!==m.rh)todo.push([k,rv])}
    for(let i=0;i<todo.length;i+=8)await Promise.all(todo.slice(i,i+8).map(([k,rv])=>syncKey(k,ls.getItem(k)==null&&!(meta.k[k]&&meta.k[k].lh)?rv:undefined)));
    return todo.length>0}catch(e){fail(e);return false}}
async function start(){if(!fam)return;state='wait';ui();
  try{await connect();await einsZuerst();listen();scanAll();hello()}catch(e){fail(e);setTimeout(()=>{if(fam&&!FB)start()},15000)}}

/* ---------- Koppeln ---------- */
const ABC='23456789ABCDEFGHJKMNPQRSTUVWXYZ';
const newCode=()=>{const a=new Uint32Array(12);crypto.getRandomValues(a);return Array.from(a,x=>ABC[x%ABC.length]).join('')};
const clean=s=>String(s||'').toUpperCase().replace(/[^0-9A-Z]/g,'').replace(/O/g,'0').replace(/[IL]/g,'1').replace(/[01]/g,'');
const fmtCode=c=>c.slice(0,4)+'-'+c.slice(4,8)+'-'+c.slice(8,12);
async function pair(code,create){
  progress(0,1);
  await connect();
  if(!create){const s=await FB.get(FB.ref(db,'sync/'+code+'/dev'));if(!s.exists())throw new Error('nofam')}
  if(meta.fam!==code)meta={k:{},fam:code};
  fam=code;wr(FAMK,fam);saveMeta();
  await FB.update(R('dev/'+dev),{n:devName(),t:FB.serverTimestamp()});
  const all=(await FB.get(R('p'))).val()||{},keys=new Map();
  for(const p in all)for(const ek in all[p]){const k=dec(ek),c=all[p][ek];if(eligible(k)&&c&&typeof c.v==='string')keys.set(k,parse(c.v))}
  for(let i=0;i<ls.length;i++){const k=ls.key(i);if(eligible(k)&&!keys.has(k))keys.set(k,undefined)}
  einsP=null;await einsZuerst();keys.delete(EINSK);
  const list=[...keys];let done=0;progress(0,list.length);
  const work=async([k,rv])=>{await syncKey(k,ls.getItem(k)==null?rv:undefined);progress(++done,list.length)};
  for(let i=0;i<list.length;i+=8)await Promise.all(list.slice(i,i+8).map(work));
  lastOk=Date.now();wr('ng-sync-last',lastOk);listen();
  if(conn)hello()}
function unpair(){if(onU){onU();onU=null;onK=''}if(FB&&fam)try{FB.remove(onR()).catch(()=>{})}catch(e){}if(onF)onF({});if(unsub){unsub();unsub=null}fam=null;try{rem0.call(ls,FAMK);rem0.call(ls,PENDK)}catch(e){}state='off';ui()}

/* ---------- Oberfläche ---------- */
const CSS=`.sy-dlg{position:fixed;inset:0;z-index:9000;display:grid;place-items:center;padding:14px;background:rgba(10,15,40,.62);font-family:inherit;animation:syf .2s}
@keyframes syf{from{opacity:0}}@keyframes syi{from{transform:translateY(14px) scale(.97);opacity:0}}
.sy-box{background:#fff;color:#14204a;border-radius:24px;padding:20px 18px 16px;width:100%;max-width:440px;max-height:92vh;overflow:auto;box-shadow:0 10px 0 rgba(0,0,0,.18);animation:syi .25s;text-align:left}
.sy-box h2{margin:0 0 6px;font-size:26px;line-height:1.15}.sy-box p{margin:6px 0 12px;line-height:1.35;color:#3a4670}
.sy-b{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:52px;margin:8px 0;border:0;border-radius:16px;font:inherit;font-weight:800;font-size:18px;cursor:pointer;background:#2f6df6;color:#fff;box-shadow:0 4px 0 #1d4fc4;touch-action:manipulation}
.sy-b:active{transform:translateY(3px);box-shadow:0 1px 0 #1d4fc4}.sy-b.alt{background:#eef2ff;color:#14204a;box-shadow:0 4px 0 #cfd8f5}.sy-b.warn{background:#fff0f0;color:#c62e2e;box-shadow:0 4px 0 #f3c9c9}
.sy-b[disabled]{opacity:.5;pointer-events:none}
.sy-row{display:flex;gap:8px;align-items:stretch}.sy-row .sy-b{margin:0;width:auto;flex:1}
.sy-in{flex:1.6;min-width:0;min-height:52px;border:3px solid #cfd8f5;border-radius:16px;padding:0 12px;font:inherit;font-size:clamp(16px,4.8vw,20px);font-weight:800;letter-spacing:.03em;text-transform:uppercase;text-align:center;color:#14204a;background:#f7f9ff}
.sy-in:focus{outline:none;border-color:#2f6df6}
.sy-or{display:flex;align-items:center;gap:10px;margin:14px 0 6px;color:#7a86ad;font-size:14px;font-weight:700}.sy-or:before,.sy-or:after{content:"";flex:1;height:2px;background:#e3e8f7}
.sy-code{white-space:nowrap;font-size:clamp(22px,7.4vw,32px);font-weight:900;letter-spacing:.06em;text-align:center;margin:4px 0;user-select:all;font-variant-numeric:tabular-nums}
.sy-qr{display:block;width:min(56vw,210px);margin:6px auto;background:#fff;padding:8px;border-radius:14px;box-shadow:0 0 0 3px #e3e8f7}
.sy-ok{display:inline-flex;align-items:center;gap:6px;padding:4px 12px;border-radius:999px;background:#dcfbe9;color:#11804a;font-weight:800;font-size:15px}
.sy-ok.off{background:#fff3d6;color:#9a6400}.sy-ok.bad{background:#ffe1e1;color:#c62e2e}
.sy-dev{list-style:none;margin:8px 0;padding:0}.sy-dev li{display:flex;justify-content:space-between;gap:8px;padding:8px 12px;border-radius:12px;background:#f3f6ff;margin:5px 0;font-weight:700}.sy-dev small{color:#7a86ad;font-weight:600}
.sy-msg{min-height:20px;margin:6px 0;font-weight:700;color:#c62e2e;text-align:center}
.sy-bar{height:12px;border-radius:99px;background:#e3e8f7;overflow:hidden;margin:14px 0 6px}.sy-bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#2f6df6,#2fd6a3);transition:width .2s}
.sy-x{position:sticky;top:0;float:right;border:0;background:#eef2ff;color:#14204a;width:40px;height:40px;border-radius:12px;font-size:20px;cursor:pointer;margin:-6px -4px 0 8px}
.sy-small{font-size:13px;color:#7a86ad;text-align:center;margin:8px 0 0}
.sy-toast{position:fixed;left:50%;bottom:max(14px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:8999;display:flex;align-items:center;gap:8px;padding:8px 8px 8px 14px;border-radius:999px;background:#14204a;color:#fff;font-weight:700;font-size:15px;box-shadow:0 6px 20px rgba(0,0,0,.3);width:max-content;max-width:calc(100vw - 20px);font-size:14px;animation:syi .25s}
.sy-toast span{min-width:0;line-height:1.2}.sy-toast button{flex:none;border:0;border-radius:999px;min-height:38px;padding:0 14px;font:inherit;font-weight:800;cursor:pointer;background:#ffcc1f;color:#14204a}.sy-toast button.sy-tx{background:transparent;color:#fff;padding:0 8px}
html.cyber .sy-box{background:#0d0f12;color:#e8ecef;border-radius:0;box-shadow:0 0 0 2px #00f0ff,0 0 30px #00f0ff44;clip-path:polygon(0 0,calc(100% - 16px) 0,100% 16px,100% 100%,16px 100%,0 calc(100% - 16px))}
html.cyber .sy-box h2{font-family:Orbitron,sans-serif;text-transform:uppercase;font-size:21px;letter-spacing:.04em;text-shadow:2px 0 #ff2bd6,-2px 0 #00f0ff}
html.cyber .sy-box p,html.cyber .sy-small,html.cyber .sy-dev small,html.cyber .sy-or{color:#8a929b}
html.cyber .sy-b{border-radius:0;background:#00f0ff;color:#050607;box-shadow:none;text-transform:uppercase;letter-spacing:.05em;clip-path:polygon(0 0,calc(100% - 10px) 0,100% 10px,100% 100%,10px 100%,0 calc(100% - 10px))}
html.cyber .sy-b.alt{background:#1c2026;color:#00f0ff}html.cyber .sy-b.warn{background:#1c2026;color:#ff2bd6}
html.cyber .sy-in{border-radius:0;background:#050607;color:#00f0ff;border-color:#2c3138}html.cyber .sy-in:focus{border-color:#00f0ff}
html.cyber .sy-or:before,html.cyber .sy-or:after{background:#2c3138}
html.cyber .sy-qr{border-radius:0;box-shadow:0 0 0 2px #00f0ff}
html.cyber .sy-ok{border-radius:0;background:#0f2a1c;color:#39ff88}html.cyber .sy-ok.off{background:#2a220c;color:#ffcc1f}html.cyber .sy-ok.bad{background:#2a0c1a;color:#ff2bd6}
html.edel .sy-box{background:var(--panel);color:var(--ink);border-radius:16px;box-shadow:inset 0 0 0 1px var(--line),0 24px 60px #0009}
html.edel .sy-dlg{background:#080c0bb8}html.edel .sy-x{border-radius:10px;background:var(--soft);color:var(--ink)}html.edel .sy-toast{background:var(--panel);color:var(--ink);box-shadow:inset 0 0 0 1px var(--line),0 6px 20px #0008}
html.edel .sy-box h2{font-family:var(--serif);font-weight:400;font-size:26px}
html.edel .sy-box p,html.edel .sy-small,html.edel .sy-dev small,html.edel .sy-or{color:var(--dim);font-weight:400}
html.edel .sy-b{border-radius:10px;background:var(--sun);color:var(--on);box-shadow:none;font-weight:600}
html.edel .sy-b.alt{background:var(--soft);color:var(--ink)}html.edel .sy-b.warn{background:var(--soft);color:#e58f76}
html.edel .sy-in{border:1px solid var(--line);border-radius:10px;background:var(--e0);color:var(--ink)}html.edel .sy-in:focus{border-color:var(--sun)}
html.edel .sy-or:before,html.edel .sy-or:after{background:var(--line)}
html.edel .sy-ok{border-radius:10px;background:var(--soft);color:var(--sun)}html.edel .sy-ok.bad{color:#e58f76}
html.edel .sy-dev li,html.edel .sy-bar{border-radius:10px;background:var(--soft);color:var(--ink)}html.edel .sy-bar i{background:var(--sun)}
html.cyber .sy-dev li{border-radius:0;background:#15181c}html.cyber .sy-bar{border-radius:0;background:#1c2026}html.cyber .sy-bar i{background:linear-gradient(90deg,#00f0ff,#ff2bd6)}
html.cyber .sy-x{border-radius:0;background:#1c2026;color:#00f0ff}
html.cyber .sy-toast{border-radius:0;background:#0d0f12;box-shadow:0 0 0 2px #00f0ff}html.cyber .sy-toast button{border-radius:0;background:#00f0ff;color:#050607}html.cyber .sy-toast button.sy-tx{background:transparent;color:#8a929b}
html.cyber .sy-code{font-size:clamp(18px,5.9vw,28px);color:#00f0ff;font-family:Orbitron,monospace;text-shadow:0 0 10px #00f0ff88}`;
let css=false,dlg=null,view='',msg='',prog=null;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function addCss(){if(css)return;css=true;const s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s)}
const vib=ms=>{try{navigator.vibrate&&navigator.vibrate(ms)}catch(e){}};
function qrSvg(t){try{if(typeof QRLIB==='undefined')return'';const q=QRLIB.qrcode(0,'M');q.addData(t);q.make();const n=q.getModuleCount();let d='';for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(q.isDark(r,c))d+=`M${c} ${r}h1v1h-1z`;
  return`<svg class="sy-qr" viewBox="-2 -2 ${n+4} ${n+4}" shape-rendering="crispEdges" aria-label="QR-Code"><rect x="-2" y="-2" width="${n+4}" height="${n+4}" fill="#fff"/><path d="${d}" fill="#14204a"/></svg>`}catch(e){return''}}
const ago=t=>{if(!t)return'noch nie';const s=(Date.now()-t)/1000;return s<60?'gerade eben':s<3600?`vor ${Math.round(s/60)} Min.`:s<86400?`vor ${Math.round(s/3600)} Std.`:`vor ${Math.round(s/86400)} Tagen`};
function badge(){if(!fam)return'';if(err==='perm')return'<span class="sy-ok bad">⚠️ Server noch nicht freigeschaltet</span>';if(err==='cfg')return'<span class="sy-ok bad">⚠️ Kein Server eingerichtet</span>';
  if(!FB||!conn)return'<span class="sy-ok off">📴 Offline – gleicht ab, sobald Internet da ist</span>';
  if(busyN||Q.size)return'<span class="sy-ok">🔄 Gleiche ab …</span>';return'<span class="sy-ok">✓ Verbunden</span>'}
let devs=null;
async function loadDevs(){if(!FB||!fam)return;try{const s=await FB.get(R('dev'));devs=Object.entries(s.val()||{}).map(([id,v])=>({id,n:v.n,t:v.t})).sort((a,b)=>(b.t||0)-(a.t||0));if(view==='on')draw()}catch(e){fail(e)}}
function draw(){if(!dlg)return;const b=dlg.querySelector('.sy-in-box');let h='<button class="sy-x" data-a="x" aria-label="Schließen">✕</button>';
  if(view==='busy'){h+=`<h2>🔄 Abgleich …</h2><p>Alle Spieler, Rekorde und Freischaltungen werden zusammengeführt. Es geht nichts verloren.</p><div class="sy-bar"><i style="width:${prog?Math.round(100*prog[0]/Math.max(1,prog[1])):5}%"></i></div><p class="sy-small">${prog&&prog[1]?`${prog[0]} von ${prog[1]}`:'Verbinde …'}</p>`}
  else if(view==='done'){h+=`<h2>🎉 Fertig!</h2><p>Dieses Gerät ist jetzt verbunden. Rekorde, Spieler und Freischaltungen sind auf allen verbundenen Geräten gleich.</p><button class="sy-b" data-a="reload">👍 Super</button>`}
  else if(view==='join'){h+=`<h2>🔄 Gerät verbinden?</h2><p>Dieses Gerät mit dem Familien-Code verbinden? Die Stände von hier und vom anderen Gerät werden zusammengelegt.</p><div class="sy-code" data-notr>${esc(fmtCode(msg))}</div><button class="sy-b" data-a="dojoin">✅ Ja, verbinden</button><button class="sy-b alt" data-a="x">Abbrechen</button>`}
  else if(fam){const url=ROOT+'#sync='+fam;
    h+=`<h2>🔄 Geräte-Abgleich</h2><div>${badge()}</div><p>Auf jedem verbundenen Gerät gibt es die gleichen Spieler, Rekorde, Bestenlisten und Freischaltungen.</p>
    <p style="margin-bottom:4px"><b>Weiteres Gerät verbinden:</b> QR-Code mit der Kamera scannen oder den Code dort unter ⚙️ → 🔄 eingeben.</p>${qrSvg(url)}<div class="sy-code" data-notr>${fmtCode(fam)}</div><button class="sy-b" data-a="copy">📋 Code kopieren</button>
    <p style="margin:12px 0 2px"><b>Verbundene Geräte</b></p><ul class="sy-dev">${devs?devs.map(d=>`<li><span>${d.id===dev?'👉 ':''}${esc(d.n||'Gerät')}${d.id===dev?' <small>(dieses)</small>':''}</span><small>${ago(d.t)}</small></li>`).join(''):'<li><small>lädt …</small></li>'}</ul>
    <p class="sy-small">Zuletzt abgeglichen: ${ago(lastOk)}</p>
    <div class="sy-row" style="margin-top:12px"><button class="sy-b alt" data-a="now">🔄 Jetzt abgleichen</button><button class="sy-b warn" data-a="off">Trennen</button></div>`}
  else{h+=`<h2>🔄 Geräte verbinden</h2><p>Spielst du auf Handy <i>und</i> Tablet? Verbinde die Geräte, dann sind Spieler, Rekorde, Bestenlisten und Freischaltungen überall gleich.</p>
    <p style="margin-bottom:4px"><b>Dein Profil ist schon hier?</b></p><button class="sy-b" data-a="new">✨ Familien-Code erstellen</button>
    <div class="sy-or">oder</div><p style="margin-bottom:4px"><b>Dein Profil ist woanders (App, Browser, anderes Gerät)? Code von dort eingeben:</b></p>
    <div class="sy-row"><input class="sy-in" id="syIn" maxlength="14" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="XXXX-XXXX-XXXX" inputmode="text"><button class="sy-b" data-a="join">Los</button></div>
    <div class="sy-msg">${esc(msg)}</div><p class="sy-small">Bisherige Stände bleiben erhalten: es wird immer der bessere Wert übernommen.</p>`}
  b.innerHTML=h;const inp=b.querySelector('#syIn');if(inp){inp.oninput=()=>{const c=clean(inp.value).slice(0,12);const f=c.length>8?fmtCode(c).replace(/-$/,''):c.length>4?c.slice(0,4)+'-'+c.slice(4):c;if(inp.value!==f)inp.value=f};inp.onkeydown=e=>{if(e.key==='Enter')act('join')}}}
function open(v){addCss();if(!dlg){dlg=document.createElement('div');dlg.className='sy-dlg';dlg.setAttribute('role','dialog');dlg.setAttribute('aria-modal','true');dlg.innerHTML='<div class="sy-box sy-in-box"></div>';
    dlg.addEventListener('click',e=>{if(e.target===dlg&&view!=='busy')close();const a=e.target.closest('[data-a]');if(a)act(a.dataset.a)});document.body.appendChild(dlg)}
  view=v||(fam?'on':'off');if(view!=='join')msg='';draw();if(view==='on')loadDevs()}
function close(){if(dlg){dlg.remove();dlg=null}view=''}
function progress(a,n){prog=[a,n];if(view==='busy')draw()}
async function act(a){
  if(a==='x'){if(view!=='busy')close();return}
  if(a==='copy'){const b=dlg.querySelector('[data-a=copy]'),t=fmtCode(fam);let ok=false;try{await navigator.clipboard.writeText(t);ok=true}catch(e){
      try{const i=document.createElement('textarea');i.value=t;i.style.cssText='position:fixed;opacity:0';b.after(i);i.select();ok=document.execCommand('copy');i.remove()}catch(x){}}
    vib(15);b.textContent=ok?'✓ Kopiert':'Bitte den Code abtippen';return}
  if(a==='reload'){close();try{sessionStorage.setItem('ng-wer','1')}catch(e){}location.reload();return}
  if(a==='now'){err='';if(!FB)start();else scanAll();loadDevs();draw();return}
  if(a==='off'){if(confirm('Dieses Gerät vom Abgleich trennen? Die Stände auf diesem Gerät bleiben erhalten.')){unpair();open('off')}return}
  if(a==='new'||a==='join'||a==='dojoin'){
    let code;
    if(a==='new')code=newCode();
    else if(a==='dojoin')code=msg;
    else{code=clean((dlg.querySelector('#syIn')||{}).value);if(code.length!==12){msg='Der Code hat 12 Zeichen (z. B. AB3D-7KQ2-XY9Z).';draw();vib(80);return}}
    view='busy';prog=null;draw();
    try{await pair(code,a==='new');vib([30,30,60]);view='done';draw();if(a==='new'){view='on';draw();loadDevs()}}
    catch(e){const s=String(e&&(e.code||e.message)||e);fam=rd(FAMK,null);if(!fam||/nofam/.test(s)){fam=null;try{rem0.call(ls,FAMK)}catch(x){}}
      msg=/nofam/.test(s)?'Diesen Code gibt es nicht. Bitte nochmal prüfen.':/permission/i.test(s)?'Der Server ist noch nicht freigeschaltet (Regeln fehlen).':/nocfg/.test(s)?'Kein Server eingerichtet.':'Keine Verbindung. Bitte Internet prüfen.';
      view=fam?'on':'off';draw();vib(120)}
    return}}
let toastEl=null;
/* Neuer Stand vom anderen Gerät für diese Seite: nie stören. Er wird still beim nächsten Öffnen übernommen.
   Nur direkt nach dem Öffnen (noch nichts angetippt) lädt die Seite einmal unauffällig neu. (Seb 2027-01-02: Hinweis kam zu oft, auch im Spiel) */
function reloadHint(){if(!pendOwn||view==='busy'||view==='done'||touchedUI||performance.now()>6000)return;let g=0;try{g=+sessionStorage.getItem('ng-sync-rl')||0}catch(e){}
  if(Date.now()-g<60000)return;try{sessionStorage.setItem('ng-sync-rl',Date.now())}catch(e){}location.reload()}
function toast(t,btn){addCss();if(toastEl)toastEl.remove();toastEl=document.createElement('div');toastEl.className='sy-toast';toastEl.setAttribute('role','status');
  toastEl.innerHTML=`<span>${esc(t)}</span>`+(btn?`<button data-t="r">${esc(btn)}</button><button class="sy-tx" data-t="x" aria-label="Später">✕</button>`:'');
  toastEl.onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;if(b.dataset.t==='r')location.reload();toastEl.remove();toastEl=null};document.body.appendChild(toastEl)}
let touchedUI=false;for(const e of ['pointerdown','keydown','touchstart'])addEventListener(e,()=>{touchedUI=true},{capture:true,once:true,passive:true});
function ui(){for(const e of document.querySelectorAll('[data-sync-st]'))e.textContent=!fam?(e.dataset.syncOff||'Geräte verbinden'):err==='perm'||err==='cfg'?'⚠️ Abgleich':!conn?'Verbunden · offline':'✓ Verbunden';
  if(view==='on'&&dlg){const s=dlg.querySelector('.sy-box > div');if(s&&s.innerHTML!==badge())s.innerHTML=badge()}}
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-sync-open]');if(!t)return;e.preventDefault();
  const sd=document.getElementById('setDlg');if(sd)sd.classList.remove('show');open()},true);
function boot(){ui();const m=/[#&]sync=([0-9A-Za-z-]{12,16})/.exec(location.hash);
  if(m){const c=clean(m[1]);try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}
    if(c.length===12){if(fam===c)open('on');else{msg=c;open('join')}}}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
addEventListener('hashchange',()=>{if(/sync=/.test(location.hash))boot()});
addEventListener('online',()=>{if(fam&&!FB)start()});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&fam&&FB)scanAll()});
if(fam)setTimeout(start,30);
window.NGSYNC={onAn(f){onF=f;onHor()},open,pull,eins,ziel,einsW(){const o={};for(const f of Object.keys(EINS).sort((a,b)=>(EINS[a].t||0)-(EINS[b].t||0)))for(const k in EINS[f].W||{})if(!(k in o))o[k]=ziel(EINS[f].W[k]);return o},_fold:fold,get fam(){return fam},_merge:merge,_classOf:classOf};
})();
