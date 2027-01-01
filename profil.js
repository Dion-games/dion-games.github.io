/* ===== Profilbilder: selbst gezeichnete Figuren (Dion 2026-12-30: „kannst du kreativ machen“) =====
   Jede Figur: [id, Name, Zeichnung im Feld 0..100]. ids nie umbenennen (stehen in ng-prof). */
const PFIG=(()=>{
const K='#1b1f3b',S=`stroke="${K}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"`;
const p=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x.startsWith('stroke-width')?S.replace('stroke-width="3"',x):x||S}/>`;
const l=(d,c=K,w=3)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const c=(x,y,r,f,s=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${s?S:''}/>`;
const e=(x,y,a,b,f,s=1,t='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${s?S:''} ${t}/>`;
const r=(x,y,w,h,q,f,s=1,t='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}" ${s?S:''} ${t}/>`;
const dot=(x,y,q=5)=>c(x,y,q,K,0)+c(x+q*.35,y-q*.4,q*.36,'#fff',0);
const eye=(x,y,q=9,dx=0,dy=0)=>c(x,y,q,'#fff')+c(x+dx,y+dy,q*.52,K,0)+c(x+dx+q*.2,y+dy-q*.22,q*.2,'#fff',0);
const cheeks=(y,a=26,f='#ff8fa8')=>e(50-a,y,5,3.4,f,0)+e(50+a,y,5,3.4,f,0);
const star=(x,y,q,f='#fff')=>`<path d="M${x} ${y-q}Q${x} ${y} ${x+q} ${y}Q${x} ${y} ${x} ${y+q}Q${x} ${y} ${x-q} ${y}Q${x} ${y} ${x} ${y-q}Z" fill="${f}"/>`;
return[
['astrohamster','Astro-Hamster',
  p('M14 104Q16 80 50 80Q84 80 86 104Z','#e9eefb')+r(42,86,16,9,3,'#ff4f8b')+c(50,50,37,'#eef3ff')+c(50,50,30,'#2a3570')+
  c(31,31,8,'#e09a4e')+c(69,31,8,'#e09a4e')+e(50,54,25,22,'#f0b064')+e(50,63,17,12,'#fff3df',0)+dot(39,50)+dot(61,50)+e(50,58,3.4,2.4,'#ff6f91',0)+l('M50 61Q45 67 41 63M50 61Q55 67 59 63')+r(47,65,6,5,1,'#fff')+cheeks(59,19)+l('M27 36Q34 25 46 23','#ffffffcc',4)],
['neonninja','Neon-Ninja',
  p('M12 104Q18 78 50 78Q82 78 88 104Z','#20264d')+p('M80 40L97 30L93 44L99 54L82 50Z','#ff2bd6')+c(50,48,34,'#20264d')+p('M17 40Q50 30 83 40L82 60Q50 68 18 60Z','#ffd9b0')+
  r(15,26,70,11,4,'#ff2bd6')+c(50,31.5,6,'#00f0ff')+l('M29 43L44 48M71 43L56 48',K,5)+dot(38,53)+dot(62,53)+l('M24 88L40 100M76 88L60 100','#00f0ff',3)],
['djdrache','DJ-Drache',
  p('M20 104Q22 80 50 80Q78 80 80 104Z','#2fae6b')+p('M30 26L22 6L42 18ZM70 26L78 6L58 18Z','#ffcc1f')+p('M50 14L44 24H56Z','#ff7a1a')+p('M18 46Q18 18 50 18Q82 18 82 46Q82 60 74 66Q72 84 50 84Q28 84 26 66Q18 60 18 46Z','#46d989')+
  e(50,69,21,13,'#a6f2c5')+dot(42,66,2.6)+dot(58,66,2.6)+l('M38 74Q50 81 62 74')+p('M41 75.500L44 81L47 77.500Z','#fff')+eye(36,45,9,1,1)+eye(64,45,9,-1,1)+
  l('M15 46Q15 10 50 10Q85 10 85 46','#1b1f3b',8)+l('M15 46Q15 10 50 10Q85 10 85 46','#ff4f8b',4)+r(7,38,14,24,6,'#ff4f8b')+r(79,38,14,24,6,'#ff4f8b')],
['galaxiekatze','Galaxie-Katze',
  p('M22 104Q22 82 50 82Q78 82 78 104Z','#3b2a8c')+p('M19 44L18 10L42 24ZM81 44L82 10L58 24Z','#5b3fd1')+p('M24 30L23 19L33 25ZM76 30L77 19L67 25Z','#ff8fd8','stroke="none"')+e(50,53,35,32,'#5b3fd1')+
  e(34,68,13,8,'#8f5cff',0,'transform="rotate(-20 34 68)"')+e(68,34,12,6,'#3f7bff',0,'transform="rotate(25 68 34)"')+star(50,31,6)+star(28,38,3.5,'#ffe27a')+star(73,68,4,'#ffe27a')+c(60,77,1.400,'#fff',0)+c(38,29,1.300,'#fff',0)+
  e(36,51,8.500,9.500,'#7dffea')+e(64,51,8.500,9.500,'#7dffea')+e(36,51,2.500,7.500,K,0)+e(64,51,2.500,7.500,K,0)+p('M46 61H54L50 65.500Z','#ff8fd8')+l('M50 66Q45 72 40 68M50 66Q55 72 60 68')+l('M22 60L6 57M22 66L7 69M78 60L94 57M78 66L93 69','#fff',2)],
['robodj','Disco-Robo',
  p('M18 104V92Q18 84 28 84H72Q82 84 82 92V104Z','#8b97b8')+l('M50 22V8')+c(50,8,5,'#ff4757')+r(8,42,10,20,4,'#ff7a1a')+r(82,42,10,20,4,'#ff7a1a')+r(17,22,66,58,14,'#c9d3ea')+r(24,32,52,24,10,'#141a3a')+
  l('M31 46Q37 37 43 46M57 46Q63 37 69 46','#39ff88',5)+r(30,63,40,10,4,'#141a3a')+r(33,66,4,5,1,'#00f0ff',0)+r(40,64.500,4,6.500,1,'#ff2bd6',0)+r(47,67,4,4,1,'#ffcc1f',0)+r(54,64.500,4,6.500,1,'#39ff88',0)+r(61,66,4,5,1,'#00f0ff',0)+c(23,28,1.800,K,0)+c(77,28,1.800,K,0)],
['skaterdino','Skater-Dino',
  p('M24 104Q24 82 48 82Q74 82 76 104Z','#3aa0ff')+p('M80 40L94 42L84 52L94 60L80 64Z','#ff7a1a')+p('M16 58Q14 24 50 22Q84 22 84 54Q84 80 56 82H32Q17 82 16 58Z','#62c4ff')+e(36,68,20,13,'#c6ebff',0)+dot(24,60,2.200)+dot(33,59,2.200)+
  l('M20 71Q36 80 54 70')+p('M26 73.500L29 79L32 75.500ZM38 75.500L41 80.500L44 74.500Z','#fff')+eye(42,46,8,-2,1)+eye(65,46,8,-2,1)+p('M20 34Q22 8 52 8Q82 8 83 34Z','#ff4757')+p('M20 34Q8 32 3 38Q12 43 52 36V34Z','#c92f45')+star(52,21,8,'#fff')],
['blitzfuchs','Blitz-Fuchs',
  p('M22 104Q24 80 50 80Q76 80 78 104Z','#ff7a1a')+p('M16 46L12 8L40 24ZM84 46L88 8L60 24Z','#ff7a1a')+p('M21 32L19 18L31 26ZM79 32L81 18L69 26Z','#1b1f3b','stroke="none"')+p('M12 46Q26 20 50 20Q74 20 88 46Q78 70 50 84Q22 70 12 46Z','#ff8f2e')+
  p('M14 48Q34 48 50 66Q66 48 86 48Q76 70 50 84Q24 70 14 48Z','#fff','stroke="none"')+p('M12 46Q26 20 50 20Q74 20 88 46Q78 70 50 84Q22 70 12 46Z','none')+p('M55 18L41 38H49L45 52L60 32H51Z','#ffe14d')+dot(33,50,5.500)+dot(67,50,5.500)+e(50,72,5,4,K,0)+l('M26 41L38 44M74 41L62 44',K,4)],
['alienkoch','Alien-Koch',
  p('M22 104Q24 84 50 84Q76 84 78 104Z','#fff')+c(44,95,2,K,0)+c(56,95,2,K,0)+p('M50 88Q16 72 20 46Q24 28 50 28Q76 28 80 46Q84 72 50 88Z','#9be84a')+e(35,54,9,12,K,0,'transform="rotate(-22 35 54)"')+e(65,54,9,12,K,0,'transform="rotate(22 65 54)"')+c(33,49,3,'#fff',0)+c(63,49,3,'#fff',0)+
  l('M42 74Q50 80 58 74')+l('M44 71Q38 66 33 72M56 71Q62 66 67 72',K,5)+p('M28 34Q14 30 20 17Q26 8 36 13Q42 2 54 6Q64 2 69 12Q82 11 82 23Q80 33 72 34V37H28Z','#fff')+l('M40 32V24M50 32V22M60 32V24','#b9c3dd',2.500)],
['coolepizza','Coole Pizza',
  p('M10 26Q50 4 90 26L54 95Q50 101 46 95Z','#ffd45a')+p('M8 28Q6 18 16 15Q50 0 84 15Q94 18 92 28Q88 35 80 31Q50 18 20 31Q12 35 8 28Z','#d98a3d')+c(30,37,6,'#e8403a')+c(71,38,6,'#e8403a')+c(50,83,4.500,'#e8403a')+l('M50 30L54 34M60 72L57 76M41 70L44 74','#3fae52',4)+
  p('M22 44H78L74 56Q68 62 60 60Q54 58 50 48Q46 58 40 60Q32 62 26 56Z',K)+l('M30 49L36 55M60 49L66 55','#ffffffaa',3)+l('M41 68Q51 75 60 66')],
['gamergeist','Gamer-Geist',
  p('M16 92V46Q16 12 50 12Q84 12 84 46V92L73 83L62 93L50 84L38 93L27 83Z','#f4f6ff')+dot(37,42,7)+dot(63,42,7)+e(50,54,5,6,K,0)+cheeks(52,25)+
  p('M24 66Q26 60 34 61H66Q74 60 76 66L80 78Q81 87 73 86L65 79H35L27 86Q19 87 20 78Z','#5b3fd1')+l('M33 66V74M29 70H37','#fff',3)+c(63,68,2.600,'#39ff88',0)+c(69,72,2.600,'#ff4f8b',0)+c(49,70,1.600,'#ffcc1f',0)],
['krakenboss','Kraken-Boss',
  l('M28 70Q10 74 12 92M38 76Q28 88 32 100M62 76Q72 88 68 100M72 70Q90 74 88 92',K,15)+l('M28 70Q10 74 12 92M38 76Q28 88 32 100M62 76Q72 88 68 100M72 70Q90 74 88 92','#ff5c8a',9)+p('M18 48Q18 16 50 16Q82 16 82 48Q82 68 72 78Q50 88 28 78Q18 68 18 48Z','#ff5c8a')+
  c(30,34,4,'#ff9ab8',0)+c(38,27,2.500,'#ff9ab8',0)+eye(37,54,10,1,1)+eye(63,54,10,-1,1)+l('M26 41L43 46M74 41L57 46',K,4)+l('M43 71Q52 76 59 68')+p('M28 20Q30 12 50 12Q70 12 72 20Q60 24 50 24Q40 24 28 20Z',K)+p('M33 16L35 1Q50 -2 65 1L67 16Q50 20 33 16Z',K)+l('M35 12Q50 16 65 12','#ffcc1f',4)],
['haikoenig','Hai-König',
  p('M12 104Q12 34 50 26Q88 34 88 104Z','#5d8fc9')+p('M24 104Q22 64 50 58Q78 64 76 104Z','#f2f7ff','stroke="none"')+dot(32,54,5)+dot(68,54,5)+l('M24 46L36 49M76 46L64 49',K,4)+p('M29 72Q50 62 71 72Q68 94 50 94Q32 94 29 72Z','#8c1f3f')+
  p('M31 71L36 80L41 68.500L46 78L50 67L54 78L59 68.500L64 80L69 71Q50 61 31 71Z','#fff','stroke-width="2"')+p('M38 91L42 84L46 93L50 85L54 93L58 84L62 91Q50 97 38 91Z','#fff')+p('M31 29L27 7L40 17L50 3L60 17L73 7L69 29Q50 22 31 29Z','#ffcc1f')+c(50,19,3.500,'#ff4757',0)],
['kaktuscowboy','Kaktus-Cowboy',
  l('M26 66H14V50M74 60H86V44',K,17)+l('M26 66H14V50M74 60H86V44','#3fc27a',11)+p('M26 104V46Q26 20 50 20Q74 20 74 46V104Z','#3fc27a')+l('M36 82V94M64 82V94M50 86V98','#2a8f58',3)+dot(40,52,5.500)+dot(60,52,5.500)+l('M38 66Q50 60 62 66',K,7)+l('M44 73Q50 77 56 73')+cheeks(60,18)+
  p('M4 34Q14 40 30 36H70Q86 40 96 34Q92 28 74 28L68 8Q60 4 50 10Q40 4 32 8L26 28Q8 28 4 34Z','#b06a35')+l('M28 27Q50 32 72 27','#ffcc1f',5)],
['vulkanmonster','Vulkan-Monster',
  c(34,12,6,'#ff7a1a')+c(66,9,5,'#ffcc1f')+c(50,6,4,'#ff4757')+p('M6 100L30 26Q50 18 70 26L94 100Z','#6b4a52')+p('M28 32Q30 22 50 21Q70 22 72 32Q74 46 67 46Q62 45 61 38Q58 56 51 55Q45 54 44 40Q41 48 36 47Q28 46 28 32Z','#ff7a1a')+l('M36 29Q50 24 64 29','#ffe14d',5)+
  eye(35,63,9,1,1)+eye(65,63,9,-1,1)+p('M30 80Q50 74 70 80Q66 94 50 94Q34 94 30 80Z','#3a1020')+p('M36 79L40 86L44 78ZM56 78L60 86L64 79Z','#fff')+l('M18 88L23 80M82 88L77 80','#ff7a1a',4)],
['pandasamurai','Panda-Samurai',
  p('M14 104Q18 82 50 82Q82 82 86 104Z','#c92f45')+l('M50 84V104','#ffcc1f',4)+c(22,32,11,K)+c(78,32,11,K)+e(50,54,35,31,'#fff')+e(35,53,9,11,K,0,'transform="rotate(25 35 53)"')+e(65,53,9,11,K,0,'transform="rotate(-25 65 53)"')+c(36,52,4,'#fff',0)+c(64,52,4,'#fff',0)+e(50,65,5,3.500,K,0)+l('M50 68Q45 74 41 70M50 68Q55 74 59 70')+
  p('M15 42Q18 16 50 16Q82 16 85 42Q50 28 15 42Z','#c92f45')+p('M50 24Q28 18 24 0Q40 10 50 10Q60 10 76 0Q72 18 50 24Z','#ffcc1f')+c(50,19,4,'#ff4757')],
['punkeinhorn','Punk-Einhorn',
  p('M30 104Q26 84 36 74L66 74Q80 86 78 104Z','#f3eaff')+p('M62 26L74 14L73 28L87 25L80 38L93 42L82 51L92 62L78 63L84 78L68 72Z','#ff2bd6')+p('M56 30L60 12L70 28Z','#f3eaff')+p('M24 74Q14 72 16 60L30 36Q42 22 58 28Q76 36 72 60Q70 76 50 74Q40 82 24 74Z','#f3eaff')+p('M38 30L30 -2L50 26Z','#ffcc1f')+l('M36 20L44 17M34 12L40 9','#d98a1d',2.500)+
  e(27,66,10,8,'#ffc4dd',0)+dot(23,64,2)+l('M23 71Q30 75 36 70')+eye(50,48,8,-2,1)+l('M43 38L58 39',K,4)+l('M58 62L64 66','#ffcc1f',3)+c(62,69,3.500,'#ffcc1f')],
['pinguinrapper','Pinguin-Rapper',
  p('M10 104Q14 82 50 82Q86 82 90 104Z','#262d57')+p('M34 88Q50 80 66 88V104H34Z','#fff')+e(50,50,35,35,'#262d57')+p('M50 38Q40 26 28 36Q18 50 30 68Q40 80 50 80Q60 80 70 68Q82 50 72 36Q60 26 50 38Z','#fff','stroke="none"')+r(24,40,23,14,5,K)+r(53,40,23,14,5,K)+l('M46 44H54')+l('M29 44L35 50M58 44L64 50','#00f0ff',3)+p('M39 60Q50 54 61 60Q58 71 50 71Q42 71 39 60Z','#ff9f1c')+l('M41 62H59')+
  p('M15 32Q18 6 50 6Q82 6 85 32Q50 22 15 32Z','#ffcc1f')+p('M50 21Q74 20 96 32Q82 38 50 30Z','#e0a800')+l('M32 82Q50 100 68 82','#ffcc1f',4)+c(50,94,6,'#ffcc1f')],
['zombiedonut','Zombie-Donut',
  c(50,52,41,'#d99a55')+p('M12 48Q14 14 50 14Q86 14 88 48Q88 62 80 62Q74 61 72 68Q68 78 61 72Q55 68 50 76Q43 84 38 74Q34 66 27 70Q12 72 12 48Z','#8fe06a')+c(50,50,11,'#5a3560')+l('M22 40L28 36M40 22L46 25M66 22L71 27M78 44L80 50M30 60L34 56M66 62L70 58','#ff4f8b',4)+l('M56 21L60 18M20 52L24 54M76 34L81 33','#fff',4)+
  eye(32,43,10,2,-2)+eye(69,42,7,-2,2)+p('M34 80Q50 86 66 78Q66 90 50 91Q36 91 34 80Z','#5a3560')+p('M40 82L43 88L46 83.500ZM54 83L57 88L60 81.500Z','#fff')+l('M44 18L56 24M46 25L49 17M51 27L54 19',K,2)],
['zaubereule','Zauber-Eule',
  p('M18 104Q14 40 50 36Q86 40 82 104Z','#8a5a3c')+e(50,90,19,16,'#e9c79a',0)+l('M40 86L44 90L48 86M52 86L56 90L60 86M46 96L50 100L54 96','#8a5a3c',2.500)+c(34,58,16,'#f7e3c0')+c(66,58,16,'#f7e3c0')+c(34,58,8,'#ffcc1f')+c(66,58,8,'#ffcc1f')+dot(34,58,4.500)+dot(66,58,4.500)+p('M44 66L50 78L56 66Q50 62 44 66Z','#ff7a1a')+
  p('M8 42Q28 48 50 44Q72 48 92 42Q86 34 70 33L56 0Q48 8 42 6L30 33Q14 34 8 42Z','#4a35b8')+star(50,24,6,'#ffe14d')+star(40,33,3,'#fff')+star(62,33,3,'#fff')],
['froschpilot','Frosch-Pilot',
  p('M18 104Q20 82 50 82Q80 82 82 104Z','#8a5a3c')+p('M38 84L50 96L62 84L66 90L50 104L34 90Z','#f3eee3')+p('M14 56Q14 26 50 26Q86 26 86 56Q86 84 50 84Q14 84 14 56Z','#56cc4b')+l('M24 64Q50 84 76 64',K,3.500)+cheeks(58,31)+dot(45,54,1.800)+dot(55,54,1.800)+
  p('M16 40Q18 10 50 10Q82 10 84 40Q50 30 16 40Z','#8a5a3c')+l('M50 11V32','#5f3b25',3)+l('M12 38H88',K,8)+c(32,36,14,'#c9d3ea')+c(68,36,14,'#c9d3ea')+c(32,36,9.500,'#aef4ff')+c(68,36,9.500,'#aef4ff')+dot(34,38,5)+dot(66,38,5)+l('M26 32L30 28M62 32L66 28','#fff',2.500)],
/* Preis-Figuren: nur für Sieger (4. Feld: m = Monat, y = Jahr), siehe rangliste.js */
['goldhamster','Gold-Hamster',
  p('M16 104Q18 80 50 80Q82 80 84 104Z','#e0a100')+c(24,36,11,'#ffc21a')+c(76,36,11,'#ffc21a')+c(24,36,5,'#ffe89a',0)+c(76,36,5,'#ffe89a',0)+e(50,55,36,31,'#ffd23d')+e(50,66,24,16,'#fff3c4',0)+e(34,39,9,4,'#fff',0,'opacity=".75" transform="rotate(-28 34 39)"')+dot(36,52,6)+dot(64,52,6)+e(50,61,4,3,'#c96a1a',0)+l('M50 64Q44 71 39 66M50 64Q56 71 61 66')+r(46.5,68,7,7,1,'#fff')+cheeks(62,27,'#ff9f5c')+
  p('M29 29L26 7L39 17L50 2L61 17L74 7L71 29Q50 22 29 29Z','#fff3a8')+c(50,19,4,'#ff4f8b')+c(37,22,2.500,'#2fa8ff')+c(63,22,2.500,'#2fa8ff')+star(86,18,8)+star(13,64,6)+star(90,72,5),'m'],
['diamantdrache','Diamant-Drache',
  p('M18 104L30 82H70L82 104Z','#3fb6e8')+p('M28 30L14 4L42 18ZM72 30L86 4L58 18Z','#e6fbff')+p('M50 4L40 22H60Z','#ff8fe0')+p('M20 40L34 20H66L80 40L74 66L62 84H38L26 66Z','#7fe3ff')+p('M34 20L42 40L20 40ZM66 20L58 40L80 40Z','#c9f5ff','stroke="none"')+p('M42 40H58L50 58Z','#b3efff','stroke="none"')+p('M20 40L34 20H66L80 40L74 66L62 84H38L26 66Z','none')+
  p('M32 62L50 56L68 62L62 80H38Z','#e6fbff')+dot(43,65,2.600)+dot(57,65,2.600)+l('M40 72L50 76L60 72')+p('M43 73.500L46 79L49 75.500Z','#fff')+p('M26 44L45 49L38 58L29 55Z','#fff')+p('M74 44L55 49L62 58L71 55Z','#fff')+c(37,51,3.800,'#8f3bff',0)+c(63,51,3.800,'#8f3bff',0)+star(90,40,8)+star(10,52,7)+star(84,86,6)+star(50,31,6),'y'],
/* Event-Figuren (e1…e6), siehe events.js */
['frostyeti','Frost-Yeti',
  p('M10 104Q14 78 50 78Q86 78 90 104Z','#cfeaff')+p('M22 30Q4 22 8 4Q16 16 32 18ZM78 30Q96 22 92 4Q84 16 68 18Z','#5f7fb8')+p('M50 10L58 16L68 13L73 23L84 26L83 38L91 47L85 57L87 69L76 74L70 84L58 82L50 89L42 82L30 84L24 74L13 69L15 57L9 47L17 38L16 26L27 23L32 13L42 16Z','#f2faff')+p('M26 48Q26 32 50 32Q74 32 74 48Q76 72 50 74Q24 72 26 48Z','#8fc9f5')+eye(39,47,7.5,1,1)+eye(61,47,7.5,-1,1)+l('M30 37L43 40M70 37L57 40',K,4)+p('M36 60Q50 56 64 60Q62 70 50 70Q38 70 36 60Z','#28406e')+p('M41 60L44 66L47 59.500ZM53 59.500L56 66L59 60Z','#fff')+star(18,84,6)+star(86,86,5),'e1'],
['weltraumwal','Weltraum-Wal',
  star(16,16,6)+star(84,14,8)+star(90,60,5)+p('M50 30Q48 14 34 12M50 30Q52 14 66 12','none')+l('M50 28Q48 14 34 12M50 28Q52 14 66 12','#7dffea',5)+p('M78 58Q92 54 90 34Q99 40 104 30Q106 56 86 74Z','#5b3fd1')+p('M8 60Q8 28 48 28Q90 28 90 62Q88 90 48 90Q10 90 8 60Z','#5b3fd1')+p('M9 66Q40 78 78 72Q70 90 46 90Q14 89 9 66Z','#c9b8ff')+l('M24 75V86M37 78V89M50 79V89M62 77V87','#8f7be0',2.5)+star(60,42,5)+star(74,54,4,'#ffe27a')+c(48,38,2,'#fff',0)+eye(28,54,8,-1,1)+l('M12 66Q24 72 36 67')+p('M52 66Q66 74 58 90Q46 84 52 66Z','#7a5bf0')+cheeks(64,8),'e2'],
['tortiger','Tor-Tiger',
  p('M14 104Q18 80 50 80Q82 80 86 104Z','#12a06f')+l('M50 82V104','#fff',5)+c(23,27,12,'#ff9a2e')+c(77,27,12,'#ff9a2e')+c(23,27,5,'#ffd9b0',0)+c(77,27,5,'#ffd9b0',0)+e(50,51,37,33,'#ff9a2e')+e(37,65,15,12,'#fff3df',0)+e(63,65,15,12,'#fff3df',0)+l('M14 48L25 51M14 60L25 59M86 48L75 51M86 60L75 59',K,5)+eye(36,48,8,1,1)+eye(64,48,8,-1,1)+p('M44 59H56L50 65Z','#ff6f91')+l('M50 65Q44 73 36 69M50 65Q56 73 64 69')+p('M42 72L45 79L48 73ZM52 73L55 79L58 72Z','#fff')+
  p('M14 36Q50 20 86 36L84 26Q50 10 16 26Z','#fff')+l('M15 31Q50 15 85 31','#ff4757',4)+c(84,86,13,'#fff')+p('M84 79L90 84L88 91H80L78 84Z',K),'e3'],
['surfkroete','Surf-Schildkröte',
  p('M74 104L80 6Q92 -2 98 14L96 104Z','#ff4f8b')+l('M87 10L85 100','#fff',4)+p('M12 104Q12 72 48 72Q84 72 82 104Z','#c98a45')+l('M30 84L40 78H56L66 84L60 100H36Z','#8a5a26',4)+e(46,46,32,32,'#62d67e')+cheeks(60,24)+p('M12 38Q20 32 46 32Q72 32 80 38L76 52Q70 60 58 57Q50 54 46 46Q42 54 34 57Q22 60 16 52Z',K)+l('M24 41L32 51M56 41L64 51','#00f0ff',4)+p('M32 64Q46 62 60 64Q58 75 46 75Q34 75 32 64Z','#7a1f3a')+p('M34 65H58L56 69H36Z','#fff','stroke-width="2"')+p('M20 24Q24 6 36 12Q44 -2 54 10Q68 6 72 24Q46 12 20 24Z','#ffe14d'),'e4'],
['turborobo','Turbo-Roboter',
  p('M14 104L22 84H78L86 104Z','#39405c')+c(50,95,6,'#39ffb0')+p('M18 30L4 14L28 20ZM82 30L96 14L72 20Z','#ff4757')+p('M22 22H78L88 44L78 78L62 86H38L22 78L12 44Z','#59658c')+p('M42 22L50 4L58 22Z','#ff4757')+p('M20 40H80L74 58H57L50 52L43 58H26Z',K)+p('M26 44L44 48L41 54H29ZM74 44L56 48L59 54H71Z','#39ffb0','stroke="none"')+p('M34 66H66L61 80H39Z','#c9d3ea')+l('M42 67L44 79M50 67V79M58 67L56 79',K,2.5)+l('M28 30H40M60 30H72','#a5b2d8',4),'e5'],
['partyhamster','Party-Hamster',
  p('M16 104Q18 82 50 82Q82 82 84 104Z','#8f5cff')+c(24,42,10,'#e09a4e')+c(76,42,10,'#e09a4e')+e(50,58,35,29,'#f0b064')+e(50,68,23,15,'#fff3df',0)+p('M28 34L52 -4L70 32Q48 24 28 34Z','#ff4f8b')+l('M37 22L60 14M33 30L66 25','#ffe14d',4)+c(52,-1,5,'#ffe14d')+l('M31 54Q37 47 43 54M57 54Q63 47 69 54',K,4.5)+e(50,62,3.600,2.600,'#ff6f91',0)+p('M38 68Q50 65 62 68Q60 80 50 80Q40 80 38 68Z','#7a1f3a')+r(46.5,67,7,6,1,'#fff')+cheeks(64,26)+r(8,12,6,9,1,'#00f0ff',0,'transform="rotate(20 8 12)"')+r(86,16,6,9,1,'#ffcc1f',0,'transform="rotate(-25 86 16)"')+r(12,72,6,9,1,'#39ff88',0,'transform="rotate(40 12 72)"')+r(86,74,6,9,1,'#ff4f8b',0),'e6']
]})();
/* ===== Profile (nur Website): Profilbild + freiwilliges Zahlen-Passwort (Dion 2026-12-30) =====
   ng-prof {Name:{a:Figur-id, c:Farb-Nr, p:'salz.hash', r:Zeit der Zurücksetz-Bitte}} – wird vom Geräte-Abgleich mitgenommen.
   Offen: sessionStorage ng-auf {Name:p} (bis Tab zu oder Wechsel), mit „angemeldet bleiben“ localStorage ng-auf (nicht abgeglichen).
   Arbeitet über die Auswahlfelder #p1/#p2, #names und #lbList, damit kein Spiel etwas dafür tun muss.
   Schützt vor Geschwistern, nicht vor Profis: die Daten liegen offen im Browser. Löscht nie Rekorde. */
(()=>{
const KEY='ng-prof',AUF='ng-auf',WAIT=24*3600e3,MIN=4,MAX=8,HUBP=(document.currentScript.dataset.k==='ng');
const COL=[['#ffcc1f','Gelb'],['#ff8fb5','Rosa'],['#8fd3ff','Hellblau'],['#7ce8bf','Mint'],['#c0a6ff','Lila'],['#ff9f5c','Orange'],['#ff6b6b','Rot'],['#39406e','Nachtblau']];
const NEON=['#00f0ff','#ff2bd6','#39ff88','#ffcc1f','#8f5cff','#ff7a1a','#ff4757','#e8ecef'];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const rd=(st,k,d)=>{try{const v=JSON.parse(st.getItem(k));return v&&typeof v==='object'&&!Array.isArray(v)?v:d}catch(e){return d}};
const wr=(st,k,v)=>{try{st.setItem(k,JSON.stringify(v));return true}catch(e){return false}};
const has=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const all=()=>rd(localStorage,KEY,{}),get=n=>{const a=all();return has(a,n)&&a[n]&&typeof a[n]==='object'?a[n]:{}};
const put=(n,ch)=>{const a=all(),o=Object.assign({},has(a,n)?a[n]:{},ch);for(const k in o)if(o[k]==null)delete o[k];
  if(Object.keys(o).length)Object.defineProperty(a,n,{value:o,enumerable:true,configurable:true,writable:true});else delete a[n];return wr(localStorage,KEY,a)};
const cls=k=>document.documentElement.classList.contains(k);
const $=id=>document.getElementById(id);
/* ---------- Offen / zu ---------- */
let guest={};   // Spieler 2: nur auf dieser Seite offen
const locked=n=>!!get(n).p;
const isOpen=n=>{const p=get(n).p;return !p||rd(sessionStorage,AUF,{})[n]===p||rd(localStorage,AUF,{})[n]===p};
const setOpen=(n,stay)=>{const p=get(n).p;if(!p)return;const s=rd(sessionStorage,AUF,{});s[n]=p;wr(sessionStorage,AUF,s);if(stay){const l=rd(localStorage,AUF,{});l[n]=p;wr(localStorage,AUF,l)}};
const close=n=>{for(const st of [sessionStorage,localStorage]){const o=rd(st,AUF,{});if(has(o,n)){delete o[n];wr(st,AUF,o)}}};
const closeOthers=n=>{for(const st of [sessionStorage,localStorage]){const o=rd(st,AUF,{});for(const k in o)if(k!==n)close(k)}};
/* ---------- Passwort ---------- */
const hex=b=>Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,'0')).join('');
async function hash(pin,salt){const t=new TextEncoder(),k=await crypto.subtle.importKey('raw',t.encode(pin),'PBKDF2',false,['deriveBits']);
  return hex(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:t.encode('ng-prof-'+salt),iterations:150000},k,256))}
const mk=async pin=>{const s=hex(crypto.getRandomValues(new Uint8Array(8)));return s+'.'+await hash(pin,s)};
const ok=async(n,pin)=>{const p=get(n).p;if(!p)return true;const s=p.split('.')[0];return s+'.'+await hash(pin,s)===p};
/* ---------- Bilder ---------- */
const fig=id=>PFIG.find(f=>f[0]===id);
/* Eigenes Foto: ng-foto {Name:JPEG-Daten-URL 192x192}, bleibt bewusst nur auf diesem Gerät (nicht im Geräte-Abgleich) */
const FOTO='ng-foto',foto=n=>{const f=rd(localStorage,FOTO,{});return has(f,n)&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(f[n])?f[n]:''};
const setFoto=(n,d)=>{const f=rd(localStorage,FOTO,{});if(d)Object.defineProperty(f,n,{value:d,enumerable:true,configurable:true,writable:true});else if(has(f,n))delete f[n];else return true;return wr(localStorage,FOTO,f)};
const pic=(n,o)=>{const f=!o&&foto(n);return f?`<img class="pf-foto" src="${f}" alt="">`:svg(n,o)};
function svg(n,o={}){const g=Object.assign({},get(n),o),f=fig(g.a);if(!f)return'';const i=(+g.c||0)%COL.length,cy=cls('cyber');
  return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-5 -7 110 110" class="pf-svg" aria-hidden="true"><rect x="-5" y="-7" width="110" height="110" fill="${cy?'#12151b':COL[i][0]}"/>${cy?`<circle cx="50" cy="48" r="46" fill="${NEON[i]}" opacity=".32"/><circle cx="50" cy="48" r="46" fill="none" stroke="${NEON[i]}" stroke-width="2.5"/>`:'<circle cx="50" cy="48" r="44" fill="#fff" opacity=".28"/>'}${f[2]}</svg>`}
const PC=['#ff4f8b','#2f6df6','#2fd6a3','#ff7a1a','#9b6bff','#e0245e','#1b8fe0','#43b649'];
const hsh=s=>{let x=5381;for(const c of String(s))x=(x*33+c.codePointAt(0))>>>0;return x};
const av=(n,o)=>{const s=pic(n,o);return`<span class="pf-av"${s?'':` style="background:${PC[hsh(n)%PC.length]}"`} aria-hidden="true" data-notr>${s||esc(([...n.trim()][0]||'?').toUpperCase())}</span>`};
/* ---------- Töne, Fenster ---------- */
let ac;const beep=(f,d=.08)=>{try{ac=ac||new AudioContext();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.1,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(ac.destination);o.start();o.stop(t+d)}catch(e){}};
const yay=()=>[660,880,1175].forEach((f,i)=>setTimeout(()=>beep(f,.14),i*80));
const vib=m=>{try{navigator.vibrate&&navigator.vibrate(m)}catch(e){}};
const CSS=`.pf-av{display:grid;place-items:center;overflow:hidden;border-radius:50%;width:40px;height:40px;flex:none;color:#fff;font-weight:800;font-size:20px;position:relative}
.pf-foto{display:block;width:100%;height:100%;object-fit:cover}.pf-crop{display:block;width:min(260px,70vw,42dvh);aspect-ratio:1;margin:8px auto;border-radius:50%;touch-action:none;cursor:grab;box-shadow:0 0 0 5px #2fd6a3}.pf-zoom{display:flex;align-items:center;gap:10px;justify-content:center;min-height:48px}.pf-zoom input{flex:0 1 220px;height:44px;accent-color:#2f6df6}html.cyber .pf-zoom input{accent-color:#00f0ff}html.cyber .pf-crop{box-shadow:0 0 0 3px #00f0ff}html.edel .pf-crop{box-shadow:0 0 0 3px var(--sun)}
.pf-svg{display:block;width:100%;height:100%}.av.pf{overflow:hidden}
.pf-dlg{position:fixed;inset:0;z-index:8000;display:grid;place-items:center;padding:12px;background:rgba(10,15,40,.66);animation:pff .2s;touch-action:manipulation;color:#14204a}
.pf-dlg.full{background:linear-gradient(#2f6df6,#1d3fae)}
@keyframes pff{from{opacity:0}}@keyframes pfi{from{transform:translateY(16px) scale(.96);opacity:0}}@keyframes pfs{20%,60%{transform:translateX(-9px)}40%,80%{transform:translateX(9px)}}
.pf-box{background:#fff;border-radius:26px;padding:16px;width:100%;max-width:400px;max-height:calc(100dvh - 24px);overflow:auto;text-align:center;box-shadow:0 10px 0 rgba(0,0,0,.18);animation:pfi .25s;position:relative;box-sizing:border-box}
.pf-box.wide{max-width:520px}.pf-box h2{margin:4px 0;font-size:25px;line-height:1.15;overflow-wrap:anywhere}.pf-box p{margin:4px 0 8px;line-height:1.3;font-size:16px}
.pf-box h3{margin:14px 0 6px;font-size:17px;text-align:left}
.pf-big{display:grid;justify-items:center}.pf-big .pf-av{width:84px;height:84px;font-size:40px}.pf-dlg.full .pf-big .pf-av{width:68px;height:68px;font-size:32px}.pf-dlg.full .pf-pad button{min-height:50px}.pf-dlg.full .pf-b h3{margin:4px 0}.pf-box.shake{animation:pfs .4s}
.pf-dots{display:flex;gap:10px;justify-content:center;min-height:24px;align-items:center;margin:8px 0}.pf-dots i{width:15px;height:15px;border-radius:50%;box-shadow:inset 0 0 0 3px #c3cdee}.pf-dots i.on{background:#2f6df6;box-shadow:none;transform:scale(1.15);transition:transform .12s}
.pf-box .pf-msg{margin:2px 0;min-height:21px}.pf-msg.bad{font-weight:700;color:#c62e2e}
.pf-pad{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:290px;margin:4px auto 8px}
.pf-box button{font:inherit;font-weight:800;border:0;cursor:pointer;border-radius:16px;min-height:48px;padding:6px 14px;background:#eef2ff;color:#14204a}
.pf-pad button{font-size:25px;min-height:54px;padding:0;box-shadow:0 3px 0 #cfd8f5}.pf-pad button:active{transform:translateY(3px);box-shadow:none}
.pf-box button.pf-go{background:#2fd6a3;color:#08372a}.pf-box button.pf-warn{background:#fff0f0;color:#c62e2e}.pf-box button[disabled]{opacity:.4;pointer-events:none}
.pf-box button.pf-lnk{background:none;text-decoration:underline;font-size:15px;font-weight:700;min-height:44px;opacity:.8}
.pf-stay{display:inline-flex;align-items:center;gap:8px;font-weight:700;font-size:15px;min-height:44px;cursor:pointer}.pf-stay input{width:22px;height:22px;accent-color:#2f6df6}
.pf-row{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}.pf-row>button{flex:1 1 130px}
.pf-who{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:4px 0}.pf-box .pf-who button{display:flex;align-items:center;gap:6px;padding:4px 12px 4px 5px;max-width:160px;font-size:16px;position:relative}.pf-who .pf-av{width:38px;height:38px}.pf-who .pf-lk{position:static;font-size:13px}.pf-who span:last-child{max-width:94px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pf-figs{display:grid;grid-template-columns:repeat(5,1fr);gap:8px}.pf-box .pf-figs button{padding:4px;aspect-ratio:1;border-radius:50%;background:none;min-height:0;display:grid;place-items:center}.pf-figs .pf-av{width:100%;height:100%;font-size:30px;transition:transform .15s}
.pf-figs button.on{box-shadow:0 0 0 4px #2f6df6}.pf-figs button.on .pf-av{animation:pfp .3s}@keyframes pfp{50%{transform:scale(1.15)}}
.pf-cols{display:flex;gap:4px;justify-content:space-between}.pf-box .pf-cols button{flex:1;max-width:44px;min-width:0;min-height:44px;padding:0;border-radius:50%;background:none;display:grid;place-items:center}.pf-cols i{width:30px;height:30px;border-radius:50%;background:var(--c);box-shadow:0 0 0 1px #0003}.pf-cols button.on i{box-shadow:0 0 0 3px #fff,0 0 0 6px #2f6df6}
.pf-top{position:sticky;top:-16px;background:inherit;z-index:2;margin:-16px -16px 0;padding:14px 16px 8px;display:flex;align-items:center;gap:12px;text-align:left}.pf-top .pf-av{width:68px;height:68px;font-size:32px}.pf-top h2{flex:1;min-width:0}
.pf-toast{pointer-events:none;position:fixed;left:50%;bottom:max(16px,env(safe-area-inset-bottom));transform:translateX(-50%);z-index:8100;background:#14204a;color:#fff;font-weight:700;border-radius:18px;padding:12px 18px;width:max-content;max-width:calc(100vw - 24px);box-shadow:0 6px 20px #0005;animation:pff .25s;text-align:center;box-sizing:border-box}
#p1.pf-has,#p2.pf-has{background-repeat:no-repeat;background-position:5px 50%;background-size:34px 34px;padding-left:45px}
.lb .pf-av{display:inline-grid;width:30px;height:30px;font-size:15px;vertical-align:middle;margin-right:8px}
.pf-prs{display:grid;gap:8px;margin-top:10px}.pf-prs>div{display:flex;align-items:center;gap:10px;text-align:left;font-size:15px;line-height:1.25}.pf-prs .pf-av{width:48px;height:48px;filter:grayscale(1) brightness(.75)}
.pf-pick{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}.pf-box .pf-pick button{position:relative;display:grid;justify-items:center;gap:6px;padding:14px 8px;font-size:18px}.pf-pick .pf-av{width:64px;height:64px;font-size:30px}.pf-pick b{max-width:100%;overflow:hidden;text-overflow:ellipsis}
.pf-me.alt{background:var(--soft,#eef2ff);color:var(--ink,#14204a)}
html.cyber .pf-me.alt{background:#1c2026;color:#00f0ff}html.edel .pf-me.alt{background:var(--soft);color:var(--ink)}
.pf-lk{position:absolute;top:8px;left:9px;font-size:15px}
.pf-me{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:52px;margin:0 0 12px;font-weight:800;font-size:18px;background:var(--mint,#2fd6a3);color:#08372a;border-radius:16px}
@media (max-height:600px){.pf-pad button{min-height:44px}.pf-big .pf-av{width:52px;height:52px;font-size:26px}.pf-pad{gap:6px}}
@media (orientation:landscape) and (max-height:520px){.pf-box.pin{max-width:640px;display:grid;grid-template-columns:1fr 1fr;column-gap:16px;align-items:center}.pf-box.pin .pf-r{grid-column:2;grid-row:1}.pf-box.pin .pf-b{grid-column:1/-1}}
html.cyber .pf-dlg{color:#e8ecef;font-family:Rajdhani,sans-serif}html.cyber .pf-dlg.full{background:radial-gradient(ellipse at 50% 0,#1a1f26,#050607 65%)}
html.cyber .pf-box{background:#0d0f12;border-radius:0;box-shadow:none;border:2px solid #00f0ff;clip-path:polygon(0 0,calc(100% - 16px) 0,100% 16px,100% 100%,16px 100%,0 calc(100% - 16px))}
html.cyber .pf-box h2{font-family:Orbitron,sans-serif;text-transform:uppercase;font-size:19px;text-shadow:2px 0 #ff2bd6,-2px 0 #00f0ff}
html.cyber .pf-box button{border-radius:0;background:#1c2026;color:#00f0ff;box-shadow:none;clip-path:polygon(9px 0,100% 0,100% calc(100% - 9px),calc(100% - 9px) 100%,0 100%,0 9px)}html.cyber .pf-pad button{font-family:Orbitron,sans-serif;font-size:21px}
html.cyber .pf-box button.pf-go{background:#00f0ff;color:#050607}html.cyber .pf-box button.pf-warn{color:#ff2bd6;background:#1c2026}html.cyber .pf-box button.pf-lnk{background:none;clip-path:none}
html.cyber .pf-av{border-radius:0;clip-path:polygon(18% 0,100% 0,100% 82%,82% 100%,0 100%,0 18%)}html.cyber .pf-msg.bad{color:#ff2bd6}html.cyber .pf-dots i.on{background:#00f0ff;box-shadow:0 0 10px #00f0ff}html.cyber .pf-dots i{box-shadow:inset 0 0 0 2px #56606c}
html.cyber .pf-box .pf-figs button,html.cyber .pf-box .pf-cols button{background:none;clip-path:none}html.cyber .pf-figs button.on{box-shadow:0 0 0 3px #00f0ff}html.cyber .pf-cols i{border-radius:0;background:var(--n)}html.cyber .pf-cols button.on i{box-shadow:0 0 0 3px #0d0f12,0 0 0 5px #fff}
html.cyber .pf-toast{border-radius:0;background:#0d0f12;box-shadow:0 0 0 2px #00f0ff}html.cyber .pf-me{border-radius:0;background:#00f0ff;color:#050607}
html.edel .pf-dlg{color:var(--ink);background:#080c0bc8;font-family:var(--sans)}html.edel .pf-dlg.full{background:var(--e0,#12211d)}html.edel .pf-box{background:var(--panel);border-radius:16px;box-shadow:inset 0 0 0 1px var(--line),0 24px 60px #0008}
html.edel .pf-box h2{font-family:var(--serif);font-weight:400}html.edel .pf-box button{background:var(--soft);color:var(--ink);border-radius:10px;font-weight:600;box-shadow:none}html.edel .pf-box button.pf-go,html.edel .pf-me{background:var(--sun);color:var(--on)}
html.edel .pf-box button.pf-lnk,html.edel .pf-box .pf-figs button,html.edel .pf-box .pf-cols button{background:none}html.edel .pf-box .pf-figs button{border-radius:50%}html.edel .pf-box button.pf-warn,html.edel .pf-msg.bad{color:#e58f76}html.edel .pf-svg{filter:saturate(.72) sepia(.12)}
html.edel .pf-dots i{box-shadow:inset 0 0 0 2px var(--dim)}html.edel .pf-dots i.on{background:var(--sun)}html.edel .pf-figs button.on{box-shadow:0 0 0 3px var(--sun)}html.edel .pf-cols button.on i{box-shadow:0 0 0 3px var(--panel),0 0 0 5px var(--sun)}html.edel .pf-toast{background:var(--panel);color:var(--ink);box-shadow:inset 0 0 0 1px var(--line)}html.edel .pf-me{border-radius:10px;font-weight:600}
@media (prefers-reduced-motion:reduce){.pf-dlg *,.pf-dlg{animation:none!important}}`;
{const s=document.createElement('style');s.textContent=CSS;document.head.appendChild(s)}
let dlg=null,onKey=null;
function open(full){shut();dlg=document.createElement('div');dlg.className='pf-dlg'+(full?' full':'');dlg.setAttribute('role','dialog');dlg.setAttribute('aria-modal','true');
  for(const ev of ['pointerdown','pointermove','pointerup','touchstart','touchmove','touchend','mousedown','mousemove','mouseup','click','wheel'])dlg.addEventListener(ev,e=>e.stopPropagation(),{passive:true});
  document.body.appendChild(dlg);try{document.activeElement&&document.activeElement.blur()}catch(e){}return dlg}
function shut(){if(dlg)dlg.remove();dlg=null;onKey=null}
/* Tasten gehen bei offenem Fenster nur hierher, nicht ans Spiel */
for(const ev of ['keydown','keyup','keypress'])addEventListener(ev,e=>{if(!dlg)return;e.stopImmediatePropagation();if(ev==='keydown'&&onKey)onKey(e)},true);
function toast(t,ms=4200){const d=document.createElement('div');d.className='pf-toast';d.setAttribute('role','status');d.textContent=t;document.body.appendChild(d);setTimeout(()=>d.remove(),ms)}
/* ---------- Zahlenfeld: o={name,title,text,full,stay,back,extra,check(pin)->Fehlertext|null} ---------- */
function pinPad(o){return new Promise(res=>{
  const D=open(o.full);let pin='',busy=false;
  D.innerHTML=`<div class="pf-box pin"><div class="pf-l"><div class="pf-big">${av(o.name)}</div><h2>${o.title}</h2><p class="pf-msg" role="alert">${o.text||''}</p><div class="pf-dots" role="status"></div></div>
   <div class="pf-r"><div class="pf-pad" data-notr>${[1,2,3,4,5,6,7,8,9].map(i=>`<button data-d="${i}">${i}</button>`).join('')}<button data-d="x" aria-label="Löschen">⌫</button><button data-d="0">0</button><button data-d="ok" class="pf-go" aria-label="OK">✓</button></div>${o.stay?'<label class="pf-stay"><input type="checkbox"> Angemeldet bleiben</label>':''}</div>
   <div class="pf-b">${o.extra||''}${o.back?`<button class="pf-lnk" data-back>${o.back}</button>`:''}</div></div>`;
  const box=D.firstElementChild,dots=box.querySelector('.pf-dots'),msg=box.querySelector('.pf-msg'),go=box.querySelector('[data-d=ok]');
  const draw=()=>{dots.innerHTML=Array.from({length:Math.max(MIN,pin.length)},(_,i)=>`<i class="${i<pin.length?'on':''}"></i>`).join('');dots.setAttribute('aria-label',pin.length+' Zahlen');go.disabled=pin.length<MIN||busy};
  const bad=t=>{pin='';msg.textContent=t;msg.classList.add('bad');box.classList.remove('shake');void box.offsetWidth;box.classList.add('shake');beep(200,.2);vib([40,40,40]);draw()};
  const key=async k=>{if(busy)return;
    if(k==='x'){pin=pin.slice(0,-1);beep(330,.05)}
    else if(k==='ok'){if(pin.length<MIN)return;busy=true;draw();let t;try{t=await o.check(pin)}catch(e){t='Das hat nicht geklappt. Bitte nochmal.'}busy=false;if(dlg!==D)return;if(t)return bad(t);const st=box.querySelector('.pf-stay input');shut();return res({pin,stay:!!(st&&st.checked)})}
    else if(pin.length<MAX){pin+=k;beep(500+40*k,.05);vib(8)}
    draw()};
  D.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.d)key(b.dataset.d);else if('back' in b.dataset){shut();res(null)}else if(o.act&&o.act(b)){shut();res(null)}});
  onKey=e=>{if(/^[0-9]$/.test(e.key))key(e.key);else if(e.key==='Backspace')key('x');else if(e.key==='Enter'&&!(document.activeElement&&D.contains(document.activeElement)&&document.activeElement.dataset.d!=='ok')){e.preventDefault();key('ok')}else if(e.key==='Escape'&&o.back){shut();res(null)}};
  draw()})}
/* Falsch getippt: nach 5 Fehlern 30 Sekunden Pause */
const TR='ng-auf-n';
async function tryPin(n,pin){let t=rd(localStorage,TR,{});const w=t[n]||{c:0,u:0},now=Date.now();
  if(w.u>now&&w.u-now<=30000)return`Zu oft falsch. Warte ${Math.ceil((w.u-now)/1000)} Sekunden.`;
  if(await ok(n,pin)){delete t[n];wr(localStorage,TR,t);if(get(n).r){put(n,{r:null});setTimeout(()=>toast('Jemand wollte dein Passwort löschen. Ich habe das gestoppt! 🛑',7000),400)}return null}
  w.c++;if(w.c>=5){w.c=0;w.u=now+30000}t[n]=w;wr(localStorage,TR,t);return w.u>now?'Zu oft falsch. Warte 30 Sekunden.':'Falsches Passwort. Versuch es nochmal!'}
/* ---------- Passwort vergessen: 24 Stunden warten, Besitzer kann es durch Anmelden stoppen ---------- */
function forgot(n,full){return new Promise(res=>{const D=open(full);
  const draw=()=>{const r=get(n).r,left=r?r+WAIT-Date.now():0,mi=Math.max(1,Math.ceil(left/6e4)),h=Math.floor(mi/60),m=mi%60;
    D.innerHTML=`<div class="pf-box"><div class="pf-big">${av(n)}</div><h2>Passwort vergessen?</h2>${!r?'<p>Kein Problem! In 24 Stunden kannst du das Passwort löschen. Deine Rekorde bleiben alle da.</p><p>Meldet sich vorher jemand mit dem richtigen Passwort an, wird das gestoppt.</p><div class="pf-row"><button class="pf-go" data-a="start">⏳ 24 Stunden starten</button></div>'
      :left>0?`<p>Die Uhr läuft! ⏳</p><h2 data-notr>${h} h ${m} min</h2><p>Danach kannst du hier das Passwort löschen.</p>`
      :'<p>Die 24 Stunden sind vorbei. Du kannst das Passwort jetzt löschen.</p><div class="pf-row"><button class="pf-go" data-a="del">🔓 Passwort löschen</button></div>'}<button class="pf-lnk" data-a="back">Zurück</button></div>`};
  draw();onKey=e=>{if(e.key==='Escape'){shut();res(false)}};
  D.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const a=b.dataset.a;
    if(a==='start'){put(n,{r:Date.now()});beep(660);draw()}
    else if(a==='del'){put(n,{p:null,r:null});yay();shut();toast('Passwort gelöscht. Du kannst ein neues aussuchen.');res(true)}
    else{shut();res(false)}})})}
/* ---------- Nachfragen. mode 'start' = Seite gehört gerade diesem Profil (kein Abbrechen, aber andere Profile) ---------- */
const names=()=>{let l=[];try{l=JSON.parse(localStorage.getItem('ng-names'))||[]}catch(e){}if(!Array.isArray(l))l=[];const s=$('p1');if(s)for(const o of s.options)if(!l.includes(o.value))l.push(o.value);return l.filter(x=>typeof x==='string'&&x.trim())};
let asking=false;
async function ask(n,{p2=false,start=false}={}){
  for(;;){let want=null,fg=false;
    const others=start?names().filter(x=>x!==n):[];
    const r=await pinPad({name:n,full:start,title:`Hallo <span data-notr>${esc(n)}</span>!`,text:p2?'Spielst du mit? Dann tipp dein Passwort.':'Tipp dein Passwort.',stay:!p2,back:start?'':'Abbrechen',
      extra:`<button class="pf-lnk" data-f>Passwort vergessen?</button>`+(start?`<h3 style="text-align:center">Oder spielt jemand anderes?</h3><div class="pf-who">${others.map((x,i)=>`<button data-o="${i}">${av(x)}${locked(x)?'<span class="pf-lk">🔒</span>':''}<span data-notr>${esc(x)}</span></button>`).join('')}${others.includes('Gast')?'':'<button data-g><span class="pf-av" style="background:#7a86ad">👋</span><span>Gast</span></button>'}</div>`:''),
      act:b=>{if('f' in b.dataset)fg=true;else if(b.dataset.o)want=others[+b.dataset.o];else if('g' in b.dataset)want='Gast';return fg||want},
      check:pin=>tryPin(n,pin)});
    if(r){if(p2)guest[n]=get(n).p;else setOpen(n,r.stay);yay();return n}
    if(fg){if(await forgot(n,start))return n;continue}
    if(want){if(!isOpen(want)){const w=await ask(want);if(!w)continue}return want}
    if(!start)return null}}
/* Gerät gehört jetzt n: neu laden, dann startet jede Seite mit diesem Namen */
function become(n){try{localStorage.setItem('ng-me',JSON.stringify(n));const l=JSON.parse(localStorage.getItem('ng-names'))||[];if(Array.isArray(l)&&!l.includes(n)){l.push(n);localStorage.setItem('ng-names',JSON.stringify(l))}}catch(e){}closeOthers(n);location.reload()}
/* ---------- Seite prüfen ---------- */
let last=null;
const cur=()=>{const s=$('p1');if(s&&s.value)return s.value;try{const m=JSON.parse(localStorage.getItem('ng-me'));return typeof m==='string'?m:null}catch(e){return null}};
async function check(){if(asking)return;deco();const n=cur();
  if(n&&n!==last){if(last)close(last);last=n;closeOthers(n)}
  if(n&&!isOpen(n)){asking=true;const w=await ask(n,{start:true});asking=false;if(w!==n)return become(w);return check()}
  if(n&&get(n).p&&get(n).r){put(n,{r:null});toast('Jemand wollte dein Passwort löschen. Ich habe das gestoppt! 🛑',7000)}
  const s=$('p2');if(s&&!s.hidden&&s.value&&s.value!==n&&locked(s.value)&&guest[s.value]!==get(s.value).p){asking=true;const v=s.value,w=await ask(v,{p2:true});asking=false;
    if(!w&&!s.hidden&&s.value===v)swap2(s,n);else check()}}
/* Spieler 2 hat kein Passwort getippt: jemand ohne Schloss oder „Gast“ */
function swap2(s,n){const f=[...s.options].map(o=>o.value).find(v=>v!==n&&!locked(v));
  if(f){s.value=f;s.dispatchEvent(new Event('change',{bubbles:true}));return}
  const t=$('nameTxt'),b=$('nameOk');if(t&&b){t.value='Gast';b.click()}}
/* Auswahl im Spiel: erst Passwort, dann wechseln */
document.addEventListener('change',e=>{const s=e.target;if(s.id!=='p1'&&s.id!=='p2'||!s.options||asking)return;const v=s.value,p2=s.id==='p2';
  if(p2?!locked(v)||guest[v]===get(v).p:isOpen(v))return;
  e.stopImmediatePropagation();const o=[...s.options].find(x=>x.defaultSelected);if(o)s.value=o.value;deco();asking=true;
  ask(v,{p2}).then(w=>{asking=false;if(!w)return;s.value=v;s.dispatchEvent(new Event('change',{bubbles:true}));check()})},true);
/* Geschütztes Profil aus der Namensliste eines Spiels entfernen: nur mit Passwort */
let passDel=null;
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('#names [data-n]');if(!b||HUBP)return;const s=$('p1'),o=s&&s.options[+b.dataset.n],n=o&&o.value;
  if(!n||passDel===n||!locked(n))return;e.stopImmediatePropagation();e.preventDefault();const i=b.dataset.n;
  verify(n).then(y=>{if(!y)return;passDel=n;const x=document.querySelector(`#names [data-n="${i}"]`);if(x)x.click();passDel=null})},true);
const won=(n,t)=>!!window.RANG&&(t[0]==='e'?RANG.evWon(n,t):!!RANG.won(n)[t]),EVC={goldhamster:4,diamantdrache:7,frostyeti:2,weltraumwal:7,tortiger:3,surfkroete:2,turborobo:0,partyhamster:4};
const verify=async n=>!locked(n)||!!await pinPad({name:n,title:`<span data-notr>${esc(n)}</span>`,text:'Tipp dein Passwort.',back:'Abbrechen',check:pin=>tryPin(n,pin)});
/* ---------- Bild neben dem Namen + in der Bestenliste ---------- */
function deco(){for(const id of ['p1','p2']){const s=$(id);if(!s||!s.options)continue;const f=foto(s.value),v=f||svg(s.value),sig=s.value+'|'+v.length+v.slice(-40)+'|'+JSON.stringify(get(s.value))+cls('cyber');if(s.dataset.pf===sig)continue;s.dataset.pf=sig;
    s.classList.toggle('pf-has',!!v);s.style.backgroundImage=f?`url("${f}")`:v?`url("data:image/svg+xml,${encodeURIComponent(v)}")`:''}
  for(const x of document.querySelectorAll('#lbList li>span.m+span')){if(x.querySelector('.pf-av'))continue;const n=x.textContent;if(get(n).a||foto(n))x.insertAdjacentHTML('afterbegin',av(n))}}
/* ---------- Zwei Profile zu einem machen (Seb 2027-01-01). Rechnen: sync.js/eins.js ---------- */
const doppel=n=>HUBP&&window.NGSYNC&&NGSYNC.eins&&window.RANG?names().filter(x=>x!==n&&x!=='Gast'):[];
async function zusammen(n,done){
  const zeig=h=>{const D=open();D.innerHTML=`<div class="pf-box">${h}</div>`;return D},nm=x=>`<b data-notr>${esc(x)}</b>`;
  const f=await new Promise(r=>{const l=doppel(n),D=zeig(`<div class="pf-big">${av(n)}</div><h2>Welches Profil bist du auch?</h2><p>Es kommt zu ${nm(n)} dazu.</p><div class="pf-pick">${l.map((x,i)=>`<button data-o="${i}">${locked(x)?'<span class="pf-lk">🔒</span>':''}${av(x)}<b data-notr>${esc(x)}</b></button>`).join('')}</div><button class="pf-lnk" data-x>Abbrechen</button>`);
    onKey=e=>{if(e.key==='Escape')r(null)};D.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;r(b.dataset.o?l[+b.dataset.o]:null)})});
  if(!f||!await verify(n)||!await verify(f))return edit(n,done);
  const ja=await new Promise(r=>{const D=zeig(`<div class="pf-row" style="align-items:center;gap:14px"><div class="pf-big" style="opacity:.55">${av(f)}</div><span style="font-size:28px">➜</span><div class="pf-big">${av(n)}</div></div><h2><span data-notr>${esc(f)}</span> ➜ <span data-notr>${esc(n)}</span></h2>
    <ul style="text-align:left;line-height:1.4;margin:10px 0;padding-left:22px"><li>Bei Rekorden zählt der bessere.</li><li>Punkte, Siege, Münzen und Spielzeit werden addiert.</li><li>Alles Freigeschaltete bleibt.</li><li>Bild und Passwort bleiben von ${nm(n)}.</li><li>${nm(f)} gibt es danach nicht mehr, auch nicht auf den verbundenen Geräten.</li></ul><p><b>Das kann man nicht rückgängig machen.</b> Mach es nur, wenn beide Profile dir gehören.</p>
    <div class="pf-row"><button class="pf-go" data-j style="flex-basis:100%">✅ Zusammenlegen</button><button data-n>Abbrechen</button></div>`);
    onKey=e=>{if(e.key==='Escape')r(false)};D.addEventListener('click',e=>{const b=e.target.closest('button');if(b)r('j' in b.dataset)})});
  if(!ja)return edit(n,done);
  zeig(`<div class="pf-big">${av(n)}</div><h2>Lege zusammen …</h2><p role="status">Bitte kurz warten und die Seite offen lassen.</p>`);
  const fv=rd(localStorage,'ng-favs',{})[f]||{};let r;
  try{r=await NGSYNC.eins(f,n,()=>{RANG.neu();const w=RANG.winners(),o={};for(const k in w.W)o['w'+k]=w.W[k];return Object.assign(o,w.M,w.Y)})}
  catch(e){const m=String(e&&e.message),D=zeig(`<div class="pf-big">${av(n)}</div><h2>Das hat nicht geklappt</h2><p role="alert">${/voll|sicher/.test(m)?'Der Speicher ist voll oder gesperrt.':'Dafür braucht dieses Gerät Internet, damit nichts verloren geht.'} Es wurde nichts verändert.</p><div class="pf-row"><button class="pf-go">OK</button></div>`);D.addEventListener('click',e=>{if(e.target.closest('button'))edit(n,done)});return}
  if(window.NGLIKES)for(const g in fv)try{NGLIKES.set(g,n,true);NGLIKES.set(g,f,false)}catch(e){}
  if(!foto(n)&&!get(n).a)deco();yay();vib([30,30,60]);
  const D=zeig(`<div class="pf-big">${av(n)}</div><h2>🎉 Geschafft!</h2><p>Alles ist jetzt bei ${nm(n)}.</p>${r.beide.length?'<p>Bei der Strikeball-Karriere gilt die, in der mehr gespielt wurde.</p>':''}${NGSYNC.fam?'<p>Die anderen Geräte machen das beim nächsten Öffnen von allein.</p>':''}<div class="pf-row"><button class="pf-go">👍 Super</button></div>`);
  D.addEventListener('click',e=>{if(e.target.closest('button'))become(n)});onKey=e=>{if(e.key==='Enter'||e.key==='Escape')become(n)}}
/* ---------- Mein Profil: Bild, Farbe, Passwort ---------- */
function edit(n,done){const D=open();
  const draw=()=>{const g=get(n),ft=foto(n),c=+g.c||0,y=D.firstElementChild&&D.firstElementChild.scrollTop||0;
    D.innerHTML=`<div class="pf-box wide"><div class="pf-top">${av(n)}<h2 data-notr>${esc(n)}</h2><button class="pf-go" data-a="ok">Fertig</button></div>
     <h3>🎨 Such dir ein Bild aus</h3><div class="pf-figs">${PFIG.filter(f=>!f[3]||g.a===f[0]||won(n,f[3])).map(f=>`<button data-fig="${f[0]}" class="${!ft&&g.a===f[0]?'on':''}" aria-pressed="${!ft&&g.a===f[0]}" aria-label="${f[1]}" title="${f[1]}">${av(n,{a:f[0]})}</button>`).join('')}</div>
     ${window.RANG?`<div class="pf-prs">${PFIG.filter(f=>f[3]&&g.a!==f[0]&&(f[3][0]!=='e'||f[3]===RANG.evNow())&&!won(n,f[3])).map(f=>`<div>${av(n,{a:f[0]})}<span><b>🔒 ${f[1]}</b><br>${f[3]==='m'?'Werde Spieler des Monats!':f[3]==='y'?'Werde Spieler des Jahres!':'Schaff alle 3 Challenges im Event!'}</span></div>`).join('')}</div>`:''}
     <div class="pf-row" style="margin-top:10px"><button data-a="foto">📸 ${ft?'Anderes eigenes Bild':'Eigenes Bild nehmen'}</button></div>
     ${g.a||ft?'<button class="pf-lnk" data-fig="">Kein Bild, nur der Buchstabe</button>':''}<h3>Farbe dahinter</h3><div class="pf-cols">${COL.map((x,i)=>`<button data-col="${i}" class="${c===i?'on':''}" aria-label="${x[1]}"><i style="--c:${x[0]};--n:${NEON[i]}"></i></button>`).join('')}</div>
     ${window.RANG&&RANG.shelf(n)?`<h3>🏆 Deine Preise</h3>${RANG.shelf(n)}`:''}<h3>${g.p?'🔒 Dein Profil ist geschützt':'🔓 Passwort (nur wenn du möchtest)'}</h3><p style="text-align:left">${g.p?'Nur mit deinem Passwort kann man mit deinem Namen spielen.':'Mindestens 4 Zahlen. Dann kann niemand anderes mit deinem Namen spielen.'}</p>
     <div class="pf-row">${g.p?'<button data-a="new">🔑 Passwort ändern</button><button class="pf-warn" data-a="off">Passwort weg</button>':'<button class="pf-go" data-a="new">🔒 Passwort erstellen</button>'}</div>
     ${window.NGSYNC?`<h3>📱 Dein Profil überall</h3><p style="text-align:left">App, Browser, Computer, Tablet: Mit einem Code hast du überall dein Profil, dein Passwort und deine Rekorde.</p><div class="pf-row"><button data-a="sync">🔗 ${NGSYNC.fam?'Code zeigen':'Profil verbinden'}</button></div>`:''}${doppel(n).length?'<h3>👥 Bist du zweimal da?</h3><p style="text-align:left">Dann mach aus zwei Profilen eins. Alle Rekorde und Punkte kommen zusammen.</p><div class="pf-row"><button data-a="eins">👥 Profile zusammenlegen</button></div>':''}</div>`;
    D.firstElementChild.style.animation=y?'none':'';D.firstElementChild.scrollTop=y};
  draw();const fin=()=>{shut();done&&done();deco()};
  onKey=e=>{if(e.key==='Escape')fin()};
  D.addEventListener('click',async e=>{if(e.target===D)return fin();const b=e.target.closest('button');if(!b)return;
    if('fig' in b.dataset){setFoto(n,null);put(n,{a:b.dataset.fig||null});beep(700,.06);setTimeout(()=>beep(1050,.09),60);vib(12);draw()}
    else if(b.dataset.col){put(n,{c:+b.dataset.col||null});beep(600,.06);draw()}
    else if(b.dataset.a==='ok')fin();
    else if(b.dataset.a==='foto')choose(n,done);
    else if(b.dataset.a==='sync'){fin();NGSYNC.open()}
    else if(b.dataset.a==='eins')zusammen(n,done)
    else if(b.dataset.a==='new'){const had=locked(n);if(!await verify(n))return edit(n,done);

      const a=await pinPad({name:n,title:had?'Neues Passwort':'Dein Passwort',text:'Such dir 4 bis 8 Zahlen aus. Verrate sie niemandem!',back:'Abbrechen',check:async pin=>/^(\d)\1+$/.test(pin)||'0123456789'.includes(pin)?'Das errät man zu leicht. Nimm andere Zahlen!':null});
      if(!a)return edit(n,done);
      const z=await pinPad({name:n,title:'Nochmal zur Sicherheit',text:'Tipp die gleichen Zahlen noch einmal.',back:'Abbrechen',check:async pin=>pin===a.pin?null:'Das war anders. Versuch es nochmal!'});
      if(!z)return edit(n,done);
      const good=put(n,{p:await mk(a.pin),r:null});if(cur()===n)setOpen(n);if(good){yay();toast('Geschafft! Dein Profil ist jetzt geschützt. 🔒')}else toast('Der Speicher ist voll. Das Passwort wurde nicht gespeichert.');edit(n,done)}
    else if(b.dataset.a==='off'){if(await verify(n)){put(n,{p:null,r:null});close(n);toast('Passwort ist weg. 🔓')}edit(n,done)}})}
/* ---------- Eigenes Bild: aussuchen, zurechtschieben, klein speichern ---------- */
function choose(n,done){const i=document.createElement('input');i.type='file';i.accept='image/*';i.style.display='none';document.body.appendChild(i);
  i.onchange=()=>{const f=i.files[0];i.remove();if(!f)return;const u=URL.createObjectURL(f),m=new Image();
    m.onload=()=>{crop(n,m,done);URL.revokeObjectURL(u)};m.onerror=()=>{URL.revokeObjectURL(u);toast('Dieses Bild kann ich nicht öffnen. Nimm bitte ein anderes.')};m.src=u};
  i.oncancel=()=>i.remove();i.click()}
function crop(n,m,done){const D=open(),W=520,w=m.naturalWidth,h=m.naturalHeight,b0=W/Math.min(w,h);let z=1,x=0,y=0;
  D.innerHTML=`<div class="pf-box"><h2>Schieb dein Bild zurecht</h2><p>Zieh mit dem Finger. Unten machst du es größer.</p><canvas class="pf-crop" width="${W}" height="${W}" role="img" aria-label="Dein Bild"></canvas>
   <label class="pf-zoom"><span aria-hidden="true">➖</span><input type="range" min="1" max="4" step="0.01" value="1" aria-label="Größe"><span aria-hidden="true">➕</span></label>
   <p><small>Dein Bild bleibt nur auf diesem Gerät.</small></p><div class="pf-row"><button data-a="no">Abbrechen</button><button class="pf-go" data-a="yes">👍 Nehmen</button></div></div>`;
  const c=D.querySelector('canvas'),g=c.getContext('2d'),r=D.querySelector('input'),P=new Map();
  const put1=(q,s)=>{const k=b0*z*s;q.fillStyle='#fff';q.fillRect(0,0,W*s,W*s);q.imageSmoothingQuality='high';q.drawImage(m,W*s/2+x*s-w*k/2,W*s/2+y*s-h*k/2,w*k,h*k)};
  const draw=()=>{const k=b0*z,mx=Math.max(0,(w*k-W)/2),my=Math.max(0,(h*k-W)/2);x=Math.max(-mx,Math.min(mx,x));y=Math.max(-my,Math.min(my,y));put1(g,1)};
  const zoom=v=>{v=Math.max(1,Math.min(4,v));x*=v/z;y*=v/z;z=v;r.value=z;draw()};
  r.oninput=()=>zoom(+r.value);const f=()=>W/c.getBoundingClientRect().width;
  c.onpointerdown=e=>{try{c.setPointerCapture(e.pointerId)}catch(q){}P.set(e.pointerId,[e.clientX,e.clientY])};
  c.onpointermove=e=>{const o=P.get(e.pointerId);if(!o)return;const now=[e.clientX,e.clientY];
    if(P.size===1){x+=(now[0]-o[0])*f();y+=(now[1]-o[1])*f();draw()}
    else{const q=[...P].find(a=>a[0]!==e.pointerId)[1],d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);zoom(z*d(now,q)/Math.max(1,d(o,q)))}P.set(e.pointerId,now)};
  c.onpointerup=c.onpointercancel=e=>P.delete(e.pointerId);
  c.addEventListener('wheel',e=>{e.preventDefault();zoom(z*(e.deltaY<0?1.1:.9))},{passive:false});
  onKey=e=>{if(e.key==='Escape')edit(n,done)};
  D.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;
    if(b.dataset.a==='yes'){const o=document.createElement('canvas');o.width=o.height=192;put1(o.getContext('2d'),192/W);
      if(setFoto(n,o.toDataURL('image/jpeg',.85)))yay();else toast('Der Speicher ist voll. Das Bild wurde nicht gespeichert.')}
    edit(n,done)});draw()}
window.PROFIL={look:(n,v,k='s')=>v===undefined?get(n)[k]:put(n,{[k]:v}),av:n=>pic(n),fig:id=>`<span class="pf-av" aria-hidden="true">${svg('',{a:id,c:EVC[id]})}</span>`,locked,isOpen,verify,edit,
  ask:async n=>{if(asking)return false;asking=true;const w=await ask(n);asking=false;return!!w},
  changed:n=>{if(last&&last!==n)close(last);last=n},
  drop:n=>{setFoto(n,null);put(n,{a:null,c:null,p:null,r:null});close(n)}};
/* Nach dem Verbinden mit einem anderen Gerät (sync.js setzt ng-wer): Wer bist du hier? */
async function pickMe(){try{if(!sessionStorage.getItem('ng-wer'))return;sessionStorage.removeItem('ng-wer')}catch(e){return}
  const l=names();if(l.length<2)return;asking=true;
  for(;;){const n=await new Promise(res=>{const D=open(true);
      D.innerHTML=`<div class="pf-box"><h2>Wer bist du?</h2><p>Tipp auf dein Profil. Dann startet dieses Gerät immer mit dir.</p><div class="pf-pick">${l.map((x,i)=>`<button data-o="${i}">${av(x)}<b data-notr>${esc(x)}</b>${locked(x)?'<span class="pf-lk">🔒</span>':''}</button>`).join('')}</div></div>`;
      D.addEventListener('click',e=>{const b=e.target.closest('[data-o]');if(b){beep(700);shut();res(l[+b.dataset.o])}})});
    if(!isOpen(n)&&!await ask(n))continue;
    asking=false;yay();if(n!==cur())return become(n);return}}
const init=async()=>{await pickMe();check();const o=new MutationObserver(()=>check());for(const id of ['p1','p2']){const s=$(id);if(s&&s.options)o.observe(s,{childList:true,attributes:true,attributeFilter:['hidden']})}
  const l=$('lbList');if(l)new MutationObserver(deco).observe(l,{childList:true});new MutationObserver(deco).observe(document.documentElement,{attributes:true,attributeFilter:['class']})};
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
addEventListener('pageshow',e=>{if(e.persisted)check()});
})();
/* ===== Spielzeit-Zähler (Dion 2026-12-30: große Rangliste), läuft in jedem Spiel, nicht auf der Startseite =====
   zt-zeit {Name:{Tag:{Spiel-Key:Sekunden}}}, zt-mal {Name:{Tag:{Spiel-Key:Besuche}}}. Eigener Prefix zt, damit der Geräte-Abgleich
   offene Seiten nicht neu laden will (Klasse cnt = Zähler addieren). Zählt nur, wenn die Seite sichtbar ist und in den letzten 60 s jemand getippt hat. */
(()=>{
const K=(document.currentScript.dataset.k||'');if(!K||K==='ng')return;
const IDLE=60000,rd=k=>{try{const v=JSON.parse(localStorage.getItem(k));return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}catch(e){return{}}};
const day=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
let last=0,t0=0,acc={},sum={},cnt={};
const hit=()=>{last=Date.now()};
for(const e of ['pointerdown','pointermove','keydown','touchmove','wheel'])addEventListener(e,hit,{capture:true,passive:true});
const vis=i=>{const e=document.getElementById(i);return e&&!e.hidden};
function who(){const a=document.getElementById('p1'),b=document.getElementById('p2'),l=[];if(a&&a.value)l.push(a.value);
  if(b&&!b.hidden&&b.value&&b.value!==a.value&&!vis('vsBar'))l.push(b.value);return l}
const add=(k,n,d,v)=>{const o=rd(k),p=Object.prototype.hasOwnProperty.call(o,n)&&o[n]||{};const t=p[d]||(p[d]={});t[K]=(t[K]||0)+v;Object.defineProperty(o,n,{value:p,enumerable:true,configurable:true,writable:true});try{localStorage.setItem(k,JSON.stringify(o))}catch(e){}};
function flush(){for(const k in acc){const i=k.indexOf('|'),d=k.slice(0,i),n=k.slice(i+1),s=Math.floor(acc[k]);if(s<1)continue;acc[k]-=s;add('zt-zeit',n,d,s);
    sum[n]=(sum[n]||0)+s;if(sum[n]>=20&&!cnt[n]){cnt[n]=1;add('zt-mal',n,d,1)}}}
let n=0;
setInterval(()=>{const now=Date.now(),dt=Math.min(6,(now-t0)/1000);t0=now;
  if(document.visibilityState!=='visible'||!last||now-last>IDLE||dt<=0||document.querySelector('.pf-dlg')){if(Object.values(acc).some(v=>v>=1))flush();return}
  for(const w of who()){const k=day()+'|'+w;acc[k]=(acc[k]||0)+dt}
  if(++n%6===0)flush()},5000);
addEventListener('pagehide',flush);addEventListener('ng-reload',flush);document.addEventListener('visibilitychange',()=>{t0=Date.now();if(document.visibilityState==='hidden')flush()});
t0=Date.now();
})();
