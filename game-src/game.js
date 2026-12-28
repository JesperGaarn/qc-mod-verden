{
const $=i=>document.getElementById(i),cv=$('c'),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
let g=cv.getContext('2d');
const NAVN='QC mod Verden',INK='#3a1638',PAPER='#fff6ea',SUN='#ffd83d',T1=['UT-Pod','F90','F400'],T2=['Lygte','Lup','Målebånd'],F='"Lilita One",Nunito,sans-serif',rnd=(a,b)=>a+Math.random()*(b-a),cl=(v,a,b)=>Math.max(a,Math.min(b,v));
const touch=matchMedia('(pointer:coarse)').matches;
if(!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,R){const a=Array.isArray(R)?R:[R,R,R,R],m=Math.min(w,h)/2,[p,q,t,u]=a.map(v=>Math.max(0,Math.min(v,m)));this.moveTo(x+p,y);this.arcTo(x+w,y,x+w,y+h,q);this.arcTo(x+w,y+h,x,y+h,t);this.arcTo(x,y+h,x,y,u);this.arcTo(x,y,x+w,y,p);this.closePath()};
for(const n of['gesturestart','dblclick'])document.addEventListener(n,e=>e.preventDefault(),{passive:false});
const store={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){if(k==='qcRun'&&v&&v.spx)return;try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}if((k==='qcRun'||k==='qcNiv'||k==='qcMe'||k==='qcAlk')&&window.qcCloud)window.qcCloud()}};
// Nulstilling af alles fremskridt: hæv EPOCH for at nulstille igen
const EPOCH=2;if(store.get('qcEpoch',1)!==EPOCH){for(const k of['qcRun','qcShop','qcNiv','ndtBoard','qcPend'])try{localStorage.removeItem(k)}catch(e){}store.set('qcEpoch',EPOCH)}
// ---- banestykker: w bredde, h huller, p platforme [x,y,b,dx,dy], g udstyr, s stjerner, b afvigelser, f flyvende, z pigge [x,b]
const C={
flat:{w:300,p:[[90,-74,110]],g:[[145,-106]],s:[[40,-24],[255,-24]],b:[190]},
gap:{w:320,h:[[130,215]],p:[[140,-64,66]],g:[[172,-98]],s:[[60,-24],[280,-24]]},
steps:{w:400,p:[[40,-74,90],[170,-138,110],[310,-74,80]],g:[[225,-170]],s:[[85,-106],[350,-106]],b:[220]},
lift:{w:430,h:[[90,330]],p:[[112,-22,80,118,0]],g:[[211,-100]],s:[[150,-70],[272,-70]]},
elev:{w:380,p:[[60,-36,84,0,-112],[200,-184,110]],g:[[255,-216]],s:[[102,-190],[320,-24]],b:[290]},
spikes:{w:370,z:[[120,48],[245,48]],g:[[206,-32]],s:[[144,-92],[269,-92]]},
twin:{w:460,h:[[100,178],[275,353]],p:[[180,-78,92]],g:[[226,-110]],s:[[139,-92],[314,-92]],b:[410]},
fly:{w:360,p:[[130,-78,110]],g:[[185,-110]],s:[[60,-24],[310,-24]],f:[[90,-70],[270,-55]]},
tower:{w:450,z:[[135,180]],p:[[50,-62,84],[180,-102,90],[315,-62,84]],g:[[225,-134]],s:[[92,-94],[357,-94]]},
books:{w:400,p:[[150,-90,100]],g:[[200,-122]],s:[[60,-24],[330,-24]],t:[['fall',30,330,1.5,0,'book']]},
postit:{w:400,p:[[150,-90,100]],g:[[200,-122]],s:[[60,-24],[330,-24]],t:[['fall',30,330,1.4,.4,'postit']]},
gifts:{w:400,p:[[60,-80,90],[250,-80,90]],g:[[205,-32]],s:[[105,-112],[295,-112]],t:[['fall',20,360,1.3,0,'gift']]},
scrap:{w:400,p:[[160,-90,90]],g:[[205,-122]],s:[[60,-24],[330,-24]],t:[['fall',30,330,1.3,.6,'scrap']]},
cups:{w:400,p:[[150,-90,100]],g:[[200,-122]],s:[[60,-24],[330,-24]],t:[['fall',30,330,1.4,.2,'cup']]},
shelf:{w:470,h:[[60,410]],p:[[70,-60,80,0,0,'cr'],[195,-110,80,0,0,'cr'],[320,-60,80,0,0,'cr']],g:[[235,-142]],s:[[110,-92],[360,-92]]},
mattress:{w:420,t:[['bounce',60,80]],p:[[210,-195,120]],g:[[270,-227]],s:[[100,-140],[360,-24]]},
wind:{w:440,h:[[150,270]],p:[[178,-66,64]],g:[[210,-98]],s:[[60,-24],[380,-24]],t:[['wind',0,440,-1,0]]},
fire:{w:360,g:[[180,-60]],s:[[60,-24],[300,-24]],t:[['vent',120,0,'fire'],['vent',240,1.3,'fire']]},
steam:{w:360,p:[[150,-78,70]],g:[[185,-110]],s:[[60,-24],[300,-24]],t:[['vent',110,0,'steam'],['vent',260,1.4,'steam']]},
press:{w:440,g:[[205,-32]],s:[[40,-24],[400,-24]],t:[['press',90,0],['press',270,1.2]]},
belt:{w:440,p:[[210,-90,90]],g:[[255,-122]],s:[[80,-24],[390,-24]],t:[['belt',30,380,-95]]},
ice:{w:440,h:[[250,310]],g:[[150,-32]],s:[[90,-24],[390,-24]],t:[['ice',10,420]]},
swing:{w:460,p:[[190,-90,80]],g:[[230,-122]],s:[[60,-24],[410,-24]],t:[['swing',130,0],['swing',320,1.6]]},
blink:{w:470,h:[[50,420]],p:[[60,-60,80,0,0,'bl0'],[195,-100,80,0,0,'bl1'],[330,-60,80,0,0,'bl0']],g:[[235,-132]],s:[[100,-92],[370,-92]]},
mower:{w:460,p:[[170,-78,110]],g:[[225,-110]],s:[[60,-24],[420,-24]],t:[['roll',40,380,130,'mower']]},
barrel:{w:460,p:[[170,-78,110]],g:[[225,-110]],s:[[60,-24],[420,-24]],t:[['roll',40,380,150,'barrel']]},
mud:{w:420,p:[[200,-78,80]],g:[[240,-110]],s:[[80,-24],[380,-24]],t:[['mud',40,330,'mud']]},
coffee:{w:420,p:[[200,-78,80]],g:[[240,-110]],s:[[80,-24],[380,-24]],t:[['mud',40,330,'coffee']]},
laser:{w:420,g:[[200,-32]],s:[[50,-24],[370,-24]],t:[['laser',130,0],['laser',280,.8]]}};
const TP={fall:['x','w','per','ph','s'],press:['x','ph'],vent:['x','ph','s'],bounce:['x','w'],ice:['x','w'],mud:['x','w','s'],belt:['x','w','v'],wind:['x','w','v','ph'],swing:['x','ph'],roll:['x','w','v','s'],laser:['x','ph']};
const LV=[
{n:'Tangs Bibliotek',boss:'Tang',kind:'tang',hp:17,gc:['#3b2216','#54321f'],bug:['Bogorm','Revne'],c:['flat','books','steps','shelf','books','gap']},
{n:'Lasse Bos Campingplads',boss:'Lasse Bo',kind:'bo',hp:17,gc:['#3f6a32','#4f803f'],bug:['Myg','Myre'],c:['flat','mattress','fire','wind','mattress','steps']},
{n:'Julians Værksted',boss:'Julian',kind:'jul',hp:17,gc:['#26314a','#374566'],bug:['Delaminering','Revne'],c:['steps','press','belt','press','lift','belt']},
{n:'Jaris Nathold',boss:'Jari',kind:'jari',hp:17,gc:['#1b2547','#2b3866'],bug:['Pinhole','Ridse'],dark:1,c:['flat','steam','gap','elev','steam','spikes']},
{n:'Palles Værksted',boss:'Palle',kind:'palle',hp:17,gc:['#5a2a1c','#773a28'],bug:['Rod','Malerfejl'],c:['ice','gifts','mattress','ice','gifts','steps']},
{n:'Luthers Mansion',boss:'Luther',kind:'luther',hp:17,gc:['#3a1424','#541f35'],bug:['Korkprop','Vinplet'],c:['flat','swing','tower','swing','gap','shelf']},
{n:'Lasses Omklædning',boss:'Lasse',kind:'lasse',hp:17,gc:['#8f949b','#a5aab1'],bug:['Sur sok','Vådt håndklæde'],c:['blink','fly','blink','wind','blink','twin']},
{n:'Stagis’ Monsterdal',boss:'Stagis',kind:'morten',hp:17,gc:['#3f7a3a','#55a04a'],bug:['Vildt monster','Græsgnaver'],c:['flat','mower','lift','mower','fire','steps']},
{n:'Jørgens Losseplads',boss:'Jørgen',kind:'jorgen',hp:16,gc:['#4d3a22','#6a5233'],bug:['Møl','Rust'],c:['belt','scrap','steps','belt','scrap','tower']},
{n:'Jans Mødelokale',boss:'Jan',kind:'jhh',hp:31,gc:['#3b2030','#553045'],bug:['Spørgsmål','Fejl','Mødeindkaldelse'],c:['laser','press','tower','blink','steam','twin']},
{n:'Piets Kontor',boss:'Piet',kind:'piet',hp:42,gc:['#27364a','#37495f'],bug:['Mødeindkaldelse','Regneark'],c:['flat','laser','blink','steam']},
{n:'Møgsvinene',boss:'Kasper',kind:'kasper',hp:17,gc:['#33271f','#4a3a2e'],bug:['Tom øldåse','Oliepøl'],c:['mud','barrel','gap','mud','barrel','fly']},
{n:'Bandittens Gyde',boss:'Banditten',kind:'bandit',hp:0,gc:['#262a36','#353a4a'],bug:['Rotte','Tom dåse'],dark:1,c:['flat','gap','barrel','steps','spikes','barrel','twin','tower','fly','barrel','steps','flat']},
{n:'Teamlead-kontoret',boss:'Team Lead',kind:'tl',hp:17,gc:['#3d4452','#535c6e'],bug:['Post-it','Mail'],c:['steps','postit','shelf','gap','postit','shelf']},
{n:'Group Leads Mødelokale',boss:'Group Lead',kind:'gl',hp:17,gc:['#1d1e24','#30323c'],bug:['KPI','Slide'],c:['laser','lift','laser','fly','laser','elev']},
{n:'Produktionshallen',boss:'AMR',kind:'amr',hp:17,gc:['#3a4a3c','#4d6150'],bug:['Snublefare','Oliespild'],c:['belt','steam','spikes','belt','steam','press']},
{n:'Frokoststuen',boss:'TR',kind:'tr',hp:17,gc:['#4a3524','#664a33'],bug:['Klage','Kaffeplet'],c:['coffee','cups','twin','coffee','cups','steps']},
{n:'UT-surf',boss:'UT-surf',kind:'surf',hp:0,gc:['#123a8a','#1c55b8'],bug:['Indikation','Porøsitet'],c:['flat','fly','gap','spikes','fly','flat','twin','fly','spikes','gap','fly','flat']},
{n:'Inde i vingen',boss:'Vinge-skate',kind:'skate',hp:0,gc:['#8a7a5a','#a8966c'],bug:['Fold','Delaminering','Luftlomme'],c:['flat','spikes','fly','gap','flat','fly','twin','spikes','fly','gap','flat','fly']}];
const AUTO=k=>k==='surf'||k==='skate';
const RK=['tl','gl','amr','tr'],ROLE={
 tl:{say:{taskT:['Den her haster lidt!','Kan du lige tage den?','Det er bare en lille ting!'],meetT:['Lige et hurtigt møde!','Tavlemøde – nu!','Har du to minutter?'],coffeeT:['Kaffe?','Lige en kop først!'],rushT:['Lad os lige tage den sammen!','Jeg kigger lige med!'],mailT:['Jeg har sendt en mail!','Har du set min mail?']},
  ground:['OPGAVE','HASTER!','DEADLINE','TO-DO'],lob:['KAFFE?','2 MIN?'],rain:['MAIL','CC','RE:']},
 gl:{say:{kpiT:['Hvad siger tallene?','KPI’erne skal op!'],budgetT:['Det er der ikke budget til!','Vi skal spare!'],shieldT:['Budgettet er låst!','Ingen udgifter nu!'],rushT:['Vi skal levere!','Fuld fart frem!'],waveT:['Omstrukturering!','Ny organisationsplan!']},
  ground:['BUDGET','BESPARELSE','FORECAST'],rain:['KPI','%','OEE','€']},
 amr:{say:{stopT:['Stop! Afspærret område!','Her må du ikke gå!'],earT:['Høreværn på!','Det er for larmende!'],glassT:['Briller på, tak!','Hvor er dine handsker?'],checkT:['Har du lavet en APV?','Tjeklisten først!'],whistleT:['Man løber ikke i hallen!','Gå stille og roligt!']},
  ground:['STOP','AFSPÆRRET','FARE'],lob:['BRILLER!','HANDSKER!','HJELM!'],rain:['APV','TJEK','OK?']},
 tr:{say:{bookT:['Står i overenskomsten!','Læs paragraf 12!'],voteT:['Vi stemmer om det!','Hænderne op!'],pauseT:['Faglig pause!','Nu holder vi pause!'],rushT:['Solidaritet!','Sammen er vi stærke!'],strikeT:['Strejke!','Nu lægger vi ned!']},
  rain:['JA','NEJ','JA','BLANK']}};
const achGet=k=>{if(SHOP.ach.includes(k))return;const A=ACH.find(x=>x[0]===k);if(!A)return;SHOP.ach.push(k);SHOP.bank+=A[3];givePrize('A:'+k);saveShop();achQ.push(A);if(achQ.length===1)achShow();if(SHOP.ach.length>=50)achGet('fos_ach50');if(ACH.every(x=>x[0]==='fos_all'||x[0]==='veteran'||x[0].startsWith('x_')||x[0]==='niv5'||x[0]==='fos_n5nu'||SHOP.ach.includes(x[0])))achGet('fos_all')},
 achQ=[],achShow=()=>{const A=achQ[0];if(!A)return;const e=$('ach');e.replaceChildren(mk('b','',(A[4]==='f'?'Feat of Strength: ':'Diplom: ')+A[1]),mk('span','',A[3]?' +'+A[3]+' TE':''));e.hidden=false;e.classList.remove('in');void e.offsetWidth;e.classList.add('in');[784,988,1175,1568].forEach((f,i)=>setTimeout(()=>snd(f,f,.16,'triangle',.07),i*90));setTimeout(()=>{achQ.shift();if(achQ.length)achShow();else e.hidden=true},2600)},
 shopCheck=()=>{let n=0;for(const k of CATS)n+=SHOP[k].filter(i=>CAT[k][2][i]?.[1]>0).length;if(n>=10)achGet('mode');if(TAGS.every((x,i)=>!x[1]||SHOP.t.includes(i)))achGet('skilt')};
const MATN=()=>[...T1,...T2],mats=()=>SHOP.mat,TWO=()=>SHOP.ach.includes('ren'),G=k=>f6Norm()?false:ARM()?!!(SHOP.eq&&Object.values(SHOP.eq).includes(k)&&aOwn(k)):(SHOP.wear===k||TWO()&&SHOP.wear2===k)&&SHOP.gear.includes(k),fmt=v=>String(v).replace('.',','),
 CRAFT={zci:{t:'ZCI',d:'Du bliver aldrig forvirret.',c:[20,20,20,0,0,0]},vest:{t:'Sikkerhedsvest',d:'Du mister kun et halvt hjerte pr. slag.',c:[15,15,15,15,15,15]},mod:{t:'Mod',d:'Ingen tårer, og Lasses tøj gør dig ikke langsom.',c:[0,0,0,20,20,20]}};
const FINAL=k=>k==='jhh'||k==='piet',newRun=()=>{const a=[0,1,2,3,4,5,6,7,8,11,13,14,15,16,17,18];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return{order:[...a,9,10],rate:[],lv:0,score:0,st:0,st0:0,w:1,up:{tryk:0,fart:0,sko:0,liv:0}}};
function build(i){const d=LV[i],o={i,ground:d.ground,A0:d.A0,p:[],g:[],s:[],b:[],f:[],z:[],t:[]};
 if(d.c){let x=170,a=-300;o.ground=[];for(const n of d.c){const c=C[n];for(const h of c.h||[]){o.ground.push([a,x+h[0]]);a=x+h[1]}
   for(const k of['p','g','s','f','z'])for(const v of c[k]||[])o[k].push([x+v[0],...v.slice(1)]);for(const b of c.b||[])o.b.push(x+b);for(const v of c.t||[]){const t={k:v[0]};TP[v[0]].forEach((n,j)=>t[n]=v[j+1]);t.x+=x;o.t.push(t)}x+=c.w}
  o.A0=x+210;o.ground.push([a,o.A0+1200])}else for(const k of['p','g','s','b','f','z'])o[k]=d[k].slice();
 const A=o.A0;o.A1=A+470;o.p.push([A+80,-74,90],[A+300,-74,90]);for(const q of[-130,-95,-60])o.g.push([A+q,-32]);
 o.plat=o.p.map((q,n)=>({x:q[0],y:q[1],w:q[2],dx:q[3]||0,dy:q[4]||0,fl:q[5]||'',ph:n,cx:q[0],cy:q[1],py:q[1]}));
 return o}
const mmss=t=>Math.floor(t/60)+':'+String(t%60).padStart(2,'0');
let S={mode:'menu'},run=null,keys={l:0,r:0,j:0,t:0},buf=0,vw=400,vh=340,sc=1,cssW=1,cssH=1,T=0,GM=56,saved=null,muted=store.get('ndtMute2',false),menuLv=3;
const LOOK={g:{t:'Figur',o:[['Mand'],['Dame']]},h:{t:'Frisure',o:[['Pjusket'],['Kort'],['Langt'],['Hestehale'],['Krøller'],['Skaldet']]},c:{t:'Hårfarve',o:[['Brun','#8a4b22'],['Sort','#2b2226'],['Blond','#e8bd55'],['Rød','#c9522a'],['Grå','#a9adb8'],['Pink','#e0569c']]},s:{t:'Hud',o:[['Lys','#ffd0b0','#f6b592'],['Gylden','#eab588','#d69a6c'],['Brun','#b97a4e','#a0653d'],['Mørk','#7d4c30','#683c24']]},m:{t:'Hjelm',o:[['Standard'],['Rød','#e5484d','#b93743'],['Blå','#3f8fe0','#2c66ab'],['Grøn','#2fa866','#217a4a'],['Pink','#f07ab5','#c9558f'],['Sort','#3a3f4c','#22252e']]},v:{t:'Vest',o:[['Standard'],['Orange','#ff7a2f'],['Gul','#c9dc3f'],['Pink','#f07ab5'],['Blå','#58b7f0']]},x:{t:'Ekstra',o:[['Intet'],['Briller'],['Skæg'],['Overskæg'],['Øreringe'],['Fregner']]}};
const loadMe=()=>{const a={g:0,h:0,c:0,s:0,m:0,v:0,x:0},b=store.get('qcMe',null);if(b)for(const k in a)if(Number.isInteger(b[k])&&b[k]>=0&&b[k]<LOOK[k].o.length)a[k]=b[k];return a},ME=loadMe();
const UPS={tryk:{t:'Vandtryk',d:'Mere skade',c:[4,7,11]},fart:{t:'Skudtempo',d:'Skyder hurtigere',c:[4,7,11]},sko:{t:'Løbesko',d:'Du løber hurtigere',c:[3,6,10]},liv:{t:'Ekstra liv',d:'Et halvt liv mere pr. bane',c:[7,13]},salve:{t:'Salve',d:'Skyder 3 skud ad gangen',c:[12]}};
const GUNS=[['Scanner',0],['Kaffekande',10],['Bananpistol',15],['Konfettikanon',25],['Brandslukker',35],['Guldpistol',60]],HATS=[['Ingen hat',0],['Festhat',8],['Propelhat',15],['Nissehue',20],['Krone',50],['Cowboyhat',18],['Vikingehjelm',30],['Doktorhat',0,1],['Vagtkasket',0,'B30'],['Laurbærkrans',0,'V1'],['Glorie',0,'A:fos_flaw'],['Rensdyrgevir',0,'A:x_jul3'],['Narrehat',0,'A:x_fast5'],['Kaninører',0,'A:x_paas5'],['Solhat',0,'A:x_somm5'],['Græskarhoved',0,'A:x_hall5']],
 OUTS=[['Arbejdstøj',0],['Slips',6],['Smoking',20],['Skelet',25],['Ninja',35],['Superkappe',0,2],['Gulddragt',0,5],['Racerdragt',0,'B40'],['Legendedragt',0,'A:k1000'],['Nattedragt',0,'A:nat']],FACS=[['Intet',0],['Klovnenæse',6],['Solbriller',10],['Øjenklap',14],['Monokel',18],['Balaklava',24],['Pilotbriller',0,'B50'],['Krigsmaling',0,'U1']],
 PETS=[['Intet kæledyr',0],['Gummiand',15],['Kat',25],['Drone',35],['Mini-Jan',0,3],['Thomas',150],['Mini-Buzz',0,'B10']],TRAS=[['Intet spor',0],['Bobler',8],['Hjerter',14],['Regnbue',28],['Flammer',0,4],['El-gnister',0,'B20'],['Guldstøv',0,'A:allboss'],['Konfetti',0,'A:lv200'],['Snefnug',0,'A:x_jul15']],
 TAGB=['Ingen bonus.','+15 % skade på bosser.','+10 % point.','Visuelt: du samler ting op på længere afstand.','+15 sekunder på uret.','Potions varer 50 % længere.','Du mister ikke værktøj, når du bliver ramt.','+1 hjerte på hver bane.'],TAG=n=>SHOP.tag>0&&!f6Norm()&&TAGS[SHOP.tag][0]===n&&(run&&run.w||1)<4,
 TAGS=[['Intet skilt',0],['NDT',15],['QC',0],['VIS',15],['TG',15],['MAL',15],['3B',15],['LOPC',15]],
 WINGS=[['Ingen vinger',0],['Englevinger',12,'J'],['Rensdyrvinger',18,'J'],['Isvinger',25,'J'],['Guldvinger',40,'J']],AURAS=[['Ingen aura',0],['Snestorm',10,'J'],['Nordlys',20,'J'],['Julestjerner',30,'J'],['Flammeaura',45,'J']],
 // Kun pynt under fødderne: ingen skade, bonus eller træffelt.
 FLAIR=[['Intet på gulvet',0],['Elektrisk ring',12],['Lilla rune',20],['Flammehjul',30],['QC-scanningsfelt',40]],
 CAT={g:['Våben','gun',GUNS],h:['Hatte','hat',HATS],o:['Dragter','out',OUTS],a:['Ansigt','fac',FACS],p:['Kæledyr','pet',PETS],s:['Spor','tra',TRAS],t:['Skilt','tag',TAGS],w:['Vinger','wng',WINGS],u:['Auraer','aur',AURAS],f:['Gulv','gul',FLAIR]};
const GK=['zci','vest','mod'];
const ACH=[['boss1','Første boss','Slå din første boss.',5],['uskadt','Uskadt','Klar en hel bane uden at blive ramt.',15],['kuffert','Fuld kuffert','Klar en bane med alt værktøjet i tasken.',10],['afvig','Afvigelsesjæger','Find alle afvigelser på en bane.',5],['stjerner','Stjernesamler','Saml alle TE-stjerner på en bane, før bossen kommer.',5],['lyn','Lynhurtig','Klar en bane med mindst 60 sekunder tilbage.',10],
 ['gyde','Slap fra Banditten','Kom igennem Bandittens Gyde.',10],['mini','Ikke fresh meat','Slå Banditten, når han dukker op midt i en bane.',10],['ledelse','Hele organisationen','Slå Team Lead, Group Lead, AMR og TR i samme spil.',15],['jhh','Jan er besejret','Slå Jan.',10],['piet','Piet er imponeret','Slå Piet.',20],['niv3','Certificeret','Slå Piet på niveau 3 eller højere.',30],['niv5','Dumpet på forhånd','Slå Piet på niveau 5.',50],['perfekt','Fejlfri inspektion','Få 5 stjerner på en bane.',20],['anonym','Ukendt kollega','Klar hele spillet uden navneskilt på.',25],['point','Pointmaskine','Få 50.000 point i ét spil.',25],
 ['bygget','Håndværker','Byg dit første udstyr på arbejdsbænken.',5],['alt','Fuldt udstyret','Byg alle tre stykker udstyr.',20],['mode','Modeikon','Køb 10 ting i butikken.',10],['skilt','Navneskilt-samler','Køb alle navneskilte.',15],['ren','Ingen genveje','Slå Jan uden at købe opgraderinger. Giver Krigsmaling og plads til to ting fra knagerækken.',20],['veteran','Før nerfen','Slog Jan, før han blev nerfet. Kan ikke længere fås.',25]];
{const C0={boss1:'b',jhh:'b',piet:'b',niv3:'b',niv5:'b',ledelse:'b',ren:'b',veteran:'b',uskadt:'l',kuffert:'l',afvig:'l',stjerner:'l',lyn:'l',perfekt:'l',point:'l',anonym:'l',gyde:'k',mini:'k',bygget:'v',alt:'v',mode:'v',skilt:'v'};for(const A of ACH)A[4]=C0[A[0]];
 for(const d of LV)if(d.kind!=='bandit')ACH.push(['b_'+d.kind,AUTO(d.kind)?d.n+' klaret':d.boss+' er besejret',AUTO(d.kind)?'Klar '+d.n+'.':'Slå '+d.boss+' i '+d.n+'.',3,'b']);
 const T3=(st,cat,list)=>list.forEach(([id,n,d,goal,te,sec])=>ACH.push([id,n,d,te,cat,st,goal,sec?1:0]));
 ACH.push(['allboss','Bossjæger','Slå alle bosser mindst én gang.',30,'b','boss',18]);
 T3('pietW','b',[['piet3','Stamgæst hos Piet','Slå Piet 3 gange.',3,15],['piet10','Piets yndling','Slå Piet 10 gange.',10,30],['piet25','Piets højre hånd','Slå Piet 25 gange.',25,60]]);
 T3('lv','l',[['lv10','I gang','Klar 10 baner.',10,5],['lv50','Rutineret','Klar 50 baner.',50,15],['lv200','Inventar','Klar 200 baner.',200,40]]);
 T3('perf','l',[['perf5','Pertentlig','Få 5 stjerner på en bane 5 gange.',5,10],['perf25','Perfektionist','Få 5 stjerner på en bane 25 gange.',25,25],['perf100','Fejlfri maskine','Få 5 stjerner på en bane 100 gange.',100,60]]);
 T3('kills','s',[['k50','Fejlfinder','Find 50 afvigelser.',50,5],['k250','Afvigelsesmagnet','Find 250 afvigelser.',250,15],['k1000','QC-legende','Find 1.000 afvigelser.',1000,35],['k5000','Fejlenes skræk','Find 5.000 afvigelser.',5000,80]]);
 T3('stars','s',[['s100','Stjernekigger','Saml 100 stjerner.',100,5],['s500','Stjernestøv','Saml 500 stjerner.',500,15],['s2000','Galakse','Saml 2.000 stjerner.',2000,40]]);
 T3('te','s',[['te50','Sparegris','Tjen 50 TE på banerne.',50,5],['te250','Opsparing','Tjen 250 TE på banerne.',250,15],['te1000','TE-baron','Tjen 1.000 TE på banerne.',1000,40]]);
 T3('mat','s',[['m25','Samler','Tag 25 stykker værktøj med hjem.',25,5],['m100','Hamster','Tag 100 stykker værktøj med hjem.',100,15],['m500','Lagerchef','Tag 500 stykker værktøj med hjem.',500,40]]);
 T3('jump','s',[['j500','Hoppeglad','Hop 500 gange.',500,5],['j2500','Kænguru','Hop 2.500 gange.',2500,15],['j10000','Trampolinkonge','Hop 10.000 gange.',10000,40]]);
 T3('shot','s',[['sh1000','Vandpistol-novice','Skyd 1.000 gange.',1000,5],['sh5000','Brandmand','Skyd 5.000 gange.',5000,15],['sh20000','Højtryksrenser','Skyd 20.000 gange.',20000,40]]);
 T3('deaths','s',[['d10','Det sker','Dø 10 gange.',10,5],['d50','Øvelse gør mester','Dø 50 gange.',50,15],['d200','Udødelig? Næsten','Dø 200 gange.',200,30]]);
 T3('amb','k',[['amb3','Bandit-bekæmper','Jag Banditten væk 3 gange.',3,10],['amb10','Dørmand','Jag Banditten væk 10 gange.',10,25],['amb25','Banditten frygter dig','Jag Banditten væk 25 gange.',25,50]]);
 T3('chest','k',[['ch5','Skattejæger','Åbn 5 kister.',5,5],['ch25','Kistekender','Åbn 25 kister.',25,15],['ch100','Pirat','Åbn 100 kister.',100,40]]);
 T3('empty','k',[['empty10','Støvsuger','Åbn 10 tomme kister.',10,10]]);T3('skip','k',[['skip10','Ingen tak','Spring 10 kister over.',10,5]]);
 T3('bzbest','z',[['bz5','Kørekort','Klar level 5 i ID Buzz.',5,5],['bz15','Erfaren chauffør','Klar level 15 i ID Buzz.',15,15],['bz25','Fuld gas','Klar level 25 i ID Buzz.',25,30]]);
 T3('bzlv','z',[['bzl10','Chauffør','Klar 10 levels i ID Buzz i alt.',10,5],['bzl50','Pladsens konge','Klar 50 levels i ID Buzz i alt.',50,20],['bzl250','Buzz-legende','Klar 250 levels i ID Buzz i alt.',250,50]]);
 T3('guard','z',[['g10','Vagt-snyder','Snyd 10 vagter med kaffe.',10,5],['g50','Kaffepause-ekspert','Snyd 50 vagter med kaffe.',50,15],['g200','Vagternes mareridt','Snyd 200 vagter med kaffe.',200,40]]);
 T3('cos','v',[['cos10','Garderobe','Ej 10 kosmetiske ting.',10,10],['cos25','Fashionista','Ej 25 kosmetiske ting.',25,25],['cos50','Komplet garderobe','Ej 50 kosmetiske ting.',50,60]]);
 T3('bank','v',[['bank100','Pengestærk','Hav 100 TE i butikken på én gang.',100,10]]);T3('replay','v',[['rep10','Grinder','Spil en bane igen 10 gange.',10,10]]);
 T3('hole','h',[['hole25','Hul i vejen','???',25,10,1]]);T3('fall','h',[['fall20','Faldskærmsudspringer','???',20,10,1]]);
 for(const[id,n,te]of[['nat','Natteravn',10],['eng','International',5],['app','App-bruger',10],['time','Tiden løb ud',5],['pacifist','Pacifist',15],['tom3','Sikke et held',10]])ACH.push([id,n,'???',te,'h',0,0,1])}
{const F=[['fos_flaw','Fejlfri runde','Få 5 stjerner på alle baner før Piet i én runde. Giver Glorie.'],['fos_nohit','Urørlig','Slå Piet uden at blive ramt i hele runden.'],['fos_speed','Speedrunner','Slå Piet på under 15 minutters samlet banetid.'],['fos_n5nu','Legenden','Slå Piet på niveau 5 uden at købe opgraderinger.'],['fos_100k','Pointmonster','Få 100.000 point i ét spil.'],['fos_bz50','Buzz-mester','Klar level 50 i ID Buzz.'],['fos_ach50','Diplomsamler','Få 50 diplomer.'],['fos_all','Fuldender','Få alle andre diplomer.']];for(const[id,n,d]of F)ACH.push([id,n,d,0,'f'])}
{const T3=(st,cat,list)=>list.forEach(([id,n,d,goal,te,sec])=>ACH.push([id,n,d,te,cat,st,goal,sec?1:0]));T3('xmaslv','e',[['x_jul3','Juletravlhed','Klar 3 baner under juleeventet. Giver Rensdyrgevir. Kun til og med 6. januar.',3,10],['x_jul15','Nissens hjælper','Klar 15 baner under juleeventet. Giver Snefnug-sporet. Kun til og med 6. januar.',15,25]]);T3('daily','e',[['daily1','Dagens QC','Klar dagens udfordring.',1,5],['daily7','Fast inventar','Klar dagens udfordring 7 gange.',7,20],['daily30','Månedens medarbejder','Klar dagens udfordring 30 gange.',30,50]]);for(const[id,n,d,te]of[['rush8','Bosskværn','Slå 8 bosser i én boss rush.',15],['rushall','Hele holdet','Slå alle bosser i én boss rush.',40],['ghost','Slå dig selv','Slå din egen rekord på en bane, mens spøgelset kører.',5]])ACH.push([id,n,d,te,'e'])}
{const T3=(st,cat,list)=>list.forEach(([id,n,d,goal,te,sec])=>ACH.push([id,n,d,te,cat,st,goal,sec?1:0]));T3('evfast','e',[['x_fast5','Fastelavnsløjer','Klar 5 baner i fastelavnsugen. Giver Narrehatten.',5,10]]);T3('evpaas','e',[['x_paas5','Påskeharen','Klar 5 baner i påsken. Giver Kaninørerne.',5,10]]);T3('evsomm','e',[['x_somm5','Sommerferie? Nej tak','Klar 5 baner i sommer-eventet. Giver Solhatten.',5,10]]);T3('evhall','e',[['x_hall5','Uhyggelig god','Klar 5 baner til Halloween. Giver Græskarhovedet.',5,10]]);T3('weekly','e',[['wk1','Ugens QC','Klar ugens udfordring.',1,5],['wk4','Fast gæst','Klar ugens udfordring i 4 forskellige uger.',4,20],['wk12','Kvartalets kollega','Klar ugens udfordring i 12 forskellige uger.',12,50]])}
ACH.push(['wbkill','Verdensredder','Vær med til at fælde en world boss.',20,'e']);
const TITLES=[['','Ny QC'],['boss1','Bossdræber'],['piet','Piet-godkendt'],['niv3','Certificeret'],['niv5','Dumpet på forhånd'],['ledelse','Mellemleder-knuser'],['allboss','Bossjæger'],['ren','Ingen genveje'],['veteran','Veteran'],['perf100','Fejlfri'],['k1000','QC-legende'],['s2000','Stjerneskud'],['j10000','Kænguru'],['d200','Udødelig'],['ch100','Pirat'],['amb25','Bandit-skræk'],['bz25','Buzz-kører'],['g200','Vagternes mareridt'],['cos50','Modeikon'],['nat','Natteravn'],['pacifist','Pacifisten'],
 ['fos_flaw','Perfekt QC'],['fos_nohit','Urørlig'],['fos_speed','Speedrunner'],['fos_n5nu','Legende'],['fos_100k','Pointmonster'],['fos_bz50','Buzz-mester'],['fos_ach50','Diplomsamler'],['fos_all','Fuldender']],
 titleOk=i=>!TITLES[i][0]||SHOP.ach.includes(TITLES[i][0]),titleTxt=()=>{const i=SHOP.title|0;return i&&titleOk(i)?TITLES[i][1]:''};
const ACHC=[['f','Feats of Strength'],['b','Bosser'],['l','Baner'],['s','Livstid'],['k','Kort, kister og Banditten'],['z','ID Buzz'],['v','Værksted og butik'],['e','Udfordringer og events'],['h','Hemmelige']];
const achVal=k=>k==='cos'?CATS.reduce((a,c)=>a+SHOP[c].length-1,0):k==='bank'?SHOP.bank:k==='bzbest'?SHOP.bz.b:k==='boss'?SHOP.ach.filter(x=>x.startsWith('b_')).length:(SHOP.st[k]||0);
const achCheck=k=>{const v=achVal(k);for(const A of ACH)if(A[5]===k&&v>=A[6])achGet(A[0])},achStat=(k,n=1)=>{SHOP.st[k]=(SHOP.st[k]||0)+n;f5Tæl(k,n);achCheck(k)};
const loadShop=()=>{const a={bank:0},b=store.get('qcShop',null)||{};a.bank=b.bank>0?Math.floor(b.bank):0;for(const k in CAT){const[,u,L]=CAT[k];a[k]=[0];a[u]=0;if(Array.isArray(b[k]))for(const v of b[k])if(Number.isInteger(v)&&v>0&&v<L.length&&!a[k].includes(v))a[k].push(v);if(a[k].includes(b[u]))a[u]=b[u]}if(!a.t.includes(2))a.t.push(2);if(b.tag==null)a.tag=2;a.ach=Array.isArray(b.ach)?b.ach.filter(k=>ACH.some(x=>x[0]===k)):[];a.mat=[0,1,2,3,4,5].map(i=>Math.max(0,Math.floor(+(b.mat||[])[i])||0));a.gear=GK.filter(k=>Array.isArray(b.gear)&&b.gear.includes(k));a.wear=a.gear.includes(b.wear)?b.wear:'';a.wear2=a.gear.includes(b.wear2)&&b.wear2!==a.wear?b.wear2:'';a.arm=Array.isArray(b.arm)?b.arm.filter(k=>typeof k==='string'&&/^[a-z0-9]{1,4}$/.test(k)):[];a.eq=b.eq&&typeof b.eq==='object'?Object.fromEntries(Object.entries(b.eq).filter(([s,k])=>typeof k==='string'&&/^[a-z]{3,5}$/.test(s))):null;a.title=Number.isInteger(b.title)&&b.title>0&&b.title<TITLES.length?b.title:0;a.st={};if(b.st&&typeof b.st==='object')for(const k in b.st){const v=Math.floor(+b.st[k]);if(v>0&&/^[a-zA-Z]{1,8}$/.test(k))a.st[k]=v}const zb=b.bz||{};a.bz={b:Math.max(0,Math.floor(+zb.b)||0),s:Math.max(0,Math.floor(+zb.s)||0),r:Array.isArray(zb.r)?zb.r.filter(v=>Number.isInteger(v)&&v>0&&v%10===0):[]};return a},SHOP=loadShop(),saveShop=()=>{store.set('qcShop',SHOP);window.qcCloud&&window.qcCloud()};
const CATS=Object.keys(CAT);
// n navn, d tekst, hp boss, f tempo, b afvigelser, t tid, p point
const NIV=[{n:'Praktikant med støttehjul',d:'Her må man godt græde',hp:1,f:1,b:1,t:120,p:1},{n:'Har set en vinge på YouTube',d:'Du ved lige nok til at være farlig',hp:1.22,f:1.07,b:1.15,t:110,p:1.25},{n:'Certificeret (på papiret)',d:'Nogen har skrevet under. Hvem?',hp:1.48,f:1.14,b:1.3,t:100,p:1.5},{n:'Overarbejde uden tillæg',d:'Du sagde selv ja',hp:1.8,f:1.22,b:1.5,t:90,p:2},{n:'Dumpet på forhånd',d:'Jan har allerede skrevet rapporten',hp:2.2,f:1.3,b:1.7,t:80,p:2.5}];NIV.length=4;
const EW=()=>(run&&run.rp!=null&&run.rpw)||(run&&run.w)||1,W=()=>NIV[EW()-1],prize=w=>{for(const k in CAT){const i=CAT[k][2].findIndex(x=>x[2]===w);if(i>0)return{k,i,n:CAT[k][2][i][0]}}},givePrize=w=>{const z=prize(w);if(z&&!SHOP[z.k].includes(z.i)){SHOP[z.k].push(z.i);saveShop();return z.n}return''};
let lvMax=cl(store.get('qcNiv',0)|0,0,5);
const teGain=(x,y,direct)=>{if(direct){run.st++;achStat('te');if(x!=null)pop(x,y-24,'+1 TE',SUN);return}if((S.teGot||0)>=2)return;run.stF=(run.stF||0)+1;if(run.stF>=(S.teNeed||4)){run.stF=0;S.teGot=(S.teGot||0)+1;run.st++;achStat('te');if(x!=null)pop(x,y-24,'+1 TE',SUN)}},up=k=>run.up?.[k]||0,bankRun=r=>{if(r&&!r.banked&&r.st>0){SHOP.bank+=r.st;saveShop()}if(r)r.banked=1};
const noPts=()=>!!store.get('qcNoPts',1),validRun=r=>!!(r&&typeof r==='object'&&Array.isArray(r.order)&&r.order.length>0&&r.order.every(v=>Number.isInteger(v)&&v>=0&&v<LV.length)&&Number.isInteger(r.lv)&&r.lv>=0&&r.lv<=r.order.length);
const NL=()=>run&&Array.isArray(run.order)?run.order.length:7,JP=()=>NL()-2,QS=()=>Math.round((NL()-2)*.6),FEAR=q=>q>=NL()-2?q-(NL()-2)+5:Math.min(4,Math.floor(q*5/(NL()-2))),PS=q=>Math.min(4,q*4/Math.max(1,NL()-3)),
 QC=()=>S.pos>=QS(),TYPES=new Proxy({},{get:(_,k)=>(QC()?T2:T1)[k]});
const D=()=>S.f6&&S.f6.def||LV[S.lv];
function fresh(pos,boss,lvo){if(!boss)run.lvs={sg:0,hits:0,miss:0};if(SHOP.tag>0)run.usedTag=1;const lv=lvo??run.order[pos],L=build(lv),d=LV[lv],_pl=(portLoad(d.kind),portLoad('qc'),lvLoad(lv),F4.need(d.kind),F4.need('bandit')),pot=i=>i%6===3?potK('im',d):i%6===5?potK('am',d):0,max=(FINAL(d.kind)?3:5)+up('liv')*.5+(TAG('LOPC')?1:0)+(AST=f5Plus(aStats()),AS('liv'));run.st=boss?saved.st:run.st0;
 S={mode:'play',lv,pos,L,max,life:max,el:boss?(saved.el||0):0,left:boss?Math.max(W().t*.62,saved.left):W().t+(TAG('TG')?15:0)+AS('tid'),imm:0,amm:0,slow:0,coin:0,coins:[],cdrop:1,pdrop:7,why:'',t:boss?saved.t:0,kills:boss?saved.kills:0,p:{x:boss?L.A0-50:40,y:0,vx:0,vy:0,f:1,on:true,coy:0,inv:0,cd:0,run:0,safe:40},bag:boss?saved.bag.slice():[],te:boss?saved.te:0,eaten:[],
 gear:boss?[]:L.g.map((a,i)=>({x:a[0],y:a[1],k:i%3})),stars:boss?[]:L.s.filter((a,i)=>!pot(i)).map(a=>({x:a[0],y:a[1]})),pots:boss?[]:L.s.map((a,i)=>({x:a[0],y:a[1],k:pot(i)})).filter(o=>o.k),
 bugs:boss?[]:L.b.map((x,i)=>({x,y:0,v:-(38+PS(pos)*6)*W().b,n:d.bug[i%d.bug.length],vy:0})).concat(L.f.map((a,i)=>({x:a[0],x0:a[0],y:a[1],y0:a[1],fly:1,v:-1,vy:0,n:d.bug[i%d.bug.length]}))),
 shots:[],waves:[],globs:[],fly:[],bits:[],pops:[],tears:[],tw:2,cw:pos===QS()?3:6,ci:0,rev:false,boss:null,cam:boss?L.A0-170:-60,shake:0,drop:1,tip:boss?0:3.2,zoom:S.zoom||0};
 S.auto=AUTO(d.kind)&&d.kind!=='skate';S.t3=d.kind==='skate'?t3Init():null;if(S.t3){S.L=t3Fake(S.t3);S.gear=[];S.stars=[];S.bugs=[];S.pots=[]}S.chase=lv===12;if(S.chase){S.left=999;S.tip=0;S.bandit={x:-250,y:0,vy:0,t:0,run:0,stun:0}}
 S.mm=!boss&&!S.chase&&!S.auto&&(run.w||1)>=3&&Math.random()<(window.QCMINI??[0,0,0,.35,.45,.55][run.w||1]);S.mmx=L.A0*rnd(.28,.55);S.mmHp=15;S.amb=!boss&&!S.chase&&!S.auto&&!S.t3&&!S.mm&&Math.random()<(window.QCAMB??.2);S.ambx=L.A0*rnd(.22,.55);S.ambT=-1;if(boss&&saved&&saved.ptl)S.ptl=1;if(!boss){run.stF=0;S.teGot=0;S.teNeed=Math.max(3,Math.ceil(S.stars.length/2))}S.cd3=location.hash==='#test'&&!window.QCCD?0:3;S.go=0;afxApply(boss);if(run.spx){S.amb=0;S.mm=0;if(run.spx==='weekly')WMOD[run.wm][2](S)}S.brew=alkStart(boss);ghStart(boss);
 off();hide()}
// ===== særlige spiltilstande: dagens udfordring og boss rush =====
const SPX={real:null};
const cphDay=(o=0)=>new Date(Date.now()+o*864e5).toLocaleDateString('sv-SE',{timeZone:'Europe/Copenhagen'});
const dayHash=d=>{let h=2166136261;for(const c of d)h=Math.imul(h^c.charCodeAt(0),16777619);return h>>>0};
const POOL=()=>LV.map((d,i)=>i).filter(i=>i!==12&&i!==9&&i!==10);
function dailyInfo(){const d=cphDay(),h=dayHash(d),P=POOL();return{d,lv:P[h%P.length],w:1+((h>>>5)%4)}}
function spxStart(kind,order,w,extra){if(!SPX.real||!SPX.real.spx)SPX.real=run;run={order,rate:[],lv:0,score:0,st:0,st0:0,w,up:{tryk:0,fart:0,sko:0,liv:0},ch:[],spx:kind,...extra};hide();wake()}
function spxEnd(to){run=SPX.real||store.get('qcRun',null);SPX.real=null;S.spx=null;(to||menu)()}
function chalMenu(){wake();const D0=dailyInfo(),W0=wkInfo(),st=store.get('qcDaily',{}),wb=store.get('qcWeek',{}),box=mk('div','');box.append(mk('p','st',(SEA?SEA.ic+' '+SEA.n+' til og med '+SEA.end+': klar baner og vind '+SEA.p+'.':'Ugens udfordring skifter hver onsdag. Dagens udfordring skifter ved midnat.')+' '+afxLine()+'.'));show('Udfordringer','',[btn(st.d===D0.d?'Dagens udfordring ✓':'Dagens udfordring',dailyMenu),btn('Ugens udfordring: '+WMOD[W0.m][0]+(wb.st===W0.st?' ✓':''),weeklyMenu),btn('Bossjagt og Dybet',()=>jagt()),btn('Boss rush',()=>rushMenu()),btn('Missioner'+(f5Klar()?' ('+f5Klar()+')':''),()=>karakter('mis')),btn('World boss: Kæmpe-'+LV[wbInfo().lv].boss,wbMenu),...(XMAS?[btn('Julebutik ('+(SHOP.st.stok||0)+' julestokke)',julebutik)]:[]),btn('Tilbage',menu,1)],box,'menu','hmenu')}
function dailyMenu(){const D0=dailyInfo(),d=LV[D0.lv],st=store.get('qcDaily',{}),used=st.d===D0.d,box=mk('div','');
 box.append(mk('p','st',(AUTO(d.kind)?d.n:d.boss+' i '+d.n)+' · niveau '+D0.w+'. Alle spiller den samme bane i dag. Kun dit første forsøg tæller.'));
 if(used)box.append(mk('p','st',st.r?'Dit resultat i dag: '+lvT(st.r.t)+' · '+st.r.pts+' point.':'Dit forsøg i dag gik ikke. Du kan stadig øve dig.'));
 const p=mk('p','','Henter dagens liste …');box.append(p);
 show('Dagens udfordring · '+new Date(D0.d+'T12:00').toLocaleDateString(LANG==='en'?'en-GB':'da-DK',{day:'numeric',month:'long'}),'',[btn(used?'Øv igen (tæller ikke)':'Start dagens forsøg',()=>{if(!used)store.set('qcDaily',{d:D0.d,r:null});spxStart('daily',Array(18).fill(D0.lv),D0.w,{dd:D0.d,cnt:!used});fresh(7)}),btn('Tilbage',chalMenu,1)],box,'menu');
 if(!ONLINE()){p.textContent='Listen virker kun på spillets rigtige adresse.';return}
 sbReq('daily_scores?select=name,t,pts&day=eq.'+D0.d+'&ver=gte.'+SBV+'&order=t.asc,created_at.asc&limit=10').then(a=>{if(!p.isConnected)return;const ol=mk('ol');ol.id='lb';a.forEach((x,i)=>{const li=mk('li',x.name===store.get('ndtName','')?'me':'');li.append(mk('b','',i+1),mk('span','',x.name),mk('b','',lvT(x.t)),mk('span','wv',x.pts+' p'),mk('span','wv',''));ol.append(li)});p.replaceWith(a.length?ol:mk('p','','Ingen har klaret dagens udfordring endnu. Bliv den første!'))}).catch(()=>{if(p.isConnected)p.textContent='Kunne ikke hente listen. Prøv igen senere.'})}
function dailyDone(won){const r=run,pts=won?lvPts():0,t=Math.max(1000,Math.round(S.el*1000));if(r.cnt){store.set('qcDaily',{d:r.dd,r:won?{t,pts}:null});if(won){achStat('daily');stok(2);if(ONLINE())sbReq('daily_scores',{method:'POST',headers:{Prefer:'return=minimal'},body:JSON.stringify({day:r.dd,name:String(store.get('ndtName','')||'QC').slice(0,12),lv:S.lv,w:r.w,t,pts,ver:SBV})}).catch(()=>{})}}
 show(won?'Dagens udfordring klaret!':'Dagens udfordring gik ikke',won?'Tid: '+lvT(t)+' · '+pts+' point.'+(r.cnt?' Dit resultat sendes til dagens liste.':' Det var et øveforsøg, så det tæller ikke.'):(r.cnt?'Dit forsøg i dag er brugt. Du kan stadig øve dig.':'Prøv igen.'),[...(!r.cnt?[btn('Øv igen',()=>{spxStart('daily',r.order,r.w,{dd:r.dd,cnt:false});fresh(7)})]:[]),btn('Dagens liste',()=>spxEnd(dailyMenu),r.cnt?0:1),btn('Til menuen',()=>spxEnd(),1)],null,'end')}
const RUSH=()=>{const a=LV.map((d,i)=>i).filter(i=>i!==12&&i!==9&&i!==10&&!AUTO(LV[i].kind));return a.concat([9,10])};
function rushMenu(w){const mx=Math.min(NIV.length,lvMax+1);w=cl(w||1,1,mx);const nr=mk('div','nivrow');for(let n=1;n<=mx;n++){const b=mk('button','niv'+(n===w?' on':''),'Niv. '+n);b.onclick=()=>{wake();rushMenu(n)};nr.append(b)}
 const best=(SHOP.st['rush'+w]|0),box=mk('div','');box.append(mk('p','st','Alle '+RUSH().length+' bosser lige efter hinanden. Du har 5 hjerter til det hele og får et halvt hjerte tilbage efter hver boss. Bedste her: '+best+' bosser.'),nr);
 const p=mk('p','','Henter listen …');box.append(p);
 show('Boss rush','',[btn('Start boss rush',()=>{spxStart('rush',RUSH(),w,{rl:5,rt:0});rushNext()}),btn('Tilbage',chalMenu,1)],box,'menu');
 if(!ONLINE()){p.textContent='Listen virker kun på spillets rigtige adresse.';return}
 sbReq('rush_scores?select=name,n,t&w=eq.'+w+'&ver=gte.'+SBV+'&order=n.desc,t.asc&limit=10').then(a=>{if(!p.isConnected)return;const ol=mk('ol');ol.id='lb';a.forEach((x,i)=>{const li=mk('li',x.name===store.get('ndtName','')?'me':'');li.append(mk('b','',i+1),mk('span','',x.name),mk('b','',x.n+' bosser'),mk('span','wv',lvT(x.t)),mk('span','wv',''));ol.append(li)});p.replaceWith(a.length?ol:mk('p','','Ingen på listen endnu.'))}).catch(()=>{if(p.isConnected)p.textContent='Kunne ikke hente listen. Prøv igen senere.'})}
function rushNext(){const i=run.lv;saved={bag:[],te:0,st:0,t:0,kills:0,left:W().t,el:0};fresh(i,true);S.max=5;S.life=Math.min(5,run.rl);S.left=Math.max(S.left,W().t*.8)}
function rushDone(won){const r=run;if(won){r.rl=Math.min(5,S.life+.5);r.rt+=S.el;r.lv++;if(r.lv<r.order.length){const nx=LV[r.order[r.lv]];show('Boss '+r.lv+' af '+r.order.length+' klaret!','Næste: '+nx.boss+'. Du har '+fmt(r.rl)+' hjerter.',[btn('Videre',rushNext),btn('Stop',()=>rushDone(false),1)],null,'end');return}}else r.rt+=S.el||0;
 const n=r.lv,t=Math.max(1000,Math.round(r.rt*1000)),k='rush'+r.w;if(n>(SHOP.st[k]|0)){SHOP.st[k]=n;saveShop()}if(n>=r.order.length)achGet('rushall');if(n>=8)achGet('rush8');
 if(n>=3)stok(Math.floor(n/3));if(n>0&&ONLINE())sbReq('rush_scores',{method:'POST',headers:{Prefer:'return=minimal'},body:JSON.stringify({name:String(store.get('ndtName','')||'QC').slice(0,12),w:r.w,n,t,ver:SBV})}).catch(()=>{});
 show(n>=r.order.length?'Alle bosser besejret!':'Boss rush slut','Du slog '+n+' af '+r.order.length+' bosser på '+lvT(t)+'.',[btn('Prøv igen',()=>{spxStart('rush',RUSH(),r.w,{rl:5,rt:0});rushNext()}),btn('Listen',()=>spxEnd(()=>rushMenu(r.w)),1),btn('Til menuen',()=>spxEnd(),1)],null,'end')}
// ===== spøgelsesløb: din bedste tur på banen =====
const GH={rec:[],play:null,k:''};const ghKey=()=>'qcGh_'+S.lv+'_'+((run&&run.w)||1);
function ghStart(boss){if(boss||S.t3)return;GH.rec=[];GH.k=ghKey();GH.play=store.get(GH.k,null)}
function ghTick(){if(S.t3||S.mode!=='play')return;const i=Math.floor(S.el*15);if(GH.rec.length<=i&&GH.rec.length<9000){const p=S.p;while(GH.rec.length<=i)GH.rec.push([Math.round(p.x),Math.round(p.y),p.f,p.on&&Math.abs(p.vx)>15?1:0])}}
function ghSave(){if(!GH.k||!GH.rec.length||S.t3)return;const t=Math.round(S.el*1000),b=store.get(GH.k,null);if(!b||t<b.t){if(b&&GH.play)achGet('ghost');store.set(GH.k,{t,d:GH.rec})}}
function ghDraw(){const G0=GH.play;if(!G0||S.t3||!G0.d)return;const i=Math.min(G0.d.length-1,Math.floor(S.el*15));if(i<0)return;const[x,y,f,m]=G0.d[i];g.globalAlpha=.32;ndt(x,y-(S.auto?9:0),1.05,f,{mv:!!m,run:T*14,qc:1,still:!m});g.globalAlpha=.7;txt('Rekord',x,y-74,10,'#fff',INK);g.globalAlpha=1}
// ===== sæsoner og events (kører af sig selv efter datoen) =====
const SEA=(()=>{const qs=/[?&]sea=(\w+)/.exec(location.search),d=cphDay(),y=+d.slice(0,4),md=d.slice(5),ad=(s,n)=>new Date(Date.parse(s+'T12:00Z')+n*864e5).toISOString().slice(0,10);
 const easter=Y=>{const a=Y%19,b=Math.floor(Y/100),c=Y%100;const h=(19*a+b-Math.floor(b/4)-Math.floor((8*b+13)/25)+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*(b%4)+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),mo=Math.floor((h+l-7*m+114)/31),dy=(h+l-7*m+114)%31+1;return Y+'-'+String(mo).padStart(2,'0')+'-'+String(dy).padStart(2,'0')},E=easter(y);
 const L=[
  {id:'jul',n:'Juleevent',end:'6. januar',fx:'snow',on:md>='12-01'||md<='01-06',st:'xmaslv',p:'Rensdyrgevir og Snefnug-sporet',lt:['#ff4a4a','#ffd23d','#3fd07a','#4a9dff'],dc:['#2f7a3f','#3f9a4c','#e5484d'],bg:'#c8302f',ic:'❄'},
  {id:'fast',n:'Fastelavn',end:'fastelavnsmandag',fx:'confetti',on:d>=ad(E,-59)&&d<=ad(E,-48),st:'evfast',p:'Narrehatten',lt:['#e5484d','#ffd23d','#3f7fd6','#2fa866','#b46cf0'],bg:'#7a3fb0',ic:'🎭'},
  {id:'paas',n:'Påske-event',end:'2. påskedag',fx:'petals',on:d>=ad(E,-10)&&d<=ad(E,1),st:'evpaas',p:'Kaninørerne',lt:['#ffe27a','#ffb3d1','#b9e6a8','#a8d4ff'],dc:['#6aa84f','#8cc56b','#ffd23d'],bg:'#e0a51a',ic:'🐣'},
  {id:'somm',n:'Sommer-event',end:'31. juli',fx:'sun',on:md>='06-15'&&md<='07-31',st:'evsomm',p:'Solhatten',lt:['#c8102e','#ffffff'],dc:['#4f8f3a','#6aa84f','#ff8ad0'],bg:'#2b8fd6',ic:'☀'},
  {id:'hall',n:'Halloween',end:'2. november',fx:'leaves',on:md>='10-18'&&md<='11-02',st:'evhall',p:'Græskarhovedet',lt:['#ff8a2c','#b46cf0','#7cff6a'],bg:'#3a1d4a',ic:'🎃'}];
 return qs?(L.find(s=>s.id===qs[1])||null):(L.find(s=>s.on)||null)})(),XMAS=!!SEA&&SEA.id==='jul';

// ===== månedens affixes (niveau 2 og op) =====
const AFX=[['tid','Travlhed','15 % mindre tid på hver bane.'],['sprint','Sprintere','Afvigelserne løber 25 % hurtigere.'],['panser','Pansrede bosser','Bosserne har 15 % mere liv.'],['raseri','Raseri','Bosserne bliver 25 % hurtigere under 35 % liv.'],['morke','Mørklagt','Du kan kun se tæt omkring dig.'],['kast','Hurtige udfordringer','Udfordringerne flyver 20 % hurtigere.'],['skrob','Skrøbelig','Du starter hver bane med ét hjerte mindre.'],['tor','Tørke','Der er ingen trylledrikke på banerne.'],['ekko','Genopstandelse','Hver fjerde afvigelse rejser sig igen efter 3 sekunder.'],['lav','Lavt vandtryk','Dine skud gør 15 % mindre skade på bosser.'],['bolge','Store bølger','Bossernes trykbølger kører 25 % hurtigere.'],['kort','Kort pusterum','Du er kun usårlig i kort tid, når du bliver ramt.'],['flok','Flokdyr','Afvigelserne kommer i par.'],['tung','Tunge støvler','Du løber 10 % langsommere.'],['kaffe','Kaffepause','Bosserne får 12 % liv igen, når de når halvt liv.']];
const afxCyc=c=>{const L=AFX.slice();let h=dayHash('afx-cyklus-'+c);for(let i=L.length-1;i>0;i--){h=Math.imul(h^(h>>>15),2246822507)>>>0;h=Math.imul(h^(h>>>13),3266489909)>>>0;const j=h%(i+1);[L[i],L[j]]=[L[j],L[i]]}return L},AFXM=(()=>{const q=/[?&]afx=([\w,]+)/.exec(location.search);if(q)return q[1].split(',').map(k=>AFX.find(a=>a[0]===k)).filter(Boolean);const d=cphDay(),idx=(+d.slice(0,4))*12+(+d.slice(5,7))-1,cyc=Math.floor(idx/5),pos=idx%5,L=afxCyc(cyc);{const prev=afxCyc(cyc-1).slice(12);for(let i=0;i<3;i++)if(prev.includes(L[i])){const j=[3,4,5,6,7,8,9,10,11].find(k=>!prev.includes(L[k]));[L[i],L[j]]=[L[j],L[i]]}}return L.slice(pos*3,pos*3+3)})();
const afxOn=()=>run&&(run.w||1)>=2&&run.spx!=='daily'&&run.spx!=='weekly'&&run.spx!=='wb'&&run.rp==null;
const AF=k=>afxOn()&&AFXM.some(a=>a[0]===k);
const afxLine=()=>'Månedens affixes (niv. 2+): '+AFXM.map(a=>a[1]).join(' · ');
function afxApply(boss){if(!afxOn())return;if(AF('flok')&&!boss){const c=[];S.bugs.forEach((b,i)=>{if(i%2===0&&!b.fly)c.push({...b,x:b.x+46})});S.bugs.push(...c)}if(AF('tid'))S.left=Math.round(S.left*.85);if(AF('sprint'))for(const b of S.bugs)b.v*=1.25;if(AF('skrob')&&!boss)S.life=Math.max(1,S.max-1);if(AF('tor'))S.pots=[]}
function afxDark(px,py){if(!AF('morke')||!S.p||S.mode!=='play'||calm)return;const r=g.createRadialGradient(px,py,Math.min(cssW,cssH)*.16,px,py,Math.min(cssW,cssH)*.55);r.addColorStop(0,'rgba(8,6,14,0)');r.addColorStop(1,'rgba(8,6,14,.86)');g.fillStyle=r;g.fillRect(0,0,cssW,cssH)}
function snowFx(){if(!SEA||calm)return;const dpr=cv.width/cssW,f=SEA.fx;g.setTransform(dpr,0,0,dpr,0,0);
 for(let i=0;i<(f==='sun'?26:44);i++){const sp=f==='sun'?-10-(i*13)%14:18+(i*37)%30,x=((i*97.3+Math.sin(T*.7+i)*18)%cssW+cssW)%cssW,y=f==='sun'?cssH-((i*53-T*sp)%(cssH+20)+cssH+20)%(cssH+20):((i*53+T*sp)%(cssH+20))-10;
  if(f==='snow'){g.fillStyle='#ffffffcc';g.beginPath();g.arc(x,y,1+(i%3)*.7,0,7);g.fill()}
  else if(f==='confetti'){g.save();g.translate(x,y);g.rotate(T*3+i);g.fillStyle=SEA.lt[i%SEA.lt.length];g.fillRect(-3,-1.5,6,3);g.restore()}
  else if(f==='petals'){g.save();g.translate(x,y);g.rotate(Math.sin(T+i)*1.2);g.fillStyle=['#ffd1e6','#fff1a8','#e6f7d6'][i%3];g.beginPath();g.ellipse(0,0,3.6,2,0,0,7);g.fill();g.restore()}
  else if(f==='leaves'){g.save();g.translate(x,y);g.rotate(T*1.5+i);g.fillStyle=['#e0752a','#c4501c','#e8a33a','#8a4a1c'][i%4];g.beginPath();g.ellipse(0,0,4.6,2.4,0,0,7);g.fill();g.restore()}
  else{g.globalAlpha=.35+.35*Math.sin(T*2+i);g.fillStyle='#fff3a0';g.beginPath();g.arc(x,y,1.4+(i%3)*.6,0,7);g.fill();g.globalAlpha=1}}
 if(f==='leaves')for(let k=0;k<3;k++){const u=((T*.07+k*.33)%1),x=u*(cssW+80)-40,y=cssH*.18+k*24+Math.sin(T*3+k)*10,w=Math.sin(T*16+k)*5;g.fillStyle='#1a0f22';g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x-6,y-4-w,x-13,y-1);g.quadraticCurveTo(x-7,y+1,x,y+3);g.quadraticCurveTo(x+7,y+1,x+13,y-1);g.quadraticCurveTo(x+6,y-4-w,x,y);g.fill()}}
function xmasLights(x0,x1,y){if(!SEA)return;const C=SEA.lt,wave=x=>y+Math.sin((x-x0)/90*Math.PI)*10;g.strokeStyle='#1d3a24';g.lineWidth=2;g.beginPath();for(let x=x0;x<=x1;x+=6)g.lineTo(x,wave(x));g.stroke();let k=0;
 for(let x=x0+15;x<x1;x+=30,k++){const yy=wave(x)+2,c=C[k%C.length];
  if(SEA.id==='jul'||SEA.id==='hall'){const on=calm||Math.floor(T*2+k)%3;el(x,yy+4,4,5.5,INK);el(x,yy+4,3,4.5,on?c:'#555')}
  else if(SEA.id==='paas'){el(x,yy+6,4.6,6,INK);el(x,yy+6,3.6,5,c);limb(1.2,'#fff',x-3,yy+6,x+3,yy+6)}
  else{poly(INK,x-9,yy,x+9,yy,x,yy+15);poly(c,x-7,yy+1,x+7,yy+1,x,yy+12.5);if(SEA.id==='somm'&&c!=='#ffffff'){limb(1.6,'#fff',x,yy+1,x,yy+11);limb(1.6,'#fff',x-4.5,yy+4,x+4.5,yy+4)}}}}
function doorDeco(){if(!SEA)return;const wx=646,wy=-104;
 if(SEA.dc){const D=SEA.dc;for(let k=0;k<16;k++){const a=k/16*Math.PI*2;el(wx+Math.cos(a)*15,wy+Math.sin(a)*15,6.5,5,INK)}for(let k=0;k<16;k++){const a=k/16*Math.PI*2;el(wx+Math.cos(a)*15,wy+Math.sin(a)*15,5.4,4,k%2?D[0]:D[1])}
  for(let k=0;k<6;k++){const a=k/6*Math.PI*2+.3;if(SEA.id==='paas'){el(wx+Math.cos(a)*15,wy+Math.sin(a)*15,3.4,4.4,INK);el(wx+Math.cos(a)*15,wy+Math.sin(a)*15,2.5,3.5,SEA.lt[k%4])}else el(wx+Math.cos(a)*15,wy+Math.sin(a)*15,2.4,2.4,D[2])}
  if(SEA.id==='jul'){poly(INK,wx-8,wy+12,wx,wy+17,wx+8,wy+12,wx+6,wy+22,wx,wy+18,wx-6,wy+22);poly('#c8302f',wx-6,wy+13,wx,wy+16,wx+6,wy+13,wx+4,wy+20,wx,wy+17,wx-4,wy+20)}}
 if(SEA.id==='hall'){const x=712,y=-2;el(x,y-12,15,12.5,INK);el(x,y-12,13,10.5,'#ff8a2c');limb(1.4,'#c4651c',x-5,y-21,x-5,y-3);limb(1.4,'#c4651c',x+5,y-21,x+5,y-3);rr(x-1.5,y-28,3,6,1,'#4f6a2a');const f=calm?1:.7+.3*Math.sin(T*9);poly('#ffe27a',x-8,y-15,x-3,y-15,x-5.5,y-19);poly('#ffe27a',x+3,y-15,x+8,y-15,x+5.5,y-19);g.globalAlpha=f;poly('#ffe27a',x-7,y-9,x+7,y-9,x+4,y-5,x,y-8,x-4,y-5);g.globalAlpha=1}
 if(SEA.id==='fast'){const x=712,y=-2;rr(x-13,y-30,26,30,6,INK);rr(x-11,y-28,22,26,5,'#a86a35');for(const yy of[-24,-9])rr(x-12,y+yy,24,3,1,'#5a3a1c');el(x,y-17,5,5,INK);el(x,y-17,3.8,3.8,'#2a2a2a');poly(INK,x-4,y-21,x-2,y-25,x,y-21);poly(INK,x+4,y-21,x+2,y-25,x,y-21)}}
// ===== ugens udfordring (skifter hver onsdag) =====
const WMOD=[['Én chance','Du har kun ét hjerte.',S0=>{S0.max=1;S0.life=1}],['Tidspres','Du har kun 65 % af tiden.',S0=>{S0.left=Math.round(S0.left*.65)}],['Turbo-afvigelser','Afvigelserne løber 60 % hurtigere.',S0=>{for(const b of S0.bugs)b.v*=1.6}],['Glasskår','Du har tre hjerter.',S0=>{S0.max=3;S0.life=3}]];
function wkInfo(){const d=cphDay(),dw=new Date(d+'T12:00Z').getUTCDay(),off=(dw-3+7)%7,st=new Date(Date.parse(d+'T12:00Z')-off*864e5).toISOString().slice(0,10),en=new Date(Date.parse(st+'T12:00Z')+7*864e5).toISOString().slice(0,10),h=dayHash('uge'+st),P=POOL();return{st,en,lv:P[h%P.length],w:2+((h>>>4)%3),m:(h>>>9)%WMOD.length}}
function weeklyMenu(){const W0=wkInfo(),d=LV[W0.lv],M=WMOD[W0.m],best=store.get('qcWeek',{}),mine=best.st===W0.st?best.t:0,box=mk('div','');
 box.append(mk('p','st',(SEA?SEA.ic+' ':'')+M[0]+': '+M[1]+' '+(AUTO(d.kind)?d.n:d.boss+' i '+d.n)+' · niveau '+W0.w+'. Prøv så mange gange du vil. Din bedste tid tæller. Skifter onsdag.'));
 if(mine)box.append(mk('p','st','Din bedste tid i denne uge: '+lvT(mine)+'.'));const p=mk('p','','Henter ugens liste …');box.append(p);
 show('Ugens udfordring · '+M[0],'',[btn('Start',()=>{spxStart('weekly',Array(18).fill(W0.lv),W0.w,{wk:W0.st,wm:W0.m});fresh(7)}),btn('Tilbage',chalMenu,1)],box,'menu');
 if(!ONLINE()){p.textContent='Listen virker kun på spillets rigtige adresse.';return}
 sbReq('weekly_scores?select=name,t,pts&wk=eq.'+W0.st+'&ver=gte.'+SBV+'&order=t.asc,created_at.asc&limit=60').then(a=>{if(!p.isConnected)return;const seen={},r=a.filter(x=>!seen[x.name]&&(seen[x.name]=1)).slice(0,10),ol=mk('ol');ol.id='lb';r.forEach((x,i)=>{const li=mk('li',x.name===store.get('ndtName','')?'me':'');li.append(mk('b','',i+1),mk('span','',x.name),mk('b','',lvT(x.t)),mk('span','wv',x.pts+' p'),mk('span','wv',''));ol.append(li)});p.replaceWith(r.length?ol:mk('p','','Ingen har klaret ugens udfordring endnu. Bliv den første!'))}).catch(()=>{if(p.isConnected)p.textContent='Kunne ikke hente listen. Prøv igen senere.'})}
function weeklyDone(won){const r=run,pts=won?lvPts():0,t=Math.max(1000,Math.round(S.el*1000)),b=store.get('qcWeek',{});let msg='';
 if(won){const first=b.st!==r.wk,better=first||!b.t||t<b.t;if(first){SHOP.bank+=5;achStat('weekly');const j=stok(3);saveShop();msg=' Første gang i denne uge: +5 TE'+(j?' og +3 julestokke':'')+'.'}else if(better)msg=' Ny personlig rekord i denne uge!';if(better)store.set('qcWeek',{st:r.wk,t});if(ONLINE())sbReq('weekly_scores',{method:'POST',headers:{Prefer:'return=minimal'},body:JSON.stringify({wk:r.wk,name:String(store.get('ndtName','')||'QC').slice(0,12),lv:S.lv,w:r.w,t,pts,ver:SBV})}).catch(()=>{})}
 show(won?'Ugens udfordring klaret!':'Ugens udfordring gik ikke',won?'Tid: '+lvT(t)+' · '+pts+' point.'+msg:'Prøv igen. Din bedste tid tæller.',[btn('Prøv igen',()=>{spxStart('weekly',r.order,r.w,{wk:r.wk,wm:r.wm});fresh(7)}),btn('Ugens liste',()=>spxEnd(weeklyMenu),1),btn('Til menuen',()=>spxEnd(),1)],null,'end')}
// ===== udfordringstavle (ny) og nedtælling til udrustning =====
const ARMOR_AT=Date.parse('2026-12-25T11:00:00Z'),armorLeft=()=>ARMOR_AT-Date.now();
function chalBoard(){const x=162,y=-306,w=196,h=84,D0=dailyInfo(),W0=wkInfo(),nd=store.get('qcDaily',{}).d!==D0.d,nw=store.get('qcWeek',{}).st!==W0.st,nb=store.get('qcWbTry','')!==W0.st,bg=SEA?SEA.bg:'#1d3f6e',hv=S.hov==='chal',pul=calm?1:.5+.5*Math.sin(T*3);
 limb(2,'#0b1416',x+36,y-30,x+36,y);limb(2,'#0b1416',x+w-36,y-30,x+w-36,y);g.save();if(hv&&!calm){g.translate(x+w/2,y+h/2);g.scale(1.04,1.04);g.translate(-x-w/2,-y-h/2)}
 g.globalAlpha=.25*pul;rr(x-10,y-10,w+20,h+20,18,SUN);g.globalAlpha=1;
 rr(x-4,y-4,w+8,h+8,13,INK);rr(x,y,w,h,10,bg);rr(x+4,y+24,w-8,h-28,7,'#0b1416aa');
 for(let k=0;k<16;k++){const t=k/15,on=calm||Math.floor(T*4+k)%2;el(x+8+t*(w-16),y+3,2.4,2.4,on?SUN:'#6b5a20');el(x+8+t*(w-16),y+h-3,2.4,2.4,on?SUN:'#6b5a20')}
 txt((SEA?SEA.ic+' ':'')+'UDFORDRINGER',x+w/2,y+14,14,SUN,INK);
 const T4=[['I DAG',nd,'cal'],['UGEN',nw,'wk'],['RUSH',0,'sw'],['BOSS',nb,'sk']],tw=(w-20)/4;
 T4.forEach(([n,dot,ic],i)=>{const cx=x+10+tw*i+tw/2,cy=y+44;rr(cx-tw/2+2,y+28,tw-4,h-36,6,'#ffffff14');
  if(ic==='cal'){rr(cx-10,cy-11,20,18,3,INK);rr(cx-8.5,cy-7,17,12.5,2,'#fff6ea');rr(cx-8.5,cy-9.5,17,4,1,'#e5484d');txt(String(+D0.d.slice(8)),cx,cy-.5,9,INK)}
  if(ic==='wk'){rr(cx-10,cy-11,20,18,3,INK);rr(cx-8.5,cy-7,17,12.5,2,'#fff6ea');rr(cx-8.5,cy-9.5,17,4,1,'#3f7fd6');txt('7',cx,cy-.5,10,INK)}
  if(ic==='sw'){for(const sd of[-1,1]){limb(4,INK,cx-sd*9,cy+8,cx+sd*9,cy-10);limb(2.4,'#dfe6ea',cx-sd*8,cy+7,cx+sd*8,cy-9);limb(3,'#a8743f',cx-sd*9,cy+8,cx-sd*6,cy+5)}}
  if(ic==='sk'){el(cx,cy-3,10,9,INK);el(cx,cy-3,8.6,7.6,'#b46cf0');el(cx-3,cy-4,2.2,2.4,INK);el(cx+3,cy-4,2.2,2.4,INK);rr(cx-5,cy+3,10,4,1,INK);rr(cx-4,cy+3.6,8,2.6,1,'#e9d6ff')}
  txt(n,cx,y+h-12,9,'#fff6ea');
  if(dot){const u=calm?1:1+.12*Math.sin(T*6+i);el(cx+tw/2-7,y+31,4.6*u,4.6*u,INK);el(cx+tw/2-7,y+31,3.4*u,3.4*u,'#e5484d')}});
 g.restore()}
// ===== udrustning (låses op fredag 25/12 kl. 12) =====
const ARM=()=>Date.now()>=ARMOR_AT||/[?&]arm=1/.test(location.search);
const ASL=[['hjelm','Hjelm'],['skul','Skulderpuder'],['bryst','Brystplade'],['ben','Benskinner'],['stov','Støvler'],['vaab','1-hånds våben'],['skjo','Skjold'],['stav','2-hånds stav']];
const RAR=[['Almindelig','#b8c0c9'],['Sjælden','#3f8fe0'],['Episk','#b46cf0'],['Unik','#ffd23d']];
const ACAP={skade:25,blok:20,fart:10,hop:8,pust:.5,tid:15,liv:1.5};
const ASTN={skade:v=>'+'+v+' % skade',blok:v=>v+' % chance for at blokere',fart:v=>'+'+v+' % løbefart',hop:v=>'+'+v+' % hop',pust:v=>'+'+v+' s usårlig efter et slag',tid:v=>'+'+v+' s på banen',liv:v=>'+'+v+' hjerte',zci:()=>'Du bliver aldrig forvirret',vest:()=>'Du mister kun et halvt hjerte pr. slag',mod:()=>'Ingen tårer, og Lasses tøj gør dig ikke langsom'};
const M6=(a,b,c,d,e,f)=>[a,b,c,d,e,f];
const AIT={
 h1:['hjelm','Sikkerhedshjelm',0,{tid:4},M6(4,3,3,0,0,0),1],h2:['hjelm','Pandelampehjelm',1,{tid:6},M6(6,6,5,4,0,0),1],h3:['hjelm','Kevlarhjelm',2,{tid:8,pust:.1},M6(9,9,9,6,6,6),2],zci:['hjelm','ZCI-hjelm',3,{zci:1},M6(20,20,20,0,0,0),1],
 s1:['skul','Laminatpuder',0,{pust:.15},M6(3,4,3,0,0,0),1],s2:['skul','Kulfiberpuder',1,{pust:.25},M6(5,6,6,0,4,0),1],s3:['skul','Vingepuder',2,{pust:.35,skade:3},M6(9,9,9,6,6,6),2],mod:['skul','Modige skulderpuder',3,{mod:1},M6(0,0,0,20,20,20),1],
 b1:['bryst','Arbejdsjakke',0,{liv:.5},M6(4,4,4,0,0,0),1],b2:['bryst','Glasfibervest',1,{liv:.5,pust:.1},M6(6,6,6,0,0,5),1],b3:['bryst','Rotorbrystplade',2,{liv:1},M6(10,10,10,7,7,7),2],vest:['bryst','Sikkerhedsvest',3,{vest:1},M6(15,15,15,15,15,15),1],
 l1:['ben','Arbejdsbukser',0,{fart:3},M6(3,3,4,0,0,0),1],l2:['ben','Knæbeskyttere',1,{fart:5},M6(5,5,6,4,0,0),1],l3:['ben','Turbinebukser',2,{fart:7},M6(9,9,9,6,6,6),2],
 f1:['stov','Sikkerhedssko',0,{hop:3},M6(3,4,3,0,0,0),1],f2:['stov','Springstøvler',1,{hop:5},M6(5,6,5,0,4,0),1],f3:['stov','Fjederstøvler',2,{hop:8},M6(9,9,9,6,6,6),2],
 w1:['vaab','Skruetrækker',0,{skade:5},M6(4,3,3,0,0,0),1],w2:['vaab','Momentnøgle',1,{skade:8},M6(6,5,6,0,0,4),1],w3:['vaab','Ultralydsprobe',2,{skade:12},M6(10,9,9,7,7,7),2],pen:['vaab','Jans røde kuglepen',3,{skade:10,tid:4},M6(0,0,0,0,0,0),1],
 d1:['skjo','Pladeskjold',0,{blok:8},M6(3,4,4,0,0,0),1],d2:['skjo','Vingeskjold',1,{blok:12},M6(6,6,5,4,0,0),1],d3:['skjo','Kulfiberskjold',2,{blok:18},M6(10,9,10,7,7,7),2],
 t1:['stav','Kosteskaft',0,{skade:10},M6(5,4,4,0,0,0),1],t2:['stav','UT-stav',1,{skade:16},M6(7,7,7,5,5,0),1],t3:['stav','Vingespidsstav',2,{skade:22},M6(12,12,12,8,8,8),3]};
const aOwn=k=>(SHOP.arm||[]).includes(k)||((k==='zci'||k==='vest'||k==='mod')&&SHOP.gear.includes(k))||(k==='pen'&&SHOP.ach.includes('ren'));
function aMigrate(){if(SHOP.eq)return;SHOP.arm=SHOP.arm||[];SHOP.eq={};for(const k of[SHOP.wear,SHOP.wear2])if(k&&AIT[k])SHOP.eq[AIT[k][0]]=k}
function aStats(){const t={};if(!ARM()||f6Norm())return t;aMigrate();for(const sl in SHOP.eq){const k=SHOP.eq[sl];if(!k||!AIT[k]||!aOwn(k))continue;for(const[n,v]of Object.entries(AIT[k][3]))t[n]=(t[n]||0)+v}for(const n in ACAP)if(t[n]>ACAP[n])t[n]=ACAP[n];return t}
let AST={};const AS=n=>AST[n]||0;
const WMODE=()=>{if(f6Norm())return'pistol';if(!ARM()||!SHOP.eq)return'old';const e=SHOP.eq;if(e.stav&&aOwn(e.stav))return'stav';if(e.vaab&&aOwn(e.vaab))return'melee';return'pistol'};const ELC=[['#ff7a2c','#ffd23d'],['#8fdcff','#e8f7ff'],['#ffe95a','#fffbd0']];
function aIcon(sl,r,k){if(F4.rustIkon(g,k||{skul:'s1',ben:'l1',vaab:'w1',skjo:'d1',stav:'t1'}[sl]))return;const c=RAR[r][1],dk='#2a2f35';
 if(sl==='hjelm'){g.fillStyle=INK;g.beginPath();g.arc(34,30,18,Math.PI,0);g.fill();rr(12,28,44,7,3,INK);g.fillStyle=c;g.beginPath();g.arc(34,30,15.5,Math.PI,0);g.fill();rr(14,29,40,4.5,2,c);rr(31,13,6,17,2,'#ffffff55')}
 if(sl==='skul'){for(const x of[18,50]){el(x,26,13,10,INK);el(x,26,11,8,c);rr(x-11,26,22,5,2,dk)}}
 if(sl==='bryst'){poly(INK,18,8,50,8,54,16,50,44,18,44,14,16);poly(c,20,10,48,10,51,17,48,42,20,42,17,17);limb(2,dk,34,12,34,40);limb(2,'#ffffff66',24,20,30,20)}
 if(sl==='ben'){rr(18,8,32,8,3,INK);rr(18,14,14,30,3,INK);rr(36,14,14,30,3,INK);rr(20,10,28,5,2,c);rr(20,15,10,27,2,c);rr(38,15,10,27,2,c);el(25,30,4,4,dk);el(43,30,4,4,dk)}
 if(sl==='stov'){g.fillStyle=INK;g.beginPath();g.moveTo(16,10);g.lineTo(30,10);g.lineTo(32,28);g.lineTo(52,32);g.lineTo(52,42);g.lineTo(14,42);g.closePath();g.fill();g.fillStyle=c;g.beginPath();g.moveTo(18,12);g.lineTo(28,12);g.lineTo(30,30);g.lineTo(50,34);g.lineTo(50,38);g.lineTo(16,38);g.closePath();g.fill();rr(16,38,34,3,1,dk)}
 if(sl==='vaab'){limb(7,INK,16,40,46,12);limb(4.5,c,16,40,46,12);rr(12,34,12,10,3,INK);rr(13.5,35.5,9,7,2,dk);el(47,11,5,5,INK);el(47,11,3.4,3.4,c)}
 if(sl==='skjo'){g.fillStyle=INK;g.beginPath();g.moveTo(34,6);g.quadraticCurveTo(52,8,54,12);g.quadraticCurveTo(54,34,34,46);g.quadraticCurveTo(14,34,14,12);g.quadraticCurveTo(16,8,34,6);g.fill();g.fillStyle=c;g.beginPath();g.moveTo(34,9);g.quadraticCurveTo(49,11,51,14);g.quadraticCurveTo(50,32,34,42);g.quadraticCurveTo(18,32,17,14);g.quadraticCurveTo(19,11,34,9);g.fill();limb(2,'#ffffff77',34,12,34,38)}
 if(sl==='stav'){limb(5,INK,14,44,52,6);limb(3,'#a8743f',14,44,52,6);el(52,6,6,6,INK);el(52,6,4.4,4.4,c);g.globalAlpha=.4;el(52,6,9,9,c);g.globalAlpha=1}}
function armory(sel){wake();aMigrate();if(!ARM())return rack();const m=SHOP.mat,eq=SHOP.eq,box=mk('div','bench');AST=f5Plus(aStats());
 const sum=mk('p','asum','Samlet: '+(Object.keys(AST).length?Object.entries(AST).map(([n,v])=>ASTN[n](Math.round(v*100)/100)+(ACAP[n]&&v>=ACAP[n]?' (maks)':'')).join(' · '):'ingen bonusser endnu')+'.');const w=mk('div','cards wide');box.append(sum);
 for(const[sl,sn]of ASL){if(sel&&sl!==sel)continue;const items=Object.entries(AIT).filter(([k,v])=>v[0]===sl&&(v[2]<3||aOwn(k)||k!=='pen'));
  if(!sel){const k=eq[sl],it=k&&AIT[k],blocked=(sl==='skjo'&&eq.stav)||(sl==='vaab'&&eq.stav)||(sl==='stav'&&(eq.vaab||eq.skjo)),e=mk('div','card'+(it?' sel':''));e.append(icon(68,48,()=>{aIcon(sl,it?it[2]:0,k);F4.rustMærke(g,k)}),mk('strong','',sn),mk('span','',it?it[1]:(blocked?'Optaget af '+(sl==='stav'?'våben/skjold':'staven'):'Tom')),mk('span','nt',it?Object.entries(it[3]).map(([n,v])=>ASTN[n](v)).join(', '):''));const b=mk('button','buy','Vælg');b.onclick=()=>armory(sl);e.append(b);w.append(e);continue}
  for(const[k,it]of items){const own=aOwn(k),on=eq[sl]===k,nv=lvMax+1>=it[5],ok=nv&&F5.del>=(it[6]||0)&&it[4].every((n,i)=>m[i]>=n),e=mk('div','card'+(on?' sel':'')+(own?'':' lock')),cost=mk('div','cost');
   const nm=mk('strong','',it[1]);nm.style.color=it[2]?RAR[it[2]][1]:'';if(it[2]===3)nm.style.color='#c98f12';
   if(!own){if(!nv)cost.append(mk('span','','Kræver niveau '+it[5]));else it[4].forEach((n,i)=>{if(!n)return;const q=mk('span',m[i]>=n?'ok':'');q.textContent=MATN()[i]+' '+Math.min(m[i],n)+'/'+n;cost.append(q)});if(nv&&it[6])cost.append(mk('span',F5.del>=it[6]?'ok':'','Bossdele '+Math.min(F5.del,it[6])+'/'+it[6]))}
   const b=mk('button','buy',on?'Tag af':own?'Tag på':it[2]===3&&k==='pen'?'Slå Jan uden opgraderinger':'Byg');b.disabled=!own&&(!ok||k==='pen');
   b.onclick=()=>{wake();if(!own){if(!ok)return;it[4].forEach((n,i)=>m[i]-=n);F5.del-=it[6]||0;f5Gem();SHOP.arm.push(k);achGet('bygget');[523,784,1046].forEach((f,i)=>setTimeout(()=>snd(f,f*1.2,.12,'triangle',.08),i*80))}
    if(on)delete eq[sl];else{eq[sl]=k;if(sl==='stav'){delete eq.vaab;delete eq.skjo}if(sl==='vaab'||sl==='skjo')delete eq.stav}snd(600,1000,.12,'triangle',.08);saveShop();armory(sl)};
   b.classList.add('abuy');e.append(icon(68,48,()=>{aIcon(sl,it[2],k);F4.rustMærke(g,k)}),nm,mk('span','',RAR[it[2]][0]),b,cost,mk('span','nt',Object.entries(it[3]).map(([n,v])=>ASTN[n](v)).join(', ')));w.append(e)}}
 {const v=invRow(),e=mk('span','');e.append(icon(26,24,()=>bdIkon(13,12,.9)),mk('b','',F5.del));e.title='Bossdele';v.append(e);box.append(v,w)}
 if(sel)box.classList.add('asel');show(sel?ASL.find(a=>a[0]===sel)[1]:'Udrustning','',sel?[btn('Tilbage',()=>armory())]:[],box,'menu');sel?topBack(()=>armory(),'Udrustning'):topBack()}

function armorBanner(){const ms=armorLeft();if(ms<=0)return;const d=Math.floor(ms/864e5),h=Math.floor(ms/36e5)%24,m=Math.floor(ms/6e4)%60,s=Math.floor(ms/1e3)%60,x=96,y=-208,u=calm?0:Math.sin(T*2)*.03;
 g.save();g.translate(x,y);g.rotate(-.06+u);rr(-64,-17,128,34,9,INK);rr(-61,-14,122,28,7,'#c4161c');rr(-61,-14,122,8,4,'#e5484d');txt('NY UDRUSTNING',0,-6,9.5,'#fff6ea');txt((d?d+'d ':'')+String(h).padStart(2,'0')+':'+String(m).padStart(2,'0')+':'+String(s).padStart(2,'0'),0,6,12,SUN,INK);g.restore()}

const D0=i=>LV[i];
run=newRun();
// ---- lyd
let ac;const snd=(f,f2,d,type='square',v=.06)=>{if(muted||!ac)return;const o=ac.createOscillator(),a=ac.createGain(),t=ac.currentTime;o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f2,t+d);a.gain.setValueAtTime(v,t);a.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(a).connect(ac.destination);o.start();o.stop(t+d)};
const wake=()=>{try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume().catch(()=>{})}catch(e){}};
const pop=(x,y,s,c=PAPER)=>S.pops.push({x,y,s,c,t:0}),burst=(x,y,c,n=10)=>{for(let i=0;i<n;i++)S.bits.push({x,y,vx:rnd(-150,150),vy:rnd(-230,-30),c,t:0,r:rnd(2,5)})};
const inGround=x=>S.L.ground.some(s=>x>s[0]&&x<s[1]),onZ=(x,m=0)=>S.L.z.some(z=>x>z[0]-m&&x<z[0]+z[1]+m);
function freshMeat(){S.fmT=1.6;S.shake=.9;snd(230,60,.7,'sawtooth',.15);setTimeout(()=>snd(170,45,.7,'sawtooth',.15),220);setTimeout(()=>snd(320,80,.5,'square',.11),470)}
function chaseStep(d,p,L){const B=S.bandit,w=run.w||1;B.t+=d;
 if(B.t<1.5){if(!B.yell){B.yell=1;freshMeat();setTimeout(()=>S.p===p&&pop(p.x,p.y-70,'Løb! Han jagter nye QC’ere!',SUN),900)}return}
 const D=p.x-B.x,sp=D>260?245:D<110?140:160+w*2.5;
 if(S.imm>0&&D<48&&B.stun<=0){B.stun=.8;pop(B.x,-120,'Av! Immun?!','#ff8a7a')}
 if(B.stun>0)B.stun-=d;else{B.x+=sp*d;B.run+=sp*d*.09}
 if(B.y>=0&&B.vy>=0&&!inGround(B.x+34))B.vy=-440;
 if(B.y<0||B.vy<0){B.vy+=1500*d;B.y=Math.min(0,B.y+B.vy*d);if(B.y===0)B.vy=0}
 if(D<18&&p.y-B.y>-70&&!(S.imm>0))die('caught')}
const sumList=rows=>{const ul=mk('ul');ul.id='ty';for(const[a,c]of rows){const li=mk('li');li.append(mk('span','',a),mk('b','',c));ul.append(li)}return ul};
function chaseWon(){S.mode='end';achGet('gyde');for(const k of S.bag)mats()[(QC()?3:0)+k]++;saveShop();const n=S.bag.length,mul=W().p,base=800+n*80+S.life*40+S.kills*25;run.score+=Math.round(base*mul*(TAG('QC')?1.1:1));run.st+=5;run.hid=2;run.st0=run.st;store.set('qcRun',run);[523,659,784,1046].forEach((f,i)=>setTimeout(()=>snd(f,f,.22),i*130));
 show('Du slap væk!','Banditten må finde sig en anden ny QC. Han tabte sin mappe i farten.',[btn('Til kortet',()=>map('h'))],sumList([['Slap fra Banditten',800],[n+' stk. udstyr',n*80],[fmt(S.life)+' liv tilbage',S.life*40],[S.kills+' afvigelser fundet',S.kills*25],...(mul>1?[['Niveau '+run.w,'×'+String(mul).replace('.',',')]]:[]),['Bandittens mappe','+6 TE'],['I alt',run.score]]),'end')}
function miniStep(d,p,L){
 if(S.mm&&!S.mini){if(p.x>L.A0-330){S.mm=false;const hp=Math.round(S.mmHp*W().hp);S.mini={x:L.A0-140,y:-330,vy:0,vx:0,st:'enter',t:0,f:-1,hp,max:hp,hurt:0,run:0};freshMeat();return}if(p.on&&!p.std&&p.x>S.mmx&&p.x<L.A0-260){const q=L.ground.find(z=>p.x>z[0]&&p.x<z[1]);if(q&&q[1]-q[0]>=230&&!L.z.some(z=>z[0]+z[1]>q[0]&&z[0]<q[1])){S.mm=false;const hp=Math.round(S.mmHp*W().hp);let x=cl(p.x+190,q[0]+40,q[1]-40);if(Math.abs(x-p.x)<110)x=cl(p.x-190,q[0]+40,q[1]-40);S.mini={x,y:-330,vy:0,vx:0,st:'enter',t:0,f:x<p.x?1:-1,hp,max:hp,hurt:0,run:0};freshMeat()}}return}
 const m=S.mini;if(!m)return;m.t+=d;m.hurt-=d;const go=z=>{m.st=z;m.t=0},sp=W().f,hit=()=>{const was=p.inv;hurt();if(was<=0)knock(m.x)};
 if(m.st==='enter'||m.st==='leap'){m.vy+=1500*d;m.y+=m.vy*d;m.x+=m.vx*d;if(m.y>=0){m.y=0;m.vy=m.vx=0;S.shake=.35;snd(110,40,.35,'sawtooth',.12);burst(m.x,0,'#c98a7a',10);go('idle')}}
 else if(m.st==='idle'){m.f=p.x<m.x?-1:1;const D=Math.abs(p.x-m.x);if(D>60&&inGround(m.x+m.f*40)){m.x+=m.f*70*sp*d;m.run+=d*7}if(m.t>1/sp+.15)go(D<100&&p.y>-70?'swingT':'leapT')}
 else if(m.st==='swingT'){if(m.t>.45/sp){go('swing');snd(300,90,.2,'sawtooth',.09)}}
 else if(m.st==='swing'){if(m.t<.2&&Math.abs(p.x-(m.x+m.f*40))<52&&p.y>-75)hit();if(m.t>.35)go('idle')}
 else if(m.st==='leapT'&&m.t>.35/sp){let tx=Math.min(p.x-m.f*55,L.A0-90);const q=L.ground.find(z=>tx>z[0]+30&&tx<z[1]-30)||L.ground.slice().sort((a,c)=>Math.abs((a[0]+a[1])/2-tx)-Math.abs((c[0]+c[1])/2-tx))[0];tx=cl(tx,q[0]+30,q[1]-30);m.vy=-560;m.vx=cl((tx-m.x)/.75,-440,440);m.f=m.vx<0?-1:1;go('leap')}
 if(m.st!=='enter'&&Math.abs(p.x-m.x)<26&&p.y>m.y-100&&p.y-40<m.y)hit()}
const bankLyd=v=>{snd(150,50,.09,'square',v);snd(75,32,.16,'sine',v*1.8);snd(900,300,.03,'square',v*.4)};
function ambStep(d,p){const t0=S.ambT,t=S.ambT+=d;for(const k of[0,.28])if(t0<=k&&t>k){bankLyd(.12);S.shake=Math.max(S.shake,.22)}for(const k of[1.05,1.3,1.55])if(t0<=k&&t>k){bankLyd(.2);S.shake=.45}if(t0<1.9&&t>=1.9)snd(220,90,.5,'sawtooth',.08);if(t>=2.2){S.amb=false;const L=S.L,on=x=>L.ground.some(z=>x>z[0]+30&&x<z[1]-30)&&!onZ(x,40);let x=[p.x-230,p.x+230,p.x-150,p.x+150].find(on);if(x==null)x=p.x-200;x=Math.min(x,L.A0-200);const hp=Math.round(13*W().hp);S.mini={x,y:-330,vy:0,vx:0,st:'enter',t:0,f:x<p.x?1:-1,hp,max:hp,hurt:0,run:0};freshMeat()}}
function miniDead(){achStat('amb');const m=S.mini;S.mini=null;S.mmk=1;S.shake=.5;burst(m.x,-50,'#ff6a5a',22);pop(m.x,-140,'Banditten giver op!',SUN);for(let i=0;i<5;i++)S.stars.push({x:m.x+(i-2)*26,y:-200-i*20,vy:0,bd:1});snd(600,40,1,'sawtooth',.1)}
function die(why){if(S.mode!=='play')return;achStat('deaths');if(why==='time')achGet('time');saveShop();S.why=why;S.mode='dead';S.end=0;S.p.vy=-420;snd(400,60,.8,'sawtooth',.08)}
function hurt(by){const p=S.p;if(p.inv>0||S.imm>0||S.mode!=='play')return;
 if(AS('blok')&&Math.random()*100<AS('blok')){p.inv=.6;pop(p.x,p.y-90,'Blokeret!','#8fdcff');ring(p.x,p.y-30,'#8fdcff',40);snd(1200,700,.12,'square',.05);return}if(alkSkjold())return;p.inv=(AF('kort')?1:1.6)+AS('pust');S.shake=.3;S.flash=.3;vib(70);snd(220,70,.25,'sawtooth',.08);if(run.lvs)run.lvs.hits++;run.th=(run.th||0)+1;S.life-=G('vest')?.5:1;if(G('vest'))pop(p.x,p.y-96,'Vesten tog halvdelen!','#ffb14a');
 if(by==='boss'&&D().kind==='lasse'&&!G('mod')){S.slow=3;pop(p.x,p.y-80,'Ad, en brugt sok!','#b9c4e8')}
 if(S.bag.length&&!TAG('3B')){const k=S.bag.pop();if(by==='boss'){S.eaten.push(k);S.fly.push({x:p.x,y:p.y-30,k,t:0});pop(p.x,p.y-62,D().boss+' tog din '+TYPES[k]+'!',SUN)}
  else{pop(p.x,p.y-62,'Mistede '+TYPES[k]);burst(p.x,p.y-25,'#f2545b',8)}}else pop(p.x,p.y-62,'Av!');
 if(S.life<=0&&!f5Red())die('life')}
// Luther serverer alkymistens egne flasker. De virker med det samme og rører ikke spillerens lager.
const potK=(k,d)=>d.kind==='luther'?(k==='im'?'skjold':'skade'):k;
function potion(k){if(ALKO[k]){if(!S.brew)S.brew={s:[],skade:0,skjold:0,fart:0,kast:[]};S.brew[k]=Math.max(S.brew[k],f5Sek(k)*(TAG('MAL')?1.5:1));pop(S.p.x,S.p.y-66,ALKO[k].n+'!',ALKO[k].c);ring(S.p.x,S.p.y-26,ALKO[k].c,46)}else if(k==='im'){S.imm=TAG('MAL')?6:4;S.slow=0;S.ci=0;S.cw=Math.max(S.cw,5);pop(S.p.x,S.p.y-66,'Immun!','#8fe9ff')}else{S.amm=TAG('MAL')?4.5:3;pop(S.p.x,S.p.y-66,'Turbo!',SUN)}[660,880,1100].forEach((f,i)=>setTimeout(()=>snd(f,f*1.3,.12,'triangle',.08),i*70))}
const say=(b,t)=>{b.say=t;b.sayT=2.2},prut=()=>{snd(120,55,.4,'sawtooth',.13);setTimeout(()=>snd(90,48,.22,'sawtooth',.1),170)};
const JOKES=['Træk lige i min finger!','UT? Nej, jeg er inde!','TE? Jeg drikker kaffe!','Vingen? Den er blæst!','F90? Jeg er kun F45!','Det var stolen!','Jeg har luft i laminatet!'];
const YELL=['EVALUER SELV!','ENDNU en fejl?!','STEP Y!','EVALUER SELV!','STEP Y!','IGEN?!','Spørg ikke MIG!','Jeg er SKUFFET!','HVAD nu?!','Dumt spørgsmål!'],SIGH=['Skuffende …','Øv …','Suk …','Er det alt?','Nå, okay …'];
const SNAKP=['Sikkerhed først, ven!','Flot performance!','Hvordan går det med output?','Kvalitet betaler sig!','Husk brillerne!','Er du okay? Drik noget vand!','Godt set! Skriv det ned!'],BANDE=['FOR SATAN!','SKÅL, FOR FANDEN!','KRAFTEDEME!','SGU DA!','HVAD FANDEN!','SÅ SKRID DOG!','FOR HELVEDE!'];
const RUDE=['Klaptorsk!','Grædepose!','Sovetryne!','Kan du læse?','Er det en hat?','Din klovn!','Tag en lur!','Ringer mor?'],BW=b=>b.st==='car'?54:b.w,BH=b=>b.st==='spin'?46:b.st==='car'?48:b.h;
const knock=x=>{const p=S.p;p.vx=(p.x<x?-1:1)*230;p.vy=-260;p.kb=.22;p.hold=false};
const dust=(x,y,n,v=1)=>{S.dust=S.dust||[];for(let i=0;i<n;i++)S.dust.push({x:x+rnd(-8,8),y:y-rnd(0,4),vx:rnd(-50,50)*v,t:rnd(0,.08),r:rnd(4,7)})},ring=(x,y,c,r=26)=>{(S.rings=S.rings||[]).push({x,y,c,r,t:0})};
function dustDraw(){for(const o of S.dust||[]){const u=o.t/.45;g.globalAlpha=(1-u)*.55;el(o.x,o.y,o.r*(1+u*1.4),o.r*(.7+u),'#e9e2d0')}for(const o of S.rings||[]){const u=o.t/.35;g.globalAlpha=1-u;g.strokeStyle=o.c;g.lineWidth=4*(1-u)+1;g.beginPath();g.ellipse(o.x,o.y,o.r*(.3+u),o.r*(.3+u)*.9,0,0,7);g.stroke()}g.globalAlpha=1}
function kill(u){u.dead=true;if(AF('ekko')&&!u.rv&&Math.random()<.25)u.rv=3;S.kills++;achStat('kills');burst(u.x,u.y-14,'#7fd1c7',12);ring(u.x,u.y-14,'#ffffff',30);S.shake=Math.max(S.shake,.08);vib(15);pop(u.x,u.y-34,u.n+' fundet!');snd(400,150,.14)}
function step(d){
 T+=d;if(S.mode==='buzz'){bzStep(d);return}if(S.bz)return;if(S.mode==='menu')return;if(S.mode==='map'){mapTick(d);return}if(S.cd3>0&&S.mode==='play'){const a=Math.ceil(S.cd3);S.cd3-=d;const b2=Math.ceil(S.cd3);if(b2!==a||S.cd3===3-d){if(b2>0)snd(520,520,.12,'square',.07);else{snd(880,1320,.25,'square',.08);S.go=.6}}if(S.cd3<=0){S.cd3=0;S.go=.6}return}if(S.go>0)S.go-=d;if(S.vs&&S.mode==='play'){S.vs.t+=d;if(S.vs.t>=S.vs.len)S.vs=null;return}S.t+=S.mode==='play'?d:0;S.shake=Math.max(0,S.shake-d);S.fmT=(S.fmT||0)-d;S.tip-=d;
 const p=S.p,b=S.boss,L=S.L;S.clock=(S.clock||0)+d;
 if(AF('ekko'))for(const u of S.bugs)if(u.dead&&u.rv>0){u.rv-=d;if(u.rv<=0){u.dead=false;u.rv=-1;burst(u.x,u.y-14,'#b46cf0',10);ring(u.x,u.y-14,'#b46cf0',30)}}S.dust=(S.dust||[]).filter(o=>(o.t+=d)<.45);for(const o of S.dust){o.x+=o.vx*d;o.vx*=.9;o.y-=14*d}S.rings=(S.rings||[]).filter(o=>(o.t+=d)<.35);for(const o of S.toasts||[])o.t+=d;if(p){p.sq=Math.max(0,(p.sq||0)-d);p.js=Math.max(0,(p.js||0)-d)}S.flash=Math.max(0,(S.flash||0)-d);if(p)p.sw=Math.max(0,(p.sw||0)-d);
 for(const k of['bits','pops','fly'])S[k]=S[k].filter(o=>(o.t+=d)<({bits:.8,pops:1.3,fly:.45})[k]);
 for(const o of S.bits){o.x+=o.vx*d;o.y+=o.vy*d;o.vy+=700*d}
 if(S.mode==='dead'){S.end+=d;p.vy+=1300*d;p.y+=p.vy*d;if(S.end>1.5)lost();return}
 if(S.mode==='play'){ghTick();S.left-=d;S.el+=d;S.imm-=d;S.amm-=d;S.slow-=d;alkStep(d);if(S.left<=0){S.left=0;die('time');return}if(S.left<10&&Math.ceil(S.left)!==Math.ceil(S.left+d))snd(880,880,.06)}
 if(S.t3){t3Step(d,p);return}
 if(S.mode==='won'){S.end+=d;if(b)b.t+=d;p.vx=0;p.vy+=1500*d;p.y+=p.vy*d;if(p.y>=0){p.y=0;p.vy=-260}
  if(S.eaten.length&&S.end>.5&&Math.floor(S.end*6)!==Math.floor((S.end-d)*6)){const k=S.eaten.pop();S.bag.push(k);pop((b||p).x+rnd(-60,60),rnd(-150,-90),TYPES[k]+' reddet!',SUN);burst((b||p).x,-60,SUN,6);snd(500,1000,.12)}
  if(S.end>2.8&&!S.eaten.length)cleared();return}
 for(const q of L.plat)if(q.dx||q.dy){const ox=q.cx,u=.5-.5*Math.cos(S.clock*1.5);q.py=q.cy;q.cx=q.x+q.dx*u;q.cy=q.y+q.dy*u;if(p.std===q){p.x+=q.cx-ox;p.y=q.cy;q.py=q.cy}}
 p.inv-=d;p.cd-=d;buf-=d;p.coy=p.on?.1:p.coy-d;
 if(S.imm>0&&S.rev){S.rev=false;document.body.classList.remove('dizzy')}
 if(QC()&&!(S.imm>0)&&!G('zci')){const dur=S.pos>=JP()?2.3:1.8;
  if(S.ci>0){S.ci-=d;if(S.ci<=0)S.cw=rnd(7,11)/W().b}else{S.cw-=d;if(S.cw<0&&p.on&&!p.std&&inGround(p.x-90)&&inGround(p.x+90)&&!onZ(p.x,90)){S.ci=dur+.8;pop(p.x,p.y-66,['Øh … hvilken vej?','Hvor er jeg?','Det drejer rundt!'][Math.floor(rnd(0,3))],SUN);snd(700,350,.5,'sine',.07)}}
  const v=S.ci>0&&S.ci<dur;if(v!==S.rev&&(p.on||!v)&&(p.on||S.ci<=0)){S.rev=v;document.body.classList.toggle('dizzy',v)}}
 if(S.pos>=JP()&&!G('mod')){S.tw-=d;if(S.tw<0&&p.on&&!p.std&&inGround(p.x-60)&&inGround(p.x+60)){S.tw=b?3.4:2.6;S.tears.push({x:p.x,t:0})}S.tears=S.tears.filter(o=>(o.t+=d)<7)}
 const wet=!(S.imm>0)&&p.on&&!p.std&&S.tears.some(o=>o.t>.7&&Math.abs(o.x-p.x)<27);if(wet&&!p.wet&&Math.abs(p.vx)>90){snd(500,1100,.2,'sine',.06);if(!(p.slip>0)){pop(p.x,p.y-60,'Ups!');p.slip=3}}p.wet=wet;p.slip=(p.slip||0)-d;
 const w=S.auto?1:((keys.r?1:0)-(keys.l?1:0))*(S.rev?-1:1),ac=wet||S.ice?230:1400,sl=(S.slow>0?.5:1)*(S.mud?.45:1);if(p.kb>0)p.kb-=d;else{p.vx+=cl(w*(wet?235:178)*(S.auto?1.12:1)*(1+up('sko')*.033)*sl*(AF('tung')?.9:1)*(1+AS('fart')/100)*alkX('fart')-p.vx,-ac*d,ac*d);if(w)p.f=w}
 if(buf>0&&p.coy>0){achStat('jump');p.js=.16;dust(p.x,p.y,4,.7);p.vy=-545*Math.sqrt(1+AS('hop')/100);p.on=false;p.coy=0;buf=0;p.hold=true;snd(300,620,.13,'square',.035)}
 if(p.hold&&!keys.j&&p.vy<-200){p.vy=-200;p.hold=false}
 p.vy=Math.min(p.vy+1500*d,700);const oy=p.y,wasOn=p.on,vy0=p.vy;p.x+=p.vx*d;p.y+=p.vy*d;p.on=false;p.std=null;p.run+=Math.abs(p.vx)*d*.085;
 p.x=Math.max(p.x,b?L.A0+14:10);if(b)p.x=Math.min(p.x,L.A1-14);
 if(p.vy>=0){if(oy<=.5&&p.y>=0&&inGround(p.x)){p.y=0;p.vy=0;p.on=true;if(inGround(p.x-34)&&inGround(p.x+34)&&!onZ(p.x,30)&&!trapZone(p.x))p.safe=p.x}
  for(const q of L.plat)if(!q.off&&oy<=q.py+1&&p.y>=q.cy&&p.x>q.cx-9&&p.x<q.cx+q.w+9){p.y=q.cy;p.vy=0;p.on=true;p.std=q}}
 if(p.on&&!wasOn&&vy0>220){p.sq=.18;dust(p.x,p.y,vy0>520?8:5)}if(p.on&&Math.abs(p.vx)>150&&!S.auto&&Math.floor(T*9)!==Math.floor((T-d)*9))dust(p.x-p.f*10,p.y,1,.4);
 trapStep(d,p,oy);
 if(p.y>110){achStat('fall');p.y=0;p.x=p.safe;p.vx=p.vy=0;p.on=true;p.inv=0;hurt();p.kb=.45;buf=0}
 if(p.y>-7&&onZ(p.x,4)&&p.inv<=0){hurt();p.vy=-400;p.hold=false}
 S.gear=S.gear.filter(o=>{if(Math.hypot(o.x-p.x,o.y-(p.y-22))<(TAG('VIS')?70:32)){S.bag.push(o.k);(S.toasts=S.toasts||[]).push({k:o.k,t:0});pop(o.x,o.y-20,'+ '+TYPES[o.k]);burst(o.x,o.y,SUN,6);ring(o.x,o.y,SUN,34);snd(520,880,.14);return false}return true});
 S.stars=S.stars.filter(o=>{if(o.vy!=null){o.vy=Math.min(o.vy+300*d,120);o.y=Math.min(o.y+o.vy*d,-18)}if(Math.hypot(o.x-p.x,o.y-(p.y-22))<(TAG('VIS')?70:30)){S.te++;achStat('stars');teGain(o.x,o.y,o.bd);if(!S.boss&&run.lvs)run.lvs.sg++;burst(o.x,o.y,SUN,4);snd(900,1500,.1);return false}return true});
 S.pots=S.pots.filter(o=>{if(o.vy!=null){o.vy=Math.min(o.vy+300*d,110);o.y=Math.min(o.y+o.vy*d,-20)}if(Math.hypot(o.x-p.x,o.y-(p.y-22))<(TAG('VIS')?70:32)){potion(o.k);burst(o.x,o.y,ALKO[o.k]?ALKO[o.k].c:o.k==='im'?'#8fe9ff':SUN,12);return false}return true});
 S.coins=S.coins.filter(o=>{o.vy=Math.min(o.vy+300*d,130);o.y=Math.min(o.y+o.vy*d,-12);if(Math.hypot(o.x-p.x,o.y-(p.y-18))<30){S.coin++;burst(o.x,o.y,SUN,5);snd(1200,1800,.09);return false}
  if(b&&o.y>-30&&Math.abs(o.x-(b.x+b.f*20))<30&&b.y>-10&&b.st!=='dead'){b.coins++;burst(o.x,o.y,'#d8a020',6);snd(300,200,.12);pop(b.x,-b.h-20,b.coins+' af 10!','#ff8a7a');if(b.coins>=10)die('coins');return false}return true});
 if(S.mode!=='play')return;
 // kast: sigter selv op mod bossen eller en flyvende afvigelse
 const WM=WMODE();if(p.rl>0){p.rl-=d;if(p.rl<=0){p.am=6;snd(500,900,.08,'square',.04)}}
 if(keys.t&&p.cd<=0&&WM==='melee'){p.cd=.42;p.sw=.2;p.thr=.15;achStat('shot');for(const[dx,dy]of[[30,-18],[48,-44],[26,-72]])S.shots.push({x:p.x+p.f*dx,y:p.y+dy,v:p.f*60,u:0,t:1,mel:1,m:.55});snd(300,120,.12,'sawtooth',.05)}
 else if(keys.t&&p.cd<=0&&WM==='stav'){p.cd=.58;p.thr=.15;p.el=((p.el??-1)+1)%3;let a=0;const q=b?{x:b.x,y:b.y-BH(b)*.5}:null;if(q&&(q.x-p.x)*p.f>0)a=cl(Math.atan2(q.y-(p.y-30),Math.abs(q.x-p.x)),-1.2,.5);achStat('shot');S.shots.push({x:p.x+p.f*24,y:p.y-30,v:p.f*380*Math.cos(a),u:380*Math.sin(a),t:0,el:p.el,m:1.2});snd([300,900,1400][p.el],[150,1300,600][p.el],.18,['sawtooth','triangle','square'][p.el],.06)}
 else if(keys.t&&p.cd<=0&&!(WM==='pistol'&&p.rl>0)){{const c0=(.34-up('fart')*.0226)*(WM==='pistol'?1.3:1);if(WM==='pistol'){p.am=(p.am??6)-1;if(p.am<=0){p.rl=1}}if(up('salve')>0&&S.amm<=0){p.sv=(p.sv||0)>0?p.sv-1:2;p.cd=p.sv>0?.075:c0*2.4-.15}else p.cd=(S.amm>0?.11:c0);p.thr=.15;let a=0,q=b?{x:b.x,y:b.y-BH(b)*.5}:S.mini&&(S.mini.x-p.x)*p.f>0?{x:S.mini.x,y:S.mini.y-30}:S.bugs.find(u=>u.fly&&(u.x-p.x)*p.f>0&&Math.abs(u.x-p.x)<230);
   if(q&&(q.x-p.x)*p.f>0){a=cl(Math.atan2((q.y+(b?0:-10))-(p.y-26),Math.abs(q.x-p.x)),-1.2,.5);if(!b&&q.y>-30)a=0}
   achStat('shot');S.shots.push({x:p.x+p.f*22,y:p.y-23,v:p.f*410*Math.cos(a),u:410*Math.sin(a),t:0,m:WM==='pistol'?.7:1});snd(rnd(700,850),380,.07,'sine',.07)}}
 p.thr=(p.thr||0)-d;
 for(const s of S.shots){s.t+=d;s.x+=s.v*d;s.y+=s.u*d;
  for(const u of S.bugs)if(!u.dead&&Math.abs(u.x-s.x)<(s.mel?26:20)&&Math.abs(u.y-14-s.y)<(s.mel?30:24)){kill(u);if(s.el===2){let n=0;for(const v of S.bugs)if(n<2&&!v.dead&&Math.hypot(v.x-u.x,v.y-u.y)<170){kill(v);n++;ring(v.x,v.y-14,'#ffe95a',30)}}s.t=9}
  const M=S.mini;if(M&&s.t<9&&Math.abs(s.x-M.x)<30&&s.y>M.y-112&&s.y<M.y+4){s.t=9;M.hp-=(1+up('tryk')*.205)*(TAG('NDT')?1.15:1)*(AF('lav')?.85:1)*(1+AS('skade')/100)*(s.m||1)*alkX('skade');M.hurt=.1;burst(s.x,s.y,SHOTC[SHOP.gun],7);snd(260,120,.16,'sawtooth',.07);if(M.hp<=0)miniDead()}
  if(b&&s.t<9&&Math.abs(s.x-b.x)<BW(b)&&s.y>b.y-BH(b)-8&&s.y<b.y+6){s.t=9;if(b.shield>0){burst(s.x,s.y,'#c9e4ff',5);snd(1300,900,.05,'square',.04);continue}b.hp-=(1+up('tryk')*.205)*(TAG('NDT')?1.15:1)*(AF('lav')?.85:1)*(1+AS('skade')/100)*(s.m||1)*alkX('skade')*f5X(b);if(s.el===0)b.burn=2;if(s.el===1)b.chill=2;if(run.spx==='wb')b.hp=Math.max(1,b.hp);b.hurt=.1;burst(s.x,s.y,SHOTC[SHOP.gun],7);snd(260,120,.16,'sawtooth',.07);
   if(b.hp<=0){S.mode='won';S.end=0;b.st='dead';b.t=0;b.tl=0;b.y=0;S.waves=[];S.globs=[];S.bugs=[];S.shake=.6;S.shots=[];bossBoom(b);snd(600,40,1.1,'sawtooth',.1);return}}}
 S.shots=S.shots.filter(s=>{const k=s.t<1.1&&s.y<4;if(!k&&s.t<9&&run.lvs)run.lvs.miss=(run.lvs.miss|0)+1;return k});
 for(const u of S.bugs){if(u.fly){const q=S.clock*1.3*W().b+u.x0;const nx=u.x0+Math.sin(q)*46;u.v=nx-u.x>0?1:-1;u.x=nx;u.y=u.y0+Math.sin(q*2)*12}
  else{if(u.y<0||u.vy<0){u.vy+=900*d;u.y=Math.min(0,u.y+u.vy*d);if(u.y===0)u.vy=0}
  const nx=u.x+u.v*d,s=Math.sign(u.v);if(u.y===0&&(!inGround(nx+s*16)||onZ(nx,16)||(b?(nx<L.A0+14&&s<0)||(nx>L.A1-14&&s>0):nx>L.A0-40)))u.v*=-1;else u.x=nx}
  if(Math.abs(u.x-p.x)<24&&p.y>u.y-28&&p.y-44<u.y){if(p.vy>60&&p.y<u.y-8){kill(u);p.vy=-380;p.hold=false}else{const was=p.inv;hurt();if(was<=0)knock(u.x)}}}
 S.bugs=S.bugs.filter(u=>!u.dead);
 if(S.chase){chaseStep(d,p,L);if(S.mode!=='play')return;if(p.x>L.A0+40){chaseWon();return}}
 if(S.amb){if(S.ambT<0&&p.x>S.ambx&&p.x<L.A0-520)S.ambT=0;if(S.ambT>=0)ambStep(d,p)}
 if(S.mm||S.mini){miniStep(d,p,L);if(S.mode!=='play')return;if(S.mini&&p.x>L.A0-70){p.x=L.A0-70;p.vx=Math.min(p.vx,0)}}
 if(S.auto&&p.x>L.A0+40){S.mode='won';S.end=0;S.waves=[];S.globs=[];S.bugs=[];snd(600,1200,.4,'triangle',.08);pop(p.x,p.y-90,'Banen klaret!',SUN);return}
  if(!b&&p.x>L.A0+40){S.life=FINAL(D().kind)?S.max:Math.max(S.life,3);saved={bag:S.bag.slice(),te:S.te,st:run.st,t:S.t,kills:S.kills,left:S.left,el:S.el,ptl:S.ptl};const k=D().kind,hp=Math.round((D().hp+(FINAL(k)?0:Math.round(PS(S.pos)*2)))*W().hp*(FINAL(k)?1+((run.w||1)-1)*.16:1)),z={tang:[26,132],bo:[34,102],jul:[26,112],jari:[25,108],palle:[24,66],piet:[26,136],jhh:[36,112],luther:[28,120],lasse:[34,82],morten:[26,112],jorgen:[36,94],kasper:[30,110],tl:[26,136],gl:[26,136],amr:[26,140],tr:[26,136]}[k];
  S.boss={k,w:z[0],h:z[1],x:L.A0+390,y:-330,vx:0,vy:0,st:'enter',t:0,hp,max:hp,f:-1,tl:0,hurt:0,n:0,coins:0,v:Math.floor(Math.random()*3),lk:Math.floor(Math.random()*6)};if(run.spx==='wb')wbSpawn(S.boss);if(AF('panser')){S.boss.hp=Math.round(S.boss.hp*1.15);S.boss.max=S.boss.hp}S.vs=location.hash==='#test'&&!window.QCVS?null:{t:0,len:run.spx==='rush'?1.3:2};vib(35);S.bugs=[];S.gear=[];S.stars=[];S.pots=[];if(FINAL(k))S.pdrop=4}
 if(b&&AF('kaffe')&&!b.kf&&b.st!=='dead'&&b.hp<b.max*.5){b.kf=1;b.hp=Math.min(b.max,b.hp+b.max*.12);pop(b.x,-b.h-30,'Kaffepause! +liv','#ffd23d');ring(b.x,b.y-b.h*.5,'#8cffb0',60);snd(500,900,.3,'triangle',.07)}if(b&&b.st!=='dead'&&b.burn>0){b.burn-=d;b.hp=Math.max(1,b.hp-.45*d*(1+up('tryk')*.205));if(Math.random()<d*12)burst(b.x+rnd(-20,20),b.y-BH(b)*rnd(.2,.9),'#ff7a2c',1)}if(b&&b.chill>0)b.chill-=d;if(b)alkBoss(d*W().f*(AF('raseri')&&b.hp<b.max*.35?1.25:1)*(b.chill>0?.8:1),b,p,L);if(S.f6)f6Step(d);if(AF('kast'))for(const o of S.globs)if(!o.af){o.af=1;o.vx*=1.2;o.vy*=1.2}
 const m=S.pt||(S.pt={x:p.x,y:p.y,f:1}),q=SHOP.pet===3?44:0,off=SHOP.pet===5?Math.sin(S.clock*1.5)*62:-p.f*34;m.f=p.x-m.x>4?1:p.x-m.x<-4?-1:m.f;m.mv=Math.abs(p.x+off-m.x)>6;m.x+=(p.x+off-m.x)*Math.min(1,d*5);m.y+=(Math.min(p.y,0)-q-m.y)*Math.min(1,d*7);
 if(SHOP.pet&&!S.ptl&&S.mode==='play'&&!S.vs){const hy=m.y-(SHOP.pet===3?4:10),hit=(S.globs||[]).some(o=>Math.hypot(o.x-m.x,o.y-hy)<20)||(S.waves||[]).some(o=>Math.abs(o.x-m.x)<20&&hy>-40);if(hit){S.ptl=1;S.mn=null;burst(m.x,hy,'#ffffff',12);burst(m.x,hy,SUN,8);ring(m.x,hy,'#ffffff',36);pop(m.x,hy-24,'Minion slået ud!');snd(500,120,.35,'square',.06);vib(90)}}
  if(SHOP.pet===5&&S.mode==='play'&&!S.ptl)minion(d,p,S.boss);
 if(SHOP.tra){S.tr=(S.tr||[]).filter(o=>(o.t+=d)<.7);S.tc=(S.tc||0)-d;if(S.tc<0&&(Math.abs(p.vx)>40||!p.on)){S.tc=.045;S.tr.push({x:p.x-p.f*9,y:p.y-(SHOP.tra===3?20:rnd(4,26)),t:0,i:S.tn=(S.tn||0)+1})}}}
const SNAK=['FEDT, mand!','KOM SÅ!','Du er bare GOD!','Jeg har en idé!','Hvem vil have kaffe?','Det bliver SÅ godt!','Har du hørt den om …?','Skal vi ikke lige synge?','Energi! ENERGI!','Lige en hurtig ting!','Mandag er den bedste dag!','Vi tager den på en One on One!'];
// Thomas: én handling i minuttet på tværs af banerne
function minion(d,p,b){const m=S.pt;run.mt=(run.mt==null?30:run.mt)-d;
 if(run.mt<=0&&!S.mn&&(!b||b.st!=='enter')){run.mt=60;let a=['skyd','hent','ups'][Math.floor(Math.random()*3)];const near=L=>L.filter(o=>Math.abs(o.x-p.x)<420).sort((x,y)=>Math.abs(x.x-p.x)-Math.abs(y.x-p.x))[0];
  let o=null;if(a==='skyd'){o=b||near(S.bugs);if(!o)a='hent'}if(a==='hent'){o=near(S.gear.concat(S.stars));if(!o){o=b||near(S.bugs);a=o?'skyd':'ups'}}if(a==='ups')o=p;
  S.mn={a,o,t:0};pop(m.x,m.y-44,{skyd:'JEG tager den! Se lige her!',hent:'Jeg henter den! Elsker det!',ups:'High five!!'}[a],'#8cffb0')}
 S.sn=(S.sn==null?2.5:S.sn)-d;if(S.sn<=0&&!S.mn){S.sn=rnd(5,8);let i;do i=Math.floor(Math.random()*SNAK.length);while(i===S.si);S.si=i;pop(m.x,m.y-44,SNAK[i],'#9fe3ff');if(Math.random()<.5)for(const c of['#ff6ad5',SUN,'#5fc8ff','#8cffb0'])burst(m.x,m.y-34,c,4);snd(620,930,.1,'triangle',.05)}
 const n=S.mn;if(!n)return;n.t+=d;if(n.t>.8&&!n.snd){n.snd=1;snd(700,300,.15,'square',.07)}
 if(n.t>=1.1){const o=n.o;S.mn=null;
  if(n.a==='skyd'){if(o===b){if(b.st!=='dead'){b.hp=Math.max(.5,b.hp-4);b.hurt=.2;burst(b.x,b.y-b.h*.5,'#8cffb0',14);pop(b.x,b.y-b.h-24,'Thomas ramte! JAAA!','#8cffb0')}}else if(!o.dead&&S.bugs.includes(o)){kill(o);S.bugs=S.bugs.filter(u=>u!==o)}}
  else if(n.a==='hent'){if(S.gear.includes(o)||S.stars.includes(o)){o.x=p.x;o.y=p.y-22;burst(p.x,p.y-30,'#8cffb0',8)}else pop(m.x,m.y-44,'Super initiativ!','#8cffb0')}
  else if(S.life>1){p.inv=Math.min(p.inv,0);const l=S.life;hurt('minion');pop(m.x,m.y-44,S.life<l?'Ups! Det tager vi på en One on One':'Du er jo immun! FEDT!','#8cffb0')}else pop(m.x,m.y-44,'Puh! Tæt på! Skønt!','#8cffb0')}}
function bossStep(d,b,p,L){if(b.f6)return f6Boss(d,b,p,L);const ly=b.py;b.py=b.y;if(ly!=null&&ly<-30&&b.y>=-1&&b.st!=='dead'&&!calm){dust(b.x,0,9,1.6);ring(b.x,0,'#fff6d8',56);S.shake=Math.max(S.shake,.2)}
 b.t+=d;b.hurt-=d;b.sayT-=d;const mad=b.hp<=b.max/2,go=s=>{b.st=s;b.t=0},lo=L.A0+58,hi=L.A1-58,mid=(lo+hi)/2;
 const glob=(x,y,vx,vy,k)=>S.globs.push({x,y,vx,vy,k,t:0});
 const thud=()=>{S.shake=.35;snd(110,35,.4,'sawtooth',.12);burst(b.x,0,'#c98a7a',12)};
 if(b.st==='enter'||b.st==='leap'){b.vy+=1150*d;b.y+=b.vy*d;b.x=cl(b.x+b.vx*d,lo,hi);
  if(b.y>=0){b.y=0;b.vy=b.vx=0;thud();if(b.st==='enter')say(b,RK.includes(b.k)?[...Object.values(ROLE[b.k].say)][b.v+2][0]:{tang:'Har du læst ZCI?',bo:'Hej Bange, jeg er Lasse Bo!',jul:'Grib!',jari:'Skal vi gøre det ordentligt?',palle:'Nå, lille ven? Det dur ikke.',piet:'Hej! Har du fem minutter?',kasper:'SÅ ER DER SGU ØL!',jhh:'EVALUER SELV!',luther:'Et glas mere?',lasse:'Monika, hjælp!',morten:'Min Glimt!',jorgen:'Den kan bruges endnu!'}[b.k]);else if(b.k==='jhh'&&b.st==='leap')S.waves.push({x:b.x-50,v:-215,t:0},{x:b.x+50,v:215,t:0});go('idle')}}
 // fælles for de tre kolleger: gå, spring over til den anden side, angrib
 else if(b.st==='crouch'){if(b.t>(b.k==='jhh'?.6:.4)){go('leap');b.vy=-690;b.vx=b.k==='jhh'?cl((p.x-b.x)/1.2,-300,300):((b.x<mid?hi-20:lo+20)-b.x)/1.2;snd(160,380,.2,'sine',.1);if(b.k==='bo'){S.waves.push({x:b.x,v:b.x<mid?-35:35,t:0,fart:1});prut()}}}
 else if(b.k==='jorgen'&&b.st==='idle'){const c=S.coins.slice().sort((a,e)=>Math.abs(a.x-b.x)-Math.abs(e.x-b.x))[0],v=mad?62:46;if(c){const D=c.x-b.x;b.f=D<0?-1:1;if(Math.abs(D)>14)b.x=cl(b.x+b.f*v*d,L.A0+30,L.A1-30)}else b.f=p.x<b.x?-1:1;b.walk=(b.walk||0)+v*d*.09;if(b.t>(mad?1.2:1.9)){b.n++;b.f=p.x<b.x?-1:1;go('junkT')}}
 else if(b.st==='idle'){b.f=p.x<b.x?-1:1;const D=Math.abs(p.x-b.x),v={tang:38,bo:46,jul:92,jari:125,palle:80,piet:44,jhh:50,luther:48,lasse:110,morten:60,kasper:56,tl:62,gl:52,amr:54,tr:58}[b.k]*(mad?1.3:1);
  b.x=cl(b.x+b.f*(D>190?v:D<120?-v:0)*d,lo,hi);b.walk=(b.walk||0)+(D>190||D<120?v*d*.09:0);
  if(b.t>{tang:1.15,bo:1.1,jul:.85,jari:.8,palle:.85,piet:.95,jhh:.9,luther:.95,lasse:.9,morten:.95,kasper:.9,tl:.95,gl:.9,amr:1,tr:.95}[b.k]*(mad?.7:1)){b.n++;
   if(b.n%4===0||D<70)go('crouch');else if(b.k==='tang')go(b.n%4===3&&D<230?'reachT':'throwT');else go({jul:b.n%2?'flatT':'lobT',bo:['fartT','ballT','mosleT'][b.n%3],jari:b.n%2?'spinT':'tagT',palle:'jokeT',piet:b.n%2?'sheetT':'rainT',jhh:b.n%2?'yellT':'tagT',luther:b.n%2?'wineT':'champT',lasse:b.n%2?'sighT':'rideT',morten:b.n%2?'cashT':'carT',kasper:['carT','beerT','yellT'][b.n%3],tl:['taskT','meetT',['coffeeT','rushT','mailT'][b.v]][b.n%3],gl:['kpiT','budgetT',b.v===0&&b.n%6!==2?'rushT':['shieldT','rushT','waveT'][b.v]][b.n%3],amr:['stopT','earT',['glassT','checkT','whistleT'][b.v]][b.n%3],tr:['bookT','voteT',['pauseT','rushT','strikeT'][b.v]][b.n%3]}[b.k])}}
 else if(RK.includes(b.k)){const R=ROLE[b.k],st=b.st,pick=a=>a[(b.pq=(b.pq||0)+1)%a.length],lbl=t=>({s:t,hw:t.length*3.1+6});b.shield=(b.shield||0)-d;
  if(/T$/.test(st)&&b.t>.1&&!b.told){b.told=1;const l=R.say[st];if(l)say(b,pick(l))}
  if(st==='rush'){b.x+=b.f*(mad?330:275)*d;b.walk=(b.walk||0)+d*20;if(b.x<lo||b.x>hi){b.x=cl(b.x,lo,hi);S.shake=.2;snd(200,90,.12);go('idle')}}
  else if(st==='pause'){if(b.t>2.2)go('idle')}
  else if(/T$/.test(st)&&b.t>.75){b.told=0;
   if(['taskT','budgetT','stopT'].includes(st)){S.globs.push({x:b.x+b.f*20,y:-13,vx:b.f*(mad?235:195)*(b.k==='amr'||b.k==='gl'?.85:1),vy:0,k:7,t:0,...lbl(pick(R.ground))});if(mad&&R.lob)S.globs.push({x:b.x,y:-60,vx:cl((p.x-b.x)/.85,-280,280),vy:-220,k:10,t:0,...lbl(pick(R.lob))})}
   else if(['coffeeT','glassT'].includes(st)){for(const o of mad?[-70,0,70]:[-30,40])S.globs.push({x:b.x+b.f*20,y:-90,vx:cl((p.x+o-b.x)/.9,-300,300),vy:-230,k:10,t:0,...lbl(pick(R.lob))})}
   else if(['mailT','kpiT','checkT','voteT'].includes(st)){const n=(mad?5:4)-(b.k==='gl'?1:0),o=Math.max(L.A0+30,Math.min(L.A1-30-(n-1)*70,p.x-(n-1)*35+rnd(-20,20)));for(let i=0;i<n;i++)S.globs.push({x:o+i*70,x0:o+i*70,y:-270-((i*37)%3)*34,vx:0,vy:120,k:18,t:i*.7,...lbl(pick(R.rain))})}
   else if(st==='bookT'){for(const o of mad?[-70,0,70]:[0,60])S.globs.push({x:b.x+b.f*24,y:-112,vx:cl((p.x+o-b.x-b.f*24)/1,-330,330),vy:-240,k:10,t:0,...lbl(pick(['§ 12','§ 7','OK 27','REGEL']))})}
   else if(['earT','waveT','strikeT'].includes(st)){S.waves.push({x:b.x-40,v:-(mad?240:210),t:0},{x:b.x+40,v:mad?240:210,t:0});S.shake=.3;snd(110,35,.4,'sawtooth',.1)}
   else if(st==='meetT'||st==='whistleT'){S.slow=Math.max(S.slow,mad?2:1.5);pop(p.x,p.y-96,st==='meetT'?'Møde!':'Gå stille!','#ff8a7a');snd(st==='meetT'?400:1800,st==='meetT'?300:1500,.3,'square',.06)}
   else if(st==='shieldT'){b.shield=mad?1.3:1;snd(300,700,.3,'triangle',.08)}
   else if(st==='rushT'){go('rush');snd(120,300,.4,'sawtooth',.08);return}
   else if(st==='pauseT'){go('pause');return}
   snd(600,280,.15,'triangle',.07);go('idle')}}
 else if(b.k==='tang'){
  if(b.st==='throwT'){if(b.t>.6){const T0=1,n=mad?[-70,0,70]:[0];for(const o of n)glob(b.x+b.f*24,-112,cl((p.x+o-b.x-b.f*24)/T0,-330,330),-240,3);snd(500,250,.15,'triangle',.08);go('idle')}}
  else if(b.st==='reachT'){if(b.t>.7){go('reach');snd(300,900,.25,'triangle',.08)}}
  else if(b.st==='reach'){const R=230;b.tl=b.t<.3?R*b.t/.3:b.t<.42?R:R*(1-(b.t-.42)/.35);
   if(b.t<.45){const a=b.x+b.f*20,e=a+b.f*b.tl;if(p.x>Math.min(a,e)-6&&p.x<Math.max(a,e)+6&&p.y>-20)hurt('boss')}if(b.t>.77){b.tl=0;go('idle')}}}
 else if(b.k==='bo'&&b.st==='ballT'){if(b.t>.55){for(const o of mad?[-60,40]:[0])S.globs.push({x:b.x+b.f*22,y:-110,vx:cl((p.x+o-b.x)/1,-300,300),vy:-260,k:17,t:0,c:Math.floor(rnd(0,3))});snd(500,250,.15,'triangle',.08);go('idle')}}
 else if(b.k==='bo'&&b.st==='mosleT'){if(b.t>.1&&!b.told){b.told=1;say(b,['Kom her, lad os mosle!','Mosle-tid!','Bare en lille brydekamp!'][(b.mq=(b.mq||0)+1)%3])}if(b.t>.85){b.told=0;go('mosle');snd(120,300,.4,'sawtooth',.08)}}
 else if(b.k==='bo'&&b.st==='mosle'){b.x+=b.f*(mad?330:280)*d;b.walk=(b.walk||0)+d*20;if(b.x<lo||b.x>hi){b.x=cl(b.x,lo,hi);S.shake=.2;snd(200,90,.12);go('idle')}}
 else if(b.k==='bo'&&b.st==='fartT'){if(b.t>.1&&!b.told){b.told=1;say(b,JOKES[b.j=((b.j==null?Math.floor(rnd(0,JOKES.length)):b.j)+1)%JOKES.length])}
  if(b.t>.8){b.told=0;S.waves.push({x:b.x+b.f*34,v:b.f*(mad?170:130),t:0,fart:1});if(mad)S.waves.push({x:b.x+b.f*10,v:b.f*62,t:0,fart:1});prut();go('idle')}}
 else if(b.k==='jari'){
  if(b.st==='spinT'){if(b.t>.1&&!b.told){b.told=1;say(b,['Jeg tager den nedefra!','Brug lygten!','Se efter én gang til!','Hele vejen rundt!'][(b.q=(b.q||0)+1)%4])}if(b.t>.75){b.told=0;b.back=0;go('spin');snd(150,600,.5,'sawtooth',.07)}}
  else if(b.st==='spin'){b.x+=b.f*(mad?345:290)*d;const a=L.A0+26,e=L.A1-26;if(b.x<a||b.x>e){b.x=cl(b.x,a,e);b.f*=-1;b.back++;S.shake=.15;snd(200,90,.12)}if(b.back>(mad?1:0)&&b.x>lo+20&&b.x<hi-20&&(b.back>1||!mad)&&b.t>.4)go('idle')}
  else if(b.t>.55){for(const o of mad?[-80,0,80]:[-35,45])glob(b.x+b.f*20,-92,cl((p.x+o-b.x)/.95,-320,320),-230,6);snd(600,250,.15,'triangle',.08);go('idle')}}
 else if(b.k==='palle'&&b.t>.6){const n=b.j=((b.j==null?Math.floor(rnd(0,RUDE.length)):b.j)+1)%RUDE.length,t=RUDE[n];
  S.globs.push({x:b.x+b.f*20,y:-13,vx:b.f*(mad?235:195),vy:0,k:7,t:0,s:t,hw:t.length*3.1+6});if(mad)S.globs.push({x:b.x,y:-60,vx:cl((p.x-b.x)/.85,-280,280),vy:-220,k:10,t:0,s:'Hi hi!',hw:20});
  for(const i of[0,1,2])setTimeout(()=>snd(700+i*120,520+i*120,.09,'square',.05),i*110);go('idle')}
 else if(b.k==='piet'&&b.t>.6){if(b.n%2)say(b,SNAKP[(b.sp=(b.sp||0)+1)%SNAKP.length]);if(b.st==='sheetT'){glob(b.x+b.f*24,-18,b.f*(mad?320:270),0,8);if(mad)glob(b.x+b.f*20,-110,cl((p.x-b.x)/1,-300,300),-230,11)}
  else{const n=mad?6:4,o=Math.max(L.A0+30,Math.min(L.A1-30-(n-1)*66,p.x-(n-1)*33+rnd(-20,20)));for(let i=0;i<n;i++)S.globs.push({x:o+i*66,x0:o+i*66,y:-270-((i*37)%3)*34,vx:0,vy:125,k:9,t:i*.7})}snd(900,300,.2,'triangle',.08);go('idle')}
 else if(b.k==='jul'&&b.t>.55){if(b.st==='flatT'){glob(b.x+b.f*24,-20,b.f*(mad?330:265),0,4);if(mad)glob(b.x+b.f*20,-100,cl((p.x-b.x)/.95,-300,300),-230,5)}
  else glob(b.x+b.f*20,-95,cl((p.x-b.x)/.95,-300,300),-230,5);snd(700,300,.15,'square',.05);go('idle')}
 else if(b.k==='jhh'&&b.t>.65){if(b.st==='yellT'){const t=YELL[b.j=((b.j==null?Math.floor(rnd(0,YELL.length)):b.j)+1)%YELL.length];S.globs.push({x:b.x+b.f*24,y:-13,vx:b.f*(mad?250:205),vy:0,k:7,t:0,s:t,hw:t.length*3.2+6});snd(240,90,.35,'sawtooth',.11);S.shake=.15}
  else{for(const o of mad?[-80,0,80]:[-40,50])glob(b.x+b.f*20,-92,cl((p.x+o-b.x)/.95,-320,320),-230,6);snd(600,250,.15,'triangle',.08)}go('idle')}
 else if(b.k==='luther'&&b.t>.6){if(b.st==='champT'){glob(b.x+b.f*24,-20,b.f*(mad?330:270),0,13);snd(900,200,.12,'square',.09)}else{for(const o of mad?[-75,0,75]:[0])glob(b.x+b.f*20,-100,cl((p.x+o-b.x)/1,-320,320),-235,12);snd(500,250,.15,'triangle',.08)}go('idle')}
 else if(b.k==='lasse'){if(b.st==='sighT'){if(b.t>.7){const t=SIGH[b.j=((b.j==null?Math.floor(rnd(0,SIGH.length)):b.j)+1)%SIGH.length];S.globs.push({x:b.x+b.f*24,y:-13,vx:b.f*(mad?205:165),vy:0,k:14,t:0,s:t,hw:t.length*3.1+8});if(mad)S.globs.push({x:b.x,y:-70,vx:cl((p.x-b.x)/.9,-280,280),vy:-230,k:14,arc:1,t:0,s:'Suk …',hw:20});snd(330,140,.6,'sine',.12);go('idle')}}
  else if(b.st==='rideT'){if(b.t>.1&&!b.told){b.told=1;say(b,['Ja, skat!','Undskyld, Monika!','Jeg gør det, jeg gør det!'][b.n%3])}if(b.t>.85){b.told=0;go('ride');snd(200,520,.6,'sawtooth',.05)}}
  else if(b.st==='ride'){b.x+=b.f*(mad?330:275)*d;if(b.x<lo||b.x>hi){b.x=cl(b.x,lo,hi);b.f*=-1;snd(200,90,.12);go('idle')}}}
 else if(b.k==='kasper'&&b.st!=='car'){if(b.st==='carT'){if(b.t>.1&&!b.told){b.told=1;say(b,['BRRRUUUM!','Flyt røven!','Møgsvinene kommer!'][b.n%3])}if(b.t>.85){b.told=0;b.back=0;go('car');snd(70,190,.9,'sawtooth',.1)}}
  else if(b.t>.6){if(b.st==='yellT'){const t=BANDE[b.j=((b.j==null?Math.floor(rnd(0,BANDE.length)):b.j)+1)%BANDE.length];S.globs.push({x:b.x+b.f*24,y:-13,vx:b.f*(mad?250:205),vy:0,k:7,t:0,s:t,hw:t.length*3.2+6});snd(200,70,.45,'sawtooth',.13);S.shake=.3}
   else{for(const o of mad?[-75,0,75]:[-20,45])S.globs.push({x:b.x+b.f*20,y:-96,vx:cl((p.x+o-b.x)/.98,-320,320),vy:-235,k:12,t:0,beer:1});snd(450,220,.15,'triangle',.08)}go('idle')}}
 else if(b.k==='morten'||b.k==='kasper'){if(b.st==='cashT'){if(b.t>.6){const n=mad?6:4,o=Math.max(L.A0+30,Math.min(L.A1-30-(n-1)*66,p.x-(n-1)*33+rnd(-20,20)));for(let i=0;i<n;i++)S.globs.push({x:o+i*66,x0:o+i*66,y:-270-((i*37)%3)*34,vx:0,vy:125,k:15,t:i*.7});snd(900,1500,.2,'triangle',.08);go('idle')}}
  else if(b.st==='carT'){if(b.t>.1&&!b.told){b.told=1;say(b,['Gå ud, Glimt!','Glimt, rul!','Nu er du fanget!'][b.n%3])}if(b.t>.85){b.told=0;b.back=0;go('car');snd(90,260,.8,'sawtooth',.08)}}
  else if(b.st==='car'){b.x+=b.f*(mad?365:310)*d;const a=L.A0+40,e=L.A1-40;if(b.x<a||b.x>e){b.x=cl(b.x,a,e);b.f*=-1;b.back++;S.shake=.15;snd(200,90,.12)}if(b.back>0&&b.x>lo+30&&b.x<hi-30&&b.t>.4)go('idle')}}
 else if(b.k==='jorgen'&&b.t>.6){for(const o of mad?[-70,50]:[0]){S.globs.push({x:b.x+b.f*20,y:-90,vx:cl((p.x+o-b.x)/.95,-300,300),vy:-230,k:16,t:0,v:b.j=((b.j||0)+1)%4})}snd(400,160,.2,'triangle',.08);go('idle')}
 if(ARM()){const R=BW(b)+95;if(b.st!=='enter'){b.sc=(b.sc??rnd(3,5))-d;if(b.stp==null&&b.sc<=0&&b.y>-4&&b.st!=='dead'&&Math.abs(p.x-b.x)<R+40){b.stp=0;snd(180,90,.3,'sawtooth',.06)}if(b.stp!=null){b.stp+=d;if(b.stp>=.85){b.stp=null;b.sc=rnd(4,6.5);S.shake=Math.max(S.shake,.35);dust(b.x-R*.6,0,6,1.6);dust(b.x+R*.6,0,6,1.6);ring(b.x,0,'#ff8a7a',R);snd(110,35,.35,'sawtooth',.12);if(Math.abs(p.x-b.x)<R&&p.y>-22)hurt('boss')}}}if(Math.abs(p.x-b.x)<BW(b)*.6&&p.y>b.y-BH(b)*.86&&p.y-40<b.y&&b.st!=='dead')p.x+=(p.x<b.x?-1:1)*60*d}else if(Math.abs(p.x-b.x)<BW(b)+2&&p.y>b.y-BH(b)*.86&&p.y-40<b.y){const was=p.inv;hurt('boss');if(was<=0)knock(b.x)}
 for(const w of S.waves){if(AF('bolge')&&!w.af){w.af=1;w.v*=1.25}w.t+=d;w.x+=w.v*d;if(w.fart?w.t<2.1&&Math.abs(w.x-p.x)<22&&p.y>-34:Math.abs(w.x-p.x)<15&&p.y>-16)hurt('boss')}
 S.waves=S.waves.filter(w=>w.t<(w.fart?2.5:1.6)&&w.x>L.A0&&w.x<L.A1);
 for(const o of S.globs){o.t+=d;if(!o.land){if(o.k===9||o.k===15||o.k===18)o.x=o.x0+Math.sin(o.t*4)*12;else if(!([4,7,8,13].includes(o.k)||o.k===14&&!o.arc))o.vy+=(o.k===3?690:700)*d;o.y+=o.vy*d;o.x+=o.vx*d;if(o.y>=0){o.y=0;if((o.k===5||o.k===16)&&!o.bn||o.k===17&&(o.bn|0)<2){o.bn=(o.bn|0)+1;o.vy=-300;o.vx*=.7;snd(200,120,.08)}else{o.land=true;o.t=0;burst(o.x,-4,PAPER,4)}}}
  if(o.land?o.k===12&&p.y>-6&&Math.abs(o.x-p.x)<22:Math.abs(o.x-p.x)<(o.hw||11)+8&&o.y>p.y-44&&o.y-12<p.y)hurt('boss')}
 S.globs=S.globs.filter(o=>o.land?o.t<(o.k===12?1.5:.25):o.x>L.A0-60&&o.x<L.A1+60);
 const spot=()=>{let x=rnd(L.A0+30,L.A1-30);if(Math.abs(x-b.x)<90)x=b.x<mid?rnd(L.A1-140,L.A1-30):rnd(L.A0+30,L.A0+140);return x};
 S.pdrop-=d;if(S.pdrop<0&&!S.pots.length){S.pdrop=rnd(10,13);S.pots.push({x:spot(),y:-250,vy:0,k:potK(Math.random()<.55?'im':'am',D())})}
 if(b.k==='jorgen'&&b.st!=='enter'){S.cdrop-=d;if(S.cdrop<0&&S.coins.length<4&&(b.cn|0)<15){b.cn=(b.cn|0)+1;S.cdrop=mad?1.5:1.9;S.coins.push({x:rnd(L.A0+30,L.A1-30),y:-250,vy:0})}}
 }
// ---- 3. person: skate inde i vingen
const T3={LEN:540,PD:2.2,LW:1.0,FY:.8};
function t3Init(){const o=[],it=[];let z=24,gi=0,si=0;const R=Math.random;
 while(z<T3.LEN-18){const r=R();let free=[0,1,2];
  if(r<.3){o.push({k:'fold',z});it.push({k:gi<9&&R()<.6?'g':'s',z,l:Math.floor(R()*3),hi:1})}
  else if(r<.75){const n=R()<.35?2:1,ls=[0,1,2].sort(()=>R()-.5).slice(0,n);o.push({k:'delam',z,ls});free=[0,1,2].filter(l=>!ls.includes(l));it.push({k:'s',z:z+4,l:free[Math.floor(R()*free.length)],hi:0})}
  else{const l=Math.floor(R()*3);o.push({k:'bub',z,l});it.push({k:'s',z,l:(l+1+Math.floor(R()*2))%3,hi:0})}
  z+=Math.max(8.5,12.5-(run.w||1)*.5-z/T3.LEN*2)+R()*3+(o[o.length-1].ls&&o[o.length-1].ls.length>1?2:0)}
 // fordel værktøj og stjerner/potions efter samme mønster som de andre baner
 const pick=it.slice().sort(()=>R()-.5);let g=0,s=0;for(const q of pick){if(g<9&&(q.k==='g'||s>=12)){q.k='g';q.t=g%3;g++}else if(s<12){q.k=s%6===3?'im':s%6===5?'am':'s';s++}else q.k=null}
 return{z:0,lane:1,x:0,jy:0,jv:0,pl:0,pr:0,cd:0,o,it:it.filter(q=>q.k),beam:0,bx:0,msg:[],n9:g,ns:s}}
function t3Fake(t){return{g:Array(t.n9).fill(0),s:Array(t.ns).fill(0),b:[],f:t.o.filter(q=>q.k==='bub'),A0:0,A1:0,ground:[],plat:[],z:[],t:[]}}
function t3Msg(t,s,c=PAPER){t.msg.push({s,c,t:0})}
function t3Step(d,p){const t=S.t3;t.msg=t.msg.filter(m=>(m.t+=d)<1.2);t.beam-=d;
 if(S.mode==='won'){S.end+=d;t.z+=d*6;if(S.end>2.2)cleared();return}
 if(S.mode!=='play')return;p.inv-=d;
 const k=keys,prog=t.z/T3.LEN,v=(13+7*prog)*W().f*(S.slow>0?.6:1)*(1+up('sko')*.0164);
 if(k.l&&!t.pl)t.lane=Math.max(0,t.lane-1);if(k.r&&!t.pr)t.lane=Math.min(2,t.lane+1);t.pl=k.l;t.pr=k.r;
 t.x+=((t.lane-1)*T3.LW-t.x)*Math.min(1,d*14);
 if(buf>0&&t.jy<=0){t.jv=4.3;buf=0;snd(300,620,.13,'square',.035)}buf-=d;
 if(t.jy>0||t.jv>0){t.jv-=11*d;t.jy+=t.jv*d;if(t.jy<=0){t.jy=0;t.jv=0}}
 t.cd-=d;if(k.t&&t.cd<=0){t.cd=S.amm>0?.18:.42-up('fart')*.0246;const tg=t.o.find(q=>q.k==='bub'&&!q.dead&&q.l===t.lane&&q.z-(t.z+T3.PD)>0&&q.z-(t.z+T3.PD)<20);t.beam=.14;t.bl=t.lane;snd(rnd(700,850),380,.07,'sine',.07);
  if(tg){tg.dead=1;S.kills++;t.bz=tg.z;t3Msg(t,'Luftlomme fundet!','#9fd0ff');snd(400,150,.14)}else{t.bz=t.z+T3.PD+20;if(run.lvs)run.lvs.miss=(run.lvs.miss|0)+1}}
 const z0=t.z+T3.PD;t.z+=v*d;const z1=t.z+T3.PD;
 for(const q of t.o)if(!q.done&&!q.dead&&q.z>z0-.01&&q.z<=z1){q.done=1;let hit=false;
  if(q.k==='fold')hit=t.jy<.2;else if(q.k==='delam')hit=q.ls.includes(t.lane)&&Math.abs(t.x-(t.lane-1)*T3.LW)<.6;else if(q.k==='bub')hit=q.l===t.lane&&t.jy>.42;
  if(hit){const was=p.inv;hurt('bug');if(was<=0&&!(S.imm>0))t3Msg(t,{fold:'Av! En fold!',delam:'Delaminering!',bub:'Luftlomme i hovedet!'}[q.k],'#ff8a7a')}}
 for(const q of t.it)if(!q.got&&q.z>z0-.6&&q.z<=z1+.6&&q.l===t.lane&&(q.hi?t.jy>.35:t.jy<.5)){q.got=1;
  if(q.k==='g'){S.bag.push(q.t);t3Msg(t,'+ '+TYPES[q.t],SUN);snd(520,880,.14)}else if(q.k==='s'){S.te++;achStat('stars');teGain();if(run.lvs)run.lvs.sg++;snd(900,1500,.1)}else{potion(q.k)}}
 if(S.mode==='play'&&t.z+T3.PD>=T3.LEN){S.mode='won';S.end=0;snd(600,1200,.4,'triangle',.08);t3Msg(t,'Banen klaret!',SUN)}}
function t3Draw(gy){const p=S.p,t=S.t3,W2=vw/2,hy=vh*.4,f=vh*.78,cz=t.z,prog=t.z/T3.LEN,sh=calm?0:S.shake*10,ox=rnd(-sh,sh),oy=rnd(-sh,sh);
 const P=(X,Y,dz)=>[W2+ox+(X-t.x*.35)*f/dz,hy+oy+Y*f/dz],fog=(c,dz)=>{const a=Math.min(1,dz/55);return c.map((v,i)=>Math.round(v*(1-a)+[34,28,18][i]*a))},rgb=c=>'rgb('+c.join(',')+')';
 g.fillStyle='#221c12';g.fillRect(0,0,vw,vh);const far=P(0,-.1,60);if(!SKATEI){SKATEI=new Image();SKATEI.decoding='async';SKATEI.src='img/levels/skate-texture.png'}if(SKATEI.complete&&SKATEI.naturalWidth&&!window.QCNOLV){g.save();g.beginPath();g.ellipse(far[0],far[1],60,34,0,0,7);g.clip();g.globalAlpha=.5;g.drawImage(SKATEI,far[0]-60,far[1]-34,120,68);g.globalAlpha=1;g.restore();el(far[0],far[1],26,15,'#6a5a3a66')}else{el(far[0],far[1],60,34,'#4a3e28');el(far[0],far[1],26,15,'#6a5a3a')}
 const ell=(dz)=>{const c=P(0,-.1,dz),rx=2.5*f/dz,ry=1.35*f/dz;return[c[0],c[1],rx,ry]};
 const step=2,base=Math.floor(cz/step)*step;
 for(let zz=base+60;zz>cz+.6;zz-=step){const d1=zz-cz,d0=Math.max(.6,d1-step),[x1,y1,a1,b1]=ell(d1),[x0,y0,a0,b0]=ell(d0),odd=Math.floor(zz/step)%2;
  g.fillStyle=rgb(fog(odd?[217,199,154]:[200,182,138],d1));g.beginPath();g.ellipse(x0,y0,a0,b0,0,0,Math.PI*2);g.moveTo(x1+a1,y1);g.ellipse(x1,y1,a1,b1,0,0,Math.PI*2);g.fill('evenodd');
  const fl=[P(-1.75,T3.FY,d1),P(1.75,T3.FY,d1),P(1.75,T3.FY,d0),P(-1.75,T3.FY,d0)];g.fillStyle=rgb(fog(odd?[150,132,96]:[138,120,86],d1));g.beginPath();fl.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.fill();
  for(const lx of[-.5,.5]){const b=P(lx*T3.LW,T3.FY,d0),a2=P(lx*T3.LW,T3.FY,d1);g.strokeStyle=rgb(fog([240,220,170],d1));g.lineWidth=Math.max(1,3/d0*2);g.beginPath();g.moveTo(a2[0],a2[1]);g.lineTo(b[0],b[1]);g.stroke()}
  if(Math.floor(zz/step)%6===0){for(const sx of[-1,1]){const tp=P(sx*2.05,-1.05,d1),bt=P(sx*1.75,T3.FY,d1),w=.22*f/d1;g.fillStyle=rgb(fog([120,98,66],d1));g.fillRect(Math.min(tp[0],bt[0])-w/2,tp[1],w,bt[1]-tp[1])}}
  if(Math.floor(zz/step)%4===2){const l=P(0,-1.3,d1);el(l[0],l[1],.35*f/d1,.08*f/d1,rgb(fog([255,243,160],d1)));g.globalAlpha=.08;el(l[0],l[1]+.5*f/d1,1.2*f/d1,.6*f/d1,'#fff3a0');g.globalAlpha=1}}
 // genstande og forhindringer, fjernest først
 const all=[...t.o.filter(q=>!q.dead).map(q=>({...q,ob:1,ref:q})),...t.it.filter(q=>!q.got)].filter(q=>q.z-cz>T3.PD-.35&&q.z-cz<60).sort((a,b)=>b.z-a.z);
 const drawPlayer=()=>{const pz=T3.PD,b=P(t.x,T3.FY,pz),s=f/pz/175,y=b[1]-t.jy*f/pz;if(p.inv>0&&S.mode==='play'&&Math.floor(T*14)%2)return[b[0],y];
  el(b[0],b[1]+2,26*s*(1-Math.min(.5,t.jy)),6*s,'#00000055');at(b[0],y,s,()=>{const lean=((t.lane-1)*T3.LW-t.x)*.5;g.rotate(lean);
   rr(-36,-10,72,12,6,INK);rr(-33,-8,66,7,4,'#e5484d');for(const q of[-26,26]){el(q,6,7,7,INK);el(q,6,4.5,4.5,'#eef4ff')}
   limb(14,'#3d2a22',-10,-12,-12,-44);limb(14,'#3d2a22',10,-12,12,-44);rr(-26,-92,52,52,12,INK);rr(-23,-89,46,46,10,QC()?'#c9dc3f':'#ff7a2f');for(const yy of[-74,-58])rr(-23,yy,46,5,0,'#eef4ff');
   limb(12,QC()?'#c9dc3f':'#ff7a2f',-22,-82,-40,-62+Math.sin(T*6)*4);limb(12,QC()?'#c9dc3f':'#ff7a2f',22,-82,40,-62-Math.sin(T*6)*4);el(-40,-60,7,7,'#f3c3a0');el(40,-60,7,7,'#f3c3a0');
   el(0,-104,17,17,INK);el(0,-104,15,15,'#6b4322');el(0,-112,20,13,INK);el(0,-113,18,11,SUN);rr(-22,-108,44,6,3,'#f0b41c');if(SHOP.tag>0){rr(-11,-122,22,9,2,'#f4f7ff');txt(TAGS[SHOP.tag][0],0,-117.5,7,INK)}
   if(S.imm>0){g.globalAlpha=.25;el(0,-55,58,72,'#8fe9ff');g.globalAlpha=1}});return [b[0],y]};
 let pp=null;
 for(const q of all){const dz=q.z-cz;if(dz<T3.PD&&!pp)pp=drawPlayer();const s=f/dz;
  if(q.k==='fold'){const pts=[];for(let i=0;i<=16;i++){const X=-1.75+i*3.5/16;pts.push(P(X,T3.FY-(i%2?.12:.28),dz))}const a=P(1.75,T3.FY,dz),b0=P(-1.75,T3.FY,dz);g.fillStyle=INK;g.beginPath();g.moveTo(b0[0],b0[1]);pts.forEach(q=>g.lineTo(q[0],q[1]-2));g.lineTo(a[0],a[1]);g.fill();g.fillStyle=rgb(fog([232,217,176],dz));g.beginPath();g.moveTo(b0[0],b0[1]);pts.forEach(q=>g.lineTo(q[0],q[1]+1));g.lineTo(a[0],a[1]);g.fill();if(dz<25){const c=P(0,T3.FY-.18,dz);for(const ex of[-.12,.12]){el(c[0]+ex*s,c[1],.05*s,.055*s,PAPER);el(c[0]+ex*s+.015*s,c[1]+.01*s,.022*s,.03*s,INK)}}}
  else if(q.k==='delam'){for(const l of q.ls){const X=(l-1)*T3.LW,b=P(X,T3.FY,dz),w=.85*s,h=1.05*s;for(let i=0;i<4;i++){rr(b[0]-w/2+i*.03*s,b[1]-h+i*h/4,w-i*.06*s,h/4+1,.05*s,INK);rr(b[0]-w/2+i*.03*s+2,b[1]-h+i*h/4+2,w-i*.06*s-4,h/4-3,.04*s,rgb(fog([[217,199,154],[201,181,131],[232,217,176],[190,170,120]][i],dz)))}limb(Math.max(1,.03*s),INK,b[0]-w*.3,b[1]-h*.55,b[0]-w*.05,b[1]-h*.7,b[0]+w*.15,b[1]-h*.5,b[0]+w*.32,b[1]-h*.66);if(dz<28){for(const ex of[-.14,.14]){el(b[0]+ex*s,b[1]-h*.82,.06*s,.065*s,PAPER);el(b[0]+ex*s,b[1]-h*.81,.026*s,.034*s,INK)}}if(dz<14)txt('DELAMINERING',b[0],b[1]-h-.12*s,Math.max(8,.13*s),PAPER,INK)}}
  else if(q.k==='bub'){const c=P((q.l-1)*T3.LW,T3.FY-1.05+Math.sin(T*3+q.z)*.05,dz),r=.32*s;el(c[0],c[1],r+2,r+2,INK);g.globalAlpha=.7;el(c[0],c[1],r,r,'#cfe9ff');g.globalAlpha=1;el(c[0]-r*.35,c[1]-r*.4,r*.25,r*.18,'#fff');if(dz<25)for(const ex of[-.28,.28]){el(c[0]+ex*r,c[1]+r*.05,r*.16,r*.18,PAPER);el(c[0]+ex*r,c[1]+r*.08,r*.07,r*.09,INK)}}
  else{const c=P((q.l-1)*T3.LW,T3.FY-(q.hi?1.0:.32)+Math.sin(T*4+q.z)*.04,dz),sz=s/110;if(q.k==='s')star(c[0],c[1],.22*s);else if(q.k==='g')at(c[0],c[1],sz*1.3,()=>tool(q.t,0,0,1,false));else{el(c[0],c[1],.2*s,.2*s,q.k==='im'?'#8fe9ff':SUN);el(c[0],c[1],.14*s,.14*s,'#fff')}}}
 if(!pp)pp=drawPlayer();
 if(t.beam>0){const a=pp,bz=Math.max(T3.PD+.5,(t.bz||cz+20)-cz),b=P((t.bl-1)*T3.LW,T3.FY-1.05,bz);g.strokeStyle='#8fe9ff';g.lineWidth=5;g.globalAlpha=t.beam/.14;g.beginPath();g.moveTo(a[0]+20,a[1]-60);g.lineTo(b[0],b[1]);g.stroke();g.globalAlpha=1}
 // fart-streger og fremdrift
 if(!calm&&S.mode==='play')for(let i=0;i<8;i++){const a=(T*3+i*.8)%1,ang=i*.8;g.strokeStyle='#fff3d022';g.lineWidth=2;g.beginPath();g.moveTo(W2+Math.cos(ang)*vw*.3*(1+a),hy+Math.sin(ang)*vh*.25*(1+a));g.lineTo(W2+Math.cos(ang)*vw*.3*(1.2+a),hy+Math.sin(ang)*vh*.25*(1.2+a));g.stroke()}
 const bw=Math.min(260,vw*.4);rr(W2-bw/2,vh-26,bw,10,5,'#00000088');rr(W2-bw/2+2,vh-24,(bw-4)*Math.min(1,prog),6,3,SUN);txt('ROD',W2-bw/2-18,vh-21,9,PAPER);txt('TIP',W2+bw/2+16,vh-21,9,PAPER);
 t.msg.forEach((m,i)=>{g.globalAlpha=Math.min(1,(1.2-m.t)*3);txt(m.s,W2,hy-30-i*24-m.t*30,18,m.c,INK);g.globalAlpha=1});
 if(S.mode==='dead'){g.fillStyle='#00000066';g.fillRect(0,0,vw,vh)}}

// ---- skærme
const btn=(t,fn,alt)=>{const b=document.createElement('button');b.className='go'+(alt?' alt':'');b.textContent=t;b.onclick=()=>{wake();fn()};return b};
function show(title,text,btns,extra,mode,cls){$('over').classList.toggle('mapui',cls==='mapui');$('over').classList.toggle('loginui',cls==='login');$('over').classList.toggle('homeui',cls==='home');$('over').classList.toggle('hmenu',cls==='hmenu');$('hs').hidden=$('del').hidden=cls!=='home';$('back').hidden=true;if(cls!=='home'&&S.home)S.home=0;off();if(mode)S.mode=mode;$('ot').textContent=title;$('op').textContent=text||'';$('op').hidden=!text;$('ex').replaceChildren(...(extra?[extra]:[]));$('bt').replaceChildren(...btns);
 $('over').hidden=false;$('over').scrollTop=0;$('over').classList.remove('typing');document.body.classList.add('menu');document.body.classList.remove('dizzy');$('pause').hidden=true}
function hide(){FADE=.38;$('hs').hidden=true;$('back').hidden=true;document.body.classList.remove('dizzy');$('over').hidden=true;document.body.classList.remove('menu');$('pause').hidden=false;if(document.activeElement)document.activeElement.blur()}
const board=()=>{const b=store.get('ndtBoard',[]);return Array.isArray(b)?b:[]};
const BUILD='__BUILD__',NOTES=__NOTES__;let NEWV='',NEWN=[],wnDone=0,wnShown=0;
function notesList(n){const u=mk('ul','notes');for(const t of(n&&n.length?n:['Små rettelser og forbedringer']))u.appendChild(mk('li','',_T(t)));return u}
function updPrompt(){show('Ny opdatering!','Der er kommet en ny version af spillet. Dit fremskridt bliver gemt.',[btn('Opdatér nu',()=>{store.set('qcSeenV',NEWV);verReload()},1)],panel(mk('p','st','Nyt i denne version:'),notesList(NEWN)),'menu')}
function whatsNew(){const s=store.get('qcSeenV','');store.set('qcSeenV',BUILD);return s!==BUILD&&!!(s||store.get('ndtName',''))&&NOTES.length>0}
function verCheck(){if(!/github\.io$/.test(location.hostname))return;fetch('version.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.json():null).then(j=>{if(j&&j.v&&j.v!==BUILD){NEWV=j.v;NEWN=j.n||[];if(S.mode==='menu'||S.mode==='map'){if(S.mode==='map')try{store.set('qcRun',run)}catch(e){}updPrompt()}else{const e=$('toast');if(e){e.textContent='Ny opdatering klar! Du får den, når du er tilbage på kortet.';e.hidden=false;setTimeout(()=>e.hidden=true,6000)}}}}).catch(()=>{})}
function verReload(){if(!NEWV)return false;try{if(run&&Array.isArray(run.order)&&run.lv>0)store.set('qcRun',run)}catch(e){}location.replace(location.pathname+'?v='+NEWV+location.hash);return true}
setInterval(verCheck,90000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)verCheck()});setTimeout(verCheck,4000);
let movedSeen=0;
function moved(){const c=makeCode(),a=mk('textarea');a.readOnly=true;a.value=c;a.rows=3;a.onfocus=()=>a.select();
 const st=mk('p','st','Kopiér koden, åbn det nye link, og indsæt koden under Gem-kode. Så følger dine point, TE og udstyr med.');
 const cp=btn('Kopiér gem-kode',()=>{wake();try{navigator.clipboard.writeText(c).then(()=>{cp.textContent='Kopieret!'},()=>{a.select();cp.textContent='Markeret – kopiér selv'})}catch(e){a.select();cp.textContent='Markeret – kopiér selv'}},1);
 const l=document.createElement('a');l.href=NEWURL;l.target='_blank';l.rel='noopener';l.className='go';l.textContent='Åbn det nye spil';
 const u=mk('p','st',NEWURL);u.style.userSelect='all';
 show('Spillet er flyttet!','Det nye sted har et fælles leaderboard, så du kan se, hvordan du klarer dig mod de andre.',[cp,btn('Spil her alligevel',()=>{movedSeen=1;menu()},1)],panel(l,u,a,st),'menu')}
let BIP=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();BIP=e});addEventListener('appinstalled',()=>{BIP=null});
function dlApp(){wake();if(BIP){const e=BIP;BIP=null;e.prompt();e.userChoice.then(()=>menu(),()=>menu());return}
 const ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1,and=/Android/.test(navigator.userAgent);
 const L=ios?['Åbn spillet i Safari.','Tryk på Del-knappen (firkanten med pilen op).','Vælg "Føj til hjemmeskærm" og tryk Tilføj.','Tip: Appen får sit eget gem. Tag en Gem-kode med fra Safari først.']:and?['Åbn spillet i Chrome.','Tryk på menuen med de tre prikker øverst til højre.','Vælg "Installer app" eller "Føj til startskærm".']:['Åbn spillet i Chrome eller Edge.','Klik på installér-ikonet i adresselinjen, eller vælg "Installer QC mod Verden" i menuen.'];
 show('Download spillet','Så ligger spillet som en app på din skærm, i fuld skærm og altid opdateret.',[btn('Tilbage',menu,1)],panel(notesList(L)),'menu')}
function menu(){if(NEWV)return updPrompt();if(ONLINE()&&(!AUTH||!startSeen)&&location.hash!=='#test'){account();S.login=1;return}achCheck('cos');achCheck('bank');{const h=new Date().getHours();if(h<5)achGet('nat')}if(LANG==='en')achGet('eng');if(APP)achGet('app');if(!HOSTOK&&!movedSeen&&location.hostname!=='127.0.0.1')return moved();if(!wnDone){wnDone=1;if(whatsNew()){wnShown=1;return show('Nyt i spillet!','Spillet er blevet opdateret. Her er det nye:',[btn('Spil!',()=>menu(),1)],panel(notesList(NOTES)),'menu')}}sbSend();const r=store.get('qcRun',null);
 if(r&&(Array.isArray(r.mat)||r.gear)){if(Array.isArray(r.mat))r.mat.forEach((n,i)=>SHOP.mat[i]+=Math.max(0,+n||0));for(const k in r.gear||{})if(GK.includes(k)&&!SHOP.gear.includes(k))SHOP.gear.push(k);delete r.mat;delete r.gear;saveShop();store.set('qcRun',r)}
 const okR=validRun(r)&&!r.spx;if(r&&!okR)store.set('qcRun',null);const res=okR&&r.lv>0&&r.lv<r.order.length;S={mode:'menu',home:1,res,rlv:res?r.lv+1:0};
 const go=()=>{if(res){run=r;run.w=run.w||1;run.st=run.st||0;run.up=run.up||{};map(null)}else levels()};
 HS.door[1]=res?'Fortsæt bane '+(r.lv+1):'Start spillet';HS.door[2]=go;
 const mb=btn('☰ Menu',homeMenu,1);mb.classList.add('mbtn');const b0=[btn(AUTH?'👤 '+AUTH.u:'Log ind',account,1),btn(LANG==='en'?'Dansk':'English',()=>{store.set('qcLang',LANG==='en'?'da':'en');location.reload()},1),btn('Guide',guide,1),...(matchMedia('(hover:hover) and (pointer:fine)').matches?[btn('Taster',keysMenu,1)]:[]),...(navigator.vibrate&&!matchMedia('(hover:hover) and (pointer:fine)').matches?[btn(store.get('qcVib',1)?'Vibration: til':'Vibration: fra',()=>{store.set('qcVib',store.get('qcVib',1)?0:1);if(store.get('qcVib',1))vib(60);menu();homeMenu()},1)]:[]),btn('Gem-kode',()=>saveScreen(),1),...(APP?[]:[btn('Download',dlApp,1)])];if(XMAS)mb.classList.add('xhat');HMB=b0;
 f5Frisk();const kb=btn('★ Karakter',()=>karakter(f5Klar()||f5Point()<1?'mis':'tal'),1);kb.classList.add('kbtn');if(f5Nyt())kb.classList.add('nyt');show(NAVN,'',[kb,mb],null,null,'home')}
let HMB=[];function homeMenu(){wake();const b=HMB.map(x=>{const n=btn(x.textContent,x.onclick,1);return n});if(XMAS&&!APP){const d=b.find(x=>x.textContent===_T('Download'));if(d)d.classList.add('xhat')}b.push(btn('Luk',menu));show('Menu','',b,null,'menu','hmenu')}
const icon=(w,h,fn)=>{const c=document.createElement('canvas');c.width=w*2;c.height=h*2;c.style.width=w+'px';c.style.height=h+'px';const z=g;g=c.getContext('2d');g.scale(2,2);fn();g=z;return c},mk=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
function upgrade(){store.set('qcRun',run);const w=mk('div','cards'),nx=LV[run.order[run.lv]];
 for(const k in UPS){const U=UPS[k],n=up(k),c=U.c[n]==null?null:Math.round(U.c[n]*[1,1.3,1.65,2.1,2.6][(run.w||1)-1]),e=mk('div','card'),pips=mk('i');for(let i=0;i<U.c.length;i++)pips.append(mk('b',i<n?'on':''));
  const b=mk('button','buy',c==null?'Fuldt opgraderet':c+' TE');b.disabled=c==null||run.st<c;b.onclick=()=>{wake();if(run.st<c)return;run.st-=c;run.up[k]=n+1;snd(600,1200,.15,'triangle',.08);upgrade()};
  e.append(icon(54,44,()=>upIcon(k)),mk('strong','',U.t),mk('span','',U.d),pips,b);w.append(e)}
 show('Opgrader: '+run.st+' TE','',[btn('Tilbage til kortet',()=>map(null))],w,'map')}
function shop(tab='g',pos=0){const w=mk('div','cards wide'),[name,cur,L]=CAT[tab];
 L.forEach(([t,c,need],i)=>{const own=SHOP[tab].includes(i),on=SHOP[cur]===i,e=mk('div','card'+(on?' sel':'')),b=mk('button','buy',on?'I brug':own?'Brug':need==='J'?(XMAS?c+' julestokke':'Kun i juleeventet'):need?(typeof need==='string'?(need[0]==='B'?'ID Buzz lvl '+need.slice(1):need[0]==='U'?'Slå Jan uden opgraderinger':need.startsWith('A:')?'Diplom: '+((ACH.find(a=>a[0]===need.slice(2))||[])[1]||''):'Kan ikke længere fås'):'Slå Piet, niv. '+need):c+' TE');if(need&&need!=='J'&&!own)b.classList.add('lk');b.disabled=on||!own&&(need==='J'?!XMAS||(SHOP.st.stok||0)<c:(!!need||SHOP.bank<c));
  b.onclick=()=>{wake();if(!own){if(need==='J')SHOP.st.stok-=c;else SHOP.bank-=c;SHOP[tab].push(i);snd(600,1200,.15,'triangle',.08)}SHOP[cur]=i;saveShop();if(!own)shopCheck();shop(tab,w.scrollLeft)};
  e.append(icon(92,72,()=>{const a=SHOP[cur];SHOP[cur]=i;if(tab==='g'){if(!(i?F4.ikon(g,'gun'+i,46,36,66,58):F4.skanIkon(g,46,38,2.6)))at(40,42,2.1,()=>gun(i))}else if(tab==='f'&&i&&F4.ikon(g,'gul'+i,46,38,80,60));else if(tab==='p'){if(i&&!F4.kæledyr(g,F4X(),i,46,i===3?52:64,1,0))at(46,i===3?46:i===5?64:60,i===4?1.5:i===5?1.25:1.6,()=>petDraw(i,0,0,1,0))}else if(tab==='s'){if(i)for(let k=0;k<9;k++)trailDot(i,{x:84-k*9,y:38+Math.sin(k*1.3)*(i===3?0:7),t:k*.07,i:k})}else ndt(46,tab==='w'||tab==='u'||tab==='f'?70:71,tab==='w'||tab==='u'||tab==='f'?.8:.9,1,{still:1,wm:'pistol',tom:1});SHOP[cur]=a}),mk('strong','',t),...(tab==='t'?[mk('span','tb',TAGB[i])]:[]),b);w.append(e)});
 const tabs=Object.keys(CAT).map(k=>{const b=btn(CAT[k][0],()=>shop(k),k!==tab);b.classList.add('sm');return b}),m=0;
 show('Butik: '+SHOP.bank+' TE'+(XMAS||SHOP.st.stok?' · '+(SHOP.st.stok||0)+' julestokke':''),tab==='t'?'Skiltets bonus virker kun på niveau 1–3.':tab==='f'?'Gulveffekter er kun pynt og giver ingen fordele.':tab==='w'||tab==='u'?(XMAS?'Vinger og auraer købes for julestokke. Du får julestokke for at klare baner og udfordringer og for at slå på world bossen i juleeventet.':'Vinger og auraer kan kun købes i juleeventet.'):'',[...tabs],w,'menu');topBack();w.scrollLeft=pos}
function gearIcon(k){if(k==='vest'){poly(INK,18,8,34,4,50,8,54,40,14,40);poly('#ff8a2f',20,10,34,7,48,10,51,38,17,38);rr(17,22,34,4,0,'#eef4ff');rr(17,31,34,4,0,'#eef4ff');poly(INK,29,7,34,20,39,7);poly('#3a1638',31,8,34,16,37,8)}
 else if(k==='zci'){rr(12,8,44,32,5,INK);rr(14,10,40,28,4,'#eef4ff');rr(14,10,40,8,0,'#2f63a0');txt('ZCI',34,14.5,9,'#fff');for(let i=0;i<3;i++)rr(19,22+i*5,i==2?18:30,2.4,1,'#9aa3b5');el(46,32,5,5,'#e5484d');el(46,32,3,3,SUN)}
 else{const h=(c,z)=>{g.fillStyle=c;g.beginPath();g.moveTo(34,24+15*z);g.bezierCurveTo(34-22*z,24-2*z,34-14*z,24-18*z,34,24-8*z);g.bezierCurveTo(34+14*z,24-18*z,34+22*z,24-2*z,34,24+15*z);g.fill()};h(INK,1.18);h('#f2545b',1);poly(SUN,36,10,28,26,34,26,30,38,41,20,35,20)}}
const tIcon=(i,x,y,sz)=>{const m=S.mode,z=S.pos;S.mode='icon';S.pos=i<3?0:99;tool(i%3,x,y,sz,false);S.mode=m;S.pos=z};
const canMake=k=>!SHOP.gear.includes(k)&&CRAFT[k].c.every((n,i)=>SHOP.mat[i]>=n);
function invRow(){const inv=mk('div','inv');SHOP.mat.forEach((n,i)=>{const e=mk('span','');e.append(icon(26,24,()=>tIcon(i,13,13,.62)),mk('b','',n));e.title=MATN()[i];inv.append(e)});return inv}
const topBack=(fn,lab)=>{const b=$('back');b.hidden=false;b.textContent=lab?'‹ '+_T(lab):'‹ '+_T('Menu');b.onclick=()=>{wake();(fn||menu)()}};
function diplomas(){const box=mk('div','');for(const[c,cn]of ACHC){const L=ACH.filter(A=>A[4]===c),got=L.filter(A=>SHOP.ach.includes(A[0])).length;box.append(mk('h3','dh',cn+' · '+got+'/'+L.length));const w=mk('div','cards wide');
 for(const A of L){const[k,t0,d0,te,,st,goal,sec]=A,on=SHOP.ach.includes(k),hid=sec&&!on,t=hid?'???':t0,dsc=hid?'Hemmeligt diplom':d0,e=mk('div','card'+(on?' sel':' lock'));
  e.append(icon(60,52,()=>{g.globalAlpha=on?1:.35;rr(12,6,36,40,4,INK);rr(14,8,32,36,3,on?'#fff6dc':'#d8d2c8');rr(18,13,24,3,1,on?'#c4161c':'#9aa3b5');for(let i=0;i<3;i++)rr(18,20+i*5,24-i*6,2,1,'#9aa3b5');el(40,40,9,9,INK);el(40,40,7.4,7.4,on?SUN:'#b8b0a4');poly(on?'#c4161c':'#8a8a8a',35,46,38,54,40,48,42,54,45,46);if(hid)txt('?',30,27,18,INK);g.globalAlpha=1}),mk('strong','',t),mk('span','',dsc));
  if(st&&!on&&!hid){const v=Math.min(achVal(st),goal),bar=mk('div','pb'),f=mk('i');f.style.width=(100*v/goal)+'%';bar.append(f);e.append(bar,mk('span','tb',fmt(v)+' / '+fmt(goal)))}
  e.append(mk('span',on?'nt':'tb',on?'Klaret!':c==='f'?'Feat of Strength':'+'+te+' TE'));w.append(e)}box.append(w)}
 show('Diplomer: '+SHOP.ach.length+' af '+ACH.length,'Hvert diplom giver TE til butikken, første gang du klarer det. Mange giver også en titel eller en kosmetisk ting.',[btn('Vælg titel',figure,1)],box,'menu');topBack()}
function bench(){const m=SHOP.mat,w=mk('div','cards');
 for(const k of GK){const C=CRAFT[k],own=SHOP.gear.includes(k),ok=canMake(k),e=mk('div','card'+(own?' sel':'')),cost=mk('div','cost');
  if(!own)C.c.forEach((n,i)=>{if(!n)return;const q=mk('span',m[i]>=n?'ok':'');q.textContent=MATN()[i]+' '+Math.min(m[i],n)+'/'+n;cost.append(q)});else cost.append(mk('span','ok','Hænger på knagerækken'));
  const b=mk('button','buy',own?'Bygget':'Byg');b.disabled=own||!ok;b.onclick=()=>{wake();if(!canMake(k))return;C.c.forEach((n,i)=>m[i]-=n);SHOP.gear.push(k);if(!SHOP.wear)SHOP.wear=k;saveShop();achGet('bygget');if(GK.every(x=>SHOP.gear.includes(x)))achGet('alt');[523,784,1046].forEach((f,i)=>setTimeout(()=>snd(f,f*1.2,.12,'triangle',.08),i*80));bench()};
  e.append(icon(68,48,()=>gearIcon(k)),mk('strong','',C.t),mk('span','',C.d),cost,b);w.append(e)}
 const box=mk('div','bench');box.append(invRow(),w);
 show('Arbejdsbænk','Værktøj, du har med hjem fra banerne, gemmes her.',[btn('Gå til knagerækken',rack,1)],box,'menu');topBack()}
function rack(){const w=mk('div','cards');
 for(const k of GK){const C=CRAFT[k],own=SHOP.gear.includes(k),on=SHOP.wear===k||TWO()&&SHOP.wear2===k,e=mk('div','card'+(on?' sel':'')+(own?'':' lock'));
  const b=mk('button','buy',on?'Tag af':own?'Tag på':'Ikke bygget');b.disabled=!own;b.onclick=()=>{wake();if(on){if(SHOP.wear===k){SHOP.wear=SHOP.wear2||'';SHOP.wear2=''}else SHOP.wear2=''}else if(!SHOP.wear)SHOP.wear=k;else if(TWO())SHOP.wear2=k;else SHOP.wear=k;saveShop();snd(on?500:600,on?300:1000,.12,'triangle',.08);rack()};
  e.append(icon(68,48,()=>{if(!own)g.globalAlpha=.3;gearIcon(k);g.globalAlpha=1}),mk('strong','',C.t),mk('span','',own?C.d:'Byg den på arbejdsbænken.'),...(on?[mk('span','nt','Har den på')]:[]),b);w.append(e)}
 show('Knagerække',TWO()?'Du kan have to stykker udstyr på ad gangen. Det er din belønning for at slå Jan uden opgraderinger.':'Du kan have ét stykke udstyr på ad gangen. Slå Jan uden opgraderinger for at få plads til to.',[btn('Gå til arbejdsbænken',bench,1)],w,'menu');topBack()}
function map(from){chInit();if(NEWV){run.rp=null;try{store.set('qcRun',run)}catch(e){}return updPrompt()}run.rp=null;S={mode:'map',from,wt:from==null?1:0,fmT:0,shake:0,zoom:0};run.st0=run.st;store.set('qcRun',run);
 if(run.hid===1&&!run.hidSeen){run.hidSeen=1;store.set('qcRun',run);S.fmDelay=.8;S.wt=-1.9}
 const h=run.hid===1,i=run.lv,d=h?LV[12]:LV[run.order[i]],pc=chPend();
 if(pc>=0){const c=run.ch[pc],cost=CHC[c.z],ob=btn('Åbn kisten ('+cost+' TE)',()=>{wake();chOpen(pc)}),sk=btn('Spring over',()=>{wake();achStat('skip');saveShop();c.s=1;store.set('qcRun',run);map('c'+pc)},1);if(run.st<cost)ob.disabled=true;const b=[ob,sk,btn('Opgrader ('+run.st+' TE)',upgrade,1),btn('Menu',menu,1)];b.slice(2).forEach(x=>x.classList.add('sm'));show(['Lille','Mellem','Stor'][c.z]+' kiste: '+cost+' TE','',b,null,'map','mapui');return}
 const pl=!h&&pietLocked(),b=[btn(h&&!(S.fmDelay>0)?'Løb fra Banditten!':pl?'Piet er låst':'Spil bane '+(i+1),()=>{wake();if(pl)return;run.st0=run.st;store.set('qcRun',run);if(h)fresh(Math.max(0,i-1),false,12);else fresh(i)}),btn('Opgrader ('+run.st+' TE)',upgrade,1),btn('Eliksirer ('+alkMed().length+'/2)',()=>alkymist(alkMed().length||!ALKK.some(k=>ALK.n[k])?ALKK.some(k=>ALK.n[k])?'med':'bryg':'med',()=>map(null)),1),btn('Menu',menu,1)];b.slice(1).forEach(x=>x.classList.add('sm'));if(pl)b[0].disabled=true;
 show(h?(S.fmDelay>0?'Bane '+(i+1)+': ???':'Hemmelig bane: '+d.n):'Bane '+(i+1)+': ???',pl?'Piet kræver mindst '+fmt(RATE_MIN)+' stjerner i snit. Du har '+fmt(Math.floor(rateAvg()*100)/100)+'. Forbedr en bane for at låse ham op.':'',b,null,'map','mapui')}
function replayList(){const w=mk('div','cards wide'),mx=Math.max(run.w||1,Math.min(NIV.length,lvMax+1)),cw=cl(run.rpw||run.w||1,1,mx),nr=mk('div','nivrow');for(let n=1;n<=mx;n++){const b=mk('button','niv'+(n===cw?' on':''),'Niv. '+n);b.onclick=()=>{wake();run.rpw=n===(run.w||1)?0:n;store.set('qcRun',run);replayList()};nr.append(b)}for(let i=0;i<Math.min(run.lv,NL()-1);i++){const d=LV[run.order[i]],n=(run.rate[i])|0,e=mk('div','card'+(n===5?' sel':'')),st=mk('div','stars');for(let k=0;k<5;k++)st.append(mk('i',k<n?'on':'','★'));
  const b=mk('button','buy',n===5?'Grind':'Spil igen');b.onclick=()=>{wake();run.rp=i;run.st0=run.st;store.set('qcRun',run);fresh(i)};const tb=mk('button','buy','Top 10');tb.onclick=()=>{wake();lvBoard(run.order[i],replayList,'t',cw)};e.append(mk('em','',i+1),mk('strong','',d.boss),mk('span','',d.n),st,b,tb);w.append(e)}
 show('Spil en bane igen','Snit: '+fmt(Math.floor(rateAvg()*100)/100)+' stjerner (krav: '+fmt(RATE_MIN)+'). Spil en bane igen for flere stjerner, eller grind den for TE og værktøj. Du beholder dine TE og halvdelen af værktøjet, men får ingen point.'+(cw!==(run.w||1)?' På et andet niveau tæller banen kun på banens top 10: ingen stjerner, TE eller udstyr.':''),[btn('Tilbage til kortet',()=>map(null))],panel(mk('p','st','Spil på niveau:'),nr,w),'map')}
function mapTick(d){S.chT=(S.chT||0)-d;S.wt+=d/1.1;S.shake=Math.max(0,S.shake-d);S.fmT=(S.fmT||0)-d;if(S.fmDelay>0){S.fmDelay-=d;if(S.fmDelay<=0){freshMeat();$('ot').textContent='Hemmelig bane: '+LV[12].n;const q=$('bt').firstChild;if(q)q.textContent='Løb fra Banditten!'}}}
function levels(){const w=mk('div','cards wide niv');NIV.forEach((N,i)=>{const l=i+1,ok=l<=lvMax+1,z=prize(l),e=mk('div','card'+(ok?'':' lock')),b=mk('button','buy',ok?'Spil':'Låst');b.disabled=!ok;
  b.onclick=()=>{wake();bankRun(store.get('qcRun',null));run=newRun();run.w=l;store.set('qcRun',null);map(null)};
  e.append(mk('em','',l),mk('strong','',N.n),mk('span','',ok?N.d:'Slå Piet på niveau '+i+' først'),mk('span','nt',lvT(N.t)+' · point ×'+String(N.p).replace('.',',')),mk('span','nt',SHOP[z.k].includes(z.i)?'Vundet: '+z.n:'Præmie: '+z.n),b);w.append(e)});
 show('Hvor dygtig tror du, du er?','',[btn('Til menuen',menu,1)],w,'menu');w.scrollLeft=Math.max(0,lvMax-2)*160}
// ---- gem-kode: alt på telefonen pakket til én tekst med kontrolsum
const hash=t=>{let h=2166136261;for(let i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}return(h>>>0).toString(36)};
function makeCode(){const r=store.get('qcRun',null),d={s:CATS.map(k=>[SHOP[k],SHOP[CAT[k][1]]]),b:SHOP.bank,m:Object.values(ME),n:lvMax,u:store.get('ndtName',''),l:board().slice(0,8).map(x=>[x.n,x.s,x.l,x.v||0,x.w||1]),r:r&&r.lv>0&&!r.banked?[r.order,r.lv,r.score,r.st||0,r.st0||0,r.w||1,Object.keys(UPS).map(k=>r.up?.[k]||0),[r.hid||0,r.hidPos||0],Array.isArray(r.rate)?r.rate:0]:0,c:[SHOP.mat,GK.map(k=>SHOP.gear.includes(k)?1:0),GK.indexOf(SHOP.wear),GK.indexOf(SHOP.wear2||'')],a:ACH.map(x=>SHOP.ach.includes(x[0])?1:0),z:[SHOP.bz.b,SHOP.bz.s,SHOP.bz.r],y:SHOP.st,ti:SHOP.title|0,ar:[SHOP.arm||[],SHOP.eq||null],k:alkKode(),f:f5Kode(),j:F6};
 const t=btoa(unescape(encodeURIComponent(JSON.stringify(d)))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');return'QC2.'+hash(t)+'.'+t}
function readCode(c){try{const m=/QC2\.([0-9a-z]+)\.([\w-]+)/.exec(String(c).replace(/\s+/g,''));if(!m||hash(m[2])!==m[1])return null;const d=JSON.parse(decodeURIComponent(escape(atob(m[2].replace(/-/g,'+').replace(/_/g,'/')))));return d&&Array.isArray(d.s)&&Array.isArray(d.m)?d:null}catch(e){return null}}
const int=(v,a,b)=>cl(Math.floor(+v)||0,a,b);
function useCode(d){const o={bank:int(d.b,0,99999),mat:[0,1,2,3,4,5].map(i=>int(d.c?.[0]?.[i],0,9999)),gear:GK.filter((k,i)=>d.c?.[1]?.[i]),wear:GK[d.c?.[2]]||'',wear2:GK[d.c?.[3]]||'',ach:ACH.filter((x,i)=>Array.isArray(d.a)&&d.a[i]).map(x=>x[0]),bz:{b:d.z?.[0],s:d.z?.[1],r:d.z?.[2]},st:d.y,title:(d.ti??0)|0,arm:Array.isArray(d.ar?.[0])?d.ar[0]:[],eq:d.ar?.[1]||null};CATS.forEach((k,i)=>{if(d.s[i]){o[k]=d.s[i][0]||[0];o[CAT[k][1]]=d.s[i][1]||0}else{o[k]=SHOP[k];o[CAT[k][1]]=SHOP[CAT[k][1]]}});store.set('qcShop',o);Object.assign(SHOP,loadShop());alkFraKode(d.k);f5FraKode(d.f);f6Fra(d.j);const m={};Object.keys(LOOK).forEach((k,i)=>m[k]=d.m[i]);store.set('qcMe',m);Object.assign(ME,loadMe());
 lvMax=int(d.n,0,NIV.length);store.set('qcNiv',lvMax);for(let i=1;i<=lvMax;i++)givePrize(i);if(typeof d.u==='string'&&d.u)store.set('ndtName',d.u.slice(0,12));
 const b=board();for(const x of Array.isArray(d.l)?d.l:[]){if(!Array.isArray(x)||typeof x[0]!=='string')continue;const q={n:x[0].slice(0,12),s:int(x[1],0,1e6),l:int(x[2],0,7),v:int(x[3],0,9),w:int(x[4],1,5),d:Date.now()};if(!b.some(y=>y.n===q.n&&y.s===q.s))b.push(q)}b.sort((a,c)=>c.s-a.s||a.d-c.d);store.set('ndtBoard',b.slice(0,20));
 const R=d.r;let z=null;if(Array.isArray(R)&&Array.isArray(R[0])&&R[0].length>=7&&R[0].length<=18&&R[0].every((v,i,A)=>i<A.length-2?Number.isInteger(v)&&(v>=0&&v<9||v===11||v>=13&&v<=18):v===i-(A.length-2)+9)&&R[1]>=1&&R[1]<=R[0].length-1){z={order:R[0],lv:int(R[1],1,R[0].length-1),score:int(R[2],0,1e6),st:int(R[3],0,9999),st0:int(R[4],0,9999),w:int(R[5],1,5),up:{}};Object.keys(UPS).forEach((k,i)=>z.up[k]=int(R[6]?.[i],0,UPS[k].c.length));z.hid=int(R[7]?.[0],0,3);z.hidPos=int(R[7]?.[1],0,R[0].length-3);z.hidSeen=1;if(z.hid===1&&z.hidPos!==z.lv-1)z.hid=0;if(Array.isArray(R[8]))z.rate=R[8].slice(0,18).map(v=>int(v,0,5))}store.set('qcRun',z)}
const panel=(...n)=>{const e=mk('div','pnl');e.append(...n);return e};
// ===== brugerkonti: brugernavn + kode, gem i skyen =====
let AUTH=store.get('qcAuth',null),cloudT=0,cloudMsg='';if(AUTH&&!AUTH.t)AUTH=null;
const rpc=(f,b)=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),12000);return fetch(SB.url+'/rest/v1/rpc/'+f,{method:'POST',signal:c.signal,keepalive:f==='qc_save',headers:{apikey:SB.key,'Content-Type':'application/json'},body:JSON.stringify(b)}).then(async x=>{clearTimeout(t);const j=await x.json().catch(()=>null);if(!x.ok)throw new Error((j&&j.message)||x.status);return j})};
const uOk=u=>u.length>=3&&u.length<=16&&/^[a-z0-9_æøå]+( [a-z0-9_æøå]+)*$/.test(u);
const authErr=e=>{const m=String(e.message||e);return m==='taken'?'Brugernavnet er taget. Vælg et andet.':m==='bad_login'?'Forkert brugernavn eller kode.':m==='bad_pass'?'Koden skal være 6–72 tegn.':m==='bad_user'?'Brugernavnet skal være 3–16 tegn: bogstaver, tal, _ og mellemrum.':m==='bad_token'?'Du er blevet logget ud. Log ind igen.':/fetch|network|abort|Failed/i.test(m)?'Ingen forbindelse. Tjek internettet, og prøv igen.':'Det gik ikke: '+m};
const authOut=()=>{AUTH=null;store.set('qcAuth',null)};
async function cloudSave(){cloudT=0;if(!AUTH||!ONLINE()||!SYNCED)return;try{await rpc('qc_save',{t:AUTH.t,c:makeCode()});cloudMsg='Gemt i skyen '+new Date().toLocaleTimeString('da-DK',{hour:'2-digit',minute:'2-digit'})}catch(e){if(String(e.message)==='bad_token')authOut();cloudMsg='Kunne ikke gemme i skyen lige nu'}}

const ONL={n:0,l:[],t:0};
const onDev=()=>{let d=store.get('qcDev','');if(!d||d.length<8){d=Math.random().toString(36).slice(2,10)+Date.now().toString(36);store.set('qcDev',d)}return d};
function onlBadge(){const b=$('hs_tv');if(!b)return;let e=b.querySelector('.onl');if(!e){e=document.createElement('i');e.className='onl';b.append(e)}e.hidden=!ONL.n;e.textContent=ONL.n+' online'}
const onlTxt=()=>{const W={play:'spiller',map:'på kortet',menu:'i menuen',buzz:'i ID Buzz'};const nm=ONL.l.filter(x=>x.name),g=ONL.l.length-nm.length;return nm.map(x=>x.name+' ('+_T(W[x.mode]||'online')+')').concat(g?[g+' '+_T(g===1?'gæst':'gæster')]:[]).join(', ')};
function onlPing(){if(!ONLINE()||document.hidden||location.hash==='#test')return;const n=(AUTH&&AUTH.u)||store.get('ndtName','')||null,m=(S&&S.mode)||'menu';rpc('qc_ping',{d:onDev(),n,m:S&&S.login?'menu':m}).catch(()=>{}).then(()=>sbReq('qc_online?select=name,mode&seen=gte.'+new Date(Date.now()-120000).toISOString()+'&order=seen.desc&limit=100')).then(a=>{if(!Array.isArray(a))return;ONL.l=a;ONL.n=a.length;ONL.t=Date.now();onlBadge()}).catch(()=>{})}
setTimeout(onlPing,3000);setInterval(onlPing,45000);addEventListener('visibilitychange',()=>{if(!document.hidden)onlPing()});
const SCMAX=1.55,HOMEH=430;
const HINTS=["Hop over bossens TRAMP for at undgå skaden.", "Stjernerne på en bane giver højst 2 TE, så tag dem alle.", "Din minion kommer igen på næste bane, hvis den bliver slået ud.", "World bossen skifter hver onsdag, og du har ét forsøg om ugen.", "Månedens affixes gælder fra niveau 2 og op.", "Dagens udfordring er ny hver dag. Kig på udfordringstavlen.", "Salve-opgraderingen skyder 3 skud ad gangen.", "Opgraderinger koster mere på højere niveauer.", "Du kan ændre tasterne på PC under Menu.", "Julestokke kan bruges på vinger og auraer i butikken.", "Prøv spøgelsesløbet og slå din egen bedste tid.", "Leaderboardet viser, hvem der er nået længst i spillet."];
function loadScr(){$('ldscr')?.remove();const d=mk('div','');d.id='ldscr';const b=mk('div','ldbot');b.append(mk('div','ldsp'),mk('p','ldt',_T('Henter dit spil …')),mk('p','ldh','💡 '+HINTS[Math.random()*HINTS.length|0]));d.append(b);document.body.append(d)}
const ldOff=()=>{const d=$('ldscr');if(!d)return;d.classList.add('out');setTimeout(()=>d.remove(),350)};
const syncLoad=async()=>{loadScr();const t=Date.now(),m=await cloudSync();const w=2200-(Date.now()-t);if(w>0)await new Promise(r=>setTimeout(r,w));setTimeout(ldOff,60);return m};
let SYNCED=0;const cloudSoon=()=>{store.set('qcLocalT',Date.now());if(!AUTH)return;clearTimeout(cloudT);cloudT=setTimeout(cloudSave,2500)};
const progOf=d=>{if(!d)return-1;const n=int(d.n,0,9),r=Array.isArray(d.r)?int(d.r[1],0,30):0,a=Array.isArray(d.a)?d.a.filter(Boolean).length:0;return n*1e6+r*1e4+a*10+Math.min(9,int(d.b,0,99999)/1e4)};
async function cloudSync(){if(!AUTH||!ONLINE()){SYNCED=1;return''}try{const c=await cloudLoad();if(!c){SYNCED=1;await cloudSave();return''}const d=readCode(c.code);if(!d){SYNCED=1;return''}const mine=readCode(makeCode()),pc=progOf(d),pl=progOf(mine),ct=Date.parse(c.updated_at)||0,lt=store.get('qcLocalT',0);let msg='';if(pc>pl||pc===pl&&ct>lt+5000){useCode(d);msg='Dit spil er hentet fra din bruger.'}SYNCED=1;if(!msg)await cloudSave();return msg}catch(e){SYNCED=1;return''}}
let hidAt=0;addEventListener('visibilitychange',async()=>{if(document.hidden){hidAt=Date.now();if(cloudT&&AUTH&&SYNCED){clearTimeout(cloudT);cloudT=0;cloudSave()}return}if(AUTH&&SYNCED&&startSeen&&S.mode==='menu'&&Date.now()-hidAt>20000){const m=await cloudSync();if(m&&S.mode==='menu')menu()}});addEventListener('pagehide',()=>{if(cloudT&&AUTH&&SYNCED){clearTimeout(cloudT);cloudT=0;cloudSave()}});window.qcCloud=cloudSoon;
async function cloudLoad(){const a=await rpc('qc_load',{t:AUTH.t});return a&&a[0]&&a[0].code?a[0]:null}
let startSeen=0;
function showTrailer(){wake();const o=mk('div','trl'),v=document.createElement('video'),x=mk('button','trx','✕');v.src='trailer.mp4';v.poster='trailer.jpg';v.controls=true;v.autoplay=true;v.playsInline=true;v.setAttribute('playsinline','');const close=()=>{v.pause();o.remove()};x.onclick=close;o.onclick=e=>{if(e.target===o)close()};v.onended=close;o.append(v,x);document.body.append(o);v.play().catch(()=>{})}
function account(msg){if(!ONLINE())return show('Bruger','Brugere virker kun på spillets rigtige adresse.',[btn('Tilbage',menu,1)],null,'menu');
 if(AUTH&&!startSeen){const go=async()=>{wake();await syncLoad();startSeen=1;menu()};return show('Velkommen tilbage','',[btn('Spil som '+AUTH.u,go),btn('Skift bruger',()=>{rpc('qc_logout',{t:AUTH.t}).catch(()=>{});authOut();account()},1),btn('▶ Se traileren',showTrailer,1),btn(LANG==='en'?'Dansk':'English',()=>{store.set('qcLang',LANG==='en'?'da':'en');location.reload()},1)],panel(mk('p','st','Du er logget ind som '+AUTH.u+'. Dit spil gemmes automatisk.')),'menu','login')}
 if(AUTH){const p=mk('p','st',cloudMsg||'Dit spil gemmes automatisk på din bruger, så du kan fortsætte på alle dine enheder.');
  return show('Logget ind som '+AUTH.u,msg||'',[btn('Til spillet',menu),btn('Gem nu',async()=>{p.textContent='Gemmer …';await cloudSave();p.textContent=cloudMsg}),btn('Log ud',()=>{rpc('qc_logout',{t:AUTH.t}).catch(()=>{});authOut();menu()},1)],p,'menu')}
 const f=mk('form','nf login'),u=mk('input'),pw=mk('input');f.onsubmit=e=>e.preventDefault();u.name='username';pw.name='password';u.value=store.get('qcLastUser','')||'',st=mk('p','st',msg||'Vælg et brugernavn og en kode. Der skal ikke bruges e-mail.');u.placeholder='Brugernavn';u.maxLength=16;u.autocomplete='username';u.autocapitalize='none';pw.type='password';pw.placeholder='Kode (mindst 6 tegn)';pw.autocomplete='current-password';pw.maxLength=72;f.append(u,pw);pw.onkeydown=u.onkeydown=e=>{if(e.key==='Enter')go(false)};
 const go=async signup=>{const n=u.value.trim().replace(/\s+/g,' ').toLowerCase(),k=pw.value;if(!uOk(n)){st.textContent='Brugernavnet skal være 3–16 tegn: bogstaver, tal, _ og mellemrum.';return}if(k.length<6){st.textContent='Koden skal være mindst 6 tegn.';return}st.textContent=signup?'Opretter bruger …':'Logger ind …';
  try{const t=await rpc(signup?'qc_register':'qc_login',{u:n,p:k});if(typeof t!=='string')throw new Error('?');AUTH={t,u:n};startSeen=1;store.set('qcAuth',AUTH);store.set('qcLastUser',n);store.set('ndtName',n.slice(0,12));
   if(signup){SYNCED=1;await cloudSave();account('Brugeren er oprettet, og dit spil er gemt. Husk din kode – den kan ikke nulstilles.')}else{await syncLoad();startSeen=1;menu()}}catch(e){st.textContent=authErr(e)}};
 show('Log ind for at spille','',[btn('Log ind',()=>go(false)),btn('Opret bruger',()=>go(true),1),btn('▶ Se traileren',showTrailer,1),btn(LANG==='en'?'Dansk':'English',()=>{store.set('qcLang',LANG==='en'?'da':'en');location.reload()},1)],panel(st,f,mk('p','st lgw','Brug ikke den samme kode som andre steder. Glemmer du koden, kan den ikke nulstilles.')),'menu','login');$('bt').lastChild.classList.add('sm')}
async function cloudPull(){try{const c=await cloudLoad();if(!c){await cloudSave();return account('Der lå ikke noget gem på brugeren, så dit spil fra denne enhed er nu gemt.')}const d=readCode(c.code);if(!d)return account('Gemmet på brugeren kunne ikke læses.');
  const when=new Date(c.updated_at).toLocaleString('da-DK',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'});
  show('Hent dit spil?','Din bruger har et gem fra '+when+'. Vil du hente det? Det erstatter fremgangen på denne enhed.',[btn('Ja, hent det',()=>{useCode(d);cloudMsg='Hentet fra skyen';menu()}),btn('Nej, brug denne enhed',async()=>{await cloudSave();account('Dit spil fra denne enhed er gemt på brugeren.')},1)],null,'menu')}catch(e){if(String(e.message)==='bad_token')authOut();account(authErr(e))}}
// ===== baggrunde til login-skærmen =====
let LOGINBG=(()=>{const m=/[?&]bg=(\d)/.exec(location.search);return m?+m[1]:6})();const LGIMG=new Image();LGIMG.src=SEA&&['jul','hall','somm','paas'].includes(SEA.id)?'login-'+SEA.id+'.jpg':'login.jpg';
function buzzSide(bx,by,s=1){g.save();g.translate(bx,by);g.scale(s,s);g.lineJoin='round';
 el(90,2,92,6,'#0006');
 const body=()=>{g.beginPath();g.moveTo(6,-24);g.lineTo(3,-92);g.quadraticCurveTo(3,-110,20,-111);g.lineTo(128,-111);g.quadraticCurveTo(140,-111,145,-104);g.lineTo(166,-72);g.quadraticCurveTo(178,-66,179,-54);g.lineTo(180,-30);g.quadraticCurveTo(180,-24,174,-24);g.closePath()};
 body();g.fillStyle=INK;g.strokeStyle=INK;g.lineWidth=6;g.stroke();g.fill();body();g.fillStyle='#f7f8f6';g.fill();
 g.save();body();g.clip();rr(0,-33,190,12,0,'#3a4048');g.fillStyle='#e3e6e4';g.fillRect(0,-58,190,3);g.restore();
 // ruder: et sammenhængende mørkt bånd + forrude
 g.fillStyle='#1f2a35';g.beginPath();g.moveTo(14,-100);g.quadraticCurveTo(14,-104,19,-104);g.lineTo(130,-104);g.quadraticCurveTo(137,-104,140,-99);g.lineTo(158,-74);g.lineTo(14,-74);g.closePath();g.fill();
 g.globalAlpha=.22;poly('#ffffff',30,-103,46,-103,30,-76,22,-76);poly('#ffffff',118,-103,126,-103,112,-76,106,-76);poly('#ffffff',142,-97,150,-87,140,-76,134,-76);g.globalAlpha=1;
 limb(2.4,'#f7f8f6',62,-104,62,-74);limb(2.4,'#f7f8f6',112,-104,112,-74);
 // døre, håndtag, spejl
 g.strokeStyle='#b9c0c4';g.lineWidth=1.3;g.beginPath();g.moveTo(64,-72);g.lineTo(64,-42);g.moveTo(112,-72);g.lineTo(112,-42);g.stroke();rr(70,-68,12,3,1.5,'#9aa3a8');rr(118,-68,12,3,1.5,'#9aa3a8');
 rr(146,-82,10,7,3,INK);rr(147,-81,8,5,2,'#3a4048');
 // lys
 rr(164,-64,15,4,2,INK);rr(165,-63,13,2.4,1.2,'#fff6c8');el(178,-46,5,6,INK);el(178.5,-46,3.6,4.6,'#d7dde0');limb(1.1,'#6b757b',176.8,-49,178.5,-44.5,180,-49);rr(1,-68,6,22,3,INK);rr(2,-67,4,20,2,'#e5484d');
 // tekst
 txt('Omerror',90,-50,18,'#1d3f6e');limb(2.2,'#2fb8a6',58,-40,122,-40);
 // hjul
 for(const wx of[36,148]){g.fillStyle='#22282e';g.beginPath();g.arc(wx,-21,25,Math.PI,0);g.fill();el(wx,-20,21,21,INK);el(wx,-20,17.5,17.5,'#2a2f35');el(wx,-20,12,12,'#e2e7ea');for(let k=0;k<5;k++){const a=k*1.2566+.3;poly('#8f989d',wx+Math.cos(a-.25)*3,-20+Math.sin(a-.25)*3,wx+Math.cos(a-.12)*11,-20+Math.sin(a-.12)*11,wx+Math.cos(a+.12)*11,-20+Math.sin(a+.12)*11,wx+Math.cos(a+.25)*3,-20+Math.sin(a+.25)*3)}el(wx,-20,3.4,3.4,'#3a4048')}
 g.restore()}
function shopKiosk(){
 rr(476,-152,84,152,4,INK);rr(479,-149,78,149,3,'#3b2f4f');
 for(const y of[-116,-84]){rr(482,y,72,4,1,'#8a5a32');rr(482,y+4,72,2,0,'#0004')}
 // hylde 1: festhat, krone, solbriller
 poly(INK,488,-117,496,-139,504,-117);poly('#3f8fe0',490,-118,496,-135,502,-118);el(496,-138,3,3,'#ff6ad5');
 poly(INK,510,-117,510,-131,516,-124,521,-134,526,-124,532,-131,532,-117);poly(SUN,512,-118,512,-128,516,-121,521,-130,526,-121,530,-128,530,-118);
 el(542,-123,6,4.4,INK);el(552,-123,6,4.4,INK);limb(2,INK,546,-123,548,-123);el(542,-123,4.4,3,'#2b3a55');el(552,-123,4.4,3,'#2b3a55');
 // hylde 2: dragt på bøjle, gummiand
 limb(1.6,'#c9d0d4',500,-104,500,-98);poly(INK,488,-98,512,-98,514,-86,486,-86);poly('#e5484d',490,-96,510,-96,511,-87,489,-87);rr(497,-96,6,9,1,'#fff');
 el(536,-91,9,6,INK);el(536,-91,7.6,4.8,SUN);el(542,-98,5,5,INK);el(542,-98,3.8,3.8,SUN);poly('#ff8a2c',546,-99,551,-97,546,-95);el(543,-99,1,1,INK);
 // markise
 rr(470,-166,96,8,3,INK);for(let k=0;k<6;k++){const x=471+k*16;g.fillStyle=INK;g.beginPath();g.moveTo(x-1,-160);g.lineTo(x+17,-160);g.lineTo(x+17,-148);g.arc(x+8,-148,9,0,Math.PI);g.closePath();g.fill();g.fillStyle=k%2?'#fff6ea':'#e5484d';g.beginPath();g.moveTo(x+.5,-159);g.lineTo(x+15.5,-159);g.lineTo(x+15.5,-148);g.arc(x+8,-148,7.5,0,Math.PI);g.closePath();g.fill()}
 // skilt
 rr(484,-192,68,24,6,INK);rr(487,-189,62,18,4,SUN);txt('BUTIK',518,-179.5,14,INK);limb(2,INK,496,-168,496,-166);limb(2,INK,540,-168,540,-166);
 // disk
 rr(468,-60,100,60,5,INK);rr(471,-57,94,54,4,'#9a6235');rr(471,-57,94,7,3,'#b8794a');for(let k=0;k<3;k++)rr(476+k*31,-44,26,38,3,'#8a5530');
 rr(484,-40,68,18,4,INK);rr(486,-38,64,14,3,'#0c1a2a');star(496,-31,5.5);txt(SHOP.bank+' TE',523,-30.5,10.5,SUN);
 el(552,-63,7,4,INK);el(552,-63,5.6,3,'#e0b44a');limb(2,INK,552,-67,552,-71);el(552,-72,2,2,'#e0b44a')}

function lgBuzz(x,y,s){buzzSide(x,y,s)}
function lgTurb(x,y,h,a){limb(Math.max(2,h*.035),'#e8eef2',x,y,x,y-h);el(x,y-h,h*.04,h*.04,'#f4f4f4');for(let k=0;k<3;k++){const b=a+k*2.094;limb(Math.max(1.6,h*.03),'#f4f6f8',x,y-h,x+Math.cos(b)*h*.45,y-h+Math.sin(b)*h*.45)}}
function lgBug(x,y,s,c){at(x,y,s,()=>{el(0,-12,16,13,INK);el(0,-12,13.5,10.5,c);limb(2,INK,-6,-20,-3,-14,-7,-8);el(-5,-15,3.4,3.4,'#fff');el(5,-15,3.4,3.4,'#fff');el(-4.4,-14.6,1.6,1.6,INK);el(5.6,-14.6,1.6,1.6,INK);rr(-4,-8,8,2,1,INK)})}
function lgBubble(x,y,t,sz){g.font=sz+'px '+F;const w=g.measureText(t).width+22;rr(x-w/2,y-sz-6,w,sz+14,10,INK);rr(x-w/2+2,y-sz-4,w-4,sz+10,8,'#fff');poly('#fff',x-8,y+5,x+4,y+5,x-12,y+18);txt(t,x,y-sz/2+1,sz,INK)}
function lgLogo(x,y,sz,t){const W=['QC','MOD','VERDEN'],C=['#e5484d','#ffd23d','#2fa866','#3f7fd6','#ff8a2c','#b46cf0'];let ci=0;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
 W.forEach((w,li)=>{const s=sz*(li===1?.6:1),yy=y+[0,sz*.82,sz*1.55][li];g.font=s+'px '+F;let tw=0;for(const ch of w)tw+=g.measureText(ch).width*1.02;let xx=x-tw/2;
  for(const ch of w){const cw=g.measureText(ch).width*1.02,b=calm?0:Math.sin(t*4+ci*.7)*s*.05,cx=xx+cw/2;g.save();g.translate(cx,yy+b);g.rotate(((ci%3)-1)*.06);g.lineWidth=s*.28;g.strokeStyle=INK;g.strokeText(ch,0,s*.06);g.lineWidth=s*.12;g.strokeStyle='#fff';g.strokeText(ch,0,0);g.fillStyle=C[ci%C.length];g.fillText(ch,0,0);g.globalAlpha=.15;g.fillStyle='#fff';g.fillText(ch,-s*.03,-s*.05);g.globalAlpha=1;g.restore();xx+=cw;ci++}})}
function lgCloud(x,y,s){for(const[a,b,r]of[[0,0,30],[28,-10,26],[55,2,24],[-26,6,20],[22,12,28]])el(x+a*s,y+b*s,r*s,r*s*.8,'#ffffff')}
function lgSpark(x,y,r){g.save();g.translate(x,y);g.fillStyle='#fff';g.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,q=i%2?r*.25:r;g.lineTo(Math.cos(a)*q,Math.sin(a)*q)}g.closePath();g.fill();g.restore()}
function lgLogo1(x,y,sz,t){const w='QC MOD VERDEN',C=['#e5484d','#ffd23d','#2fa866','#3f7fd6','#ff8a2c','#b46cf0'];g.font=sz+'px '+F;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';let tw=0;for(const ch of w)tw+=g.measureText(ch).width;let xx=x-tw/2,ci=0;
 for(const ch of w){const cw=g.measureText(ch).width;if(ch!==' '){const b=calm?0:Math.sin(t*4+ci*.7)*sz*.05;g.save();g.translate(xx+cw/2,y+b);g.rotate(((ci%3)-1)*.05);g.lineWidth=sz*.3;g.strokeStyle=INK;g.strokeText(ch,0,sz*.06);g.lineWidth=sz*.13;g.strokeStyle='#fff';g.strokeText(ch,0,0);g.fillStyle=C[ci%C.length];g.fillText(ch,0,0);g.restore();ci++}xx+=cw}}
function loginPhoto(){if(!LGIMG.complete||!LGIMG.naturalWidth)return loginBright();const t=calm?0:T,iw=LGIMG.naturalWidth,ih=LGIMG.naturalHeight,z=Math.max(vw/iw,vh/ih)*(1.03+.02*Math.sin(t*.25)),w=iw*z,h=ih*z,x=(vw-w)*.35+Math.sin(t*.18)*6,y=(vh-h)*.4;
 g.drawImage(LGIMG,x,y,w,h);
 for(let i=0;i<14;i++){const a=(Math.sin(t*2.6+i*1.9)+1)/2;g.globalAlpha=a*.9;lgSpark(vw*((i*.173)%0.62)+vw*.02,vh*(.12+((i*.29)%0.78)),2+a*6);g.globalAlpha=1}
 const G=g.createLinearGradient(vw*.55,0,vw,0);G.addColorStop(0,'rgba(20,40,80,0)');G.addColorStop(1,'rgba(20,40,80,.25)');g.fillStyle=G;g.fillRect(0,0,vw,vh);
 lgLogo1(vw-Math.min(330,vw*.38)/2-Math.max(14,vw*.03),Math.min(40,vh*.09),Math.min(34,vw*.034,vh*.075),t)}
function loginBright(){const t=calm?0:T;
 const G=g.createLinearGradient(0,0,0,vh);G.addColorStop(0,'#2f8fe8');G.addColorStop(.55,'#8fd0ff');G.addColorStop(1,'#d8f2ff');g.fillStyle=G;g.fillRect(0,0,vw,vh);
 for(let i=0;i<5;i++)lgCloud(((i*vw*.27+t*14*(1+i%2))%(vw+240))-120,vh*(.12+(i%3)*.12),.7+(i%3)*.35);
 // bakker med vindmøller og fabrik
 g.fillStyle='#5cc46a';g.beginPath();g.moveTo(0,vh*.78);for(let x=0;x<=vw;x+=20)g.lineTo(x,vh*.72+Math.sin(x/vw*5)*vh*.05);g.lineTo(vw,vh);g.lineTo(0,vh);g.fill();
 for(const[x,h,sp]of[[.08,.34,1.4],[.2,.26,1],[.33,.3,1.2]])lgTurb(vw*x,vh*.76+Math.sin(x*5)*vh*.05,vh*h,t*sp+x*7);
 g.fillStyle='#3fae55';g.beginPath();g.moveTo(0,vh*.9);for(let x=0;x<=vw;x+=20)g.lineTo(x,vh*.86+Math.sin(x/vw*3+1)*vh*.04);g.lineTo(vw,vh);g.lineTo(0,vh);g.fill();
 // stjerner og gnister
 for(let i=0;i<6;i++){const u=(t*.25+i/6)%1;star(vw*(.06+i*.09)+Math.sin(t+i)*8,vh*(.2+((i*37)%5)*.1)-u*20,8+(i%3)*4)}
 for(let i=0;i<10;i++){const a=(Math.sin(t*3+i*1.7)+1)/2;g.globalAlpha=a;lgSpark(vw*((i*.137)%0.6)+vw*.02,vh*(.15+((i*.31)%0.7)),3+a*6);g.globalAlpha=1}
 // banditten jagter i baggrunden
 const bs=Math.min(1,vh/430),bx=vw*.08+((t*30)%40),by=vh*.9;at(bx,by-Math.abs(Math.sin(t*9))*6,bs,()=>FIG.bandit(1,{st:(t%3)<1?'yell':'run',run:t*13}));
 // QC'en springer frem mod os
 const ps=Math.min(3.3,vh/112),px=vw*.33,py=vh*1.12-Math.abs(Math.sin(t*2.4))*vh*.06;ndt(px,py,ps,1,{qc:1,fear:2,mv:1,run:t*9});
 at(vw*.5,vh*1.02-Math.abs(Math.sin(t*2.4+1))*vh*.05,Math.min(2.6,vh/150),()=>petDraw(5,0,0,1,1));
 for(let i=0;i<5;i++){const u=(t*1.6+i/5)%1;g.globalAlpha=1-u;el(px+ps*30+u*vw*.12,py-ps*40-u*30,4+u*6,3+u*4,'#bfe9ff');g.globalAlpha=1}
 lgLogo(vw*.24,vh*.17,Math.min(64,vh*.15),t)}
function loginChase(){const t=calm?0:T,vx=vw*.5,vy=vh*.36,gy=vh*1.05;
 const G=g.createLinearGradient(0,0,0,vh);G.addColorStop(0,'#1b2433');G.addColorStop(1,'#0e131c');g.fillStyle=G;g.fillRect(0,0,vw,vh);
 // lys for enden af hallen
 const L=g.createRadialGradient(vx,vy,4,vx,vy,vh*.5);L.addColorStop(0,'#fff6d0');L.addColorStop(.25,'#ffd98066');L.addColorStop(1,'#ffd98000');g.fillStyle=L;g.fillRect(0,0,vw,vh);rr(vx-vw*.04,vy-vh*.12,vw*.08,vh*.12,3,'#fff4c8');
 // gulv
 g.fillStyle='#2a3240';g.beginPath();g.moveTo(vx-vw*.04,vy);g.lineTo(vx+vw*.04,vy);g.lineTo(vw*1.3,gy);g.lineTo(-vw*.3,gy);g.closePath();g.fill();
 g.strokeStyle='#ffd23d';g.lineWidth=2;for(const s of[-1,1]){g.beginPath();g.moveTo(vx+s*vw*.012,vy);g.lineTo(vx+s*vw*.3,gy);g.stroke()}
 const N=9;for(let k=0;k<N;k++){const u=((k+t*1.8)%N)/N,e=u*u*u,y=vy+(gy-vy)*e,hw=vw*.04+(vw*.8)*e;g.globalAlpha=.25+e*.5;rr(vx-hw,y,hw*2,2+e*8,0,'#3d4757');
  // søjler i siderne
  for(const s of[-1,1]){const x=vx+s*(vw*.06+vw*.75*e),h=vh*.05+vh*1.1*e;rr(x-(3+e*22)/2,y-h,3+e*22,h,2,'#3a4556');rr(x-(3+e*22)/2,y-h,3+e*22,4+e*10,2,'#ffd23d')}
  // lamper i loftet
  el(vx+(k%2?-1:1)*vw*.02*(1+e*12),vy-vh*.06-(vh*.5)*e,2+e*16,1+e*5,'#fff6c0')}g.globalAlpha=1;
 // fartstriber
 for(let i=0;i<14;i++){const a=i*2.4+1,u=((t*1.2+i*.37)%1),r0=vh*.1+u*vh*.9;g.globalAlpha=(1-u)*.35;limb(1.5+u*2,'#fff',vx+Math.cos(a)*r0,vy+Math.sin(a)*r0*.7,vx+Math.cos(a)*(r0+30+u*60),vy+Math.sin(a)*(r0+30+u*60)*.7)}g.globalAlpha=1;
 // flyvende papirer
 for(let i=0;i<5;i++){const u=((t*.9+i*.21)%1),x=vx+(i%2?1:-1)*(20+u*vw*.6),y=vy+u*u*vh*.6;at(x,y,.4+u*1.4,()=>{g.rotate(u*8+i);rr(-11,-14,22,28,2,INK);rr(-9.5,-12.5,19,25,1,'#fff');for(let k=0;k<4;k++)rr(-7,-9+k*5,14-k*2,1.6,1,'#9aa3b5')})}
 // banditten bagved, kommer nærmere og falder tilbage
 const bs=Math.min(1,vh/520)*(.62+.08*Math.sin(t*.8)),bx=vw*.36+Math.sin(t*.6)*vw*.03,by=vh*.8+Math.sin(t*.8)*vh*.03,yell=(t%4)<1.4;
 el(bx,by+2,40*bs,7*bs,'#0006');at(bx,by-Math.abs(Math.sin(t*9))*6*bs,bs,()=>FIG.bandit(1,{st:yell?'yell':'run',run:t*13}));
 if(yell){lgBubble(bx-vw*.02,by-vh*.42*bs/.62,'FRESH MEAT!',Math.round(18*Math.min(1.2,vh/390)))}
 // QC'en forrest, skræmt og på flugt
 const ps=Math.min(2.6,vh/150),px=vw*.62,py=vh*.99-Math.abs(Math.sin(t*10))*vh*.025;
 for(let i=0;i<4;i++){const u=((t*2.4+i/4)%1);g.globalAlpha=(1-u)*.5;el(px-vw*.04-u*vw*.08,vh*.99-u*vh*.02,(6+u*16)*ps/2,(4+u*8)*ps/2,'#b9c0c8')}g.globalAlpha=1;
 el(px,vh*.995,26*ps/2,6*ps/2,'#0007');ndt(px,py,ps,1,{qc:1,fear:4,mv:1,run:t*16});
 for(let i=0;i<2;i++){const u=((t*1.8+i*.5)%1);g.globalAlpha=1-u;el(px-12*ps+i*6*ps,py-60*ps-u*18,3*ps/2,4.5*ps/2,'#7fd3ff');g.globalAlpha=1}
 // Thomas løber med som minion
 petDraw(5,px+vw*.13,vh*.99-Math.abs(Math.sin(t*12+1))*vh*.03,1,1);
 g.fillStyle='#0b0a1488';g.fillRect(0,0,vw,vh*.08)}
function loginScene(){if(LOGINBG===6)return loginPhoto();if(LOGINBG===5)return loginBright();if(!LOGINBG)return loginChase();const k=LOGINBG,gy=vh*.94,cx=vw/2;
 if(k===1){// plakat: QC mod alle bosserne
  const G=g.createLinearGradient(0,0,0,vh);G.addColorStop(0,'#1a1036');G.addColorStop(.6,'#3b1d4a');G.addColorStop(1,'#14101f');g.fillStyle=G;g.fillRect(0,0,vw,vh);
  g.save();g.globalAlpha=.16;g.translate(vw*.5,vh*.1);g.rotate(-.35);rr(-vw*.7,-30,vw*1.4,60,30,'#cfd8e3');g.restore();
  for(let i=0;i<16;i++){const a=i/16*Math.PI*2+(calm?0:T*.05);g.globalAlpha=.06;poly('#ffd23d',cx,gy-120,cx+Math.cos(a)*vw,gy-120+Math.sin(a)*vw,cx+Math.cos(a+.12)*vw,gy-120+Math.sin(a+.12)*vw)}g.globalAlpha=1;
  rr(0,gy,vw,vh-gy,0,'#0d0a16');
  const row=[['tang',.18,-1],['bo',.3,-1],['jari',.42,-1],['piet',.58,1],['jorgen',.7,1],['luther',.82,1]],back=[['tl',.1],['palle',.24],['morten',.37],['kasper',.63],['amr',.76],['gl',.9]];
  for(const[f,x]of back){g.globalAlpha=.55;at(vw*x,gy-vh*.05,Math.min(.8,vh/700),()=>FIG[f](x<.5?1:-1,{walk:calm?0:T*3}));g.globalAlpha=1}
  for(const[f,x,d]of row)at(vw*x,gy,Math.min(1,vh/560),()=>FIG[f](-d,{walk:calm?0:T*4}));
  at(cx+vw*.02,gy,Math.min(1.2,vh/470),()=>FIG.jhh(-1,{st:'yellT'}));
  ndt(cx-vw*.06,gy,Math.min(2.2,vh/250),1,{qc:1,fear:0,still:calm,run:T*8});
  for(let i=0;i<5;i++)star(vw*(.08+i*.21),vh*(.14+(i%2)*.06),10+(i%3)*3)}
 else if(k===2){// en bane i fuld gang
  const G=g.createLinearGradient(0,0,0,vh);G.addColorStop(0,'#5a3d2b');G.addColorStop(1,'#2e1f16');g.fillStyle=G;g.fillRect(0,0,vw,vh);
  for(let x=-20;x<vw;x+=120){rr(x,vh*.18,100,gy-vh*.18,4,'#7a4c2c');for(let y=vh*.22;y<gy-20;y+=46){rr(x+6,y,88,6,2,'#5a361e');for(let b=0;b<8;b++)rr(x+10+b*10,y-30+((b*7+x)%9),8,30-((b*7+x)%9),2,['#c0392b','#2a9d8f','#e9c46a','#6a4c93','#f4a261'][(b+x/120|0)%5])}}
  rr(0,gy,vw,vh-gy,0,'#3a2418');rr(0,gy,vw,6,0,'#8a5a3a');
  blade(vw*.32,gy-vh*.26,vw*.18);blade(vw*.6,gy-vh*.4,vw*.14);
  lgBug(vw*.22,gy,1.6,'#e5484d');lgBug(vw*.68,gy-vh*.4,1.4,'#7fc8ff');lgBug(vw*.5,gy,1.5,'#9fd06a');
  for(let i=0;i<4;i++)at(vw*(.3+i*.12),vh*(.12+((i*37)%5)*.04)+(calm?0:(T*80+i*60)%(vh*.3)),1,()=>{g.rotate(i+(calm?0:T*2));rr(-15,-10,30,20,3,INK);rr(-13,-8,26,16,2,['#c0392b','#2a9d8f','#e9c46a','#6a4c93'][i]);rr(-13,-2,26,3,0,PAPER)});
  for(let i=0;i<4;i++)star(vw*(.08+i*.05),gy-vh*.2,8);
  ndt(vw*.4,gy-vh*.1,Math.min(1.9,vh/280),1,{qc:1,fear:1,mv:1,run:T*14});
  for(let i=0;i<4;i++){const u=((calm?0:T*2)+i/4)%1;el(vw*.46+u*vw*.2,gy-vh*.16+u*u*20,5,4,'#7fd3ff')}
  at(vw*.86,gy,Math.min(1.25,vh/450),()=>FIG.tang(-1,{tell:1}));lgBubble(vw*.7,gy-vh*.3,'Har du læst ZCI?',18)}
 else if(k===3){// fabrikken ved solnedgang
  const G=g.createLinearGradient(0,0,0,vh);G.addColorStop(0,'#2b4c7e');G.addColorStop(.55,'#f2a65a');G.addColorStop(1,'#f7d08a');g.fillStyle=G;g.fillRect(0,0,vw,vh);
  el(vw*.72,vh*.48,vh*.12,vh*.12,'#ffe7a0');
  for(const[x,h,s]of[[.08,.5,1.1],[.2,.38,.9],[.88,.55,1],[.97,.4,.8],[.62,.3,.7]])lgTurb(vw*x,gy-vh*.12,vh*h,(calm?0:T*s)+x*9);
  rr(vw*.22,gy-vh*.4,vw*.42,vh*.4,6,INK);rr(vw*.22+3,gy-vh*.4+3,vw*.42-6,vh*.4-6,4,'#c9d2dc');for(let i=0;i<6;i++)rr(vw*.22+3,gy-vh*.4+10+i*vh*.055,vw*.42-6,3,0,'#aab5c2');
  rr(vw*.34,gy-vh*.34,vw*.18,vh*.08,6,'#2fb8a6');txt('VINGEFABRIK',vw*.43,gy-vh*.3,Math.min(22,vw*.025),'#fff');rr(vw*.46,gy-vh*.2,vw*.1,vh*.2,3,'#3b4350');
  g.save();g.translate(vw*.3,gy-vh*.43);g.rotate(-.06);rr(0,-10,vw*.5,20,10,INK);rr(2,-8,vw*.5-4,16,8,'#eef2f6');g.restore();
  rr(0,gy-vh*.12,vw,vh*.12+vh*.06,0,'#4a4f58');for(let x=(calm?0:-(T*120)%80);x<vw;x+=80)rr(x,gy-vh*.06,40,4,2,'#f2e6b0');rr(0,gy,vw,vh,0,'#2c6b3f');
  lgBuzz(vw*.08+(calm?0:(T*60)%(vw*.4)),gy-vh*.03,Math.min(1.1,vh/420));
  ndt(vw*.8,gy-vh*.04,Math.min(1.8,vh/300),-1,{qc:1,fear:0,still:1})}
 else {// bosskamp mod Jan
  const G=g.createLinearGradient(0,0,0,vh);G.addColorStop(0,'#3a4a5c');G.addColorStop(1,'#1e2733');g.fillStyle=G;g.fillRect(0,0,vw,vh);
  rr(vw*.12,vh*.1,vw*.3,vh*.3,8,INK);rr(vw*.12+4,vh*.1+4,vw*.3-8,vh*.3-8,6,'#f4f6f8');txt('Q4 RESULTATER',vw*.27,vh*.15,16,INK);for(let i=0;i<5;i++)rr(vw*.15+i*vw*.05,vh*.36-(i*13+9)%60-10,vw*.03,(i*13+9)%60+10,2,['#2fa866','#e5484d','#3f7fd6','#ffd23d','#e5484d'][i]);
  rr(0,gy,vw,vh-gy,0,'#161d26');rr(vw*.5,gy-vh*.12,vw*.36,vh*.12,6,'#6b4a33');
  const bx=vw*.72;at(bx,gy,Math.min(1.45,vh/390),()=>FIG.jhh(-1,{st:'yellT',tell:1}));
  lgBubble(bx-vw*.2,gy-vh*.36,'EVALUER SELV!',22);lgBubble(bx+vw*.17,gy-vh*.42,'STEP Y!',18);
  ndt(vw*.18,gy,Math.min(2,vh/260),1,{qc:1,fear:2,still:calm});
  for(let i=0;i<6;i++){const u=((calm?0:T*1.6)+i/6)%1;el(vw*.25+u*(bx-vw*.28),gy-vh*.2-Math.sin(u*Math.PI)*vh*.08,6,5,'#7fd3ff')}
  rr(vw*.3,vh*.06,vw*.4,14,7,INK);rr(vw*.3+3,vh*.06+3,(vw*.4-6)*.35,8,4,'#e5484d');txt('JAN',vw*.5,vh*.06-10,16,'#fff',INK)}
 g.fillStyle='#0b0a1488';g.fillRect(0,0,vw,vh*.08)}
// ---- del spillet: kun spillets faste offentlige link, aldrig kladden, parametre eller spillerdata
const SHARE_URL='https://jespergaarn.github.io/qc-mod-verden/';
function shareGame(){wake();const d={title:'QC mod Verden',text:'Prøv QC mod Verden!',url:SHARE_URL};
 // Delingsmenuen skal åbnes direkte i klikket. Lukker spilleren den, sker der ikke mere.
 if(navigator.share)try{navigator.share(d).catch(e=>{if(!e||e.name!=='AbortError')shareCopy()});return}catch(e){}
 shareCopy()}
async function shareCopy(){try{await navigator.clipboard.writeText(SHARE_URL);toast('Linket er kopieret. Send det til en kollega!');return}catch(e){}
 if(S.mode!=='menu')return;const a=mk('textarea'),st=mk('p','st','Hold fingeren på linket, eller tryk Ctrl+C, og vælg Kopiér.'),old=()=>{a.focus();a.select();a.setSelectionRange(0,SHARE_URL.length);try{return document.execCommand('copy')}catch(e){return false}};
 a.id='dellink';a.readOnly=true;a.value=SHARE_URL;a.rows=1;a.setAttribute('aria-label','Link til spillet');a.onfocus=()=>a.select();
 show('Del spillet','',[btn('Til menuen',menu,1)],panel(mk('strong','','Link til spillet'),a,st),'menu');if(old())st.textContent='Linket er kopieret. Send det til en kollega!'}
function saveScreen(){const c=makeCode(),a=mk('textarea'),st=mk('p','st','Koden er din gemte fremgang lige nu.'),cp=btn('Kopiér koden',async()=>{let ok=false;try{await navigator.clipboard.writeText(c);ok=true}catch(e){a.focus();a.select();a.setSelectionRange(0,c.length);try{ok=document.execCommand('copy')}catch(x){}}st.textContent=ok?'Kopieret! Send den til dig selv, fx i en besked eller en note.':'Koden er markeret. Hold fingeren på den, og vælg Kopiér.'});
 a.id='kode';a.readOnly=true;a.value=c;a.rows=2;a.setAttribute('aria-label','Din gem-kode');a.onfocus=()=>a.select();cp.classList.add('sm');
 const i=mk('textarea'),s2=mk('p','st','Har du en kode fra en anden telefon eller computer?');let d=null;const us=btn('Hent fremgang',()=>{if(d){useCode(d);d=null;menu();return}d=readCode(i.value);if(!d){s2.textContent=i.value.trim()?'Koden virker ikke. Tjek, at du fik det hele med.':'Sæt koden ind i feltet først.';return}s2.textContent='Fundet: '+int(d.b,0,99999)+' TE og niveau '+Math.min(5,int(d.n,0,5)+1)+'. Det erstatter din fremgang her.';us.textContent='Ja, erstat den'},1);
 i.id='indkode';i.rows=2;i.placeholder='Sæt koden ind her';i.autocapitalize='off';i.spellcheck=false;i.setAttribute('autocorrect','off');i.setAttribute('aria-label','Sæt gem-kode ind');i.oninput=()=>{d=null;us.textContent='Hent fremgang'};i.onfocus=()=>$('over').classList.add('typing');us.classList.add('sm');
 const w=mk('div','two');w.append(panel(mk('strong','','Tag din fremgang med'),a,st,cp),panel(mk('strong','','Sæt en kode ind'),i,s2,us));show('Gem-kode','',[btn('Til menuen',menu,1)],w,'menu')}
function disclaimer(){const w=panel(mk('p','big','Det her spil er lavet med kærlighed og kun for sjov.'),mk('p','','Alt er fri fantasi og vildt overdrevet. Det er ikke ment som hån mod nogen på nogen tænkelig måde. Er du med som boss, er det, fordi du er en del af holdet.'));w.classList.add('dis');
 show('Før du går i gang','',[btn('Forstået, lad os spille',menu)],w,'menu')}
function guide(){const L=(h,a)=>{const o=mk('ul');for(const t of a)o.append(mk('li','',t));return panel(mk('strong','',h),o)},w=mk('div','two'),key=!touch;
 w.append(L('Sådan spiller du',[key?'Pile: løb. Mellemrum: hop. X: skyd.':'Hop oven på afvigelserne, eller skyd dem.','Brug TE-stjerner på opgraderinger. Resten går til butikken.','Blå potion: immun. Gul: turbo.','Værktøj, du har med hjem, gemmes. Byg udstyr på arbejdsbænken, og vælg det på knagerækken.','Diplomer giver TE første gang, du klarer dem.','Hver bane giver op til 5 stjerner: klaret, hurtig, ikke ramt, alt samlet og ingen missede skud. Piet kræver 3 i snit.','Lilla pileknapper? Så går du modsat.','Slå Piet for at åbne næste niveau.']),
  L('Sådan gemmer du',['Spillet gemmer selv efter hver bane.','Brug altid samme browser, ikke Messenger.','Undgå privat vindue, og slet ikke browserdata.','Ny telefon? Kopiér din Gem-kode, og sæt den ind på den nye.']));
 show('Guide','',[btn('Til menuen',menu,1),btn('Gem-kode',()=>saveScreen(),1),btn('Om spillet',disclaimer,1)],w,'menu')}
function figure(){const w=document.createElement('div'),c=document.createElement('canvas'),o=document.createElement('div');w.id='fg';o.id='fo';c.width=260;c.height=300;
 const pv=()=>{const z=g;g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,260,300);ndt(78,262,3.5,1,{qc:0,fear:0,still:1});ndt(192,262,2.6,1,{qc:1,fear:3,still:1});g=z};
 for(const k in LOOK){const r=document.createElement('div'),a=document.createElement('button'),t=document.createElement('span'),b=document.createElement('button'),L=LOOK[k],u=()=>{t.textContent=L.t+': '+L.o[ME[k]][0];pv()};a.textContent='‹';b.textContent='›';a.ariaLabel=L.t+' forrige';b.ariaLabel=L.t+' næste';
  const go=n=>()=>{ME[k]=(ME[k]+n+L.o.length)%L.o.length;store.set('qcMe',ME);u()};a.onclick=go(-1);b.onclick=go(1);r.append(a,t,b);o.append(r);u()}
 {const r=mk('div'),a=mk('button','','‹'),t=mk('span'),b=mk('button','','›'),ok=TITLES.map((x,i)=>i).filter(titleOk),u=()=>{t.textContent='Titel: '+(TITLES[SHOP.title|0]||TITLES[0])[1]+' ('+ok.length+'/'+TITLES.length+')'},go=n=>()=>{let j=ok.indexOf(SHOP.title|0);if(j<0)j=0;SHOP.title=ok[(j+n+ok.length)%ok.length];saveShop();u()};a.onclick=go(-1);b.onclick=go(1);r.append(a,t,b);o.append(r);u()}
 w.append(c,o);show('Din figur','',[btn('Færdig',menu)],w,'menu')}
const SB={url:'https://tflbcgnjmoohccjrvbnz.supabase.co',key:'sb_publishable_sN6TeBz37nmU1KhrHTLVSg_bp9YlfIi'},NEWURL='https://jespergaarn.github.io/qc-mod-verden/',HOSTOK=location.protocol==='file:'||/github\.io$/.test(location.hostname),ONLINE=()=>!!(SB.url&&SB.key)&&HOSTOK,
 sbReq=(q,o={})=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),10000);return fetch(SB.url+'/rest/v1/'+q,{...o,signal:c.signal,headers:{apikey:SB.key,...(SB.key.startsWith('eyJ')?{Authorization:'Bearer '+SB.key}:{}),'Content-Type':'application/json',...(o.headers||{})}}).then(x=>{clearTimeout(t);if(!x.ok)throw new Error(x.status);return o.method?null:x.json()})},
 SBV=7,sbSend=row=>{if(!ONLINE())return;const p=store.get('qcPend',[]),q=(Array.isArray(p)?p:[]).filter(x=>x&&x.ver===SBV);if(row)q.push({...row,ver:SBV});store.set('qcPend',q.slice(-10));const go=()=>{const a=store.get('qcPend',[]);if(!a.length)return;sbReq('scores',{method:'POST',headers:{Prefer:'return=minimal'},body:JSON.stringify(a[0])}).then(()=>{const b=store.get('qcPend',[]);b.shift();store.set('qcPend',b);go()}).catch(()=>{})};go()};
const lvTxt=(l,v)=>v>=5?(l>=30?'Slog Piet':l===29?'Slog Jan':'Bane '+(l+1)):(v?l>=7:false)?'Slog Piet':(v?l===6:l>=4)?'Slog Jan':'Bane '+(l+1);
function boardList(l,hi){const o=document.createElement('ol');o.id='lb';l.forEach((r,i)=>{const li=document.createElement('li');if(i===hi)li.className='me';for(const[c,t]of[['rk',i+1],['nm',r.n],['lv',lvTxt(r.l,r.v)],['wv','Niv. '+(r.w||1)],['sc',r.s]]){const e=document.createElement('span');e.className=c;e.textContent=t;li.append(e)}o.append(li)});return o}
function showBoard(hi,tab,mine){tab=tab||(ONLINE()?'all':'me');
 const tabs=ONLINE()?[['all','Alle spillere'],['me','Denne telefon']].map(([k,t])=>{const b=btn(t,()=>showBoard(-1,k,mine),1);b.classList.add('sm');if(k===tab)b.classList.add('on');return b}):[];
 const back=btn('Til menuen',menu);
 if(tab==='all'){const p=mk('p','',"Henter listen …"),box=mk('div','');box.append(mk('p','st','Listen viser, hvem der er nået længst i spillet, ikke hvem der har flest point.'),p);if(ONL.n)box.prepend(mk('p','st onlst','🟢 '+_T('Online nu')+' ('+ONL.n+'): '+onlTxt()));show('Leaderboard','',[back,...tabs],box,'menu');
  sbReq('level_scores?select=name,lv,w,created_at&ver=gte.'+SBV+'&order=created_at.asc&limit=20000').then(a=>{if(S.mode!=='menu'||$('ot').textContent!=='Leaderboard')return;const P={},NL=LV.filter((d,i)=>i!==12).length,PI=LV.findIndex(d=>d.kind==='piet');
   for(const x of a){if(x.lv===12||!(x.w>=1&&x.w<=NIV.length))continue;const q=P[x.name]||(P[x.name]={n:x.name,lv:{},done:0,t:0});const k=x.w;(q.lv[k]||(q.lv[k]=new Set())).add(x.lv);if(x.lv===PI&&k>q.done){q.done=k}q.last=x.created_at}
   const rows=Object.values(P).map(q=>{const cur=Math.min(NIV.length,q.done+1),c=q.done>=NIV.length?NL:(q.lv[cur]?q.lv[cur].size:0);return{n:q.n,done:q.done,cur,c,key:q.done*100+c,last:q.last}}).sort((x,y)=>y.key-x.key||String(x.last).localeCompare(String(y.last)));
   if(!rows.length){p.textContent='Ingen resultater endnu.';return}const me=store.get('ndtName',''),ol=mk('ol');ol.id='lb';
   rows.slice(0,30).forEach((r,i)=>{const li=mk('li',r.n===me?'me':'');li.append(mk('b','',i+1),mk('span','',r.n),mk('b','',r.done>=NIV.length?'Gennemført':'Niveau '+r.cur),mk('span','wv',r.done>=NIV.length?'Alle '+NIV.length+' niveauer':r.c+' af '+NL+' baner'),mk('span','wv',r.done?'✓ niv. '+r.done:''));ol.append(li)});p.replaceWith(ol)})
  .catch(()=>{p.textContent='Kunne ikke hente listen. Tjek internettet, og prøv igen.'});return}
 const l=board();if(!l.length){const e=document.createElement('p');e.textContent='Ingen resultater endnu på denne telefon.';show('Leaderboard','',[back,...tabs],e,'menu');return}
 let sure=false;const clr=btn('Ryd listen',()=>{if(!sure){sure=true;clr.textContent='Tryk igen for at slette alt';return}store.set('ndtBoard',[]);showBoard(-1,'me')},1);clr.classList.add('sm');
 show('Leaderboard','',[back,...tabs,clr],boardList(l,hi),'menu')}
function nameForm(title,text,lv,more=[]){const gained=run.banked?0:run.st;bankRun(run);if(gained)text+=' '+gained+' TE er lagt i din opsparing til butikken.';const f=document.createElement('form'),l=document.createElement('label'),n=document.createElement('input'),s=btn('Gem',()=>{});f.id='nf';l.htmlFor='name';l.textContent='Skriv dit navn til leaderboardet';n.id='name';n.maxLength=12;n.autocomplete='off';n.enterKeyHint='done';n.value=store.get('ndtName','');n.onfocus=()=>$('over').classList.add('typing');n.placeholder='Navn';s.type='submit';s.onclick=null;
 const r=document.createElement('div');r.append(n,s);f.append(l,r);
 f.onsubmit=e=>{e.preventDefault();const v=n.value.trim().slice(0,12);if(!v){l.textContent='Du skal skrive et navn først';n.focus();return}n.blur();store.set('ndtName',v);const row={n:v,s:run.score,l:lv,v:5,w:run.w||1,d:Date.now()},b=board();b.push(row);b.sort((a,c)=>c.s-a.s||a.d-c.d);const t=b.slice(0,20);store.set('ndtBoard',t);store.set('qcRun',null);sbSend({name:v,score:row.s,lvl:lv,w:row.w});const i=t.indexOf(row);showBoard(i,ONLINE()?'all':'me',row);if(i>0)document.querySelector('#lb .me')?.scrollIntoView({block:'nearest'})};
 show(title,text,more,f,'end')}
const RATE_MIN=2.5,rateAvg=()=>{const n=NL()-1;let t=0;for(let i=0;i<n;i++)t+=(run.rate&&run.rate[i])|0;return t/n},pietLocked=()=>Array.isArray(run.rate)&&run.lv>=NL()-1&&rateAvg()<RATE_MIN;
function rateLevel(){const z=run.lvs||{},L=S.L,lim=Math.round(W().t*.4),sTot=L.s.filter((a,i)=>!(i%6===3||i%6===5)).length,c=[['Bane klaret',1],['Hurtig: mindst '+lim+' sek. tilbage',S.left>=lim],['Ikke ramt',!z.hits],['Samlet alt værktøj og alle stjerner',S.bag.length>=L.g.length&&z.sg>=sTot],['Ingen missede skud',!z.miss]],n=c.filter(x=>x[1]).length;
 if(Array.isArray(run.rate)){run.rate[S.pos]=Math.max(run.rate[S.pos]|0,n)}if(n===5)achGet('perfekt');
 const li=mk('li','rate'),st=mk('div','stars');for(let i=0;i<5;i++)st.append(mk('i',i<n?'on':'','★'));const cl=mk('div','crit');for(const[t,ok]of c)cl.append(mk('span',ok?'ok':'',(ok?'✓ ':'✗ ')+t));li.append(st,cl);return li}
function achLevel(){const z=run.lvs||{},L=S.L,k=D().kind;if(k!=='bandit'){achGet('b_'+k);achCheck('boss')}if(((run.rate||[])[S.pos]|0)===5)achStat('perf');if(k==='piet'){achStat('pietW');const N=NL(),rt=run.rate||[];if(rt.length>=N-1&&rt.slice(0,N-1).every(v=>(v|0)===5))achGet('fos_flaw');if(!run.th)achGet('fos_nohit');if((run.el||0)+S.el<900)achGet('fos_speed');if((run.w||1)>=5&&Object.values(run.up||{}).every(v=>!v))achGet('fos_n5nu')}if(run.score>=100000)achGet('fos_100k');if(!AUTO(k))achGet('boss1');if(!z.hits)achGet('uskadt');if(S.bag.length>=L.g.length)achGet('kuffert');if(S.kills>=L.b.length+L.f.length)achGet('afvig');if(z.sg>=L.s.filter((a,i)=>!(i%6===3||i%6===5)).length)achGet('stjerner');if(S.left>=60)achGet('lyn');if(S.mmk)achGet('mini');
 if(RK.includes(k)){run.rk=run.rk||[];if(!run.rk.includes(k))run.rk.push(k);if(RK.every(x=>run.rk.includes(x)))achGet('ledelse')}
 if(k==='jhh'){achGet('jhh');if(Object.values(run.up||{}).every(v=>!v)){givePrize('U1');saveShop();achGet('ren')}}if(k==='piet'){achGet('piet');if(!run.usedTag&&!SHOP.tag)achGet('anonym');if((run.w||1)>=3)achGet('niv3');if((run.w||1)>=5)achGet('niv5')}if(run.score>=50000)achGet('point')}
function lvPts(){const tb=Math.round(S.left)*3,lb=S.life*50;return Math.round((500+S.bag.length*100+S.te*10+S.kills*25+tb+lb+S.coin*20+(S.mmk?400:0))*W().p*(TAG('QC')?1.1:1))}

// ---- leaderboard pr. bane
let LASTLV=null;
const lvT=ms=>{const t=Math.round(ms/100)/10,m=Math.floor(t/60),s=t-m*60;return m+':'+(s<10?'0':'')+s.toFixed(1).replace('.',',')};
function lvSend(){LASTLV={lv:S.lv,w:EW(),t:Math.max(1000,Math.round(S.el*1000)),pts:lvPts()};const n=store.get('ndtName','');if(n)lvPost(n)}
function lvPost(n){if(!ONLINE()||!LASTLV||LASTLV.sent)return;LASTLV.sent=1;sbReq('level_scores',{method:'POST',headers:{Prefer:'return=minimal'},body:JSON.stringify({...LASTLV,sent:undefined,name:String(n).slice(0,12),ver:SBV})}).catch(()=>{LASTLV.sent=0})}
function lvBoard(lv,ret,tab,w){w=w||(LASTLV&&LASTLV.lv===lv?LASTLV.w:EW());const d=LV[lv],back=btn('Tilbage',ret),tabs=[['t','Hurtigst'],['pts','Flest point'],['first','Første clear']].map(([k,t])=>{const b=btn(t,()=>lvBoard(lv,ret,k,w),1);if(k===tab)b.classList.add('on');return b});
 const name=store.get('ndtName',''),box=mk('div','');
 if(!name&&LASTLV&&LASTLV.lv===lv&&!LASTLV.sent){const f=mk('div','nf'),i=mk('input');i.maxLength=12;i.placeholder='Dit navn';const b=btn('Kom på listen',()=>{const v=i.value.trim();if(!v)return;store.set('ndtName',v);lvPost(v);setTimeout(()=>lvBoard(lv,ret,tab,w),700)});f.append(i,b);box.append(mk('p','st','Skriv dit navn for at komme på banens liste:'),f)}
 {const nr=mk('div','nivrow');for(let n=1;n<=NIV.length;n++){const b=mk('button','niv'+(n===w?' on':''),'Niv. '+n);b.onclick=()=>{wake();lvBoard(lv,ret,tab,n)};nr.append(b)}box.append(nr)}if(LASTLV&&LASTLV.lv===lv&&LASTLV.w===w)box.append(mk('p','st','Din tid: '+lvT(LASTLV.t)+' · '+LASTLV.pts+' point'));
 if(!ONLINE()){box.append(mk('p','','Banelisterne virker kun på spillets rigtige adresse.'));show(d.n,'',[back],box,'menu');return}
 const p=mk('p','','Henter listen …');box.append(p);show(d.n+': top 10 · niveau '+w,'',[back,...tabs],box,'menu');
 sbReq('level_scores?select=name,t,pts,w,created_at&lv=eq.'+lv+'&w=eq.'+w+'&ver=gte.'+SBV+'&order='+(tab==='t'?'t.asc,created_at.asc':tab==='pts'?'pts.desc,created_at.asc':'created_at.asc')+'&limit='+(tab==='first'?60:10)).then(a=>{if(!p.isConnected)return;if(tab==='first'){const seen=new Set();a=a.filter(x=>!seen.has(x.name)&&seen.add(x.name)).slice(0,3)}const ol=mk('ol');ol.id='lb';a.forEach((x,i)=>{const li=mk('li',x.name===name?'me':'');li.append(mk('b','',tab==='first'?['🥇','🥈','🥉'][i]:i+1),mk('span','',x.name),mk('b','',tab==='first'?new Date(x.created_at).toLocaleString('da-DK',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}):tab==='t'?lvT(x.t):x.pts+' p'),mk('span','wv',tab==='pts'?lvT(x.t):x.pts+' p'),mk('span','wv',tab==='first'?lvT(x.t):''));ol.append(li)});p.replaceWith(a.length?ol:mk('p','','Ingen har klaret banen endnu. Bliv den første!'))}).catch(()=>{if(p.isConnected)p.textContent='Kunne ikke hente listen. Prøv igen senere.'})}
function clearedGrund(){if(!run.spx||run.spx!=='rush')ghSave();if(run.spx==='daily'){if(SEA)achStat(SEA.st);return dailyDone(true)}if(run.spx==='weekly'){if(SEA)achStat(SEA.st);return weeklyDone(true)}if(run.spx==='rush')return rushDone(true);if(SEA){achStat(SEA.st)}if(!run.spx){const k=stok(1);if(k)pop(S.p.x,S.p.y-110,'+1 julestok','#ff6a6a')}lvSend();if(run.rp==null)run.el=(run.el||0)+S.el;achStat('lv');achStat('mat',S.bag.length);if(!AUTO(D().kind)&&S.kills===0&&!S.chase)achGet('pacifist');if(run.rp!=null)achStat('replay');if(run.rp!=null&&run.rpw&&run.rpw!==(run.w||1)){const ew=run.rpw;run.st=run.st0;run.rp=null;store.set('qcRun',run);const ul=mk('ul');ul.id='ty';for(const[a,c]of[['Tid',lvT(LASTLV.t)],['Point',''+LASTLV.pts]]){const e=mk('li');e.append(mk('span','',a),mk('b','',c));ul.append(e)}
  show((AUTO(D().kind)?D().n+' er klaret':D().boss+' er besejret')+' på niveau '+ew+'!','Resultatet tæller på banens top 10 for niveau '+ew+'.',[btn('Til kortet',()=>map(null)),btn('Banens top 10',()=>lvBoard(LASTLV.lv,()=>map(null),'t',ew),1)],ul,'end');return}
 if(run.rp!=null){const n0=(run.rate&&run.rate[S.pos])|0,li=rateLevel(),n1=(run.rate&&run.rate[S.pos])|0;S.bag.forEach((k,i)=>{if(i%2===0)mats()[(QC()?3:0)+k]++});saveShop();const gT=run.st-run.st0,gM=Math.ceil(S.bag.length/2);run.rp=null;store.set('qcRun',run);achLevel();const ul=mk('ul');ul.id='ty';ul.append(li);for(const[a,c]of[['TE tjent',gT],['Udstyr samlet',gM]]){const e=mk('li');e.append(mk('span','',a),mk('b','',''+c));ul.append(e)}
  show((AUTO(D().kind)?D().n+' er klaret':D().boss+' er besejret')+' igen!',n1>n0?'Ny rekord på banen: '+n1+' stjerner. Snittet er nu '+fmt(Math.floor(rateAvg()*100)/100)+'.':'Du havde allerede '+n0+' stjerner på banen. Det bedste resultat tæller, men du beholder dine TE og halvdelen af værktøjet.',[btn('Til kortet',()=>map(null)),btn('Banens top 10',()=>lvBoard(LASTLV.lv,()=>map(null),'t'),1)],ul,'end');return}for(const k of S.bag)mats()[(QC()?3:0)+k]++;saveShop();const n=S.bag.length,tb=Math.round(S.left)*3,lb=S.life*50,pts=500+n*100+S.te*10+S.kills*25+tb+lb+S.coin*20+(S.mmk?400:0),mul=W().p;if(!noPts())run.score+=Math.round(pts*mul*(TAG('QC')?1.1:1));const rli=rateLevel();run.lv=S.pos+1;S.ci=0;const fp=S.pos;achLevel();if(!run.hid&&S.pos<JP()&&Math.random()<(window.QCHID??.2)){run.hid=1;run.hidPos=S.pos;run.hidSeen=0}
 const ul=document.createElement('ul');ul.id='ty';ul.append(rli);for(const[a,c]of[[AUTO(D().kind)?'Banen klaret':'Boss besejret',500],[n+' stk. udstyr',n*100],[S.te+' TE'+(S.coin?' og '+S.coin+' mønter':' samlet'),S.te*10+S.coin*20],[S.kills+' afvigelser fundet',S.kills*25],[fmt(S.life)+' liv tilbage',lb],...(S.mmk?[['Banditten slået',400]]:[]),['Tidsbonus',tb],...(mul>1?[['Niveau '+run.w,'×'+String(mul).replace('.',',')]]:[]),['Point på banen',lvPts()]]){const li=document.createElement('li'),x=document.createElement('span'),y=document.createElement('b');x.textContent=a;y.textContent=c;li.append(x,y);ul.append(li)}
 [523,659,784,1046].forEach((f,i)=>setTimeout(()=>snd(f,f,.22),i*130));
 if(run.lv<run.order.length){store.set('qcRun',run);if(S.pos===JP()){show('Jan er besejret!','Men vent … der banker nogen venligt på døren. Slå Piet for at låse næste niveau op.',[btn('Åbn døren',()=>map(JP()))],ul,'end');return}
  show(AUTO(D().kind)?D().n+' er klaret!':D().boss+' er besejret!',S.pos===QS()-1?'For meget NDT har gjort dig tosset. Nu er du visuel QC, og når du bliver forvirret, går du modsat.':S.pos===NL()-4?'Du ryster mere og mere, men du må videre.':S.pos===NL()-3?'Nu græder du. Pas på, du kan glide i dine egne tårer.':'',[btn('Til kortet',()=>map(fp)),btn('Banens top 10',()=>lvBoard(LASTLV.lv,()=>map(fp),'t'),1)],ul,'end')}
 else{store.set('qcRun',null);const w=run.w||1,nw=w>lvMax,pz=givePrize(w);if(nw){lvMax=w;store.set('qcNiv',w)}const vTxt='Sikkerhed, kvalitet, output og performance: alt i top!'+(pz?' Du vandt: '+pz+'!':'')+(nw&&w<NIV.length?' Niveau '+(w+1)+' er låst op: „'+NIV[w].n+'“.':''),gained=run.banked?0:run.st;bankRun(run);show('Piet er imponeret!',vTxt+(gained?' '+gained+' TE er lagt i din opsparing til butikken.':''),[btn('Til menuen',menu)],null,'end')}}
const TIP={surf:'Du surfer af dig selv. Hop over indikationerne, og undvig porøsitets-boblerne.',skate:'Skift spor med pilene, og hop over folderne. Delamineringer skal du køre udenom. Hop ikke ind i luftlommerne – skyd dem.',tl:'Hop over opgaverne på gulvet. Råber Team Lead om møde, bliver du langsom et øjeblik, så hold afstand.',gl:'Stil dig mellem tallene, der daler ned. Lyser budgetskjoldet, preller skuddene af, så vent lidt.',amr:'Hop over skiltene og trykbølgerne. Råber AMR, at du skal gå stille, bliver du langsom et øjeblik.',tr:'Bøgerne kommer i en bue. Holder TR faglig pause, står han stille et øjeblik, så skyd løs.',jari:'Hop over Jari, når han kommer på rullebrættet. Han triller tilbage igen. Mærkerne kommer i en bue.',palle:'Hop over Palles kommentarer, og lad være med at tage dem tungt.',piet:'Piet mener det godt. Hop over skiltene på gulvet, og stil dig mellem dem, der daler ned.',kasper:'Hop over det, han råber, og over knallerten. Glasskår fra øllene forsvinder igen.',tang:'Flyt dig, når Tang kaster ZCI, og hop over de lange fingre.',bo:'Hop over boldene og prutskyerne. Råber han mosle, så hop over ham, når han kommer løbende.',luther:'Champagnen flyver lige ud, så hop. Vinen kommer i en bue og efterlader glasskår.',lasse:'Hop op på en platform, når Lasse kører. Rammer tøjet dig, bliver du langsom.',morten:'Hop over Glimt, når den ruller, og stil dig mellem fangkuglerne.',jorgen:'Snup mønterne, før Jørgen når dem. Får han 10, har du tabt.',jul:'Hop over F95, der flyver lige ud. F76 kommer i en bue og hopper én gang.',jhh:'Hop over det, han råber, og hop igen, når han lander og laver en chokbølge.'};
function lost(){if(S.f6)return f6Tabt();if(run.spx==='wb')return wbDone();if(run.spx==='daily')return dailyDone(false);if(run.spx==='weekly')return weeklyDone(false);if(run.spx==='rush')return rushDone(false);if(run.rp!=null){const pos=S.pos;show('Det gik ikke denne gang','Banen tæller stadig med dit bedste resultat. Prøv igen, eller gå tilbage til kortet.',[btn('Prøv igen',()=>fresh(pos)),btn('Til kortet',()=>{run.rp=null;map(null)},1)],null,'over');return}
 if(S.chase){const pos=S.pos;show('Banditten fangede dig!',S.why==='caught'?'Han har nye QC’ere på radaren og var hurtigst. Bliv ved med at løbe, og hop over hullerne i tide.':'Du løb tør for liv. Hop over afvigelserne, så de ikke bremser dig.',[btn('Prøv igen',()=>fresh(pos,false,12)),btn('Drop banen (ingen bonus)',()=>{run.hid=3;store.set('qcRun',run);map('h')},1)],null,'over');return}
const again=S.boss&&S.why==='life',pos=S.pos,b=[btn(again?'Prøv bossen igen':'Prøv banen igen',()=>{fresh(pos,again)}),btn('Til menuen',()=>{bankRun(run);menu()},1)];
 const hv=S.why==='time'?'Tiden gik. Du har '+lvT(W().t)+' til hver bane, også til bossen.':S.why==='coins'?'Jørgen fik sine 10 mønter. Snup dem, før han når dem.':S.boss?D().boss+' vandt. '+TIP[D().kind]:'Du løb tør for liv. Hop oven på afvigelserne, eller skyd dem.';
 show('Du skal til One on One med Thomas',hv,b,null,'over')}
const reopenPause=()=>{S.mode='play';pause()};
function confirmDlg(title,text,onYes,onNo){show(title,text,[btn('Ja',()=>{wake();onYes()}),btn('Fortryd',()=>{wake();onNo&&onNo()},1)],null,null,'over')}
function vaelgBane(back){wake();if(!validRun(run)){back&&back();return}
 const w=mk('div','cards wide'),N=run.order.length;
 for(let i=0;i<N;i++){const d=LV[run.order[i]],done=i<run.lv,now=i===run.lv,lock=i>run.lv,nm=AUTO(d.kind)?d.n:d.boss;
  const e=mk('div','card'+(lock?' lock':'')),b=mk('button','buy',lock?'Låst':now?'Spil nu':'Spil igen');
  b.disabled=lock;b.onclick=()=>{wake();if(lock)return;if(now){run.rp=null;store.set('qcRun',run);map(null)}else{run.rp=i;run.st0=run.st;store.set('qcRun',run);fresh(i)}};
  e.append(mk('strong','','Bane '+(i+1)),mk('span','',lock?'???':nm+(done?' ✓':'')),b);w.append(e)}
 show('Vælg bane','Gennemførte baner og den bane, du er nået til, kan vælges. Resten er låst.',[btn('Tilbage',()=>{wake();back&&back()})],w,null,'map')}
function pause(){if(S.bz)return bzPause();if(S.mode==='pause'){S.mode='play';hide();return}if(S.mode!=='play')return;if(run.spx){show('Pause',S.f6?(run.f6.type==='wb'?'World Boss: giver du op, tæller din skade stadig med.':run.f6.type==='dyb'?'Dybet, etage '+run.f6.etage+'. Giver du op, mister du halvdelen af byttet.':S.f6.def.tip):run.spx==='wb'?'World boss: Kæmpe-'+D().boss+'. Giver du op, tæller din skade stadig med.':run.spx==='rush'?'Boss '+(run.lv+1)+' af '+run.order.length+'. '+TIP[D().kind]:(run.spx==='weekly'?'Ugens udfordring: '+WMOD[run.wm][0]+'.':'Dagens udfordring'+(run.cnt?'. Giver du op, er dagens forsøg brugt.':'. Det er et øveforsøg.')),[btn('Fortsæt',pause),btn('Giv op',()=>{S.mode='dead';S.why='quit';lost()},1)],null,'pause');draw();return}show('Pause',S.boss?TIP[D().kind]:'Bane '+(S.pos+1)+': '+D().n+'. Niveau '+(run.w||1)+': '+W().n,[btn('Fortsæt',pause),btn('Start banen forfra',()=>confirmDlg('Start banen forfra?','Kun denne bane starter forfra. Dit fremskridt beholdes.',()=>fresh(S.pos,false,S.chase?12:undefined),reopenPause),1),btn('Til menuen',()=>{if(run.lv===0)bankRun(run);menu()},1)],null,'pause');draw()}
window.ndtBack=()=>{if(S.mode==='play'){pause();return 1}if(S.mode==='menu'&&S.home)return 0;if(S.mode==='won'||S.mode==='dead')return 1;menu();return 1};
// ---- tegning
//@@DRAW@@
const reps=(cam,par,gap,fn)=>{const o=cam*par;for(let i=Math.floor(o/gap)-1;i<(o+vw)/gap+1;i++)fn(i*gap-o,i)},sky=(gy,...c)=>{const q=g.createLinearGradient(0,0,0,gy);c.forEach((v,i)=>q.addColorStop(i/(c.length-1),v));g.fillStyle=q;g.fillRect(0,0,vw,vh)};
function backOffice(cam,gy){sky(gy,'#31415a','#6f88a3','#a9bccb');
 reps(cam,.12,190,(x,i)=>{rr(x+20,gy-254,130,120,4,'#27364a');rr(x+27,gy-247,116,106,2,'#4d6a88');for(let n=0;n<9;n++){const u=calm?.5:(T*1.3+n*.31+i*.2)%1;limb(1.5,'#a9cbe6',x+34+n*12,gy-244+u*88,x+31+n*12,gy-234+u*88)}rr(x+27,gy-247,116,18,0,'#c3d0da');rr(x+27,gy-226,116,4,0,'#c3d0da')});
 rr(0,gy-282,vw,6,0,'#27364a');reps(cam,.3,420,x=>{for(const a of[0,52,104]){rr(x+20+a,gy-104,48,104,3,'#4a5f78');for(let n=0;n<3;n++){rr(x+24+a,gy-99+n*33,40,28,2,'#5f7892');rr(x+37+a,gy-88+n*33,14,4,2,'#27364a')}}for(let n=0;n<6;n++)rr(x+30+(n%2)*3,gy-110-n*5,30,4,0,n%3?'#fff':'#f2545b');rr(x+230,gy-56,150,9,2,'#8a5a3a');rr(x+238,gy-47,34,47,2,'#6f452b');rr(x+366,gy-47,7,47,0,'#6f452b');rr(x+290,gy-98,52,34,3,INK);rr(x+294,gy-94,44,26,1,'#9fdcf2');rr(x+312,gy-64,8,8,0,INK)});
 reps(cam,.3,420,x=>{rr(x+196,gy-196,92,44,4,'#2fa866');txt('SIKKERHED',x+242,gy-181,13,PAPER);txt('FØRST',x+242,gy-165,15,PAPER)});
 reps(cam,.5,280,x=>{rr(x+40,gy-280,90,9,3,'#f4fbff');poly('#f4fbff22',x+40,gy-271,x+130,gy-271,x+190,gy,x-20,gy)})}
const CERT=[[-372,62,'UT',1,-.06],[-262,50,'VT',0,.05],[-352,134,'TE',1,.09],[-246,124,'F90',1,-.1],[-112,106,'ZCI',1,.04],[-4,108,'F400',0,-.07],[222,52,'SYN',1,.07],[330,60,'F95',1,-.05],[438,58,'F76',1,.06],[-482,58,'VT',1,.05],[-470,150,'UT',0,-.07]];
function cert(x,y,n,bad,a,i){g.save();g.translate(x,y);g.rotate(a+(calm?0:Math.sin(T*1.1+i*1.7)*.025));limb(1.5,'#0b1214',-16,10,0,-4,16,10);el(0,-4,2,2,'#8a949a');rr(-46,8,98,70,2,'#00000055');rr(-49,6,98,70,3,'#4a2c1c');rr(-46,9,92,64,2,'#7a4c2c');rr(-42,13,84,56,1,'#e9dfc0');g.strokeStyle='#b99b5a';g.lineWidth=1.2;g.strokeRect(-39,16,78,50);txt('CERTIFIKAT',0,24,9,'#5a4630');txt(n,0,39,17,'#2b3a44');for(const q of[51,56])rr(-28,q,q>52?34:44,1.6,0,'#a8987a');el(26,55,6,6,'#b0342f');el(26,55,3.6,3.6,'#d9605a');
 if(i%3===0){limb(1,'#ffffffaa',-42,13,-20,30,-26,44);limb(1,'#ffffffaa',-20,30,-2,26)}if(bad){g.translate(0,55);g.rotate(-.16);rr(-42,-11,84,22,3,'#e9dfc0e0');g.strokeStyle='#c4161c';g.lineWidth=2.6;g.beginPath();g.roundRect(-42,-11,84,22,3);g.stroke();txt('DUMPET!',0,1,18,'#c4161c')}g.restore()}
function backMenu(gy){const m=vw/2,f=calm?1:Math.sin(T*2.3)+Math.sin(T*5.1)+Math.sin(T*.7)>2.1?.35:1;sky(gy,'#0c1a1f','#1d3b3d','#31554f');
 for(let i=0;i<vw/74+1;i++)rr(i*74,0,1.6,gy,0,'#0c1a1f55');rr(0,gy-66,vw,70,0,'#14282b');rr(0,gy-70,vw,5,0,'#0b181b');for(let i=0;i<vw/58+1;i++)rr(i*58+8,gy-56,42,44,2,'#1a3336');
 g.globalAlpha=.16*f;poly('#e6ffd0',m-60,0,m+60,0,m+300,gy,m-300,gy);g.globalAlpha=1;
 const dx=Math.min(m+300,vw-112);rr(dx-7,gy-196,108,196,3,'#0a1214');rr(dx,gy-189,94,189,1,'#030607');poly('#24464a',dx+94,gy-189,dx+122,gy-204,dx+122,gy+12,dx+94,gy);el(dx+114,gy-92,2.6,3.4,'#c9a24a');
 for(const[a,b,z,p]of[[22,-150,5,0],[58,-118,4,2],[26,-76,5.5,4],[62,-48,3.6,1]]){const o=calm||Math.sin(T*1.1+p*1.9)>-.8?1:.1;for(const e of[0,z*3.4]){el(dx+a+e,gy+b,z,z*.8*o,p%2?'#ff4b3e':SUN);el(dx+a+e,gy+b,z*.28,z*.7*o,INK)}}
 CERT.forEach((c,i)=>{const X=m+c[0];if(X>44&&X<vw-40&&!(c[0]>0&&c[1]>100&&vw<620))cert(X,c[1],c[2],c[3],c[4],i)});
 g.save();g.translate(m-158,gy-116);g.rotate(-.07);g.globalAlpha=.92;txt('DUMPET!',0,0,38,'#a3141b');for(const[a,h]of[[-62,20],[-31,34],[4,15],[30,28],[61,19]]){rr(a,10,3.6,h,1.8,'#a3141b');el(a+1.8,10+h,2.8,3.6,'#a3141b')}g.restore();
 g.fillStyle='#10171b';g.fillRect(0,gy,vw,120);rr(0,gy-1,vw,4,0,'#3a5a56');for(let i=0;i<vw/90+1;i++)poly('#1a252a',i*90,gy+3,i*90+3,gy+3,i*90+m*.0+(i*90-m)*.25+3,gy+60,i*90+(i*90-m)*.25,gy+60);
 const X=m-372;rr(X,gy-58,176,9,2,'#3b2417');rr(X+8,gy-49,44,49,2,'#2a180f');rr(X+160,gy-49,8,49,0,'#2a180f');for(const n of[0,1,2])rr(X+14,gy-43+n*15,32,11,1,'#3b2417'),rr(X+26,gy-39+n*15,8,2.5,1,'#8a6a3a');
 rr(X+58,gy-110,66,44,4,'#05090a');rr(X+62,gy-106,58,36,2,f<1?'#1a0a0a':'#3a0d10');txt('DUMPET!',X+91,gy-88,12.5,f<1?'#5a1a1a':'#ff4b3e');rr(X+86,gy-66,10,9,0,'#05090a');for(let n=0;n<7;n++)rr(X+10+(n*7%5),gy-62-n*4,36,3.2,0,n%3?'#d8cfb4':'#b0342f');rr(X+138,gy-72,13,14,2,'#d8cfb4');limb(2.4,'#d8cfb4',X+151,gy-69,X+156,gy-65,X+151,gy-61);
 for(const[a,d]of[[0,1],[vw,-1]]){g.strokeStyle='#b9cfc733';g.lineWidth=1.2;g.beginPath();for(const[q,w]of[[70,6],[54,34],[34,54],[6,74]]){g.moveTo(a,0);g.lineTo(a+d*q,w)}for(const k of[.45,.75,1]){g.moveTo(a+d*70*k,6*k);g.quadraticCurveTo(a+d*52*k,20*k,a+d*54*k,34*k);g.quadraticCurveTo(a+d*36*k,36*k,a+d*34*k,54*k);g.quadraticCurveTo(a+d*14*k,58*k,a+d*6*k,74*k)}g.stroke()}
 const sy=44+(calm?0:Math.sin(T*.9)*9),sx=vw-62;limb(1,'#b9cfc766',sx,0,sx,sy);for(const n of[-1,1])for(const q of[-4,0,4])limb(1.4,'#05090a',sx,sy+4,sx+n*9,sy+q,sx+n*12,sy+q+6);el(sx,sy+4,5,6,'#05090a')}
const HS={rack:[[30,-212,124,212],ARM()?'Udrustning':'Knagerække',()=>ARM()?armory():rack()],bench:[[166,-214,206,214],'Arbejdsbænk',()=>ARM()?armory():bench()],me:[[390,-126,62,128],'Figur',()=>figure()],shop:[[468,-192,100,192],'Butik',()=>shop()],door:[[590,-212,112,212],'Start spillet',()=>{}],dip:[[380,-262,74,62],'Diplomer',()=>diplomas()],tv:[[46,-302,90,64],'Leaderboard',()=>showBoard()],buzz:[[724,-232,206,232],'ID Buzz',()=>bzMenu()],chal:[[156,-312,208,96],'Udfordringer',()=>chalMenu()],alk:[[478,-274,92,48],'Alkymisten',()=>alkymist()]};
let hsKey='';
const HSHIDE=new Set(['rack','bench','shop','tv','buzz']);
(()=>{const h=$('hs');for(const k in HS){const b=document.createElement('button');b.className='hs'+(k==='door'||k==='chal'?' main':'');b.id='hs_'+k;const t=document.createElement('span');t.textContent=HSHIDE.has(k)?'':HS[k][1];b.append(t);b.setAttribute('aria-label',HS[k][1]);
 b.onclick=()=>{wake();snd(700,900,.06,'triangle',.05);HS[k][2]()};b.onpointerenter=()=>{S.hov=k};b.onpointerleave=()=>{if(S.hov===k)S.hov=''};b.onfocus=()=>{S.hov=k};b.onblur=()=>{if(S.hov===k)S.hov=''};h.append(b)}})();
function toyGift(x,y,w,h,c,r){rr(x-1.5,y-1.5,w+3,h+3,3,INK);rr(x,y,w,h,2,c);rr(x+w/2-3,y,6,h,0,r);rr(x,y+h*.35,w,5,0,r);el(x+w/2-6,y-3,6,4,r);el(x+w/2+6,y-3,6,4,r)}
function toyThing(k,x,b){if(k===0){el(x,b-14,12,13,INK);el(x,b-14,10.5,11.5,'#b5793f');el(x,b-31,9,8.5,INK);el(x,b-31,7.6,7.2,'#b5793f');el(x-7,b-38,3.6,3.6,'#b5793f');el(x+7,b-38,3.6,3.6,'#b5793f');el(x-3,b-32,1.3,1.3,INK);el(x+3,b-32,1.3,1.3,INK);el(x,b-28,2.6,2,'#e8c08f');el(x,b-12,6,6,'#e8c08f')}
 else if(k===1){for(const[o,c]of[[-11,'#e5484d'],[0,'#3f8fe0'],[11,'#ffd23d']]){rr(x+o-6,b-12,12,12,2,INK);rr(x+o-5,b-11,10,10,2,c)}rr(x-6,b-24,12,12,2,INK);rr(x-5,b-23,10,10,2,'#3fc46a');txt('A',x,b-17.5,8,'#fff')}
 else if(k===2){rr(x-16,b-18,32,12,4,INK);rr(x-15,b-17,30,10,3,'#e5484d');rr(x-8,b-28,14,11,2,INK);rr(x-7,b-27,12,9,2,'#3f8fe0');rr(x+8,b-30,5,13,1,INK);for(const o of[-9,0,9]){el(x+o,b-5,5,5,INK);el(x+o,b-5,3.4,3.4,'#ffd23d')}}
 else{toyGift(x-12,b-22,24,22,['#3fc46a','#7c5cff','#e5484d'][Math.abs(Math.round(x))%3],'#ffd23d')}}
function toyFactory(gy,s,ox){sky(gy,'#3d1517','#5a1f22','#6e2a26');
 for(let i=0;i<vw/80+1;i++){rr(i*80,0,10,gy,0,'#2a0e10aa');rr(i*80+10,0,2,gy,0,'#8a3a3044')}
 const W=[.06,.94];for(const u of W){const X=vw*u,Y=gy-300*s,w=86*s,h=150*s;rr(X-w/2-6,Y-6,w+12,h+12,w/2+6,'#2a0e10');rr(X-w/2,Y,w,h,w/2,'#1b2a4a');g.save();g.beginPath();g.roundRect(X-w/2,Y,w,h,w/2);g.clip();for(let k=0;k<14;k++){const sx=X-w/2+((k*37+T*14)%w),sy=Y+((k*53+T*30)%h);el(sx,sy,1.8,1.8,'#fff')}rr(X-w/2,Y+h-18*s,w,18*s,0,'#e9eef7');g.restore();rr(X-2,Y,4,h,0,'#2a0e10');rr(X-w/2,Y+h*.45,w,4,0,'#2a0e10')}
 xmasLights(-20,vw+20,4);
 {const top=gy-332*s,sp=top-96;if(sp>=34){const h=Math.min(52*s,sp-10),w=Math.min(vw*.6,h*11.5),Y=96+(sp-h)/2;rr(vw/2-w/2-4,Y-4,w+8,h+8,14,INK);rr(vw/2-w/2,Y,w,h,12,'#c0262d');rr(vw/2-w/2,Y+h*.84,w,h*.16,0,'#8c1a20');txt('JULEMANDENS LEGETØJSFABRIK',vw/2,Y+h*.46,Math.min(h*.5,w/17),'#fff3c0',INK);for(const sx of[vw/2-w/2+h*.32,vw/2+w/2-h*.32])el(sx,Y+h*.46,h*.16,h*.16,'#ffd23d')}}
 for(const lx of[.17,.48,.9]){const X=ox+940*s*lx;limb(2,'#1a0809',X,0,X,40);el(X,52,14,14,INK);el(X,52,12,12,'#ffcf6b');g.globalAlpha=.09;poly('#ffe3a0',X-14,58,X+14,58,X+120,gy,X-120,gy);g.globalAlpha=1}
 const by=gy-118*s;rr(0,by,vw,14*s,7*s,INK);rr(0,by+2*s,vw,10*s,5*s,'#4a4f5a');for(let i=0;i<vw/(26*s)+2;i++)el(((i*26*s-T*30*s)%(vw+26*s)+vw+26*s)%(vw+26*s)-13*s,by+7*s,4*s,4*s,'#2a2e36');
 for(let i=0;i<vw/(70*s)+2;i++){const X=((i*70*s+T*30*s)%(vw+140*s))-70*s;at(X,by+1,s,()=>toyThing(i%4,0,0))}
 for(let i=0;i<vw/(140*s)+1;i++)rr(i*140*s+20*s,by+14*s,6*s,gy-by-14*s,1,'#2a2e36');
 rr(0,gy-84*s,vw,4,0,'#2a0e10');
 rr(0,gy,vw,vh-gy,0,'#4a2a1c');for(let i=0;i<vw/70+1;i++)rr(i*70,gy,2,vh-gy,0,'#3a2014');for(let i=0;i<vw/90+1;i++)rr(i*90+((i*37)%50),gy+12,50,3,2,'#5a3624');rr(0,gy,vw,4,0,'#2a0e10');
 for(const[x0,f]of[[ox-90*s,1],[ox+940*s+20*s,-1]])if(x0>-60*s&&x0<vw){toyGift(x0,gy-46*s,40*s,46*s,'#3fc46a','#e5484d');toyGift(x0+44*s*f,gy-34*s,32*s,34*s,'#7c5cff','#ffd23d');toyGift(x0+8*s,gy-76*s,26*s,30*s,'#e5484d','#fff')}}
function ib(x,b,w,h,d,cF,cS,cT){const dx=d*.8,dy=d*.5;poly(INK,x-2,b+2,x-2,b-h-2,x+dx-1,b-h-dy-3,x+w+dx+2,b-h-dy-3,x+w+dx+2,b-dy+1,x+w+2,b+2);poly(cS,x+w,b,x+w,b-h,x+w+dx,b-h-dy,x+w+dx,b-dy);poly(cT,x,b-h,x+dx,b-h-dy,x+w+dx,b-h-dy,x+w,b-h);rr(x,b-h,w,h,0,cF);limb(1.4,'#0003',x+w,b,x+w,b-h)}
function aalNight(){return XMAS||SEA&&SEA.id==='hall'}
function aalborgBack(gy,s,ox){const N=aalNight(),Y=gy-205*s,S2=s;
 sky(gy,N?'#1d2b52':'#7cc6f2',N?'#3b4f86':'#b4e2fb',N?'#7a6a9a':'#e8f6ff');
 if(N)for(let i=0;i<40;i++){const x=(i*137.5)%vw,y=(i*61)%(Y*.7);el(x,y,1.2,1.2,'#fff8')}else{el(vw*.82,Y*.28,26*s,26*s,'#fff3b088');el(vw*.82,Y*.28,19*s,19*s,'#ffe066')}
 for(const[cx,cy,r]of[[.12,.22,30],[.42,.14,24],[.66,.3,34]])if(!N)for(const[o,k]of[[0,1],[r*.9,.8],[-r*.8,.75]])el(vw*cx+o*s,Y*cy,r*k*s,r*k*.6*s,'#ffffffcc');
 const fy=Y-34*s;poly(N?'#2c3a63':'#7aa7c9',0,fy+6*s,vw*.18,fy-16*s,vw*.4,fy-4*s,vw*.62,fy-20*s,vw*.85,fy-8*s,vw,fy-14*s,vw,fy+10*s,0,fy+10*s);
 for(let i=0;i<7;i++){const tx=vw*(.48+i*.075),ty=fy-10*s-(i%2)*4*s,h=56*s*(1-i*.04),sp=calm?i:T*1.6+i;limb(2.4*s,N?'#c9d3e8':'#f4f7fb',tx,ty,tx,ty-h);el(tx,ty-h,2.6*s,2.6*s,N?'#c9d3e8':'#f4f7fb');for(let k=0;k<3;k++){const a=sp+k*2.094;limb(1.8*s,N?'#c9d3e8':'#f4f7fb',tx,ty-h,tx+Math.cos(a)*22*s*(1-i*.04),ty-h+Math.sin(a)*22*s*(1-i*.04))}if(N)el(tx,ty-h-2*s,1.6*s,1.6*s,'#ff5050')}
 rr(0,fy+8*s,vw,Y-fy+6*s,0,N?'#22406e':'#3d8fc4');for(let i=0;i<14;i++){const x=((i*97+T*8)%(vw+60))-30,y=fy+12*s+(i%4)*6*s;rr(x,y,22*s,1.6*s,1,N?'#5f86c0':'#a9dcf5')}
 const bx=ox-40*s,bw=520*s,by=fy+4*s;rr(bx,by,bw,5*s,2,N?'#5a6684':'#d9dee8');for(let k=0;k<6;k++){const x=bx+k*bw/6;g.strokeStyle=N?'#5a6684':'#d9dee8';g.lineWidth=2*s;g.beginPath();g.moveTo(x,by+5*s);g.quadraticCurveTo(x+bw/12,by+18*s,x+bw/6,by+5*s);g.stroke()}for(let k=0;k<12;k++)el(bx+k*bw/12,by+1*s,1.6*s,1.6*s,N?'#ffd86b':'#ffffff00');
 const hx=ox-10*s;el(hx,Y+4*s,150*s,70*s,N?'#22392e':'#4f9a52');el(hx+90*s,Y+8*s,120*s,46*s,N?'#1f3429':'#468c49');
 const tx=ox+520*s,tb=Y-6*s,th=Math.max(82*s,Math.min(Y-120,190*s));el(tx,Y+2*s,70*s,26*s,N?'#22392e':'#4f9a52');poly(INK,tx-7*s,tb,tx-3*s,tb-th,tx+3*s,tb-th,tx+7*s,tb);poly(N?'#8b93a8':'#e9edf2',tx-5.5*s,tb,tx-2*s,tb-th,tx+2*s,tb-th,tx+5.5*s,tb);for(let k=1;k<6;k++)limb(1*s,'#0003',tx-5*s+k*.4*s,tb-th*k/6,tx+5*s-k*.4*s,tb-th*k/6);
 rr(tx-16*s,tb-th-18*s,32*s,16*s,5*s,INK);rr(tx-14*s,tb-th-16*s,28*s,12*s,4*s,N?'#c43a3a':'#e5484d');rr(tx-14*s,tb-th-11*s,28*s,4*s,0,N?'#ffd86b':'#9fdcff');rr(tx-1.2*s,tb-th-30*s,2.4*s,13*s,1,INK);if(N||!calm)el(tx,tb-th-31*s,2*s,2*s,N?'#ff5050':'#ff8a8a');
 {const fl=gy;rr(0,fl,vw,vh-fl,0,N?'#1d3560':'#3d8fc4');rr(0,fl,vw,10*s,0,N?'#4a4658':'#a59c8a');rr(0,fl+10*s,vw,3*s,0,'#0003');for(let i=0;i<vw/(60*s)+1;i++){rr(i*60*s+10*s,fl-6*s,8*s,10*s,3,'#2a2f3a')}for(let i=0;i<10;i++){const x=((i*131+T*10)%(vw+60))-30,y=fl+18*s+(i%3)*8*s;rr(x,y,24*s,1.6*s,1,N?'#5f86c0':'#a9dcf5')}}
 const ux=ox+800*s,ub=Y+2*s;rr(ux-40*s,ub-34*s,120*s,34*s,3,N?'#3a4566':'#c9ced8');for(let k=0;k<5;k++)rr(ux-34*s+k*22*s,ub-28*s,14*s,10*s,2,N?'#ffd86b':'#8fc9ea');for(let k=0;k<3;k++){const x=ux+90*s+k*26*s;poly(INK,x-14*s,ub,x,ub-34*s,x+14*s,ub);poly('#f4f4ee',x-12*s,ub,x,ub-30*s,x+12*s,ub)}
 }
function aalborgPlaza(dim){const N=aalNight(),pv=N?'#6f6a80':'#cfc6b4',pl=N?'#5d596e':'#b9af9b';
 poly(pv,-300,-205,1240,-205,1300,0,-360,0);for(let i=-8;i<26;i++){const x=i*60;limb(1.2,pl,x,-205,x-110,0)}for(const y of[-170,-130,-85,-40])limb(1.2,pl,-340,y,1280,y);
 const C=['#e5484d','#ffd23d','#3fc4b4','#7c5cff','#ff9f43','#5ab0ff','#f78fb3','#9bdc6a'];
 for(let i=0;i<9;i++){const x=-80+i*52,h=74+((i*37)%5)*10,c=C[i%C.length];ib(x,-205,50,h,14,c,'#0003','#0002');rr(x,-205-h,50,h,0,c);poly(INK,x-3,-205-h+1,x+25,-205-h-24,x+53,-205-h+1);poly(N?'#3a2f40':'#8a4a3a',x,-205-h,x+25,-205-h-20,x+50,-205-h);
  for(let r=0;r<Math.floor(h/34);r++)for(const o of[9,29])rr(x+o,-205-h+12+r*32,12,16,2,N?((i+r+o)%3?'#ffd86b':'#a08a4a'):'#cfe8f5');rr(x+19,-205-22,12,22,2,'#5a3a2a')}
 rr(-60,-320,4,115,1,'#3a3f4a');rr(-96,-326,76,16,4,INK);rr(-94,-324,72,12,3,'#2f6fdb');txt('JOMFRU ANE GADE',-58,-318,7,'#fff');
 g.strokeStyle='#2a2a2a';g.lineWidth=1.2;g.beginPath();g.moveTo(-80,-290);for(let x=-80;x<=400;x+=40)g.quadraticCurveTo(x+20,-278,x+40,-290);g.stroke();for(let x=-70;x<=400;x+=20){const on=calm||Math.sin(T*3+x)>-.4;el(x,-284+Math.sin((x+80)/40*Math.PI)*-4,2.4,2.4,on?(N?'#ffd86b':'#fff3c0'):'#8a7a4a')}
 for(const lx of[-20,440,720])if(lx<0||lx>380){rr(lx,-150,4,150,1,'#2a2f3a');rr(lx-10,-156,24,8,3,'#2a2f3a');if(N){g.globalAlpha=.25;el(lx+2,-140,30,18,'#ffd86b');g.globalAlpha=1}el(lx+2,-150,5,4,N?'#ffe7a0':'#fff')}}
function aalStall(){ib(28,0,128,214,36,'#7a4a2a','#5a3420','#a8703e');rr(28,-214,128,214,0,'#7a4a2a');for(let k=0;k<5;k++)rr(28,-214+k*44,128,2,0,'#0002');for(let k=0;k<6;k++){const x=28+k*128/6;poly(k%2?'#fff':'#e5484d',x,-232,x+128/6,-232,x+128/6+6,-214,x+6,-214)}rr(28,-236,128,6,2,INK)}
function aalShed(){ib(160,0,218,232,46,'#e9d6ad','#c9b48a','#7a3a2a');rr(160,-232,218,232,0,'#e9d6ad');for(let k=0;k<11;k++)rr(160+k*20,-232,1.4,232,0,'#c9b48a');if(XMAS){poly('#f4f7fb',160,-232,197,-255,415,-255,378,-232)}}
function aalKiosk(){ib(462,0,112,200,34,'#2f6fdb','#2459b5','#1d3f86');rr(462,-200,112,200,0,'#2f6fdb');if(XMAS)poly('#f4f7fb',462,-200,489,-217,601,-217,574,-200)}
function aalHall(){ib(580,0,132,300,96,'#c9d2de','#9eabbd','#e8edf3');rr(580,-300,132,300,0,'#c9d2de');for(let k=0;k<7;k++)rr(580,-300+k*42,132,1.6,0,'#a9b4c4');
 const r=[[600,-300],[662,-338]];poly(INK,592,-302,660,-345,700,-352,702,-346,648,-312,606,-300);poly('#fbfdff',596,-302,660,-342,698,-349,646,-312,608,-302);limb(1.2,'#c9d2de',604,-302,690,-347);
 rr(590,-292,112,22,4,INK);rr(592,-290,108,18,3,'#0f2a44');txt('QC-HALLEN',646,-281,11,'#ffd23d');if(XMAS)poly('#f4f7fb',580,-300,657,-348,789,-348,712,-300)}
const IS=(i,j)=>[470+(i-j)*44,-255+(i+j)*11.5];
function isoBox(i0,j0,wi,wj,h,cT,cL,cR,snow){const A=IS(i0,j0),B=IS(i0+wi,j0),C=IS(i0+wi,j0+wj),D=IS(i0,j0+wj);
 poly(INK,D[0]-2,D[1]+1,C[0],C[1]+2.5,B[0]+2,B[1]+1,B[0]+2,B[1]-h-1,A[0],A[1]-h-2.5,D[0]-2,D[1]-h-1);
 poly(cL,D[0],D[1],C[0],C[1],C[0],C[1]-h,D[0],D[1]-h);poly(cR,C[0],C[1],B[0],B[1],B[0],B[1]-h,C[0],C[1]-h);poly(snow?'#f4f7fb':cT,A[0],A[1]-h,B[0],B[1]-h,C[0],C[1]-h,D[0],D[1]-h);
 limb(1.2,'#0003',C[0],C[1],C[0],C[1]-h);return[Math.min(D[0],A[0]),A[1]-h,Math.max(B[0],C[0])-Math.min(D[0],A[0]),C[1]-(A[1]-h)]}
function isoFaceL(i,j,wi,h0,h1,c){const a=IS(i,j),b=IS(i+wi,j);poly(c,a[0],a[1]-h0,b[0],b[1]-h0,b[0],b[1]-h1,a[0],a[1]-h1)}
function sign(x,y,w,h,bg,t,ts,tc){rr(x-w/2-2,y-h/2-2,w+4,h+4,6,INK);rr(x-w/2,y-h/2,w,h,5,bg);txt(t,x,y,ts,tc||'#fff')}
function homeIso(gy,dim,s,ox,P,hv,bob){const N=aalNight(),X=XMAS;
 // baggrund i skærmkoordinater
 sky(gy,N?'#1d2b52':'#7cc6f2',N?'#3b4f86':'#b4e2fb',N?'#55608f':'#e8f6ff');
 if(N)for(let i=0;i<40;i++){const x=(i*137.5)%vw,y=(i*61)%(gy*.5);el(x,y,1.2,1.2,'#fff8')}else{el(vw*.86,gy-360*s,20*s,20*s,'#ffe066')}
 const H=gy-232*s;poly(N?'#2c3a63':'#7aa7c9',0,H,vw*.2,H-18*s,vw*.45,H-6*s,vw*.7,H-22*s,vw,H-10*s,vw,H+8*s,0,H+8*s);
 for(let i=0;i<6;i++){const tx=ox+(600+i*58)*s,ty=H-12*s-(i%2)*3*s,h=44*s,sp=calm?i:T*1.6+i,c=N?'#c9d3e8':'#f4f7fb';limb(2*s,c,tx,ty,tx,ty-h);for(let k=0;k<3;k++){const a=sp+k*2.094;limb(1.6*s,c,tx,ty-h,tx+Math.cos(a)*17*s,ty-h+Math.sin(a)*17*s)}if(N)el(tx,ty-h-2*s,1.5*s,1.5*s,'#ff5050')}
 rr(0,H+6*s,vw,vh,0,N?'#22406e':'#3d8fc4');for(let i=0;i<22;i++){const x=((i*97+T*8)%(vw+60))-30,y=H+14*s+(i*53%Math.max(20,vh-H))*.9;rr(x,y,22*s,1.6*s,1,N?'#5f86c0':'#a9dcf5')}
 {const bx=ox+560*s,bw=300*s,by=H+6*s;rr(bx,by,bw,4*s,2,N?'#5a6684':'#d9dee8');for(let k=0;k<5;k++){const x=bx+k*bw/5;g.strokeStyle=N?'#5a6684':'#d9dee8';g.lineWidth=2*s;g.beginPath();g.moveTo(x,by+4*s);g.quadraticCurveTo(x+bw/10,by+14*s,x+bw/5,by+4*s);g.stroke()}}
 {const hx=ox+150*s;el(hx,H+2*s,150*s,40*s,N?'#22392e':'#4f9a52');const tx=ox+120*s,tb=H-10*s,th=Math.max(90*s,Math.min(H-60,170*s));poly(INK,tx-7*s,tb,tx-3*s,tb-th,tx+3*s,tb-th,tx+7*s,tb);poly(N?'#8b93a8':'#e9edf2',tx-5.5*s,tb,tx-2*s,tb-th,tx+2*s,tb-th,tx+5.5*s,tb);
  rr(tx-15*s,tb-th-16*s,30*s,15*s,5*s,INK);rr(tx-13*s,tb-th-14*s,26*s,11*s,4*s,'#e5484d');rr(tx-13*s,tb-th-10*s,26*s,3.5*s,0,N?'#ffd86b':'#9fdcff');rr(tx-1*s,tb-th-28*s,2*s,12*s,1,INK);el(tx,tb-th-29*s,1.8*s,1.8*s,'#ff5050')}
 xmasLights(-20,vw+20,4);
 g.save();g.translate(ox,gy);g.scale(s,s);
 // kaj / plads
 const pv=N?'#77718a':'#d8cfbd',pl=N?'#625d74':'#bfb49e',a=IS(0,0),b=IS(10,0),c=IS(10,10),d=IS(0,10);
 poly(N?'#4a4658':'#9c9280',a[0],a[1]+10,b[0]+8,b[1]+10,c[0],c[1]+12,d[0]-8,d[1]+10);poly(pv,a[0],a[1],b[0],b[1],c[0],c[1],d[0],d[1]);
 for(let k=1;k<10;k++){let p=IS(k,0),q=IS(k,10);limb(1,pl,p[0],p[1],q[0],q[1]);p=IS(0,k);q=IS(10,k);limb(1,pl,p[0],p[1],q[0],q[1])}
 for(let k=0;k<=10;k+=2.5){const p=IS(10,k),q=IS(k,10);rr(p[0]-3,p[1]-8,6,9,3,'#2a2f3a');rr(q[0]-3,q[1]-8,6,9,3,'#2a2f3a')}
 // Jomfru Ane Gade (huse langs venstre bagkant)
 const C=['#e5484d','#ffd23d','#3fc4b4','#7c5cff','#ff9f43','#5ab0ff','#f78fb3','#9bdc6a'];
 for(let k=0;k<6;k++){const h=56+((k*37)%4)*12,cc=C[k%8];isoBox(-1.3,k*1.15+.2,1.1,1.05,h,X?'#f4f7fb':'#8a4a3a',cc,cc,X);const p=IS(-.2,k*1.15+.72);for(let r=0;r<2;r++)rr(p[0]+4,p[1]-h+12+r*22,9,12,2,N?'#ffd86b':'#cfe8f5')}
 {const p=IS(-.2,7.4);rr(p[0]-1,p[1]-70,3,70,1,'#3a3f4a');sign(p[0],p[1]-74,92,14,'#2f6fdb','JOMFRU ANE GADE',7.5)}
 const glow=(k,r)=>{if(hv(k)){g.globalAlpha=.25+.1*Math.sin(T*6);rr(r[0]-8,r[1]-8,r[2]+16,r[3]+16,16,SUN);g.globalAlpha=1}},HR={};
 // tv
 {const p=IS(6.6,.2);rr(p[0]-2,p[1]-56,4,56,1,'#2a2f3a');const r=[p[0]-34,p[1]-104,68,48];HR.tv=r;glow('tv',r);rr(r[0],r[1],r[2],r[3],6,INK);rr(r[0]+4,r[1]+4,r[2]-8,r[3]-8,4,'#0d2a3a');txt('TOP 10',p[0],r[1]+13,8,SUN);for(let i=0;i<3;i++){el(r[0]+12,r[1]+24+i*7,2.4,2.4,['#e0b44a','#c0c8d0','#c98a4a'][i]);rr(r[0]+18,r[1]+22.5+i*7,(36-i*7)*(calm?1:.92+.08*Math.sin(T*2+i)),3,1.5,'#5fc4e8')}}
 // QC-hallen med dør
 {const r=isoBox(2.4,.4,2.6,2.2,105,X?'#f4f7fb':'#e8edf3','#c9d2de','#9eabbd',X);r[1]-=40;r[3]+=40;HR.door=r;
  const top=IS(3.6,1.4);poly(INK,top[0]-50,top[1]-105,top[0]+20,top[1]-126,top[0]+58,top[1]-121,top[0]+54,top[1]-116,top[0]-42,top[1]-103);poly('#fbfdff',top[0]-46,top[1]-105,top[0]+20,top[1]-123,top[0]+54,top[1]-119,top[0]-38,top[1]-104);
  for(let k=1;k<4;k++)isoFaceL(2.4,2.6,2.6,k*26,k*26+1.4,'#a9b4c4');
  const d0=IS(3.2,2.6),d1=IS(4.3,2.6);if(!dim){const u=calm?.5:.5+.5*Math.sin(T*3.2);g.globalAlpha=.3+u*.4;poly(SUN,d0[0]-5,d0[1]+3,d1[0]+5,d1[1]+3,d1[0]+5,d1[1]-80,d0[0]-5,d0[1]-80);g.globalAlpha=1}
  poly(INK,d0[0]-2,d0[1]+1,d1[0]+2,d1[1]+1,d1[0]+2,d1[1]-76,d0[0]-2,d0[1]-76);poly('#7a4c2c',d0[0],d0[1],d1[0],d1[1],d1[0],d1[1]-74,d0[0],d0[1]-74);
  const w0=IS(3.45,2.6),w1=IS(4.05,2.6);poly('#9fc6c9',w0[0],w0[1]-64,w1[0],w1[1]-64,w1[0],w1[1]-44,w0[0],w0[1]-44);el(d1[0]-8,d1[1]-36,2.6,2.6,'#e0b44a');
  if(X){const m=IS(3.75,2.6);for(let k=0;k<12;k++){const a=k/12*Math.PI*2;el(m[0]+Math.cos(a)*8,m[1]-30+Math.sin(a)*8,3.4,3.4,k%3?'#2f8f3f':'#3fae4f')}el(m[0],m[1]-22,3,3,'#e5484d')}
  const m=IS(3.75,2.6);sign(m[0],m[1]-90,60,16,'#c4161c','BANE '+(S.rlv||1),10,PAPER);if(!dim){const ay=m[1]-122+(calm?0:Math.sin(T*4)*5);poly(INK,m[0]-14,ay-4,m[0]+14,ay-4,m[0]+14,ay+8,m[0]+24,ay+8,m[0],ay+26,m[0]-24,ay+8,m[0]-14,ay+8);poly(SUN,m[0]-11,ay-1,m[0]+11,ay-1,m[0]+11,ay+11,m[0]+18,ay+11,m[0],ay+22,m[0]-18,ay+11,m[0]-11,ay+11)}
  const hs=IS(5,1.5);sign(hs[0]-4,hs[1]-96,74,16,'#0f2a44','QC-HALLEN',10,'#ffd23d');
  const dp=IS(5,1.05);HR.dip=[dp[0]-22,dp[1]-58,44,36];glow('dip',HR.dip);rr(dp[0]-22,dp[1]-58,44,34,4,INK);rr(dp[0]-19,dp[1]-55,38,28,3,'#e0b44a');rr(dp[0]-16,dp[1]-52,32,22,2,'#fff8e6');el(dp[0]-7,dp[1]-43,5,5,'#c4161c');txt(SHOP.ach.length+'/'+ACH.length,dp[0]+6,dp[1]-37,7,INK)}
 // butik
 {const r=isoBox(6.2,1.6,1.4,1.4,64,'#1d3f86','#2f6fdb','#2459b5',X);HR.shop=r;glow('shop',r);const p=IS(6.9,3);for(let k=0;k<5;k++){const q=IS(6.2+k*.28,3);poly(k%2?'#fff':'#e5484d',q[0],q[1]-64,q[0]+12.3,q[1]-64+3.2,q[0]+15,q[1]-50,q[0]+3,q[1]-53)}
  sign(p[0],p[1]-82,58,18,'#ffd23d','BUTIK',11,INK);rr(p[0]-26,p[1]-46,52,16,4,INK);txt('★ '+(S.te|0)+' TE',p[0],p[1]-38,9,SUN)}
 // værksted
 {const r=isoBox(.6,4,2.2,2.6,76,X?'#f4f7fb':'#7a3a2a','#e9d6ad','#c9b48a',X);HR.bench=r;glow('bench',r);for(let k=1;k<7;k++){const q=IS(.6+k*.31,6.6);limb(1,'#c9b48a',q[0],q[1],q[0],q[1]-76)}
  const f0=IS(.85,6.6),f1=IS(2.55,6.6);poly(INK,f0[0]-2,f0[1]-24,f1[0]+2,f1[1]-24,f1[0]+2,f1[1]-66,f0[0]-2,f0[1]-66);poly('#c9a26b',f0[0],f0[1]-26,f1[0],f1[1]-26,f1[0],f1[1]-64,f0[0],f0[1]-64);
  for(let i=0;i<4;i++){const q=IS(1.05+i*.42,6.6);tIcon(i,q[0],q[1]-45+bob('bench')*(i%2?1:-1),.48)}const m=IS(1.7,6.6);sign(m[0],m[1]-88,74,16,'#5a3a1a','VÆRKSTED',9);
  if(GK.some(canMake)&&!dim){const y=m[1]-110+(calm?0:Math.sin(T*4)*3);el(m[0]+40,y,11,11,INK);el(m[0]+40,y,9,9,SUN);txt('!',m[0]+40,y+1,13,INK)}}
 // juletræ
 if(X){const p=IS(3,5.6);rr(p[0]-3,p[1]-14,6,14,1,'#6b4428');for(let k=0;k<3;k++)poly(k%2?'#2f8f3f':'#3fae4f',p[0]-22+k*5,p[1]-12-k*18,p[0]+22-k*5,p[1]-12-k*18,p[0],p[1]-40-k*18);for(let k=0;k<7;k++)el(p[0]-12+((k*7)%24),p[1]-22-k*8,2,2,['#e5484d','#ffd23d','#5ab0ff'][k%3]);el(p[0],p[1]-88,4,4,SUN)}
 // figur
 {const p=IS(4.6,4.9);HR.me=[p[0]-30,p[1]-118,60,120];if(SHOP.pet)at(p[0]-34,p[1]-(SHOP.pet===3?50:0),.9,()=>petDraw(SHOP.pet,0,0,1,0));glow('me',HR.me);ndt(p[0],p[1]-bob('me')*-1,1.1,1,{qc:1,fear:0,still:calm});const tt=titleTxt();if(tt){g.font='10px '+F;const w=g.measureText(tt).width+14;rr(p[0]-w/2,p[1]-132,w,15,6,INK);rr(p[0]-w/2+1.5,p[1]-130.5,w-3,12,5,'#6a3fb0');txt(tt,p[0],p[1]-125,10,SUN)}}
 // udrustning-bod
 {const r=isoBox(7.4,4.2,1.4,1.4,56,'#a8703e','#7a4a2a','#5a3420',X);HR.rack=r;glow('rack',r);for(let k=0;k<6;k++){const q=IS(7.4+k*.233,5.6);poly(k%2?'#fff':'#e5484d',q[0],q[1]-56,q[0]+10.3,q[1]-56+2.7,q[0]+13,q[1]-44,q[0]+3,q[1]-46)}
  const p=IS(8.1,5.6);GK.slice(0,3).forEach((k,i)=>{const own=SHOP.gear.includes(k);at(p[0]-22+i*22,p[1]-26+bob('rack')*(i%2?1:-1),.36,()=>{g.translate(-34,-24);g.globalAlpha=own?1:.3;gearIcon(k);g.globalAlpha=1})});sign(p[0],p[1]-74,ARM()?78:82,15,'#5a3420',ARM()?'UDRUSTNING':'KNAGERÆKKE',8)}
 // alkymist
 {const r=isoBox(5.6,7.2,1.1,1.1,44,'#6b3fb0','#e9d6ad','#c9b48a',X);HR.alk=r;glow('alk',r);const p=IS(6.15,8.3);sign(p[0],p[1]-58,72,14,'#5b2f9a','ALKYMIST',8,'#ffe9a0')}
 // udfordringstavle (bagerst)
 {const k=.74,q=IS(1.5,9.5),x0=q[0]-196*k/2,y0=q[1]-104;HR.chal=[x0,y0,196*k,84*k];for(const px of[x0+20,x0+196*k-20])rr(px-2,y0+84*k,4,104-84*k,1,'#2a2f3a');glow('chal',HR.chal);g.save();g.translate(x0-162*k,y0+306*k);g.scale(k,k);chalBoard();g.restore()}
 // ID Buzz på kajen
 {const p=IS(8.4,8.4);const r=[p[0]-62,p[1]-64,170,68];HR.buzz=r;glow('buzz',r);poly('#0002',p[0]-54,p[1]+2,p[0]+56,p[1]+2,p[0]+46,p[1]-7,p[0]-62,p[1]-7);const j=hv('buzz')&&!calm?Math.sin(T*12)*1:0;buzzSide(p[0]-60,p[1]-4+j,.6);sign(p[0]+62,p[1]-40,92,14,'#2fb8a6','ID BUZZ · ENDLESS',7.5);if(SHOP.bz.b)txt('lvl '+SHOP.bz.b,p[0]+62,p[1]-24,8,SUN)}
 armorBannerIso&&armorBannerIso(HR);
 for(const k in HR)if(HS[k])HS[k][0]=HR[k];
 g.restore();
 if(dim){g.fillStyle='#061012c0';g.fillRect(0,0,vw,vh);return}
 let key='';for(const k in HS){const[x,y,w,h]=HS[k][0],[a2,b2]=P(x,y);key+=k+':'+Math.round(a2*sc)+','+Math.round(b2*sc)+','+Math.round(w*s*sc)+','+Math.round(h*s*sc)+';'}
 if(key!==hsKey){hsKey=key;for(const k in HS){const[x,y,w,h]=HS[k][0],[a2,b2]=P(x,y),e=$('hs_'+k);if(!e)continue;Object.assign(e.style,{left:a2*sc+'px',top:b2*sc+'px',width:w*s*sc+'px',height:h*s*sc+'px'})}}
 for(const k in HS){const e=$('hs_'+k),L=HSHIDE.has(k)?'':HS[k][1];if(e&&e.firstChild.textContent!==L)e.firstChild.textContent=L}}
function armorBannerIso(HR){const ms=armorLeft();if(ms<=0)return;const r=HR.rack;g.save();g.translate(r[0]+r[2]/2-92*.6,r[1]-26+208*.6);g.scale(.6,.6);armorBanner();g.restore()}
// Hjemmebanen er ét tegnet billede (1672 x 941). Alle klikzoner er målt i billedets egne punkter, så billede, skilte og zoner altid følges ad.
const HPIC=new Image(),KPIC=new Image(),KFIG=new Image();HPIC.decoding='async';HPIC.src='img/home-havneby.webp';setTimeout(()=>{KPIC.src='img/kort-aalborg.webp';KFIG.src='img/kort-figurer.webp'},400);
const HPR={door:[368,190,274,282],bench:[25,310,325,185],shop:[955,205,205,255],alk:[1172,225,295,268],rack:[1185,500,295,280],buzz:[80,684,385,172],me:[474,606,112,152],chal:[836,456,152,170],tv:[996,505,92,135],dip:[212,515,228,140]};
// Den vigtigste del af billedet er x 15-1490 og y 135-880. Den skal altid kunne ses. Resten må skæres væk, og er der plads tilovers, fyldes der ud.
function picFit(){const IW=1672,IH=941,k=Math.min(Math.max(vw/IW,vh/IH),vw/1475,vh/745),fit=(v,L,a,b)=>L*k>=v?cl(v/2-(a+b)/2*k,v-L*k,0):(v-L*k)/2;return{k,ox:fit(vw,IW,15,1490),oy:fit(vh,IH,135,880),W:IW*k,H:IH*k}}
// Tomme kanter: siderne spejles, og over og under fortsætter himmel og vand.
function picFyld(im,{k,ox,oy,W,H},himmel,vand){if(oy>0)rr(0,0,vw,oy+1,0,himmel);if(oy+H<vh)rr(0,oy+H-1,vw,vh-oy-H+2,0,vand);if(ox>0)for(const d of[-1,1]){g.save();g.translate(d<0?ox:ox+W,oy);g.scale(-1,1);g.drawImage(im,d<0?0:-W+.5,0,W,H);g.restore()}g.drawImage(im,ox,oy,W,H)}
const picOK=im=>!window.QCOLDHOME&&im.complete&&im.naturalWidth>0,nat=()=>{if(aalNight()){g.globalAlpha=XMAS?.18:.32;g.fillStyle='#1a2450';g.fillRect(0,0,vw,vh);g.globalAlpha=1}};
function homePic(gy,dim,hv,bob){const q=picFit(),{k,ox,oy}=q;picFyld(HPIC,q,'#1b83e6','#1273d2');nat();xmasLights(-20,vw+20,4);
 g.save();g.translate(ox,oy);g.scale(k,k);
 const glow=k2=>{if(hv(k2)){const r=HPR[k2];g.globalAlpha=.22+(calm?0:.1*Math.sin(T*6));rr(r[0],r[1],r[2],r[3],26,SUN);g.globalAlpha=1}},S2=(x,y,bg,t,ts,tc)=>{g.font=ts+'px '+F;const w=g.measureText(t).width+26,h=ts+14;rr(x-w/2-4,y-h/2-4,w+8,h+8,12,INK);rr(x-w/2,y-h/2,w,h,9,bg);txt(t,x,y+1,ts,tc||'#fff');return w},mærke=(x,y)=>{if(dim)return;y+=calm?0:Math.sin(T*4)*5;el(x,y,21,21,INK);el(x,y,17,17,SUN);txt('!',x,y+2,25,INK)};
 for(const key in HPR)glow(key);
 // QC-hallen: skilt, næste bane og pil ned i porten
 S2(505,236,'#0f2a44','QC-HALLEN',26,'#ffd23d');S2(505,294,'#c4161c','BANE '+(S.rlv||1),25,PAPER);
 if(!dim){const u=calm?.5:.5+.5*Math.sin(T*3.2),ay=344+(calm?0:Math.sin(T*4)*8);g.globalAlpha=.25+u*.35;g.strokeStyle=SUN;g.lineWidth=8;g.beginPath();g.roundRect(424,318,164,138,10);g.stroke();g.globalAlpha=1;poly(INK,484,ay-8,526,ay-8,526,ay+14,544,ay+14,505,ay+48,466,ay+14,484,ay+14);poly(SUN,489,ay-3,521,ay-3,521,ay+19,534,ay+19,505,ay+42,476,ay+19,489,ay+19)}
 if(XMAS){for(let i=0;i<16;i++){const a=i/16*Math.PI*2;el(1378+Math.cos(a)*15,428+Math.sin(a)*15,5,5,i%3?'#2f8f3f':'#3fae4f')}el(1378,443,5,5,'#e5484d')}
 S2(178,352,'#5a3a1a','VÆRKSTED',23);if(GK.some(canMake))mærke(270,330);
 S2(1057,292,'#ffd23d','BUTIK',25,INK);{const t='★ '+(S.te|0)+' TE';g.font='20px '+F;const w=g.measureText(t).width+22;rr(1057-w/2,440,w,29,8,INK);txt(t,1057,455,20,SUN)}
 S2(1312,334,'#5b2f9a','ALKYMIST',25,'#ffe9a0');S2(1366,548,'#2f6d3f',ARM()?'UDRUSTNING':'KNAGERÆKKE',22);
 {const w=S2(912,486,'#1d3f6e','UDFORDRINGER',20,'#ffd23d'),D0=dailyInfo(),W0=wkInfo();if(store.get('qcDaily',{}).d!==D0.d||store.get('qcWeek',{}).st!==W0.st||store.get('qcWbTry','')!==W0.st)mærke(912+w/2,464)}
 S2(1042,656,'#0d2a3a','TOP 10',21,SUN);S2(326,520,'#7a5a14','DIPLOMER '+SHOP.ach.length+'/'+ACH.length,20,'#fff8e6');
 S2(258,868,'#2fb8a6','ID BUZZ'+(SHOP.bz.b?' · LVL '+SHOP.bz.b:''),21);
 // figuren står på torvet, så den ikke dækker en bygning
 {const fx=530,fy=748;if(SHOP.pet)at(fx+76,fy-(SHOP.pet===3?80:0)+6,1.8,()=>petDraw(SHOP.pet,0,0,-1,0));ndt(fx,fy-bob('me')*-2,2.1,1,{qc:1,fear:0,still:calm});const tt=titleTxt();if(tt)S2(fx,fy+26,'#6a3fb0',tt,18,SUN)}
 armorLeft()>0&&(()=>{g.save();g.translate(1360-96*1.7,520+208*1.7);g.scale(1.7,1.7);armorBanner();g.restore()})();
 g.restore();
 if(dim){g.fillStyle='#061012c0';g.fillRect(0,0,vw,vh);return}
 let key='pic';for(const kk in HS){const r=HPR[kk];if(r)key+=kk+Math.round((ox+r[0]*k)*sc)+','+Math.round((oy+r[1]*k)*sc)+','+Math.round(r[2]*k*sc)+';'}
 if(key!==hsKey){hsKey=key;for(const kk in HS){const r=HPR[kk],e=$('hs_'+kk);if(!r||!e)continue;const x0=Math.max(4,ox+r[0]*k),y0=Math.max(0,oy+r[1]*k),x1=Math.min(vw-4,ox+(r[0]+r[2])*k),y1=Math.min(vh-2,oy+(r[1]+r[3])*k);Object.assign(e.style,{left:x0*sc+'px',top:y0*sc+'px',width:(x1-x0)*sc+'px',height:(y1-y0)*sc+'px'})}}
 // skiltene er tegnet i billedet, så knapperne har kun navnet til skærmlæsere
 for(const kk in HS){const e=$('hs_'+kk);if(e){if(e.firstChild.textContent)e.firstChild.textContent='';if(e.getAttribute('aria-label')!==HS[kk][1])e.setAttribute('aria-label',HS[kk][1])}}}
function homeScene(gy,dim){const s=Math.min(1.7,vw/(vh<420?1010:950),(gy-70)/330),ox=(vw-940*s)/2,P=(x,y)=>[ox+x*s,gy+y*s],hv=k=>S.hov===k&&!dim,bob=k=>hv(k)&&!calm?Math.sin(T*9)*1.5:0;
 if(picOK(HPIC))return homePic(gy,dim,hv,bob);
 if(XMAS)toyFactory(gy,s,ox);else{sky(gy,'#1a3236','#2a4c50','#34605f');xmasLights(-20,vw+20,4);for(let i=0;i<vw/64+1;i++)rr(i*64,0,2,gy,0,'#0e1e2133');rr(0,gy-88*s,vw,5,0,'#1a3033');rr(0,gy-84*s,vw,84*s,0,'#24403f');
 for(const lx of[.17,.48,.9]){const X=ox+940*s*lx;limb(2,'#0b1416',X,0,X,40);rr(X-20,40,40,12,5,'#e9d7a8');g.globalAlpha=.1;poly('#fff3c0',X-18,52,X+18,52,X+120,gy,X-120,gy);g.globalAlpha=1}
 rr(0,gy,vw,vh-gy,0,'#162629');for(let i=0;i<vw/90+1;i++)rr(i*90+((i*37)%50),gy+10,60,4,2,'#0f1c1e');rr(0,gy,vw,4,0,'#0b1416')}
 g.save();g.translate(ox,gy);g.scale(s,s);
 // knagerække
 const glow=(k,x,y,w,h)=>{if(hv(k)){g.globalAlpha=.25+.1*Math.sin(T*6);rr(x-8,y-8,w+16,h+16,18,SUN);g.globalAlpha=1}};
 glow('rack',30,-212,124,212);rr(36,-186,112,16,4,INK);rr(38,-184,108,12,3,'#8a5a32');for(const x of[46,138])el(x,-178,3,3,'#3a2416');
 GK.forEach((k,i)=>{const x=60+i*32,own=SHOP.gear.includes(k),on=SHOP.wear===k||TWO()&&SHOP.wear2===k;limb(4,'#c9c3b8',x,-172,x,-160,x+6,-156);limb(1.6,'#c9c3b8',x+6,-156,x,-146,x+12,-146,x+6,-156);at(x+6,-128+bob('rack')*(i%2?1:-1),.72,()=>{g.translate(-34,-24);g.globalAlpha=own?1:.22;gearIcon(k);g.globalAlpha=1;if(!own)txt('?',34,22,26,PAPER,INK)});if(on){el(x+20,-142,8,8,INK);el(x+20,-142,6.4,6.4,'#3fc46a');limb(2,'#fff',x+17,-142,x+19.5,-139,x+23.5,-145)}});
 at(92,-196,.9,()=>{el(0,0,22,11,INK);el(0,-2,20,10,SUN);rr(-24,4,48,5,2,INK);rr(-22,4,44,3,1,'#f0b41c')});
 rr(46,-22,92,22,6,'#2a1f1e');for(const x of[56,84,112])el(x+6,-10,9,6,'#3a2a26');
 // arbejdsbænk
 glow('bench',166,-214,206,214);rr(176,-214,186,120,6,INK);rr(179,-211,180,114,4,'#c9a26b');for(let a=0;a<9;a++)for(let b=0;b<5;b++)el(190+a*20,-200+b*22,1.6,1.6,'#8a6a3a');
 for(let i=0;i<6;i++)tIcon(i,200+i*28,-170+(i%2)*28+bob('bench')*(i%2?1:-1),.85);
 txt('VÆRKSTED',269,-118,13,'#5a3a1a');rr(170,-92,198,14,4,INK);rr(172,-90,194,10,3,'#a8673a');for(const x of[180,348])rr(x,-80,12,80,3,'#6b4428');rr(192,-60,156,8,3,'#6b4428');
 rr(180,-112,28,20,3,'#555e6e');rr(186,-120,16,8,2,'#7a8394');limb(3,'#3a3f4a',180,-102,170,-96);rr(300,-104,44,12,2,'#eef4ff');for(let i=0;i<3;i++)rr(304,-101+i*3,30-i*8,1.4,0,'#2f63a0');
 for(const[x,c]of[[222,'#e5484d'],[250,'#3f8fe0'],[278,SUN]])rr(x,-48,22,40,4,c);
 if(GK.some(canMake)&&!dim){const y=-206+(calm?0:Math.sin(T*4)*3);el(352,y,13,13,INK);el(352,y,11,11,SUN);txt('!',352,y+1,16,INK)}
 // figur
 if(SHOP.pet)at(380,-(SHOP.pet===3?60:0),1.1,()=>petDraw(SHOP.pet,0,0,1,0));ndt(421,-bob('me')*-1,1.35,1,{qc:1,fear:0,still:calm});{const tt=titleTxt();if(tt){g.font='11px '+F;const w=g.measureText(tt).width+16;rr(421-w/2,-150,w,17,6,INK);rr(421-w/2+1.5,-148.5,w-3,14,5,'#6a3fb0');txt(tt,421,-142.5,11,SUN)}}
 // TE-automat (butik)
 glow('shop',468,-192,100,192);shopKiosk();
 // dør
 glow('door',590,-212,112,212);rr(596,-212,100,212,4,'#0b1416');rr(604,-204,84,204,2,'#6b4428');rr(608,-200,76,200,1,'#7a4c2c');rr(620,-186,52,58,3,INK);rr(623,-183,46,52,2,'#9fc6c9');
 g.save();g.beginPath();g.rect(623,-183,46,52);g.clip();rr(623,-183,46,52,0,'#cfe6e4');rr(623,-150,46,19,0,'#9db8b6');g.fillStyle='#f4f6f2';g.beginPath();g.moveTo(618,-146);g.quadraticCurveTo(650,-160,676,-153);g.lineTo(676,-146);g.quadraticCurveTo(650,-150,618,-140);g.fill();for(const x of[630,662]){limb(1.4,'#6d8a88',x,-183,x,-170);el(x,-168,5,2.4,'#fff7c4')}g.restore();rr(623,-183,46,4,0,'#ffffff55');limb(2,'#0b1416',646,-183,646,-131);limb(2,'#0b1416',623,-157,669,-157);const yl=0;
 doorDeco();
 if(!dim){const u=calm?.5:.5+.5*Math.sin(T*3.2);g.globalAlpha=.25+u*.35;g.strokeStyle=SUN;g.lineWidth=4;g.beginPath();g.roundRect?g.roundRect(592,-216,108,216,8):g.rect(592,-216,108,216);g.stroke();g.globalAlpha=.18+u*.2;poly('#fff3a0',600,-2,692,-2,712,14,580,14);g.globalAlpha=1;const ay=-262+(calm?0:Math.sin(T*4)*5);poly(INK,632,ay-4,660,ay-4,660,ay+8,670,ay+8,646,ay+26,622,ay+8,632,ay+8);poly(SUN,635,ay-1,657,ay-1,657,ay+11,664,ay+11,646,ay+22,628,ay+11,635,ay+11)}
 el(676,-96,5,5,INK);el(676,-96,3.6,3.6,'#e0b44a');rr(612,-238,68,20,4,INK);rr(614,-236,64,16,3,'#c4161c');txt('BANE '+(S.rlv||1),646,-228,11,PAPER);
 if(yl&&!dim){const w=['ENDNU en fejl?!','Kom så ind!','DUMPET!'][Math.floor(T/4.8)%3],L=w.length*6.6+14;rr(600-L,-196,L,22,8,INK);rr(602-L,-194,L-4,18,7,PAPER);poly(PAPER,592,-180,604,-184,604,-176);txt(w,600-L/2,-185,11,'#c4161c')}

 // diplomvæg over figuren
 glow('dip',380,-262,74,62);rr(382,-260,70,52,4,INK);rr(385,-257,64,46,3,'#e0b44a');rr(389,-253,56,38,2,'#fff8e6');el(406,-237,8,8,'#c4161c');poly('#c4161c',401,-231,398,-220,404,-224,406,-219,408,-231);for(let i=0;i<3;i++)rr(418,-246+i*7,22-i*4,2,1,'#b9a98a');txt(SHOP.ach.length+'/'+ACH.length,417,-224,10,INK);
 // tv med leaderboard
 g.save();g.translate(-424,-34);glow('tv',470,-268,90,64);limb(2,'#0b1416',490,-268,500,-280,520,-268);rr(472,-266,86,58,6,INK);rr(476,-262,78,50,4,'#0d2a3a');txt('TOP 10',515,-252,9,SUN);for(let i=0;i<3;i++){el(486,-240+i*11,3.4,3.4,['#e0b44a','#c0c8d0','#c98a4a'][i]);rr(493,-242+i*11,(52-i*9)*(calm?1:.92+.08*Math.sin(T*2+i)),4,2,'#5fc4e8')}g.restore();
 chalBoard();armorBanner();
 // garage med ID Buzz
 glow('buzz',724,-232,206,232);rr(728,-236,200,236,4,INK);rr(732,-232,192,232,2,'#1b2a2c');for(let i=0;i<5;i++)rr(732,-232+i*7,192,5,1,'#4a5a5c');rr(732,-197,192,4,0,'#0b1416');
 for(let i=0;i<6;i++)rr(740+i*32,-10,16,3,1,SUN);el(800,-4,26,4,'#0e1517');
 {const j=hv('buzz')&&!calm?Math.sin(T*12)*1.2:0;buzzSide(740,-10+j,1.04)}
 rr(752,-252,152,22,5,INK);rr(754,-250,148,18,4,'#2fb8a6');txt('ID BUZZ · ENDLESS',828,-241,11,'#fff');if(SHOP.bz.b){rr(870,-210,52,16,5,INK);txt('lvl '+SHOP.bz.b,896,-202,10,SUN)}
 g.restore();
 if(dim){g.fillStyle='#061012c0';g.fillRect(0,0,vw,vh);return}
 let key='';for(const k in HS){const[x,y,w,h]=HS[k][0],[a,b]=P(x,y);key+=k+':'+Math.round(a*sc)+','+Math.round(b*sc)+','+Math.round(w*s*sc)+','+Math.round(h*s*sc)+';'}
 if(key!==hsKey){hsKey=key;for(const k in HS){const[x,y,w,h]=HS[k][0],[a,b]=P(x,y),e=$('hs_'+k);if(!e)continue;Object.assign(e.style,{left:a*sc+'px',top:b*sc+'px',width:w*s*sc+'px',height:h*s*sc+'px'})}}
 for(const k in HS){const e=$('hs_'+k),L=HSHIDE.has(k)?'':HS[k][1];if(e&&e.firstChild.textContent!==L)e.firstChild.textContent=L}}
function menuScene(gy){const m=vw/2,sh=calm?0:Math.sin(T*1.6)*3;backMenu(gy);const bx=m-92,jx=m+118;
 g.globalAlpha=.22;poly('#fff3a0',bx+22,gy-80,jx+60,gy-176,jx+60,gy-20);g.globalAlpha=1;
 const yl=calm||Math.sin(T*1.3)>-.2;at(jx,gy,1.32,()=>jhh(-1,{st:yl?'yellT':'idle',open:yl}));if(yl){const w=[ 'ENDNU en fejl?!','DUMPET!','Spørg ikke MIG!'][Math.floor(T/4.8)%3];rr(jx+58,gy-196,w.length*8.6+18,30,12,INK);rr(jx+61,gy-193,w.length*8.6+12,24,10,PAPER);poly(PAPER,jx+70,gy-172,jx+84,gy-172,jx+62,gy-156);txt(w,jx+67+w.length*4.3,gy-180.5,15,'#c4161c')}for(const[a,t]of[[-30,2],[0,2.5],[26,1.6]])el(bx+a,gy+4,17,3.4,'#7fd4ff99');if(SHOP.pet)at(bx-58,gy-(SHOP.pet===3?70:0),1.5,()=>petDraw(SHOP.pet,0,0,1,0));ndt(bx,gy,1.75,1,{qc:1,fear:6});
 for(let i=0;i<5;i++){const u=((i*213+(calm?0:T*14))%(vw+300))-150;g.globalAlpha=.09;el(u,gy+14,120,15,'#cfeee4')}g.globalAlpha=1;
 const q=g.createRadialGradient(m,gy*.6,vw*.22,m,gy*.6,vw*.62);q.addColorStop(0,'#00000000');q.addColorStop(1,'#020607d0');g.fillStyle=q;g.fillRect(0,0,vw,vh)}
const pit=(gy,c)=>rr(0,gy,vw,200,0,c),R=i=>Math.abs(Math.sin(i*12.9+4)*43758)%1,wave=(v,a=3)=>calm?0:Math.sin(T*v)*a;
function glimt(x,y,s,q,run){q=q||(c=>c);const bob=calm?0:Math.sin(T*(run?22:4))*(run?2:1.2);g.save();g.translate(x,y);g.scale(s,s);el(0,0,30,5,'#3a163833');
 for(const fx of[-14,12]){const k=run&&!calm?Math.sin(T*30+fx)*5:0;el(fx+k,-4,8,5,INK);el(fx+k,-4,6.5,3.6,q('#2a8f86'))}
 g.translate(0,bob);limb(5,INK,-24,-26,-40,-40,-36,-50);limb(3,q('#3fc4b4'),-24,-26,-40,-40,-36,-50);el(-36,-52,6,6,INK);el(-36,-52,4.4,4.4,'#ffe066');
 el(0,-26,29,25,INK);el(0,-26,27,23,q('#3fc4b4'));el(4,-18,17,13,q('#e9fbf6'));
 for(const ax of[-8,10]){limb(3,INK,ax,-46,ax+(ax<0?-6:6),-62);el(ax+(ax<0?-6:6),-64,4.5,4.5,INK);el(ax+(ax<0?-6:6),-64,3.2,3.2,calm?'#ffe066':(Math.sin(T*6+ax)>0?'#ffe066':'#fff6b0'))}
 el(4,-32,6,7,'#fff');el(18,-32,6,7,'#fff');el(6,-31,3,4,INK);el(20,-31,3,4,INK);el(7,-33,1.2,1.2,'#fff');el(21,-33,1.2,1.2,'#fff');el(0,-24,3,2,'#ff8fa833');el(24,-24,3,2,'#ff8fa833');
 g.strokeStyle=INK;g.lineWidth=1.8;g.beginPath();g.arc(13,-23,4,.2,Math.PI-.2);g.stroke();g.restore()}
function capsule(x,y,a,s){s=s||1;g.save();g.translate(x,y);g.rotate(a||0);g.scale(s,s);rr(-10,-7,20,14,7,INK);g.save();g.beginPath();g.roundRect(-8.5,-5.5,17,11,5.5);g.clip();rr(-9,-6,18,6,0,'#7c5cff');rr(-9,0,18,6,0,'#ffd23d');g.restore();rr(-8.5,-1,17,2,0,INK);el(0,0,3.4,3.4,INK);el(0,0,2.2,2.2,'#fff');el(-4,-3.4,1.6,1,'#ffffffaa');g.restore()}
function critter(x,b,s,c,v){g.save();g.translate(x,b);g.scale(s,s);const hop=calm?0:Math.max(0,Math.sin(T*3+x*.05))*8;g.translate(0,-hop);
 if(v%3===0){poly(INK,-10,-14,-15,-30,-3,-18);poly(INK,10,-14,15,-30,3,-18);poly(c,-9,-15,-13,-27,-4,-18);poly(c,9,-15,13,-27,4,-18)}
 else if(v%3===1){limb(2,INK,0,-22,0,-30);el(-4,-31,5,3,INK);el(4,-31,5,3,INK);el(-4,-31,3.8,2,'#6fd16a');el(4,-31,3.8,2,'#6fd16a')}
 else{el(-11,-16,4,4,INK);el(11,-16,4,4,INK);el(-11,-16,2.8,2.8,c);el(11,-16,2.8,2.8,c)}
 el(0,-10,13,11,INK);el(0,-10,11.6,9.6,c);el(-4,-12,2.4,3,INK);el(4,-12,2.4,3,INK);el(-3.4,-13,.8,.8,'#fff');el(4.6,-13,.8,.8,'#fff');g.restore()}
function bgMorten(c,gy){sky(gy,'#5bb8f0','#a6dcff','#e6f7ff');pit(gy,'#2f5a2a');const H=gy-112;
 el(vw*.16,64,30,30,'#fff3b088');el(vw*.16,64,22,22,'#ffe066');
 reps(c,.03,420,(x,n)=>{const y=40+R(n)*50;for(const[o,r]of[[0,18],[20,24],[44,17]])el(x+o,y,r,r*.7,'#ffffffdd')});
 reps(c,.05,360,(x,n)=>{const h=120+R(n)*70;poly('#8fb6d8',x-40,H+30,x+120,H-h,x+300,H+30);poly('#e9f3ff',x+92,H-h+30,x+120,H-h,x+150,H-h+32,x+132,H-h+40,x+118,H-h+30,x+104,H-h+40)});
 reps(c,.1,520,(x,n)=>{el(x+200,gy-60,300,120,'#7cc86a');el(x+460,gy-48,220,96,'#6ab95a')});
 reps(c,.2,820,(x,n)=>{const bx=x+120,top=gy-210;rr(bx-4,top-4,248,gy-top,10,INK);rr(bx,top,240,gy-top,8,'#f2f0e8');g.save();g.beginPath();g.ellipse(bx+120,top+2,128,58,0,Math.PI,0);g.closePath();g.fillStyle=INK;g.fill();g.beginPath();g.ellipse(bx+120,top+2,124,54,0,Math.PI,0);g.fillStyle='#e5484d';g.fill();g.restore();
  rr(bx+60,top-74,120,26,8,INK);rr(bx+63,top-71,114,20,6,'#ffe066');txt('MONSTERHAL',bx+120,top-61,13,INK);
  for(let k=0;k<4;k++){rr(bx+18+k*56,top+30,40,34,5,INK);rr(bx+20+k*56,top+32,36,30,4,'#7fd3ff')}rr(bx+96,top+92,48,gy-top-92,6,INK);rr(bx+99,top+95,42,gy-top-95,4,'#5a8ac6');capsule(bx+120,top+20,0,1.4)});
 reps(c,.28,300,(x,n)=>{const tx=x+80,h=90+R(n)*40;limb(14,INK,tx,gy,tx,gy-h);limb(10,'#8a5a34',tx,gy,tx,gy-h);for(const[o,q,r]of[[0,-h-10,40],[-28,-h+12,28],[30,-h+10,30]])el(tx+o,gy+q,r+3,r*.9+3,INK);for(const[o,q,r]of[[0,-h-10,40],[-28,-h+12,28],[30,-h+10,30]])el(tx+o,gy+q,r,r*.9,n%2?'#3f9e4a':'#4fb35a');if(R(n+3)>.5)for(const[o,q]of[[-12,-h-14],[14,-h-2]])el(tx+o,gy+q,4,4,'#ff6f6f')});
 reps(c,.34,260,(x,n)=>critter(x+120,gy-24,1.1,['#ffb347','#9fe870','#c9a0ff','#7fd3ff','#ff9ec4'][Math.abs(n)%5],Math.abs(n)));
 rr(0,gy-28,vw,28,0,'#58a84a');reps(c,.4,26,(x,n)=>{const w=calm?0:Math.sin(T*2.4+n)*2.5;poly(INK,x,gy-26,x+6+w,gy-48-R(n)*10,x+12,gy-26);poly(n%3?'#3f8f3a':'#4fae46',x+1.5,gy-26,x+6+w,gy-45-R(n)*10,x+10.5,gy-26)})}
function bgLasse(c,gy){sky(gy,'#e4e6ea','#d3d6db','#c6c9cf');pit(gy,'#7a7f86');const B='#2f5fbf',BD='#244c9a',FR='#f2f4f7';
 reps(c,.06,900,(x,n)=>{const wx=x+360,wy=gy-250;rr(wx-6,wy-6,152,112,4,'#f7f8fa');rr(wx,wy,140,100,2,'#2a2e36');rr(wx,wy+46,140,4,0,'#f7f8fa');rr(wx+68,wy,4,100,0,'#f7f8fa');
  for(const[o,yc]of[[38,'#e6ff3a'],[70,'#d4f22a']]){el(wx+o,wy+68,9,9,'#3a3f48');rr(wx+o-11,wy+74,22,26,4,yc);rr(wx+o-11,wy+82,22,3,0,'#c9ccd1')}
  g.globalAlpha=.12;poly('#fff',wx+10,wy+4,wx+40,wy+4,wx+20,wy+96,wx+4,wy+96);g.globalAlpha=1;rr(wx-10,wy+108,160,6,2,'#f7f8fa');rr(wx+20,wy+124,100,40,4,'#f7f8fa');for(let k=0;k<10;k++)rr(wx+26+k*9.6,wy+128,4,32,2,'#dfe2e6')});
 reps(c,.22,36,(x,n)=>{const LH=Math.max(236,gy*.72),top=gy-LH,open=R(n*7)>.86;rr(x,top,36,LH-30,0,FR);rr(x+3,top+3,30,LH-36,2,open?'#1c2030':B);rr(x+3,top+3,30,8,0,BD);
  if(open){limb(5,'#e9e3d6',x+10,top+20,x+8,top+120);limb(6,n%2?'#d94848':'#ffe066',x+20,top+24,x+22,top+90);rr(x-6,top+40,10,40,3,n%2?'#2f5fbf':'#3a3f48');poly('#f0ece2',x+33,top+60,x+52,top+66,x+46,top+110,x+33,top+104)}
  else{rr(x+24,top+LH*.41,6,12,2,'#111');rr(x+25,top+LH*.41+14,4,6,2,R(n)>.5?'#d9b04a':'#3a3f48');if(R(n+2)>.8){limb(5,'#d8d2c4',x+26,top+40,x+30,top+80,x+22,top+130);rr(x+16,top+120,14,24,4,'#e8e2d4')}}});
 reps(c,.32,520,(x,n)=>{const by=gy-46;rr(x+10,by,400,10,3,'#c9813a');rr(x+10,by+8,400,3,0,'#9a5f26');for(const lx of[30,210,390])rr(x+lx,by+10,6,36,1,'#eef0f3');
  const it=[['shirt',60,'#e5484d'],['sock',140,'#fff'],['towel',250,'#f2efe8'],['shoe',330,'#222'],['shirt',300,'#3fc4b4']];for(const[k,o,col]of it)if(R(n*5+o)>.25)cloth(k,x+o,by-2,R(n+o)*.6-.3,col);
  cloth('shoe',x+120,gy-4,0,'#1a1a1a');cloth('sock',x+200,gy-3,.4,'#ffe066');cloth('shirt',x+460,gy-3,.1,'#7c5cff')});

 if(S.boss&&S.boss.k==='lasse')monika(c,gy,S.boss)}
function cloth(k,x,y,a,c){g.save();g.translate(x,y);g.rotate(a||0);if(k==='sock'){limb(7,INK,-6,-14,-4,-2,6,0);limb(5,c,-6,-14,-4,-2,6,0);rr(-9,-17,7,4,2,'#d94848')}else if(k==='shirt'){poly(INK,-14,-16,14,-16,20,-8,12,-4,12,2,-12,2,-12,-4,-20,-8);poly(c,-12,-14.5,12,-14.5,18,-8.5,10.5,-5.5,10.5,.5,-10.5,.5,-10.5,-5.5,-18,-8.5);el(0,-14.5,4,2.4,INK)}else if(k==='towel'){rr(-16,-10,32,10,3,INK);rr(-15,-9,30,8,2,c);rr(-15,-6,30,2,0,'#c9c2b0')}else{rr(-12,-9,22,9,4,INK);rr(-11,-8,20,7,3,c);rr(-11,-3,20,3,1,'#fff')}g.restore()}
function monika(c,gy,b){const dead=b.st==='dead',lx=b.x-c,ly=gy+b.y,z=Math.min(1.5,(gy-40)/330),mx=cl(vw*.5+(lx-vw*.5)*.35,150*z,vw-150*z),hy=-252,tk=calm?0:Math.sin(T*2.2)*4,bar=dead?null:[lx+(calm?0:Math.sin(T*3)*6),ly-140+(calm?0:Math.sin(T*4.4)*4)];
 g.globalAlpha=.42;rr(0,0,vw,gy,0,'#0b0d1a');g.globalAlpha=1;
 g.save();g.translate(mx,gy);g.scale(z,z);const GY=0;
 el(0,hy+20,92,100,'#150d10');
 g.fillStyle='#8c1f2e';g.beginPath();g.moveTo(-150,GY);g.bezierCurveTo(-150,hy+150,-110,hy+108,0,hy+104);g.bezierCurveTo(110,hy+108,150,hy+150,150,GY);g.closePath();g.fill();
 g.fillStyle='#6e1824';g.beginPath();g.moveTo(-34,hy+104);g.lineTo(0,hy+140);g.lineTo(34,hy+104);g.closePath();g.fill();
 rr(-20,hy+56,40,52,14,'#d9a07e');
 el(0,hy,64,72,INK);el(0,hy,61,69,'#e8b48f');
 g.fillStyle='#150d10';g.beginPath();g.moveTo(-66,hy+60);g.bezierCurveTo(-80,hy-40,-40,hy-86,6,hy-80);g.bezierCurveTo(56,hy-78,80,hy-30,66,hy+60);g.bezierCurveTo(60,hy+10,52,hy-20,38,hy-34);g.bezierCurveTo(10,hy-14,-24,hy-30,-40,hy-36);g.bezierCurveTo(-52,hy-16,-60,hy+12,-66,hy+60);g.fill();
 el(-62,hy+6,12,16,'#d9a07e');el(62,hy+6,12,16,'#d9a07e');
 const ex=calm?0:cl((lx-(mx))*.02,-5,5);for(const X of[-24,24]){el(X,hy+6,13,11,'#fff');el(X+ex,hy+8,6,7,INK);el(X+ex+2,hy+5,1.8,1.8,'#fff');limb(5,INK,X-15*Math.sign(X)*-1-(X<0?0:0),hy-16+(X<0?-6:6)*-1+tk*.2,X+(X<0?14:-14),hy-12)}
 limb(5,INK,-40,hy-22+tk*.3,-12,hy-12);limb(5,INK,40,hy-22+tk*.3,12,hy-12);
 el(-40,hy+30,9,5,'#e8857a66');el(40,hy+30,9,5,'#e8857a66');poly('#c98d6c',-3,hy+10,3,hy+10,6,hy+28,-6,hy+28);
 const talk=calm?.5:Math.abs(Math.sin(T*9));el(0,hy+44,18,4+talk*10,INK);el(0,hy+44+talk*4,12,2+talk*5,'#b33a4a');rr(-12,hy+38,24,4,2,'#fff');
 g.restore();
 if(bar){const sx=mx+70*z,sy=gy+(hy+150)*z;limb(30,INK,sx,sy,(sx+bar[0])/2+30,(sy+bar[1])/2+20,bar[0]+14,bar[1]+10);limb(26,'#8c1f2e',sx,sy,(sx+bar[0])/2+30,(sy+bar[1])/2+20,bar[0]+14,bar[1]+10);
  const[bx,by]=bar,f=b.f||1,A=[[f*16,-98],[f*22,-66],[-f*22,-56],[f*2,-40]],E=[[bx-40,by],[bx+40,by],[bx,by-26],[bx,by+26]];
  g.strokeStyle='#f4f1e8cc';g.lineWidth=1.4;for(let k=0;k<4;k++){const[ax,ay]=A[k],[ex2,ey2]=E[k[0]===undefined?k:k];g.beginPath();g.moveTo(E[k][0],E[k][1]);g.lineTo(lx+ax,ly+ay);g.stroke()}
  limb(8,INK,bx-44,by,bx+44,by);limb(5.5,'#a8743c',bx-44,by,bx+44,by);limb(8,INK,bx,by-30,bx,by+30);limb(5.5,'#a8743c',bx,by-30,bx,by+30);
  el(bx+14,by+8,16,14,INK);el(bx+14,by+8,14,12,'#e8b48f');for(let k=0;k<3;k++)el(bx+4+k*7,by-2,4,5,'#e8b48f')}
 const L=dead?['LASSE! Kom så hjem!']:b.st==='rideT'||b.st==='ride'?['Kør, Lasse! KØR!','Hurtigere!']:b.st==='sighT'?['Smid det tøj, Lasse!','Kast det hele!']:['Ret ryggen, Lasse!','Ryd op!','Hvem har sagt, du må stå stille?','Gør, som jeg siger!'],t=L[Math.floor(T/2.2)%L.length];
 g.font='16px '+F;const tw=g.measureText(t).width+20,bx=mx<vw/2?mx+150:mx-150,by=Math.max(70,gy+(hy-30)*z),x0=cl(mx<vw/2?mx+110*z+tw/2:mx-110*z-tw/2,tw/2+6,vw-tw/2-6);rr(x0-tw/2-2,by-16,tw+4,32,11,INK);rr(x0-tw/2,by-14,tw,28,10,'#fff');poly('#fff',x0+(mx<vw/2?-tw/2+4:tw/2-18),by+4,x0+(mx<vw/2?-tw/2+18:tw/2-4),by+12,mx+(mx<vw/2?55:-55)*z,gy+(hy+30)*z);txt(t,x0,by,16,'#8c1f2e')}
function bgTang(c,gy){sky(gy,'#2b1710','#5d3822');pit(gy,'#1c0e09');const BC=['#b0342f','#2aa194','#d9a441','#3f6ea8','#7a4a8a','#d8cfb4'];
 reps(c,.2,172,(x,n)=>{rr(x+6,gy-292,156,292,3,'#23110a');rr(x+12,gy-286,144,286,0,'#3a2013');for(let k=0;k<5;k++){const Y=gy-284+k*57;for(let i=0;i<11;i++){const h=34+R(n*31+k*11+i)*14,zc=R(n*7+k*3+i)>.86;rr(x+14+i*12.8,Y+51-h,11.4,h,1,zc?'#2aa194':BC[Math.floor(R(n*13+k*17+i*5)*6)]);rr(x+14+i*12.8,Y+57-h,11.4,2.5,0,'#ffffff44')}rr(x+12,Y+51,144,6,0,'#23110a')}});
 reps(c,.42,430,x=>{limb(5,'#8a5a34',x+60,gy,x+96,gy-210);limb(5,'#8a5a34',x+92,gy,x+128,gy-210);for(let i=1;i<7;i++)limb(4,'#8a5a34',x+60+i*5.2,gy-i*30,x+92+i*5.2,gy-i*30);rr(x+230,gy-48,120,8,2,'#8a5a34');rr(x+240,gy-40,7,40,0,'#6b4024');rr(x+332,gy-40,7,40,0,'#6b4024');for(let i=0;i<4;i++)book(x+268+(i%2)*4,gy-57-i*17,1,(i%2?-.04:.05));rr(x+318,gy-74,5,26,0,'#3a2013');poly('#3f9a6a',x+304,gy-74,x+337,gy-74,x+330,gy-88,x+311,gy-88);g.globalAlpha=.16;poly('#fff3a0',x+304,gy-74,x+337,gy-74,x+372,gy,x+268,gy);g.globalAlpha=1});
 reps(c,.3,520,x=>{limb(2,'#d9a441',x+300,0,x+300,gy-248);limb(2,'#d9a441',x+380,0,x+380,gy-248);rr(x+282,gy-250,116,38,5,'#d9a441');rr(x+286,gy-246,108,30,3,'#2b1710');txt('STILLE! ZCI',x+340,gy-230,17,SUN)})}
function bgBo(c,gy){sky(gy,'#7cc4ef','#c6ecff','#e9f7d8');el(vw*.8,gy-230,26,26,'#fff3a8');el(vw*.8,gy-230,36,36,'#fff3a833');
 for(let i=0;i<5;i++){const x=((i*211-c*.04+T*3)%(vw+240)+vw+240)%(vw+240)-120,y=50+(i*37)%70;g.fillStyle='#fff';g.beginPath();g.roundRect(x,y,90,14,7);g.roundRect(x+18,y-9,46,16,8);g.fill()}
 hills(.08,gy-70,14,'#8cc47a',c,20);reps(c,.14,70,(x,n)=>{const h=40+R(n)*34;rr(x+30,gy-64-h*.2,6,30,0,'#5a3a24');el(x+33,gy-70-h*.6,16,h*.55,'#3f7a3a');el(x+28,gy-76-h*.6,10,h*.35,'#4f8f45')});hills(.22,gy-34,9,'#6fae5c',c,300);pit(gy,'#2b3f24');
 reps(c,.3,560,(x,n)=>{limb(4,'#e9eef2',x+40,gy,x+40,gy-200);poly('#e5484d',x+42,gy-198,x+96,gy-186,x+42,gy-174);txt('CAMPING',x+66,gy-186,9,'#fff');
  for(const[a,col,w]of[[110,'#ff8a2f',90],[230,'#3f8fe0',74]]){poly(INK,x+a-4,gy+2,x+a+w/2,gy-70,x+a+w+4,gy+2);poly(col,x+a,gy,x+a+w/2,gy-66,x+a+w,gy);poly('#00000033',x+a+w/2,gy-66,x+a+w,gy,x+a+w/2,gy);poly('#2b1d1a',x+a+w/2-9,gy,x+a+w/2,gy-30,x+a+w/2+9,gy)}
  rr(x+346,gy-86,170,76,22,'#f4f1ea');rr(x+346,gy-48,170,9,0,'#3f8fe0');rr(x+370,gy-74,40,24,6,'#9fdcf2');rr(x+430,gy-74,32,62,5,'#d8d2c8');el(x+456,gy-42,2,2,INK);for(const a of[380,486])el(x+a,gy-8,11,11,INK),el(x+a,gy-8,5,5,'#9aa3b5');limb(4,'#9aa3b5',x+516,gy-24,x+540,gy-14)});
 reps(c,.42,470,(x,n)=>{rr(x+30,gy-44,110,8,2,'#a8673a');for(const a of[40,124])limb(5,'#7a4a26',x+a,gy-36,x+a-8,gy);rr(x+20,gy-22,130,6,2,'#a8673a');rr(x+60,gy-56,20,12,3,'#e5484d');rr(x+90,gy-54,26,9,4,'#ffd83d');
  limb(2,'#5a3a24',x+200,gy,x+200,gy-110);limb(2,'#5a3a24',x+380,gy,x+380,gy-110);limb(1.5,'#e9eef2',x+200,gy-104,x+290,gy-96,x+380,gy-104);for(const[a,col]of[[226,'#e5484d'],[262,'#3f8fe0'],[310,'#ffd83d'],[348,'#2fa866']])rr(x+a,gy-100+((a-290)**2)/1000,22,26,3,col);
  for(const a of[0,10,-8])limb(5,'#6b4428',x+430+a,gy-2,x+446-a,gy-12);const f=calm?1:1+Math.sin(T*14+n)*.12;poly('#ff8a2f',x+426,gy-8,x+438,gy-40*f,x+450,gy-8);poly('#ffd83d',x+432,gy-8,x+438,gy-26*f,x+445,gy-8);ball(x+170,gy-10,0,n&1)})}
function bgJul(c,gy){sky(gy,'#1d2740','#3d5178');pit(gy,'#10182a');reps(c,.12,90,x=>rr(x,0,3,gy,0,'#18213a'));
 reps(c,.2,640,(x,n)=>{rr(x+430,gy-258,140,100,5,'#10182a');rr(x+437,gy-251,126,86,2,'#16235a');el(x+530,gy-224,15,15,'#fff3cc');for(let i=0;i<12;i++)el(x+444+((i*41)%110),gy-246+((i*31)%70),i%4?1:1.7,i%4?1:1.7,PAPER);rr(x+497,gy-251,5,86,0,'#10182a');rr(x+446,gy-150,108,26,4,INK);txt('NATHOLD 02:47',x+500,gy-136.5,13,'#ff8a7a');rr(x+20,gy-254,190,130,5,'#8a6a44');for(let i=0;i<7;i++)for(let k=0;k<4;k++)el(x+38+i*26,gy-236+k*30,1.6,1.6,'#5f4628');limb(7,'#c9d1dd',x+44,gy-232,x+44,gy-176);el(x+44,gy-236,10,10,'#c9d1dd');el(x+44,gy-241,5,6,'#8a6a44');limb(6,'#e5484d',x+80,gy-190,x+80,gy-160);limb(4,'#c9d1dd',x+80,gy-236,x+80,gy-192);rr(x+108,gy-238,9,62,2,'#b5894e');rr(x+98,gy-244,30,16,3,'#5f6a7c');ftool(4,x+168,gy-216,1.15,0);ftool(5,x+168,gy-164,1.15,0);
  for(const[a,v]of[[250,'#f2545b'],[304,'#3f8fe0'],[358,'#2fa866']]){limb(2,INK,x+a+18,gy-232,x+a+18,gy-222);g.fillStyle=v;g.beginPath();g.ellipse(x+a+18,gy-206,18,15,0,Math.PI,0);g.fill();rr(x+a+12,gy-209,32,5,2,v)}txt('KASKETTER',x+324,gy-184,12,'#9fb0cf');const on=calm||Math.sin(T*9+n)+Math.sin(T*23)>-1.5;txt('F95',x+320,gy-146,38,on?'#ff6ad5':'#5a3a64');});
 reps(c,.4,460,x=>{rr(x+20,gy-62,210,11,2,'#b5894e');rr(x+30,gy-51,12,51,0,'#7a5a34');rr(x+208,gy-51,12,51,0,'#7a5a34');rr(x+54,gy-84,34,22,3,'#e5484d');rr(x+64,gy-92,14,8,2,INK);ftool(5,x+130,gy-74,1,0);rr(x+172,gy-76,30,14,2,'#5f6a7c');rr(x+182,gy-90,10,16,1,'#5f6a7c');rr(x+290,gy-104,74,104,5,'#c93c40');for(let i=0;i<4;i++){rr(x+296,gy-98+i*25,62,20,2,'#e5595d');rr(x+316,gy-90+i*25,22,4,2,'#fff')}el(x+304,gy-2,6,6,INK);el(x+350,gy-2,6,6,INK)});
 reps(c,.5,300,x=>{rr(x+60,0,3,gy-262,0,INK);rr(x+20,gy-266,84,9,4,'#e9f7ff');g.globalAlpha=.08;poly('#e9f7ff',x+20,gy-257,x+104,gy-257,x+160,gy,x-36,gy);g.globalAlpha=1})}
function bgJari(c,gy){sky(gy,'#0f1733','#24325f','#3f4f86');pit(gy,'#0a0f22');reps(c,.12,120,x=>rr(x,0,5,gy,0,'#151f42'));
 reps(c,.14,520,(x,n)=>{rr(x+20,gy-262,150,92,5,'#0c1330');rr(x+27,gy-255,136,78,2,'#1c2a66');el(x+122,gy-226,17,17,'#fff3cc');el(x+129,gy-230,14,14,'#1c2a66');for(let i=0;i<12;i++)el(x+34+((i*47)%120),gy-250+((i*29)%62),i%4?1:1.8,i%4?1:1.8,PAPER);rr(x+92,gy-255,5,78,0,'#0c1330');
  rr(x+212,gy-250,112,66,5,INK);txt('NATHOLD',x+268,gy-235,16,SUN);txt('02:47',x+268,gy-206,27,calm||Math.sin(T*3)>-.8?'#ff6a5a':'#8a3a3a');
  rr(x+366,gy-256,118,82,4,'#2fa866');rr(x+371,gy-251,108,72,2,PAPER);txt('GØR DET',x+425,gy-235,14,INK);txt('ORDENTLIGT',x+425,gy-216,16,'#2fa866');txt('første gang',x+425,gy-196,12,'#6a5a70')});
 reps(c,.3,760,(x,n)=>{for(const a of[90,330,560])poly('#151f42',x+a-24,gy,x+a+24,gy,x+a+11,gy-62,x+a-11,gy-62);g.fillStyle='#e9eef8';g.beginPath();g.moveTo(x,gy-86);g.bezierCurveTo(x+70,gy-168,x+300,gy-142,x+710,gy-84);g.bezierCurveTo(x+400,gy-50,x+90,gy-48,x,gy-68);g.fill();g.fillStyle='#aebbdc';g.beginPath();g.moveTo(x,gy-74);g.bezierCurveTo(x+180,gy-74,x+420,gy-76,x+710,gy-84);g.bezierCurveTo(x+400,gy-50,x+90,gy-48,x,gy-68);g.fill();
  for(const[a,b,ok]of[[130,-112,1],[250,-116,0],[390,-104,1]]){if(ok)limb(5,'#2fa866',x+a-9,gy+b,x+a-2,gy+b+8,x+a+12,gy+b-9);else{g.strokeStyle='#e5484d';g.lineWidth=3.5;g.beginPath();g.ellipse(x+a,gy+b,15,11,0,0,7);g.stroke();txt('?',x+a,gy+b+1,14,'#e5484d')}}});
 reps(c,.45,480,(x,n)=>{rr(x+20,gy-54,120,8,2,'#5f6a9a');rr(x+28,gy-46,7,46,0,'#3f4a78');rr(x+124,gy-46,7,46,0,'#3f4a78');rr(x+40,gy-84,18,30,4,'#e5484d');rr(x+43,gy-91,12,8,2,'#c9ced8');rr(x+66,gy-66,12,12,2,PAPER);for(let i=0;i<3;i++){const u=calm?.4:(T*.5+i*.33)%1;g.globalAlpha=.5*(1-u);el(x+72+Math.sin(u*8+i)*3,gy-70-u*26,3+u*3,3+u*3,'#fff')}g.globalAlpha=1;rr(x+92,gy-61,30,7,1,PAPER);
  limb(5,'#0c1330',x+250,gy,x+250,gy-118);limb(4,'#0c1330',x+228,gy,x+250,gy-30,x+272,gy);rr(x+226,gy-140,48,26,4,'#0c1330');rr(x+230,gy-136,40,18,2,'#fff6c8');g.globalAlpha=.15;poly('#fff6c8',x+230,gy-136,x+270,gy-118,x+440,gy,x+300,gy-190);g.globalAlpha=1})}
function bgPalle(c,gy){sky(gy,'#6b2f22','#a8552f');pit(gy,'#2b130d');reps(c,.12,34,x=>rr(x,0,2,gy,0,'#54241a'));rr(0,gy-276,vw,16,0,'#3d1a12');
 reps(c,.12,170,(x,n)=>{limb(2.5,'#2f6b3f',x,gy-252,x+42,gy-236,x+85,gy-230,x+128,gy-236,x+170,gy-252);[['#ff5f5f',21,-243],['#ffd83d',64,-231],['#5fd0ff',106,-231],['#8cff5a',149,-243]].forEach(([v,a,b],i)=>el(x+a,gy+b,5,6.5,calm||Math.sin(T*3+i*1.6+n)>-.3?v:'#5a3a30'))});
 reps(c,.18,430,(x,n)=>{rr(x+30,gy-216,112,98,6,'#3d1a12');rr(x+37,gy-209,98,84,2,'#1c3560');el(x+108,gy-188,10,10,'#fff3cc');for(let i=0;i<14;i++){const u=calm?R(i):(T*.16+R(i+n))%1;el(x+42+((i*37)%88)+Math.sin(u*9+i)*3,gy-206+u*78,1.7,1.7,'#fff')}el(x+86,gy-124,50,9,'#fff');rr(x+83,gy-209,6,84,0,'#3d1a12');rr(x+37,gy-169,98,6,0,'#3d1a12');
  for(const b of[-186,-128]){rr(x+200,gy+b,190,7,1,'#3d1a12');for(const[a,k]of[[216,0],[258,1],[300,2],[346,0]]){const K=(k+(b<-150?1:0))%3;if(K===0){rr(x+a,gy+b-26,28,26,2,'#e5484d');rr(x+a+11,gy+b-26,6,26,0,SUN);limb(3,SUN,x+a+6,gy+b-32,x+a+14,gy+b-27,x+a+22,gy+b-32)}else if(K===1){el(x+a+14,gy+b-10,11,10,'#b5763c');el(x+a+14,gy+b-25,8.5,8,'#b5763c');el(x+a+7,gy+b-32,3.5,3.5,'#b5763c');el(x+a+21,gy+b-32,3.5,3.5,'#b5763c');el(x+a+11,gy+b-26,1.2,1.5,INK);el(x+a+17,gy+b-26,1.2,1.5,INK)}else{rr(x+a,gy+b-16,32,11,2,'#3f8fe0');rr(x+a+16,gy+b-25,12,11,2,'#3f8fe0');el(x+a+7,gy+b-5,5,5,INK);el(x+a+25,gy+b-5,5,5,INK)}}}});
 reps(c,.42,460,x=>{rr(x+20,gy-56,180,10,2,'#c9824a');rr(x+32,gy-46,11,46,0,'#8a4f2a');rr(x+178,gy-46,11,46,0,'#8a4f2a');limb(5,'#8a4f2a',x+70,gy-60,x+96,gy-74);rr(x+90,gy-86,14,22,2,'#7a8798');rr(x+130,gy-76,40,20,2,'#2fa866');rr(x+147,gy-76,6,20,0,'#fff');
  poly('#2f6b3f',x+300,gy-18,x+400,gy-18,x+350,gy-100);poly('#378049',x+310,gy-62,x+390,gy-62,x+350,gy-132);poly('#419555',x+322,gy-104,x+378,gy-104,x+350,gy-160);rr(x+343,gy-18,14,18,0,'#6b3d20');star(x+350,gy-166,9);for(const[a,b,v]of[[330,-34,'#ff5f5f'],[368,-44,'#ffd83d'],[344,-76,'#5fd0ff'],[362,-96,'#ff5f5f'],[346,-122,'#ffd83d']])el(x+a,gy+b,4.5,4.5,v)})}
function bgLuther(c,gy){sky(gy,'#2a0f1f','#6b2440');pit(gy,'#170810');reps(c,.12,56,x=>{for(let k=0;k<5;k++)poly('#7a2f4c55',x+28,gy-290+k*56,x+40,gy-270+k*56,x+28,gy-250+k*56,x+16,gy-270+k*56)});rr(0,gy-58,vw,58,0,'#3d1526');rr(0,gy-62,vw,5,0,'#c9a24a');
 reps(c,.2,520,(x,n)=>{for(const a of[0,260]){rr(x+a,gy-282,34,282,0,'#d8cbb8');rr(x+a+22,gy-282,12,282,0,'#b3a48f');rr(x+a-8,gy-290,50,14,3,'#efe4d2');rr(x+a-8,gy-14,50,14,3,'#efe4d2')}
  rr(x+70,gy-236,150,118,5,'#c9a24a');rr(x+80,gy-226,130,98,1,'#3a4f3c');g.save();g.beginPath();g.rect(x+80,gy-226,130,98);g.clip();g.translate(x+140,gy-70);luther(1,{st:'x'});g.restore();
  rr(x+320,gy-232,160,174,4,'#4a2416');for(let k=0;k<5;k++)for(let i=0;i<6;i++){const X=x+338+i*25,Y=gy-214+k*33;el(X,Y,11,11,'#2b130c');if(R(n*9+k*6+i)>.2){el(X,Y,7.5,7.5,['#6d1430','#2f5d3f','#8a6a20'][(k+i)%3]);el(X,Y,3,3,'#e9dfc0')}}});
 reps(c,.34,400,(x,n)=>{const z=wave(.8,.03);g.save();g.translate(x+170,0);g.rotate(z);limb(3,'#c9a24a',0,0,0,Math.max(10,gy-244));g.translate(0,Math.max(10,gy-244));limb(4,'#c9a24a',-58,-4,-36,16,36,16,58,-4);limb(4,'#c9a24a',-28,-2,0,18,28,-2);for(const a of[-58,-28,0,28,58]){rr(a-3,-16,6,12,1,PAPER);el(a,-21,3.6,6+(calm?0:Math.sin(T*12+a)*.9),'#ffd83d')}for(const a of[-36,-18,0,18,36])el(a,24,2.8,4.6,'#d9f4ff');g.restore();
  rr(x+290,gy-60,80,7,3,'#efe4d2');rr(x+325,gy-53,9,53,0,'#c9a24a');bottle(x+312,gy-74,1.1,0,1);bottle(x+340,gy-74,1.1,0)})}
function palmTree(x,b,h,lean){const tx=x+lean,ty=b-h;g.lineCap='round';limb(11,INK,x,b,x+lean*.25,b-h*.5,tx,ty);limb(8,'#8a6a44',x,b,x+lean*.25,b-h*.5,tx,ty);for(let k=1;k<6;k++){const u=k/6,px=x+(tx-x)*u+lean*.25*Math.sin(u*Math.PI)*.5,py=b-h*u;limb(1.2,'#6a4e30',px-4,py,px+4,py-1)}
 for(const[a,l]of[[-2.6,46],[-1.9,52],[-1.2,48],[-.5,40],[.2,44],[.9,50],[1.6,46]]){const sw=calm?0:Math.sin(T*1.6+a+x*.01)*.08,ang=a+sw-Math.PI/2,ex=tx+Math.cos(ang)*l,ey=ty+Math.sin(ang)*l*.55+l*.35;limb(7,INK,tx,ty,tx+Math.cos(ang)*l*.55,ty+Math.sin(ang)*l*.4-6,ex,ey);limb(4.6,a>0?'#2f9a5a':'#3fb36a',tx,ty,tx+Math.cos(ang)*l*.55,ty+Math.sin(ang)*l*.4-6,ex,ey)}for(const d of[-5,4])el(tx+d,ty+5,4.4,4.4,'#6a4a2a')}
function flamingo(x,b){limb(2,INK,x,b,x+1,b-22);limb(2,INK,x+4,b-12,x+1,b-22);limb(1.2,'#ff7aa8',x,b,x+1,b-22);el(x+2,b-30,11,8,INK);el(x+2,b-30,9.6,6.6,'#ff7aa8');limb(4,INK,x+9,b-32,x+13,b-48,x+8,b-54);limb(2.6,'#ff7aa8',x+9,b-32,x+13,b-48,x+8,b-54);el(x+7,b-55,4,3.6,'#ff7aa8');poly(INK,x+4,b-56,x-2,b-52,x+4,b-53);el(x+8,b-56,.9,.9,INK)}
function bgJorgen(c,gy){sky(gy,'#e0905a','#f5c77f','#fbe3ae');pit(gy,'#2b1d0e');el(vw*.24,gy-196,30,30,'#fff3cc');
 const pile=(par,gap,col,h,y)=>reps(c,par,gap,(x,n)=>{g.fillStyle=col;g.beginPath();g.moveTo(x-30,gy+y);for(let i=0;i<=8;i++)g.lineTo(x-30+(gap+60)*i/8,gy+y-Math.sin(i/8*3.14)*h*(.7+R(n*9+i)*.5));g.lineTo(x+gap+30,gy+y);g.fill()});
 pile(.12,260,'#c98a58',150,0);pile(.22,220,'#a66b40',104,0);
 reps(c,.22,470,(x,n)=>{limb(6,'#5f3f22',x+70,gy,x+70,gy-170);rr(x+8,gy-206,168,58,5,'#5f3f22');rr(x+13,gy-201,158,48,3,'#e9d7a8');txt('JØRGENS',x+92,gy-187,15,'#8a3a20');txt('KAN BRUGES ENDNU',x+92,gy-166,14.5,INK);
  g.save();g.translate(x+300,gy-60);g.rotate(-.25);g.strokeStyle='#3f3a3a';g.lineWidth=4;for(const a of[-34,34]){g.beginPath();g.arc(a,18,22,0,a<0?5.2:7);g.stroke()}limb(4,'#b0443a',-34,18,-10,-16,22,-14,0,18,-34,18);limb(4,'#b0443a',0,18,-12,-24);limb(4,'#b0443a',34,18,20,-24,30,-30);rr(-20,-28,16,5,2,INK);g.restore()});
 reps(c,.42,540,(x,n)=>{rr(x+16,gy-62,140,42,10,'#7a8a5a');rr(x+16,gy-88,140,42,10,'#68784c');rr(x+8,gy-66,22,60,8,'#7a8a5a');rr(x+142,gy-66,22,60,8,'#7a8a5a');limb(2,'#e9dfc0',x+84,gy-58,x+92,gy-70,x+98,gy-60,x+106,gy-72);rr(x+26,gy-8,8,8,0,INK);
  rr(x+200,gy-128,62,128,5,'#d8dcd4');rr(x+200,gy-86,62,3,0,'#9aa39a');rr(x+250,gy-112,5,20,2,'#7a8278');rr(x+250,gy-72,5,26,2,'#7a8278');for(const[a,b]of[[208,-30],[222,-18],[240,-100]])el(x+a,gy+b,7,4,'#b5763c');
  for(let i=0;i<3;i++)rr(x+300+i*6,gy-34-i*34,88-i*12,34,2,['#8a5a34','#a8733f','#7a4f2c'][i]),rr(x+335+i*2,gy-20-i*34,14,4,2,'#e9d7a8');junk(2,x+342,gy-124,0);junk(3,x+440,gy-13,.06);junk(3,x+446,gy-36,-.08);junk(1,x+492,gy-14,.3);g.strokeStyle='#2a2626';g.lineWidth=10;g.beginPath();g.arc(x+478,gy-60,15,0,7);g.stroke()})}
function bgJHH(c,gy){sky(gy,'#3b2436','#7a4a5c');pit(gy,'#1d0f1a');reps(c,.12,96,x=>rr(x,0,2,gy,0,'#33202f'));rr(0,gy-60,vw,60,0,'#4a2c40');rr(0,gy-64,vw,5,0,'#2b1826');
 reps(c,.2,640,(x,n)=>{rr(x+20,gy-252,196,122,5,'#c9d1dd');rr(x+27,gy-245,182,108,2,'#fff');txt('SPØRGSMÅL?',x+118,gy-226,20,INK);limb(5,'#c4161c',x+46,gy-216,x+190,gy-236);txt('NEJ!',x+84,gy-186,38,'#c4161c');limb(3,'#3f6ea8',x+136,gy-204,x+152,gy-190,x+164,gy-180,x+182,gy-156,x+196,gy-150);poly('#3f6ea8',x+200,gy-146,x+188,gy-147,x+196,gy-158);
  rr(x+268,gy-244,128,74,4,'#2b1826');rr(x+273,gy-239,118,64,2,SUN);txt('DAGE UDEN FEJL',x+332,gy-224,12.5,INK);txt('0',x+332,gy-196,38,'#c4161c');
  el(x+480,gy-212,32,32,INK);el(x+480,gy-212,27,27,PAPER);const a=calm?1:T*1.6;limb(3,INK,x+480,gy-212,x+480+Math.sin(a)*19,gy-212-Math.cos(a)*19);limb(4,'#c4161c',x+480,gy-212,x+480+Math.sin(a/12)*13,gy-212-Math.cos(a/12)*13);
  rr(x+546,gy-246,74,96,3,PAPER);txt('VI ER',x+583,gy-228,14,INK);txt('SKUFFET',x+583,gy-208,15,'#c4161c');el(x+583,gy-176,17,17,SUN);el(x+577,gy-180,2,3,INK);el(x+589,gy-180,2,3,INK);g.strokeStyle=INK;g.lineWidth=2.5;g.beginPath();g.arc(x+583,gy-163,8,Math.PI*1.2,Math.PI*1.8);g.stroke()});
 reps(c,.4,480,(x,n)=>{for(const a of[40,130,220,310]){rr(x+a,gy-96,42,48,9,'#2c3a52');rr(x+a+17,gy-48,7,34,0,INK);rr(x+a+4,gy-12,34,6,3,INK)}rr(x+10,gy-60,390,13,5,'#a8673a');rr(x+10,gy-50,390,4,2,'#7a4526');rr(x+60,gy-47,12,47,0,'#7a4526');rr(x+338,gy-47,12,47,0,'#7a4526');for(const a of[70,180,262]){rr(x+a,gy-64,30,4,0,'#fff');limb(2,'#c4161c',x+a+5,gy-63,x+a+24,gy-61)}rr(x+124,gy-72,12,12,2,PAPER);limb(6,'#5a3a24',x+232,gy-60,x+244,gy-60);el(x+232,gy-58,16,3,'#5a3a24');
  limb(3,INK,x+206,0,x+206,gy-232);poly('#c93c40',x+176,gy-214,x+236,gy-214,x+220,gy-234,x+192,gy-234);g.globalAlpha=.13;poly('#fff3a0',x+176,gy-214,x+236,gy-214,x+300,gy,x+112,gy);g.globalAlpha=1})}
function bgTL(c,gy){sky(gy,'#5b6779','#8a97ab');pit(gy,'#20252f');reps(c,.12,120,x=>rr(x,0,3,gy,0,'#4d586a'));rr(0,gy-56,vw,56,0,'#48526a');
 reps(c,.2,600,(x,n)=>{rr(x+20,gy-250,230,130,5,'#c9d1dd');rr(x+26,gy-244,218,118,2,'#fff');txt('UGENS PLAN',x+135,gy-228,15,INK);for(let i=0;i<10;i++)rr(x+36+(i%5)*40,gy-212+Math.floor(i/5)*44,30,30,2,['#ffd83d','#ff9ec0','#9fe08a','#8fd0ff'][(i+n)%4]);
  rr(x+300,gy-236,92,64,4,INK);rr(x+304,gy-232,84,56,2,'#2b3d55');for(let i=0;i<4;i++)rr(x+312,gy-222+i*11,40+((i*23)%30),4,1,'#9fd0ff');txt('MAIL (37)',x+346,gy-162,11,PAPER,INK);
  el(x+470,gy-210,30,30,INK);el(x+470,gy-210,26,26,PAPER);const a=calm?1:T*1.2;limb(3,INK,x+470,gy-210,x+470+Math.sin(a)*17,gy-210-Math.cos(a)*17)});
 reps(c,.4,420,(x,n)=>{rr(x+20,gy-66,180,12,4,'#c9b08a');for(const a of[30,186])rr(x+a,gy-54,8,54,0,'#8a7350');rr(x+60,gy-112,60,44,4,INK);rr(x+64,gy-108,52,36,2,'#9fd0ff');rr(x+86,gy-68,8,4,0,INK);rr(x+140,gy-84,16,18,4,'#fff');limb(3,'#fff',x+156,gy-80,x+162,gy-74,x+156,gy-70);el(x+300,gy-30,26,30,'#3f6e48');rr(x+292,gy-14,16,14,3,'#8a5a3a')})}
function bgGL(c,gy){sky(gy,'#121318','#2a2c36');pit(gy,'#0b0b0e');reps(c,.12,140,x=>{rr(x,0,138,gy-56,0,'#1c1d24');rr(x+138,0,2,gy,0,'#3a3c48')});rr(0,gy-56,vw,56,0,'#191a20');
 reps(c,.2,640,(x,n)=>{rr(x+40,gy-262,300,150,6,INK);rr(x+46,gy-256,288,138,3,'#f4f6fb');txt('Q4 RESULTATER',x+190,gy-240,15,INK);for(let i=0;i<6;i++){const h=[40,62,48,80,70,96][(i+n)%6];rr(x+70+i*42,gy-128-h,26,h,2,i===5?'#3fc46a':'#3f6ea8')}limb(3,'#e5484d',x+70,gy-200,x+160,gy-176,x+250,gy-214,x+310,gy-234);
  rr(x+420,gy-240,120,90,4,'#2b2d38');txt('MÅL',x+480,gy-222,14,SUN);txt('+12 %',x+480,gy-190,26,'#3fc46a')});
 reps(c,.4,500,(x,n)=>{rr(x+20,gy-62,420,14,5,'#2b2d38');rr(x+40,gy-48,12,48,0,'#3a3c48');rr(x+408,gy-48,12,48,0,'#3a3c48');for(const a of[60,160,260,360]){rr(x+a,gy-100,40,44,9,'#3a3c48');rr(x+a+16,gy-56,8,56,0,INK)}rr(x+180,gy-76,40,14,2,'#9aa3b5');rr(x+186,gy-74,28,10,1,'#2b3d55')})}
function bgAMR(c,gy){sky(gy,'#4f6157','#8aa093');pit(gy,'#1f2a22');reps(c,.08,200,x=>{limb(3,'#3d4a42',x,0,x+100,90,x+200,0)});
 reps(c,.15,900,(x,n)=>{g.fillStyle='#eef2ee';g.beginPath();g.moveTo(x+40,gy-150);g.quadraticCurveTo(x+400,gy-230,x+820,gy-170);g.lineTo(x+820,gy-130);g.quadraticCurveTo(x+400,gy-150,x+40,gy-120);g.fill();txt('VINGE 107',x+420,gy-176,14,'#9aa3b5')});
 reps(c,.25,520,(x,n)=>{rr(x+40,gy-240,74,74,6,INK);rr(x+44,gy-236,66,66,4,'#2f9a4a');txt('+',x+77,gy-206,40,PAPER);txt('FØRSTEHJÆLP',x+77,gy-154,10,PAPER,INK);
  rr(x+200,gy-246,120,70,4,'#e0a020');rr(x+204,gy-242,112,62,3,'#ffd83d');txt('HØREVÆRN',x+260,gy-222,13,INK);txt('PÅBUDT',x+260,gy-200,13,INK);
  rr(x+400,gy-236,60,90,4,'#2b3a2e');for(let i=0;i<3;i++)el(x+430,gy-216+i*26,9,9,['#e5484d','#ffd83d','#3fc46a'][i])});
 rr(0,gy-36,vw,36,0,'#33433a');reps(c,1,80,x=>poly('#ffd83d',x,gy-36,x+40,gy-36,x+20,gy-24,x-20,gy-24));reps(c,1,80,x=>poly(INK,x+40,gy-36,x+80,gy-36,x+60,gy-24,x+20,gy-24))}
function bgTR(c,gy){sky(gy,'#8a6a4a','#c9a27a');pit(gy,'#2b1d14');reps(c,.12,60,x=>rr(x,0,2,gy,0,'#7a5c3e'));rr(0,gy-90,vw,90,0,'#b58b62');
 reps(c,.2,620,(x,n)=>{rr(x+30,gy-250,170,110,4,'#8a5a32');rr(x+36,gy-244,158,98,2,'#d9b48a');txt('OPSLAG',x+115,gy-230,13,INK);for(const[a,b,cc,t]of[[46,-216,'#fff','FYRAFTENSMØDE'],[120,-200,'#ffd83d','OK 2027'],[56,-178,'#9fe08a','STEM!']]){rr(x+a,gy+b,t.length*6+10,18,2,cc);txt(t,x+a+t.length*3+5,gy+b+9,9,INK)}
  rr(x+270,gy-150,70,90,6,INK);rr(x+274,gy-146,62,82,4,'#c9ced8');rr(x+284,gy-136,42,24,3,'#2b3d55');rr(x+296,gy-96,18,20,3,'#fff');txt('KAFFE',x+305,gy-64,10,INK);
  rr(x+400,gy-210,150,30,4,'#e8e4dc');txt('VI ER ET HOLD',x+475,gy-195,13,'#c93c40')});
 reps(c,.4,440,(x,n)=>{rr(x+30,gy-60,170,12,5,'#e8e4dc');for(const a of[44,180])rr(x+a,gy-48,8,48,0,'#9a8a7a');for(const a of[20,214]){rr(x+a,gy-50,26,8,3,'#c93c40');rr(x+a+4,gy-42,4,42,0,'#5a4030')}rr(x+80,gy-74,14,14,3,'#fff');rr(x+120,gy-76,20,16,3,'#c93c40');el(x+160,gy-68,8,6,'#ffd83d')})}
let SURFI,SURFFD,SKATEI;
function surfImg(){if(!SURFI){SURFI=new Image();SURFI.decoding='async';SURFI.onload=()=>{try{const W=SURFI.naturalWidth,H=SURFI.naturalHeight,cv2=document.createElement('canvas');cv2.width=W;cv2.height=H;const x=cv2.getContext('2d');x.drawImage(SURFI,0,0);x.globalCompositeOperation='destination-in';const q=x.createLinearGradient(0,0,W,0);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(140/W,'#000');q.addColorStop(1,'#000');x.fillStyle=q;x.fillRect(0,0,W,H);SURFFD=cv2}catch(e){}};SURFI.src='img/levels/surf.png'}return SURFI}
function bgSurf(c,gy){const im=surfImg();
 if(im.complete&&im.naturalWidth&&!window.QCNOLV){const FY=716,k=gy/FY,tw=im.naturalWidth*k,ov=140,st=(im.naturalWidth-ov)*k,o=c*.12,H2=im.naturalHeight*k;g.fillStyle='#0a1f5c';g.fillRect(0,0,vw,vh);const i0=Math.floor(o/st)-1;for(let n=i0;n*st-o<vw;n++){const xx=n*st-o;g.drawImage(n===i0||!SURFFD?im:SURFFD,xx,0,tw,H2)}}
 else{sky(gy,'#0a1f5c','#123a8a');const B=['#c4161c','#ff8a2f','#ffd83d','#3fc46a','#2f9ad0','#1c55b8','#0f3a8a'];
 for(let k=0;k<7;k++){const y0=40+k*(gy-60)/7,h=(gy-60)/7+2;reps(c,.08+k*.05,24,(x,n)=>{const j=Math.floor(R(n*7+k)*3)-1,col=B[Math.max(0,Math.min(6,k+j))];rr(x,y0+Math.sin(n*.7+k)*4,24,h,0,col)})}}
 g.globalAlpha=.25;reps(c,.4,6,(x,n)=>rr(x,0,2,gy,0,n%5?'#ffffff':'#000000'));g.globalAlpha=1;
 reps(c,.25,520,(x,n)=>{rr(x+40,30,150,52,6,'#00000066');limb(2,'#9fe08a',x+50,70,x+70,70,x+78,40,x+86,76,x+94,58,x+102,70,x+180,70);txt('A-SCAN',x+115,42,10,PAPER)});
 for(let i=0;i<3;i++){const ph=T*2+i*2;g.fillStyle=['#ffffff55','#bfe6ff66','#ffffff88'][i];g.beginPath();g.moveTo(0,gy);for(let x=0;x<=vw;x+=10)g.lineTo(x,gy-14-i*7+Math.sin((x+c*(.5+i*.2))*.04+ph)*6);g.lineTo(vw,gy);g.fill()}}
function bgSkate(c,gy){sky(gy,'#2b2418','#5a4a32');pit(gy,'#1d170e');
 g.fillStyle='#d9c79a';g.beginPath();g.moveTo(0,0);for(let x=0;x<=vw;x+=20)g.lineTo(x,40+Math.sin((x+c*.15)*.004)*20);g.lineTo(vw,0);g.fill();g.fillStyle='#b8a274';g.beginPath();g.moveTo(0,0);for(let x=0;x<=vw;x+=20)g.lineTo(x,22+Math.sin((x+c*.15)*.004)*20);g.lineTo(vw,0);g.fill();
 g.globalAlpha=.18;reps(c,.15,14,(x,n)=>limb(1,'#fff3d0',x,50,x+40,gy));g.globalAlpha=1;
 reps(c,.3,620,(x,n)=>{rr(x+60,30,46,gy-30,4,'#8a7450');rr(x+64,30,8,gy-30,0,'#a88e62');for(let y=60;y<gy-20;y+=40)rr(x+60,y,46,3,0,'#6b5a3a');txt('BJÆLKE',x+83,gy-60,10,'#3a2a14');
  rr(x+250,gy-170,120,70,6,'#00000055');txt('INDE I VINGEN',x+310,gy-150,12,'#ffd83d');txt('Ingen folder, tak!',x+310,gy-128,10,PAPER);
  for(const[a,b]of[[430,-210],[520,-120]]){el(x+a,gy+b,22,10,'#00000033');limb(3,'#3a2a14',x+a-30,gy+b,x+a-10,gy+b-6,x+a+10,gy+b+4,x+a+30,gy+b)}});
 reps(c,.5,300,(x,n)=>{el(x+150,70,46,16,'#fff3a033');el(x+150,64,12,6,'#fff3a0')})}
// Fase 3: billedbaggrunde pr. bane (kind-ID -> fil). FY = gulvlinjen i billedet (px), PIT = farven under gulvet.
const LVIMG={0:{f:'tang',FY:688,PIT:'#1c0e09',DIM:.16},1:{f:'bo',FY:680,PIT:'#2b3f24',DIM:.04},2:{f:'jul',FY:711,PIT:'#10182a',DIM:.12},3:{f:'jari',FY:720,PIT:'#19232e',DIM:.05},4:{f:'palle',FY:717,PIT:'#301c0f',DIM:.04},5:{f:'luther',FY:728,PIT:'#32170f',DIM:.04},6:{f:'lasse',FY:710,PIT:'#302a26',DIM:.09},7:{f:'morten',FY:673,PIT:'#2d4412',DIM:.07},8:{f:'jorgen',FY:721,PIT:'#47321f',DIM:.05},9:{f:'jhh',FY:664,PIT:'#2a1512',DIM:.04},10:{f:'piet',FY:710,PIT:'#212f3e',DIM:.04},11:{f:'kasper',FY:692,PIT:'#39281f',DIM:.04},12:{f:'bandit',FY:696,PIT:'#241f21',DIM:.04},13:{f:'tl',FY:716,PIT:'#373d44',DIM:.09},14:{f:'gl',FY:713,PIT:'#12171a',DIM:.04},15:{f:'amr',FY:711,PIT:'#353630',DIM:.04},16:{f:'tr',FY:721,PIT:'#503c27',DIM:.05}},LVP={},LVPAR=.2,LVOV=140;
const lvLoad=i=>{for(const j in LVP)if(+j!==i){const q=LVP[j];if(q.fd)q.fd.width=q.fd.height=0;delete LVP[j]}const d=LVIMG[i];if(!d||LVP[i])return;const im=new Image(),P={im};im.decoding='async';LVP[i]=P;im.onerror=()=>{P.bad=1};im.onload=()=>{try{const W=im.naturalWidth,H=im.naturalHeight,cv2=document.createElement('canvas');cv2.width=W;cv2.height=H;const x=cv2.getContext('2d');x.drawImage(im,0,0);x.globalCompositeOperation='destination-in';const q=x.createLinearGradient(0,0,W,0);q.addColorStop(0,'rgba(0,0,0,0)');q.addColorStop(LVOV/W,'#000');q.addColorStop(1,'#000');x.fillStyle=q;x.fillRect(0,0,W,H);P.fd=cv2}catch(e){}P.ok=1};im.src='img/levels/'+d.f+'.png'};
const lvOK=i=>{const p=LVP[i];return !!(p&&p.ok&&!p.bad&&!window.QCNOLV&&p.im.naturalWidth>0)};
function lvPic(i,c,gy){const d=LVIMG[i],p=LVP[i],im=p.im,W=im.naturalWidth,k=gy/d.FY,tw=W*k,st=(W-LVOV)*k,o=c*LVPAR;
 g.fillStyle=d.PIT;g.fillRect(0,0,vw,vh);
 const i0=Math.floor(o/st)-1;for(let n=i0;n*st-o<vw;n++){const x=n*st-o;if(x+tw<0)continue;g.drawImage(n===i0||!p.fd?im:p.fd,x,0,tw,im.naturalHeight*k)}
 pit(gy,d.PIT)}
const back=(i,c,y)=>{if(LVIMG[i]&&lvOK(i)){const p=LVP[i];const nw=performance.now();if(p.t0==null)p.t0=nw;const a=calm?1:Math.min(1,(nw-p.t0)/600);if(a<1)back0(i,c,y);g.globalAlpha=a;lvPic(i,c,y);g.globalAlpha=1}else back0(i,c,y);ambient(i,c,y)},back0=(i,c,y)=>[bgTang,bgBo,bgJul,bgJari,bgPalle,bgLuther,bgLasse,bgMorten,bgJorgen,bgJHH,backOffice,bgKasper,bgBandit,bgTL,bgGL,bgAMR,bgTR,bgSurf,bgSkate][i](c,y);
function aLook(){const o={};if(!ARM()||!SHOP.eq)return o;for(const sl in SHOP.eq){const k=SHOP.eq[sl],it=AIT[k];if(!it||!aOwn(k))continue;o[sl]={k,r:it[2],c:it[2]===3?({zci:'#e9eef8',vest:'#ff8a2f',mod:'#e5484d',pen:'#e5484d'})[k]:['#a9b2bb','#3f8fe0','#9a55e0'][it[2]]}}return o}
const shd=c=>{const n=parseInt(c.slice(1),16),f=v=>Math.max(0,Math.round(v*.72));return'#'+((f(n>>16)<<16)|(f(n>>8&255)<<8)|f(n&255)).toString(16).padStart(6,'0')};
// Fase 4: figuren, bosserne og pynten tegnes af F4 (game-src/f4). ndt0 og de øvrige tegninger i denne fil er reserven, hvis et ark mangler.
const F4X=()=>({S,p:S.p,T,calm,ME,SHOP,LOOK,AL:aLook(),TAGS,WM:WMODE()});
function ndt(x,y,s,f,o={}){F4.ndt(ndt0,g,F4X(),x,y,s,f,o)}
function ndt0(x,y,s,f,o={}){if(!o.nw)wingAura(x,y,s,f);const AE=o.noarm?{}:aLook();const q=o.qc,fe=o.fear||0,cry=fe>=5,diz=o.diz,V=q?['#c9dc3f','#eef4ff','#c3cfe6','#3d2a22','#5a4a8a','#473a70']:['#ff7a2f',SUN,'#f0b41c','#8a4b22','#2f63a0','#234a78'];const O=k=>LOOK[k].o[ME[k]],sk=O('s')[1],sd=O('s')[2],hc=O('c')[1],H=ME.h,dame=ME.g===1;V[3]=hc;if(ME.m){V[1]=O('m')[1];V[2]=O('m')[2]}if(ME.v)V[0]=O('v')[1];const U=SHOP.out,FX=SHOP.fac;if(U===2){V[0]='#23262f';V[4]='#30343f';V[5]='#1b1d24'}if(U===7){V[0]='#2fb8a6';V[4]='#1f8f80';V[5]='#16655c'}if(U===8){V[0]='#6a3fb0';V[4]='#e0b44a';V[5]='#4a2a80'}if(U===9){V[0]='#1d2840';V[4]='#2b3a55';V[5]='#141c2e'}if(U===3){V[0]='#1b1d24';V[4]='#23262f';V[5]='#15171d'}if(U===4){V[0]='#2b2e45';V[4]='#33374f';V[5]='#222538';V[1]='#33374f';V[2]='#e5484d'}if(U===6){V[0]='#ffd83d';V[4]='#f2c230';V[5]='#c98f12';V[1]='#ffe98a';V[2]='#f2c230'}at(x,y,s,()=>{const still=!o.air&&!o.mv,tr=calm?0:Math.sin(T*38)*(.5+fe*.17)*(still?1:.45),a=o.air?.9:Math.sin(o.run||0)*(o.mv?1:0),bob=o.mv?Math.abs(Math.cos(o.run))*-1.5:0;
 el(0,0,o.air?0:12,o.air?0:3,'#3a163844');g.save();g.scale(f,1);if(diz&&!calm)g.rotate(Math.sin(T*7)*.1);if(AE.stav&&o.wm!=='stav'){const c=AE.stav.c;limb(5,INK,-14,-4,4,-50);limb(3,'#a8743f',-14,-4,4,-50);el(4.5,-51,5,5,INK);el(4.5,-51,3.6,3.6,c);if(AE.stav.r>=1){g.globalAlpha=.35+(calm?0:.15*Math.sin(T*4));el(4.5,-51,8,8,c);g.globalAlpha=1}}
 if(U===5){const z=calm?0:Math.sin(T*9)*2.5,m=o.mv||o.air?1:0;g.fillStyle=INK;g.beginPath();g.moveTo(4,-24.5);g.quadraticCurveTo(-14-m*10,-20+z,-13-m*17,-3-m*6+z);g.lineTo(-2,-3);g.fill();g.fillStyle='#e5484d';g.beginPath();g.moveTo(3,-23);g.quadraticCurveTo(-12-m*10,-18+z,-11-m*16,-5-m*6+z);g.lineTo(-2,-5);g.fill()}
 const leg=n=>{g.save();g.translate(n*3.6+(still?-n*tr:0),-10);g.rotate(-n*a*.75+(still?n*-.12:0));rr(-3,-2,6,10,2,n<0?V[5]:V[4]);rr(-3.5,6,8.5,4.5,2.2,q?'#2aa194':'#f2545b');if(AE.ben){rr(-3.8,-.5,7.6,6.4,2,INK);rr(-3,.3,6,4.8,1.6,AE.ben.c);el(0,2.6,1.4,1.4,shd(AE.ben.c))}if(AE.stov){rr(-4.3,4,10,7.4,2.6,INK);rr(-3.5,4.8,8.6,5.8,2,AE.stov.c);rr(-3.5,9,8.6,1.6,.8,shd(AE.stov.c))}g.restore()};leg(-1);leg(1);
 g.translate(tr*.6,bob);g.save();g.translate(-6,-20);g.rotate(a*.8+.2);rr(-2.5,0,5,9,2.5,V[5]);el(0,9.5,2.5,2.5,sd);if(AE.vaab&&!AE.skjo&&o.wm!=='melee'){g.save();g.translate(0,10);g.rotate(2.7);const c=AE.vaab.c;if(AE.vaab.k==='pen'){rr(-1.6,-4,3.2,16,1.2,INK);rr(-1,-3.4,2,14.6,.8,'#e5484d');poly(INK,-1.6,12,1.6,12,0,15)}else{rr(-1.8,-2,3.6,6,1.4,INK);rr(-1.2,-1.4,2.4,4.8,1,'#2a2f35');rr(-1.4,4,2.8,10,1,INK);rr(-.8,4.4,1.6,9.2,.6,c);el(0,14.5,2.4,2.4,INK);el(0,14.5,1.5,1.5,c)}g.restore()}g.restore();
 rr(-8,-23,16,15,6,V[4]);rr(-9,-23,18,14,5,V[0]);if(U===3){for(const y of[-21,-18,-15,-12]){limb(1.5,'#f4f1ea',-5.5,y,5.5,y)}limb(1.5,'#f4f1ea',0,-22,0,-9)}else if(U===2){poly('#fff',-4.5,-23,5.5,-23,.5,-10);poly('#e5484d',-4,-23.5,-4,-19.5,.5,-21.5,5,-19.5,5,-23.5)}else if(U===4){rr(-9,-13.5,18,3.4,0,'#e5484d');limb(1.3,'#5a5f7a',-7,-22,5,-13)}else rr(-9,-13,18,2.6,0,U===6?'#fff6c0':PAPER);if(U===1){poly(INK,-2.6,-23.5,3.6,-23.5,3.6,-10,.5,-7,-2.6,-10);poly('#e5484d',-1.4,-22.5,2.4,-22.5,2.4,-10.6,.5,-8.6,-1.4,-10.6)}
 if(AE.bryst){const c=AE.bryst.c;if(AE.bryst.k==='vest'){rr(-9.5,-23,19,14,5,INK);rr(-8.6,-22.2,17.2,12.4,4,'#ff8a2f');rr(-8.6,-18,17.2,2.4,0,'#eef4ff');rr(-8.6,-13.6,17.2,2.4,0,'#eef4ff')}else{rr(-9.8,-23.2,19.6,12.6,5,INK);rr(-8.8,-22.2,17.6,10.6,4,c);rr(-8.8,-14.8,17.6,3,1.5,shd(c));limb(1.4,'#ffffff66',-5,-20,-1,-20);if(AE.bryst.r===2)el(0,-17,2.4,2.4,'#ffd23d')}}if(AE.skul){const c=AE.skul.c;el(-7,-21.5,5.4,3.8,INK);el(-7,-21.8,4.4,2.9,c)}if(AE.skjo){const c=AE.skjo.c;g.save();g.translate(-11,-15);g.fillStyle=INK;g.beginPath();g.moveTo(0,-9);g.quadraticCurveTo(7,-8,7,-6);g.quadraticCurveTo(7,4,0,9);g.quadraticCurveTo(-7,4,-7,-6);g.quadraticCurveTo(-7,-8,0,-9);g.fill();g.fillStyle=c;g.beginPath();g.moveTo(0,-7.4);g.quadraticCurveTo(5.6,-6.6,5.6,-5);g.quadraticCurveTo(5.4,3,0,7.2);g.quadraticCurveTo(-5.4,3,-5.6,-5);g.quadraticCurveTo(-5.6,-6.6,0,-7.4);g.fill();limb(1.3,'#ffffff77',0,-6,0,5);g.restore()}
 if(H===2){rr(-15,-41,13,25,6,hc);rr(8,-40,5,17,2.5,hc)}if(H===3){g.save();g.translate(-12,-37);g.rotate(.35+a*.25);el(-5,5,4.6,9,hc);el(-1,-1,2.6,2.6,'#f2545b');g.restore()}
 if(H!==2)el(-11,-33,3,3.4,sd);el(0,-34,12,11.5,sk);g.save();g.beginPath();g.ellipse(0,-34,12,11.5,0,0,7);g.clip();el(-10,-29,8,12,sd);if(cry){el(3,-28,3.4,2,'#ff7a6caa');el(12,-28,3,2,'#ff7a6caa')}g.restore();
 if(H===0)poly(hc,-13,-41,-13,-33,-9.5,-37,-8,-33,-5,-39,-1,-36,2,-40,7,-37,11,-41);else if(H===1)poly(hc,-12.5,-41,-12,-34,-8.5,-35,-7,-39,10,-40,11,-42);else if(H===2||H===3)poly(hc,-13,-41,-13.5,-32,-9,-35,-5,-39,3,-38,11,-40,12,-42);else if(H===4)for(const[a,b]of[[-12,-36],[-12.5,-31],[-8,-38],[-3,-39],[2,-39.5],[7,-39],[11,-39]])el(a,b,3.4,3.4,hc);
 if(ME.x===2){g.save();g.beginPath();g.ellipse(0,-34,12.2,11.8,0,0,7);g.clip();poly(hc,-9,-31,-3,-28,2,-29,7,-30,14,-29,14,-18,-9,-18);g.restore()}
 if(AE.hjelm){V[1]=AE.hjelm.c;V[2]=shd(AE.hjelm.c)}g.save();if(q){g.translate(0,-41);g.rotate(-.13);g.translate(0,41)}g.fillStyle=V[1];g.beginPath();g.ellipse(0,-41,13,10.5,0,Math.PI,0);g.fill();rr(-14,-42.5,31,3.8,1.9,V[2]);rr(-2,-52,5,10,2.5,q?'#fff':'#fff0a0');if(q){rr(7,-50,8,6,2,INK);el(15,-47,2,3.4,'#fff3a0')}if(SHOP.tag>0){const w=TAGS[SHOP.tag][0],bw=w.length*4.6+5;rr(-3-bw/2-1,-50.6,bw+2,9.4,3,INK);rr(-3-bw/2,-49.6,bw,7.4,2.2,'#f4f7ff');txt(w,-3,-45.8,6.6,INK)}if(AE.hjelm){if(AE.hjelm.k==='zci'){rr(6,-46,11,5.4,1.5,INK);rr(6.6,-45.4,9.8,4.2,1,'#fff');txt('ZCI',11.5,-43.3,4.2,'#3f7fd6')}else if(AE.hjelm.r===2){g.globalAlpha=.75;rr(1,-38,16,4,2,'#8fdcff');g.globalAlpha=1;limb(1.2,INK,1,-38,17,-38)}else if(AE.hjelm.r===1&&!q){rr(7,-50,8,6,2,INK);el(15,-47,2,3.4,'#fff3a0')}}hat(SHOP.hat);g.restore();
 el(2.5,-33,4.3,5,'#fff');el(10,-33,3.6,4.8,'#fff');
 if(dame&&!diz)for(const[a,b,c2]of[[-1.4,-36,-3.4],[-.4,-37.4,-2],[12.6,-36,14.4]])limb(1.1,INK,a,b,c2,b-1.6);
 if(diz){for(const X of[2.5,10]){g.strokeStyle=INK;g.lineWidth=1.1;g.beginPath();for(let i=0;i<22;i++){const A=i*.62+T*8,R=i*.17;g.lineTo(X+Math.cos(A)*R,-33+Math.sin(A)*R)}g.stroke()}}
 else{const j=q?(calm?0:Math.sin(T*3)*1.1):0;el(3.6+tr*.4-j,-32.5,1.5,1.9,INK);el(10.6+tr*.4+(q?-1.4:0)+j,-32.5,1.4,1.9,INK)}
 g.strokeStyle=V[3];g.lineWidth=1.5;g.lineCap='round';g.beginPath();g.moveTo(-1,-37);g.lineTo(4,-39-fe*.15);g.moveTo(8.6,-39-fe*.15);g.lineTo(12.4,-37);g.stroke();
 g.fillStyle='#7a2430';g.beginPath();if(cry)g.ellipse(6.5,-24.8,4.4,2.6+(calm?0:Math.sin(T*12)*.7),0,Math.PI,0);else g.ellipse(6.5,-25.6,3.4,o.air||o.thr?2.8:1.9+fe*.12,0,0,7);g.fill();if(!cry)rr(4.2,-27.2,4.6,1.2,.5,'#fff');if(dame){g.strokeStyle='#d8425a';g.lineWidth=1.3;g.stroke()}
 if(ME.x===3){limb(2.4,hc,2.4,-28.2,6,-29.4);limb(2.4,hc,7,-29.4,10.6,-28.2)}if(ME.x===1){g.strokeStyle=INK;g.lineWidth=1.5;g.beginPath();g.ellipse(2.5,-33,5.2,5.2,0,0,7);g.moveTo(14.8,-33);g.ellipse(10.2,-33,4.6,5,0,0,7);g.moveTo(-2.7,-33);g.lineTo(-10,-34);g.stroke()}if(ME.x===4){el(-10.5,-28,1.7,2.2,SUN);el(-10.5,-25.4,1.1,1.1,'#fff6c0')}if(FX===5||U===4){g.save();g.beginPath();g.ellipse(0,-34,12.6,12,0,0,7);g.clip();const c=U===4?'#2b2e45':'#23262f';rr(-14,-29.5,30,12,0,c);rr(-14,-48,30,9.5,0,c);rr(-14,-48,9.5,30,0,c);g.restore();if(FX===5)rr(3.5,-26.8,6,2.6,1.2,'#e58a7a')}if(FX===1){el(13,-31,4.4,4.4,INK);el(13,-31,3.4,3.4,'#f2343f');el(12,-32.2,1,.8,'#fff')}if(FX===2){rr(-3.2,-37.8,10.6,7.6,3,INK);rr(6.6,-37.8,9,7.6,3,INK);limb(1.7,INK,-3,-35.5,-11,-36.5);limb(1.4,'#8fdcff',-.6,-35.6,2,-33.2);limb(1.4,'#8fdcff',8.8,-35.6,11,-33.4)}if(FX===7){for(const[x,c]of[[-2,'#e5484d'],[1.5,'#fff'],[5,'#3f7fd6']])limb(1.7,c,x,-30.5,x+2.6,-26.5);for(const[x,c]of[[9.5,'#e5484d'],[12.5,'#fff']])limb(1.7,c,x,-30.5,x+2.2,-27)}if(FX===6){rr(-3.8,-38.2,11.2,8.4,4,'#c9a24a');rr(6.2,-38.2,9.8,8.4,4,'#c9a24a');el(1.8,-34,4.6,3.4,'#3a2a1a');el(11.1,-34,4,3.4,'#3a2a1a');limb(1.4,'#c9a24a',-3,-35.5,-11,-36.5);limb(1.1,'#fff9',-.2,-35.6,2,-33.4)}if(FX===3){limb(1.5,INK,-10,-41,14,-30);g.fillStyle=INK;g.beginPath();g.ellipse(2.8,-33,5.6,5.8,0,0,7);g.fill()}if(FX===4){g.strokeStyle='#c9a24a';g.lineWidth=1.7;g.beginPath();g.ellipse(10.2,-33,5,5.4,0,0,7);g.stroke();limb(1,'#c9a24a',12,-28,13,-18)}if(ME.x===5)for(const[a,b]of[[-3,-29.5],[-.6,-28.6],[1.6,-29],[11.6,-28.8]])el(a,b,.65,.65,'#b5653c');
 if(cry){for(const[X,n]of[[1.5,-1],[11.5,1]]){rr(X-1.2,-29.5,2.4,8,1.2,'#63c6ff');for(let i=0;i<3;i++){const u=calm?.4:(T*1.7+i/3+(n>0?.2:0))%1;el(X+n*(3+u*15),-31-Math.sin(u*2.6)*9+u*20,1.7,2.2,'#63c6ff')}}}
 if(o.gun&&o.wm==='melee'&&AE.vaab){const c=AE.vaab.c,sw=o.sw||0;g.save();g.translate(9,-16);g.rotate(sw>0?-2.2+(1-sw/.2)*2.6:-.9);if(AE.vaab.k==='pen'){rr(-1.8,-18,3.6,20,1.2,INK);rr(-1.1,-17.4,2.2,18.6,.8,'#e5484d')}else{rr(-2,-1,4,7,1.5,INK);rr(-1.3,-.4,2.6,5.8,1,'#2a2f35');rr(-1.8,-20,3.6,20,1.2,INK);rr(-1.1,-19.4,2.2,18.8,.8,c);el(0,-20.5,3,3,INK);el(0,-20.5,2,2,c)}g.restore()}else if(o.gun&&o.wm==='stav'&&AE.stav){const c=AE.stav.c;g.save();g.translate(11,-14);g.rotate(o.thr?.5:.25);limb(4.4,INK,0,10,0,-30);limb(2.6,'#a8743f',0,10,0,-30);el(0,-31,4.6,4.6,INK);el(0,-31,3.4,3.4,c);g.globalAlpha=.35;el(0,-31,7,7,c);g.globalAlpha=1;g.restore()}else if(o.gun){const k=o.thr?-2.5:0;at(20+k,-19.5,.74,()=>gun(SHOP.gun),(o.aim||0)+(o.thr?-.12:0))}g.save();g.translate(6,-20);g.rotate(o.gun?-1.5:o.thr?-1.7:o.air?-2.5:still?-2.2:-a*.8-.2);rr(-2.5,0,5,9.5,2.5,q||U>1&&U!==5?V[4]:'#3f80c8');el(0,10,2.8,2.8,sk);g.restore();if(AE.skul){const c=AE.skul.c;el(6.5,-21.2,5.6,4,INK);el(6.5,-21.5,4.6,3.1,c);if(AE.skul.r===2)poly(INK,4,-24,6.5,-29,9,-24)}
 if(!cry)for(let i=0;i<1+Math.floor(fe/2);i++){const sw=calm?.5:(T*1.4+i*.37)%1;g.globalAlpha=1-sw;el(-15-sw*3-i*2,-40+sw*12-i*5,1.6,2.4,'#8fdcff');el(17+sw*2+i*2,-36+sw*10-i*6,1.5,2.2,'#8fdcff')}g.globalAlpha=1;
 g.restore();if(diz)for(let i=0;i<3;i++){const A=T*4+i*2.09;txt('?',Math.cos(A)*17,-60+Math.sin(A)*4,12,SUN,INK)}})}
const SHOTC=['#5fc8ff','#8a5a34','#ffd83d','#ff6ad5','#ffffff','#ffd83d'];
function gun(i){const c=i===5?['#f2c230','#fff0a0','#c98f12','#fff6c0']:['#2fc4b2','#8ff0e2','#ff7a2f','#8fdcff'];
 if(i===0||i===5){rr(-9,-7,24,10,3,INK);rr(-6,0,9,12,3,INK);el(-1,-9,8,6,INK);rr(13,-5.5,7,6,1.5,INK);rr(-7.2,-5.2,20.5,6.4,2,c[0]);rr(-4.3,1,5.6,9.2,2,c[0]);el(-1,-9,6.2,4.4,c[3]);el(-3,-10.4,2,1.2,'#fff');rr(14,-4,4.6,3.2,1,c[2]);rr(-6,-4.6,16,1.8,.9,c[1])}
 if(i===1){limb(5,INK,-8,-5,-13,-2,-8,6);limb(2,'#c9ced8',-8,-5,-13,-2,-8,6);poly(INK,-9,9,-6,-10,8,-10,10,9);poly('#c9ced8',-6.5,7,-4,-8,6,-8,7.6,7);poly('#5a3420',-5.9,7,-5,-1,6.8,-1,7.6,7);limb(6,INK,9,2,18,-6);limb(3,'#c9ced8',9,2,18,-6);rr(-5,-13,12,4,2,INK)}
 if(i===2){g.lineCap='round';g.strokeStyle=INK;g.lineWidth=11;g.beginPath();g.moveTo(-5,9);g.quadraticCurveTo(-5,-5,17,-5);g.stroke();g.strokeStyle='#ffd83d';g.lineWidth=7;g.stroke();limb(1.4,'#d9a020',-4,7,-1,0,14,-4);el(18,-5,2.4,2.8,'#6b4a1a')}
 if(i===3){poly(INK,-10,-5,18,-13,18,9,-10,3);poly('#ff6ad5',-8,-3.6,16,-10.4,16,6.4,-8,1.6);poly('#ffd83d',-2,-5.3,4,-7,4,3.9,-2,2.8);poly('#5fc8ff',9,-8.4,13,-9.6,13,5.6,9,4.9);rr(-7,1,7,10,2.5,INK)}
 if(i===4){rr(-11,-12,15,24,5,INK);rr(-9,-10,11,20,4,'#e5484d');rr(-9,-3,11,6,0,PAPER);rr(-7,-16,8,5,1.5,INK);limb(5,INK,0,-13,10,-12,17,-5);limb(2.4,'#5f6a7c',0,-13,10,-12,17,-5);rr(14,-8,8,6,1.5,INK)}}
function hat(i){if(i===12){for(const[a,c]of[[-1,'#e5484d'],[1,'#3f7fd6']]){g.fillStyle=INK;g.beginPath();g.moveTo(0,-48);g.quadraticCurveTo(a*6,-70,a*20,-62);g.quadraticCurveTo(a*10,-56,a*12,-47);g.fill();g.fillStyle=c;g.beginPath();g.moveTo(0,-49);g.quadraticCurveTo(a*6,-67,a*17,-61);g.quadraticCurveTo(a*9,-56,a*10.5,-48);g.fill();el(a*20,-62,3.6,3.6,INK);el(a*20,-62,2.6,2.6,SUN)}rr(-15,-50,30,5,2.5,INK);rr(-14,-49.4,28,3.6,1.8,SUN)}if(i===13){for(const a of[-1,1]){g.save();g.translate(a*7,-48);g.rotate(a*.18);el(0,-14,6.5,15,INK);el(0,-14,5,13.5,'#f4f1ea');el(0,-13,2.6,10,'#ffb3c8');g.restore()}rr(-14,-50,28,5,2.5,INK);rr(-13,-49.4,26,3.6,1.8,'#ffb3c8')}if(i===14){el(0,-50,26,6.5,INK);el(0,-50,24,5,'#e8c46a');g.fillStyle=INK;g.beginPath();g.ellipse(0,-52,13,12,0,Math.PI,0);g.fill();g.fillStyle='#f0d27a';g.beginPath();g.ellipse(0,-52.5,11.5,10.5,0,Math.PI,0);g.fill();rr(-12,-55,24,4,1,'#e5484d')}if(i===15){el(0,-44,20,17,INK);el(0,-44,18,15,'#ff8a2c');for(const x of[-7,7])limb(1.4,'#c4651c',x,-58,x,-31);rr(-2,-65,4,7,1.5,'#4f6a2a');poly('#2a1a0a',-11,-48,-4,-48,-7.5,-54);poly('#2a1a0a',4,-48,11,-48,7.5,-54);poly('#2a1a0a',-9,-38,9,-38,5,-33,0,-36,-5,-33)}if(i===11){for(const sd of[-1,1]){g.save();g.scale(sd,1);g.lineCap='round';for(const[w,c]of[[5,INK],[3,'#a8743f']]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(6,-48);g.quadraticCurveTo(10,-62,18,-70);g.moveTo(11,-59);g.lineTo(19,-60);g.moveTo(14,-65);g.lineTo(13,-74);g.stroke()}g.restore()}rr(-15,-49,30,5,2.5,INK);rr(-14,-48.4,28,3.6,1.8,'#c8302f');el(0,-49,3.4,3.4,'#ff3b3b')}if(i===10){g.strokeStyle=INK;g.lineWidth=4.5;g.beginPath();g.ellipse(0,-66,14,4.6,0,0,7);g.stroke();g.strokeStyle=SUN;g.lineWidth=2.6;g.beginPath();g.ellipse(0,-66,14,4.6,0,0,7);g.stroke();g.globalAlpha=.3;el(0,-66,20,8,'#fff6a0');g.globalAlpha=1}if(i===9){for(let k=0;k<11;k++){const a=Math.PI*(1.05+k*.09),x=Math.cos(a)*16,y=-42+Math.sin(a)*13;el(x,y,4.6,3,INK);el(x,y,3.6,2.1,k%2?'#3f9a4c':'#58b866')}el(15,-44,2.6,2.6,INK);el(15,-44,1.8,1.8,SUN);el(-15,-44,2.6,2.6,INK);el(-15,-44,1.8,1.8,SUN)}if(i===8){rr(-15,-50,30,9,4,INK);g.fillStyle=INK;g.beginPath();g.ellipse(0,-48,15,8,0,Math.PI,0);g.fill();g.fillStyle='#1d2840';g.beginPath();g.ellipse(0,-48.5,13.4,6.6,0,Math.PI,0);g.fill();rr(-13.4,-48.6,26.8,6,2,'#1d2840');rr(3,-44.5,19,4.4,2,INK);rr(4,-44,17,2.8,1.4,'#141c2e');el(-1,-51,3.2,3.2,SUN);el(-1,-51,1.5,1.5,'#c98f12')}if(i===1){poly(INK,-9,-49,1,-72,11,-49);poly('#3f8fe0',-6.4,-50.6,1,-68,8.4,-50.6);poly('#ffd83d',-4.4,-55.5,-2.4,-60,5,-60,6.5,-55.5);el(1,-71,3.4,3.4,'#ff6ad5')}
 if(i===2){limb(2.4,INK,0,-51,0,-58);const w=calm?10:Math.cos(T*18)*12;el(w*.5,-59,Math.abs(w*.5)+1,2.4,'#f2545b');el(-w*.5,-59,Math.abs(w*.5)+1,2.4,'#5fc8ff');el(0,-59,1.8,1.8,INK)}
 if(i===3){g.fillStyle=INK;g.beginPath();g.moveTo(-14,-45);g.quadraticCurveTo(-6,-74,-19,-66);g.quadraticCurveTo(6,-78,14,-45);g.fill();g.fillStyle='#e5484d';g.beginPath();g.moveTo(-12,-46);g.quadraticCurveTo(-3,-70,-15,-65);g.quadraticCurveTo(5,-74,12,-46);g.fill();rr(-15,-48,30,6,3,'#fff');el(-18,-64,4.2,4.2,'#fff')}
 if(i===5){el(0,-48,21,5,INK);el(0,-48.5,19,3.4,'#a8673a');g.fillStyle=INK;g.beginPath();g.moveTo(-11,-48);g.bezierCurveTo(-12,-66,-5,-66,0,-61);g.bezierCurveTo(5,-66,12,-66,11,-48);g.fill();g.fillStyle='#b5763c';g.beginPath();g.moveTo(-9,-49);g.bezierCurveTo(-10,-63,-5,-63,0,-58);g.bezierCurveTo(5,-63,10,-63,9,-49);g.fill();rr(-9.5,-52.5,19,3.2,0,'#e5484d')}
 if(i===6){for(const q of[-1,1]){g.fillStyle=INK;g.beginPath();g.moveTo(q*10,-52);g.quadraticCurveTo(q*24,-52,q*22,-69);g.quadraticCurveTo(q*15,-60,q*8,-58);g.fill();g.fillStyle=PAPER;g.beginPath();g.moveTo(q*11,-53.5);g.quadraticCurveTo(q*21,-54,q*20.5,-64);g.quadraticCurveTo(q*15,-58.5,q*10,-57);g.fill()}g.fillStyle=INK;g.beginPath();g.ellipse(0,-45,14.5,15,0,Math.PI,0);g.fill();g.fillStyle='#9aa3b5';g.beginPath();g.ellipse(0,-46,12.4,12.4,0,Math.PI,0);g.fill();rr(-14,-48,28,4.4,1.5,'#c9a24a');rr(-1.8,-58,3.6,11,1,'#c9a24a')}
 if(i===7){rr(-9,-54,18,8,2,'#23262f');poly(INK,-21,-57,0,-66,21,-57,0,-48);poly('#343946',-17.5,-57,0,-64,17.5,-57,0,-50);limb(1.8,SUN,0,-57,15,-55,16,-46);rr(14,-46.5,4,6,1,SUN)}
 if(i===4){poly(INK,-12,-47,-14,-65,-6,-57,0,-68,6,-57,14,-65,12,-47);poly('#ffd83d',-10.2,-49,-11.4,-60,-5.6,-54,0,-63.5,5.6,-54,11.4,-60,10.2,-49);el(0,-52.5,1.9,1.9,'#e5484d');el(-6,-52,1.4,1.4,'#5fc8ff');el(6,-52,1.4,1.4,'#5fc8ff')}}
function shotDraw(s){if(s.mel)return;if(s.el!=null){const C=ELC[s.el];g.globalAlpha=.4;el(s.x-s.v*.02,s.y-s.u*.02,8,8,C[0]);g.globalAlpha=1;if(s.el===2){limb(2.4,C[0],s.x-8,s.y-4,s.x-2,s.y+3,s.x+3,s.y-3,s.x+9,s.y+4)}el(s.x,s.y,6,6,INK);el(s.x,s.y,4.6,4.6,C[0]);el(s.x-1,s.y-1,2,2,C[1]);return}const i=SHOP.gun,a=Math.atan2(s.u,s.v),big=up('tryk')*.12+1;at(s.x,s.y,big,()=>{if(i===3){['#ff6ad5','#ffd83d','#5fc8ff','#8cff5a'].forEach((c,k)=>{g.save();g.translate(-k*4,Math.sin(s.t*20+k*2)*4);g.rotate(s.t*12+k);rr(-3,-2,6,4,0,c);g.restore()});return}
 if(i===2){g.rotate(s.t*14);g.lineCap='round';g.strokeStyle=INK;g.lineWidth=7;g.beginPath();g.arc(0,3,6,3.5,5.9);g.stroke();g.strokeStyle=SUN;g.lineWidth=4;g.stroke();return}
 if(i===4){for(const[x,y,q]of[[0,0,6],[-7,2,5],[-5,-4,4.4],[-12,-1,3.4]])el(x,y,q,q,'#fff');el(1,-2,2,2,'#d6ecf5');return}
 const c=i===1?['#5a3420','#a8733f']:i===5?['#c98f12','#ffe66a']:['#1f7fc4','#8fdcff'];g.beginPath();g.moveTo(-15,0);g.quadraticCurveTo(0,-8,6,-4.5);g.arc(5,0,5.6,-1.1,1.1);g.quadraticCurveTo(0,8,-15,0);g.fillStyle=c[0];g.fill();el(4,0,4,3.6,c[1]);el(5.5,-1.4,1.4,1.1,'#fff')},a)}
function petDraw(i,x,y,f,mv){if(F4.kæledyr(g,{T,calm},i,x,y,f,mv))return;const j=calm?0:Math.abs(Math.sin(T*(mv?13:3)))*(mv?3:1);if(i!==3)el(x,y,11,2.2,'#3a163844');g.save();g.translate(x,y-(i===3?0:j));g.scale(f,1);
 if(i===1){el(-2,-7,11.5,8,INK);el(7,-15,7.8,7.8,INK);poly(INK,-10,-8,-17,-15,-6,-13);el(-2,-7,9.6,6.2,SUN);el(7,-15,6,6,SUN);poly(SUN,-9,-8,-14.5,-13,-5,-11.5);poly(INK,11,-17,20,-13.5,11,-10.5);poly('#ff8a2f',12,-15.6,17.6,-13.5,12,-11.8);el(9,-16.5,1.2,1.6,INK);el(-3,-7,4.5,3,'#f0b41c')}
 if(i===2){const w=calm?0:Math.sin(T*4)*5;limb(6,INK,-9,-7,-17,-12,-16+w*.4,-21);limb(3.2,'#e8893a',-9,-7,-17,-12,-16+w*.4,-21);for(const q of[-7,-1,6])rr(q-2.4,-5,4.8,5,1.6,INK);el(-1,-9,11,7,INK);el(-1,-9,9.2,5.3,'#e8893a');for(const q of[-6,-2,2])limb(1.5,'#b5602a',q,-14,q,-10.5);poly(INK,2,-19,3,-28,9,-23,15,-28,16.5,-18);el(9,-17,8.6,7.8,INK);el(9,-17,6.9,6.1,'#e8893a');poly('#e8893a',4,-20,4.4,-25,8,-21.5);poly('#e8893a',10.5,-21.5,14.2,-25,14.6,-20);el(7,-17.8,1.2,1.7,INK);el(12.4,-17.8,1.2,1.7,INK);el(10,-14.6,1.3,1,'#ff9aa8')}
 if(i===3){const b=calm?0:Math.sin(T*4)*2.5;g.translate(0,b);for(const q of[-13,13]){limb(2.4,INK,0,0,q,-6);limb(2,INK,q,-6,q,-9);const w=calm?8:Math.cos(T*40)*9;limb(2,'#c9d1dd',q-w,-10,q+w,-10)}rr(-9,-6,18,12,5,INK);rr(-7.4,-4.4,14.8,8.8,4,'#5f6a9a');el(3.5,0,4.2,4.2,INK);el(3.5,0,2.8,2.8,Math.sin(T*5)>0?'#ff4b3e':'#8fe9ff');limb(1.8,INK,-5,6,-7,9);limb(1.8,INK,5,6,7,9)}
 if(i===5){const k=calm?0:T*8,h=calm?0:Math.abs(Math.sin(k))*9,w=calm?0:Math.sin(k*2);g.translate(0,-h);g.scale(.5,.5);g.rotate(calm?0:Math.sin(k)*.1);
  limb(8,'#2c3a52',-5,-20,-7-w*3,-5);limb(8,'#3a4d70',5,-20,7+w*3,-5);rr(-14-w*3,-6,13,6,3,INK);rr(2+w*3,-6,13,6,3,INK);
  limb(7,'#2fa0d8',-11,-38,-21,-50-w*4,-19,-62-w*5);el(-19,-65-w*5,4.4,4.4,'#e0a37e');limb(7,'#45b8ee',11,-38,22,-50+w*4,21,-62+w*5);el(21,-65+w*5,4.4,4.4,'#f7c6a0');
  rr(-13,-43,26,26,8,INK);rr(-11.5,-41.5,23,23,7,'#45b8ee');poly('#fff',-4,-41.5,6,-41.5,1,-34);
  el(1,-57,15,15.5,INK);el(1,-57,13.4,13.9,'#f7c6a0');el(-11,-55,3,4,'#e0a37e');el(-4,-67,4,2.2,'#fff3e4');
  el(-2,-59,3.6,4.2,'#fff');el(8,-59,3.4,4.2,'#fff');el(-1,-59,1.7,2.1,INK);el(8.7,-59,1.7,2.1,INK);limb(2,'#9aa0ad',-6,-66,0,-67.5);limb(2,'#9aa0ad',6,-67.5,12,-66);el(5,-54.5,3,2.4,'#e58f72');
  g.fillStyle='#7a2430';g.beginPath();g.arc(4,-49.5,6,0,Math.PI);g.fill();rr(-1,-49.8,10,2.2,1,'#fff');g.fillStyle='#b9bec9';g.beginPath();g.moveTo(4,-53.5);g.quadraticCurveTo(12,-54,14,-47.5);g.quadraticCurveTo(8,-48.5,4,-50);g.quadraticCurveTo(0,-48.5,-6,-47.5);g.quadraticCurveTo(-4,-54,4,-53.5);g.fill();
  g.scale(f,1);txt('THOMAS',0,-27,6.6,PAPER,INK)}
 if(i===6){rr(-15,-17,30,15,5,INK);rr(-13.5,-15.5,27,12,4,'#f7f8f6');rr(-13.5,-8,27,2.5,1,'#3a4048');rr(5,-15,7,5.5,2,'#1f2a35');rr(-11,-15,14,5,2,'#1f2a35');el(-7,-2,4,4,INK);el(7,-2,4,4,INK);el(-7,-2,1.8,1.8,'#bbb');el(7,-2,1.8,1.8,'#bbb');el(13,-7,1.6,1.4,'#fff6a0')}
 g.restore();if(i===4)at(x,y-j,.27,()=>jhh(f,{st:Math.sin(T*1.1)>.4?'yellT':'idle',open:Math.sin(T*1.1)>.4,walk:mv?T*14:0}))}
function trailDot(i,o){if(F4.spor(g,{calm},i,o))return;const u=o.t/.7,y=o.y-u*12;g.globalAlpha=Math.max(0,1-u);if(i===8){const q=5*(1-u*.4);g.save();g.translate(o.x,y);g.rotate(u*2+o.i);g.strokeStyle='#e8f6ff';g.lineWidth=1.4;for(let k=0;k<3;k++){g.rotate(Math.PI/3);g.beginPath();g.moveTo(-q,0);g.lineTo(q,0);g.stroke()}g.restore()}if(i===1){const q=3+(o.i%3)*1.6;g.strokeStyle='#d9faff';g.lineWidth=1.6;g.beginPath();g.ellipse(o.x,y-u*10,q,q,0,0,7);g.stroke();el(o.x-q*.3,y-u*10-q*.4,q*.25,q*.25,'#fff')}
 if(i===2)at(o.x,y,.62*(1-u*.4),()=>{g.fillStyle='#ff5f8a';g.beginPath();g.moveTo(0,9);g.bezierCurveTo(-14,-1,-9,-11,0,-4.5);g.bezierCurveTo(9,-11,14,-1,0,9);g.fill()});
 if(i===3)['#ff5f5f','#ffb52e','#ffe95f','#5fe08a','#5fb8ff','#b47aff'].forEach((c,k)=>rr(o.x-6,o.y-9+k*3.4,12,3.5,0,c));
 if(i===4){const q=8*(1-u);el(o.x,y,q,q*1.25,'#ff5a1f');el(o.x,y+1.5,q*.62,q*.85,'#ffb52e');el(o.x,y+2.5,q*.3,q*.45,'#fff3a0')}if(i===6){g.globalAlpha=(1-u)*.9;star(o.x+Math.sin(o.i)*3,y,3.6*(1-u*.4));g.globalAlpha=1}if(i===7){const c=['#e5484d','#3f7fd6',SUN,'#2fa866','#ff5fa8'][o.i%5];g.save();g.translate(o.x,y+u*6);g.rotate(u*6+o.i);rr(-2.5,-1.5,5,3,1,c);g.restore()}if(i===5){const q=6.5*(1-u*.5),k=o.i%2?1:-1;g.strokeStyle='#7fe9ff';g.lineWidth=2.2;g.beginPath();g.moveTo(o.x-q*.6,y-q);g.lineTo(o.x+q*.4*k,y-q*.1);g.lineTo(o.x-q*.3*k,y+q*.1);g.lineTo(o.x+q*.6,y+q);g.stroke();el(o.x,y,1.8,1.8,'#fff')}g.globalAlpha=1}
function upIcon(k){if(k==='salve'){at(16,26,1.0,()=>gun(0));for(const[x,y]of[[38,20],[45,20],[52,20]]){el(x,y,3.6,3.6,INK);el(x,y,2.6,2.6,'#5fc8ff')}limb(2.4,'#ffd23d',36,30,54,30);limb(2.4,'#ffd23d',36,34,46,34)}if(k==='tryk'){at(20,24,1.25,()=>gun(0));for(const[x,y,q]of[[45,18,4],[50,24,3],[44,27,2.6]])el(x,y,q,q,'#5fc8ff')}
 if(k==='fart'){at(18,26,1.05,()=>gun(0));for(const y of[14,22,30])limb(3,'#f2545b',41,y,50,y)}
 if(k==='sko'){g.fillStyle=INK;g.beginPath();g.moveTo(14,12);g.lineTo(28,12);g.quadraticCurveTo(32,24,48,26);g.lineTo(49,36);g.lineTo(12,36);g.closePath();g.fill();g.fillStyle='#3f8fe0';g.beginPath();g.moveTo(16.5,14.5);g.lineTo(26,14.5);g.quadraticCurveTo(31,26,46,28);g.lineTo(46,30);g.lineTo(15,30);g.closePath();g.fill();rr(14.5,30.5,32,3.4,1,'#fff');limb(2,'#fff',27,20,32,17);limb(2,'#fff',30,24,35,21);for(const y of[17,24,31])limb(2.6,'#f2545b',2,y,9,y)}
 if(k==='liv')at(27,23,1.9,()=>{const h=(c,z)=>{g.fillStyle=c;g.beginPath();g.moveTo(0,9*z);g.bezierCurveTo(-14*z,-1*z,-9*z,-11*z,0,-4.5*z);g.bezierCurveTo(9*z,-11*z,14*z,-1*z,0,9*z);g.fill()};h(INK,1.22);h('#f2545b',1);el(-3.6,-3,1.7,1.3,'#ffc0ba');txt('+1',0,.5,8,'#fff',INK)})}
const gear0=gear;
function tool(k,x,y,s=1,label=true){if(S.mode==='menu'||!QC())return gear0(k,x,y,s,label);at(x,y,s,()=>{
 if(k===0){g.save();g.rotate(-.5);poly('#fff3a0aa',8,-5,24,-13,24,13,8,5);rr(-15,-5,20,10,4,INK);rr(-13,-3.2,16,6.4,2.5,'#4f5fd0');poly(INK,3,-6,11,-10,11,10,3,6);poly(SUN,5,-4.5,9,-7,9,7,5,4.5);el(-6,0,1.8,1.8,PAPER);g.restore()}
 if(k===1){limb(7,INK,4,5,12,13);limb(3.5,'#b5652c',4,5,12,13);el(-3,-3,12,12,INK);el(-3,-3,9.6,9.6,'#f2b134');el(-3,-3,7.4,7.4,'#c8f1ff');el(-6,-6,2.6,1.8,'#fff')}
 if(k===2){rr(6,5,14,7,1,INK);rr(6,6.6,12.5,3.8,0,SUN);for(const i of[9,12,15])rr(i,6.6,1,2.4,0,INK);rr(-13,-12,24,25,8,INK);rr(-11,-10,20,21,6,'#2aa194');el(-1,0,6.5,6.5,PAPER);txt('m',-1,-.5,9,INK)}
 if(label)txt(T2[k],0,23,11,PAPER,INK)})}
function potDraw(o,y){const im=o.k==='im',c=im?['#3fc4ee','#b5f0ff']:['#ffb52e','#fff0a0'];if(ALKO[o.k]){if(!calm){g.globalAlpha=.3+Math.sin(T*5)*.12;el(o.x,y+1,18,18,ALKO[o.k].c);g.globalAlpha=1}if(!F4.ikon(g,'b-'+o.k,o.x,y-1,26,30)){rr(o.x-4,y-15,8,10,2,INK);el(o.x,y+3,12,11,INK);el(o.x,y+3,9.5,8.5,ALKO[o.k].c)}txt(ALKO[o.k].n,o.x,y+24,11,PAPER,INK);return}if(F4.ikon(g,'pot-'+o.k,o.x,y-1,24,28))return;
 at(o.x,y,1,()=>{if(!calm){g.globalAlpha=.3+Math.sin(T*5)*.12;el(0,1,18,18,c[1]);g.globalAlpha=1}rr(-4.5,-15,9,11,2,INK);el(0,3,12.5,11.5,INK);rr(-2.7,-13,5.4,9,1,'#fff');rr(-4,-16.5,8,4,1.5,'#9a5b32');el(0,3,10,9,'#fff');g.save();g.beginPath();g.ellipse(0,3,10,9,0,0,7);g.clip();rr(-12,1,24,14,0,c[0]);el(0,1,10,1.8,c[1]);g.restore();el(-4,-1,2,3,'#ffffffcc');txt(im?'Immun':'Turbo',0,24,11,PAPER,INK)})}
const teStar=(x,y)=>F4.ikon(g,'stjerne',x,y,27)&&(txt('TE',x,y+2,9,INK),true);
const coinDraw=(x,y)=>{if(F4.ikon(g,'moent',x,y,20))return txt('kr',x-.8,y+.3,7.5,'#9a6a10');const w=calm?1:Math.abs(Math.cos(T*4+x));el(x,y,10*Math.max(.25,w),10,INK);el(x,y,7.8*Math.max(.2,w),7.8,SUN);if(w>.5)txt('kr',x,y+.5,8.5*w,'#9a6a10')};
const bottle=(x,y,s,a,ch)=>at(x,y,s,()=>{rr(-6,-8,12,22,4,INK);rr(-3.4,-19,6.8,13,2,INK);rr(-4.5,-6.5,9,19,3,ch?'#2f7d4f':'#6d1430');rr(-2,-17,4,12,1,ch?'#f2c94c':'#6d1430');rr(-4.5,0,9,7,0,PAPER);txt(ch?'C':'V',0,3.8,6.5,INK);if(ch){for(const i of[0,1,2])el(-2+i*2,-22-i*3,1.5,1.5,'#fff')}},a);
const beer=(x,y,s,a)=>at(x,y,s,()=>{rr(-6.5,-6,13,21,4,INK);rr(-3.6,-18,7.2,14,2,INK);rr(-5,-4.5,10,18,3,'#8a4f1c');rr(-2.2,-16,4.4,13,1,'#8a4f1c');rr(-3,-18.5,6,3,1,'#d9dee6');rr(-5,0,10,8,0,'#2fa866');txt('ØL',0,4.3,6.5,PAPER);el(-3,-1.8,1,1.6,'#d99a52')},a);
const ball=(x,y,a,c=0)=>at(x,y,1,()=>{el(0,0,12,12,INK);el(0,0,10.4,10.4,'#fff');const C=[['#e5484d','#3f8fe0'],['#ffd83d','#2fa866'],['#ff8a2f','#8a4fe0']][c];for(let i=0;i<4;i++){g.fillStyle=C[i%2];g.beginPath();g.moveTo(0,0);g.arc(0,0,10.4,i*Math.PI/2,i*Math.PI/2+.8);g.closePath();g.fill()}el(0,0,2.6,2.6,'#fff');el(-4,-4,2.4,1.6,'#ffffffcc')},a);
const bill=(x,y,a)=>at(x,y,1,()=>{rr(-14,-8,28,16,2,INK);rr(-12.5,-6.5,25,13,1,'#7cc98a');el(0,0,4.6,4.6,'#d8f2dc');txt('1000',0,.5,7.5,'#1f6a38')},a);
const junk=(v,x,y,a)=>at(x,y,1,()=>{if(v===0){g.strokeStyle=INK;g.lineWidth=4;g.beginPath();g.arc(0,0,11,0,5.3);g.stroke();g.strokeStyle='#c9ced8';g.lineWidth=1.5;g.beginPath();g.arc(0,0,11,0,5.3);for(let i=0;i<6;i++){g.moveTo(0,0);g.lineTo(Math.cos(i)*10,Math.sin(i)*10)}g.stroke()}
 if(v===1){limb(6,INK,-8,12,-8,-13);limb(6,INK,-8,1,8,1,8,12);limb(3,'#a8673a',-8,12,-8,-13);limb(3,'#a8673a',-8,1,8,1,8,7)}
 if(v===2){poly(INK,-13,-1,-7,-15,7,-15,13,-1);poly('#e8a33d',-10,-3,-5.5,-13,5.5,-13,10,-3);limb(4,INK,0,0,0,11);rr(-8,9,16,5,2,INK)}
 if(v===3){rr(-14,-11,28,22,4,INK);rr(-12,-9,24,18,3,'#8a5a3a');rr(-10,-7,15,13,3,'#9fb8b0');limb(1.3,INK,-7,-5,-1,1,-4,4);el(8.5,-4,1.8,1.8,SUN);el(8.5,1,1.8,1.8,SUN);limb(2,INK,0,-11,6,-19)}},a);
const limb=(w,c,...a)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin='round';g.beginPath();for(let i=0;i<a.length;i+=2)g.lineTo(a[i],a[i+1]);g.stroke()};
const face=(x1,x2,y,r,dead,ang)=>{for(const[x,q]of[[x1,1],[x2,-1]])if(dead){limb(2.4,INK,x-r,y-r,x+r,y+r);limb(2.4,INK,x+r,y-r,x-r,y+r)}else{el(x,y,r,r*1.1,'#fff');el(x+r*.35,y+r*.1,r*.45,r*.6,INK);if(ang)limb(2.4,INK,x-r*q*1.1,y-r*1.9,x+r*q*1.1,y-r*1.25)}};
const book=(x,y,s,a)=>at(x,y,s,()=>{rr(-13,-10,26,20,3,INK);rr(-11,-8,22,16,2,'#2aa194');rr(-11,5,22,3,1,PAPER);rr(-11,-8,4,16,1,'#176b62');txt('ZCI',2,-1.5,10.5,PAPER)},a);
const ftool=(k,x,y,s,a)=>at(x,y,s,()=>{const c=k===4?['#8a4fe0','#c3a0ff','F95']:['#23a35a','#8be0a8','F76'];limb(3,INK,-6,-9,-6,-14,6,-14,6,-9);rr(-15,-11,30,22,5,INK);rr(-13,-9,26,18,4,c[0]);rr(-13,-9,26,5,3,c[1]);txt(c[2],0,3,11,PAPER,INK)},a);
function fart(x,y,s,al){g.save();g.globalAlpha=al;at(x,y,s,()=>{const w=i=>calm?0:Math.sin(T*6+i*2)*1.5;for(const[a,b,r,i]of[[-13,-11,12,0],[0,-20,14,1],[13,-12,13,2],[0,-8,13,3]])el(a,b+w(i),r+2,r+2,'#4b6b1d');for(const[a,b,r,i]of[[-13,-11,12,0],[0,-20,14,1],[13,-12,13,2],[0,-8,13,3]])el(a,b+w(i),r,r,i===1?'#d3e86a':'#b4d146');for(const q of[-8,6])limb(2,'#4b6b1d',q,-38,q+3,-43,q-1,-47,q+2,-52)});g.restore()}
function tang(f,o){const q=c=>o.hurt?'#fff':c,w=Math.sin(o.walk||0)*(o.dead?0:1),sk=q('#f0c4a0'),sd=q('#d99f7c');el(0,0,34,6,'#3a163844');g.scale(f,1);if(o.tell&&!calm)g.translate(Math.sin(T*55)*1.2,0);
 limb(10,q('#2b3350'),-5,-60,-7-w*9,-30,-6-w*13,-5);limb(10,q('#3a4569'),5,-60,8+w*9,-30,6+w*13,-5);rr(-13-w*13,-7,19,7,3.5,INK);rr(0+w*13,-7,19,7,3.5,INK);
 const hand=(x,y,a)=>at(x,y,1,()=>{el(0,2,5,5,sk);for(let i=0;i<4;i++)limb(2.6,sk,-4+i*2.7,3,-6+i*4,13,-5+i*3.6,24)},a);
 limb(8,q('#1d7a72'),-11,-104,-20,-80,-18,-58);hand(-18,-57,0);
 rr(-14,-110,28,54,10,q('#2a9d8f'));g.save();g.beginPath();g.roundRect(-14,-110,28,54,10);g.clip();rr(-16,-112,11,60,0,q('#1d7a72'));g.restore();poly(q(PAPER),-3,-110,11,-110,5,-96);
 rr(0,-122,9,16,4,sd);el(5,-137,12,19,sk);g.save();g.beginPath();g.ellipse(5,-137,12,19,0,0,7);g.clip();el(-6,-132,6,20,sd);g.restore();el(-5,-135,3,4.5,sd);
 for(let i=0;i<6;i++)limb(1.3,q('#4a3326'),-5+i*2.4,-151-Math.sin(i*.63)*4.5,3+i*2.6,-160-(i%2)*2,12+i*1.3,-153+i*.8);limb(2,q('#4a3326'),-6,-146,-8,-136);
 face(5,13,-139,3.6,o.dead,true);limb(4,sd,14,-135,19,-130);if(o.open)el(10,-124,4,4.5,'#7a2430');else limb(2,'#7a2430',6,-125,14,-125);
 if(o.st==='throwT'){limb(8,q('#2a9d8f'),11,-104,26,-124,20,-148);hand(20,-150,Math.PI);at(22,-176,1,()=>{g.scale(f,1);book(0,0,1,.15*f)})}else if(!(o.st==='reach'||o.st==='reachT')){limb(8,q('#2a9d8f'),11,-104,21,-82,24,-60);hand(24,-58,-.15)}else if(o.st==='reachT'){limb(8,q('#2a9d8f'),11,-104,0,-84,12,-66);hand(13,-65,-1.2)}
 g.scale(f,1);0}
function bo(f,o){const q=c=>o.hurt?'#fff':c,w=Math.sin(o.walk||0)*(o.dead?0:1),sk=q('#f5c49c'),sd=q('#dfa079'),t=o.st==='fartT',mo=o.st==='mosle'||o.st==='mosleT',bl=o.st==='ballT';el(0,0,38,6,'#3a163844');g.scale(t?-f:f,1);if(mo){g.translate(0,0);g.rotate(o.st==='mosle'?.22:.1)}if(o.sq)g.scale(1+o.sq*.1,1-o.sq*.12);
 limb(15,q('#2c4a80'),-9,-42,-10-w*8,-7);limb(15,q('#3a62a6'),9,-42,10+w*8,-7);rr(-21-w*8,-8,24,8,4,INK);rr(0+w*8,-8,24,8,4,INK);
 g.save();if(t){g.translate(0,-42);g.rotate(.38+(calm?0:Math.sin(T*50)*.03));g.translate(0,42)}
 el(-12,-42,t?17:10,t?15:11,q('#2c4a80'));if(mo){limb(11,q('#b8482a'),-19,-82,10,-72,34,-74);el(35,-74,6,6,sd)}else{limb(11,q('#b8482a'),-19,-82,-27,-64,-20,-50);el(-20,-48,6,6,sd)}
 rr(-24,-94,48,52,15,q('#e8663d'));g.save();g.beginPath();g.roundRect(-24,-94,48,52,15);g.clip();el(-24,-60,14,44,q('#b8482a'));g.restore();poly(q(PAPER),0,-94,16,-94,9,-84);
 el(3,-110,20,20,sk);g.save();g.beginPath();g.ellipse(3,-110,20,20,0,0,7);g.clip();el(-14,-104,10,20,sd);g.restore();el(-14,-108,4.5,6,sd);
 g.fillStyle=q('#6a4325');g.beginPath();g.moveTo(-18,-108);g.bezierCurveTo(-24,-136,14,-140,23,-120);g.bezierCurveTo(12,-126,-2,-122,-9,-118);g.lineTo(-12,-106);g.fill();
 if(t){limb(2.6,INK,4,-112,12,-112);limb(2.6,INK,16,-112,22,-112)}else face(7,18,-112,4.4,o.dead,false);el(22,-105,4,3.6,sd);g.fillStyle='#7a2430';g.beginPath();g.arc(12,-101,7,0,Math.PI);g.fill();rr(6,-101,12,2.5,1,'#fff');
 if(mo){limb(11,q('#e8663d'),19,-82,36,-84,46,-96);el(47,-98,6,6,sk)}else if(bl){limb(11,q('#e8663d'),19,-82,30,-104,24,-128);el(24,-131,6,6,sk);ball(24,-146,0,1)}else{limb(11,q('#e8663d'),19,-82,28,-66,t?34:22,t?-84:-52);el(t?34:22,t?-87:-49,6,6,sk);if(t)limb(4,sk,34,-88,42,-92)}g.restore();
 g.scale(t?-f:f,1);0}
function jul(f,o){const q=c=>o.hurt?'#fff':c,w=Math.sin(o.walk||0)*(o.dead?0:1),sk=q('#f7caa5'),sd=q('#dda17c');el(0,0,30,6,'#3a163844');g.scale(f,1);if(o.tell&&!calm)g.translate(Math.sin(T*55)*1.2,0);
 limb(10,q('#26304f'),-5,-50,-7-w*10,-26,-8-w*15,-6);limb(10,q('#35426b'),5,-50,8+w*10,-26,7+w*15,-6);rr(-16-w*15,-8,20,8,4,q(PAPER));rr(0+w*15,-8,20,8,4,q(PAPER));
 limb(8,q('#24508f'),-11,-86,-19,-68,-13,-52);el(-13,-50,4.5,4.5,sd);
 rr(-14,-92,28,46,10,q('#3f7fd6'));g.save();g.beginPath();g.roundRect(-14,-92,28,46,10);g.clip();rr(-16,-94,10,50,0,q('#2c60ab'));g.restore();limb(1.8,PAPER,3,-92,3,-82);limb(1.8,PAPER,9,-92,9,-82);
 rr(-2,-100,9,12,4,sd);el(3,-112,14,16,sk);g.save();g.beginPath();g.ellipse(3,-112,14,16,0,0,7);g.clip();el(-10,-108,7,18,sd);g.restore();el(-9,-110,3.4,4.5,sd);poly(q('#5b3a22'),-11,-118,-11,-106,-7,-111,-5,-118);
 g.fillStyle=q('#f2545b');g.beginPath();g.ellipse(2,-118,15,13,0,Math.PI,0);g.fill();rr(6,-121,24,5,2.5,q('#b93743'));el(2,-131,2.4,1.8,q('#b93743'));
 if(o.dead)face(6,15,-111,4,true);else{for(const x of[6,16]){el(x,-111,5,4.6,'#d9f4ff');el(x+1.4,-110.5,1.7,2.3,INK)}}g.strokeStyle=INK;g.lineWidth=2;g.beginPath();g.ellipse(6,-111,5,4.6,0,0,7);g.moveTo(21,-111);g.ellipse(16,-111,5,4.6,0,0,7);g.moveTo(1,-111);g.lineTo(-8,-112);g.stroke();
 if(o.open)el(11,-101,4,3.6,'#7a2430');else limb(2.2,'#7a2430',7,-101,13,-100,15,-102);
 const up=o.st==='lobT',fl=o.st==='flatT';if(up){limb(8,q('#3f7fd6'),11,-86,24,-98,19,-120);el(19,-122,5,5,sk);at(20,-140,1,()=>{g.scale(f,1);ftool(5,0,0,1,-.2*f)})}else if(fl){limb(8,q('#3f7fd6'),11,-86,2,-66,-12,-58);at(-22,-54,1,()=>{g.scale(f,1);ftool(4,0,0,1,.2*f)})}else{limb(8,q('#3f7fd6'),11,-86,20,-70,16,-52);el(16,-50,4.5,4.5,sk)}
 g.scale(f,1);0}
const ORD=[['SIKKERHED','#2fa866'],['KVALITET','#3f8fe0'],['OUTPUT','#ff8a2f'],['PERFORMANCE','#8a4fe0']];
const paper=(x,y,s,a,v=0)=>at(x,y,s,()=>{const[t,c]=ORD[v],z=t.length>9?6.3:t.length>7?8.2:10;rr(-24,-11,48,22,4,INK);rr(-22.5,-9.5,45,19,3,'#fff');rr(-22.5,-9.5,45,5,2,c);txt(t,0,2.6,z,c)},a);
const tag=(x,y,s,a,t='FEJL!')=>at(x,y,s,()=>{poly(INK,-17,-10,11,-10,18,0,11,10,-17,10);poly('#f2545b',-15,-8,10,-8,15.5,0,10,8,-15,8);el(11,0,1.8,1.8,PAPER);txt(t,-3.5,.5,t.length>5?7.6:9.5,PAPER)},a);
const specs=(x1,x2,y,r,c)=>{g.strokeStyle=c||INK;g.lineWidth=2.2;g.beginPath();g.ellipse(x1,y,r,r*.95,0,0,7);g.moveTo(x2+r,y);g.ellipse(x2,y,r,r*.95,0,0,7);g.moveTo(x1+r,y);g.lineTo(x2-r,y);g.moveTo(x1-r,y);g.lineTo(x1-r-8,y-1);g.stroke()};
function jari(f,o){const q=c=>o.hurt?'#fff':c,w=Math.sin(o.walk||0)*(o.dead?0:1),sk=q('#f6c7a2'),sd=q('#dd9f7a'),vt=q('#c9dc3f'),vd=q('#a3b52c'),bl=q('#2b3866'),bd=q('#1f2a4f'),roll=o.st==='spin';el(0,0,roll?46:30,6,'#3a163844');g.scale(f,1);
 const head=()=>{rr(-3,-97,9,12,4,sd);el(3,-112,14,16.5,sk);g.save();g.beginPath();g.ellipse(3,-112,14,16.5,0,0,7);g.clip();el(-11,-106,7,19,sd);g.restore();el(-10,-109,3.4,5,sd);el(4,-126,4.4,2,'#fff3e4');
  limb(4,q('#23262f'),-11,-118,2,-121,16,-118);rr(8,-125.5,10,8.5,3,INK);el(18,-121.3,2.6,3.6,'#fff3a0');
  if(o.dead)face(7,16,-111,3.8,true);else{el(7,-111,4.6,4.8,'#fff');el(16.5,-111,4.2,4.6,'#fff');el(8.8,-110.6,1.9,2.4,INK);el(18,-110.6,1.8,2.4,INK);limb(2.2,q('#8a5a3a'),2,-117,10,-117.5);limb(2.2,q('#8a5a3a'),14,-117.5,20.5,-117)}specs(7,16.5,-111,5.4,q('#c22f3a'));el(19.5,-105,3.2,2.8,sd);
  if(o.dead)limb(2.2,'#7a2430',7,-100,16,-100);else{g.fillStyle='#7a2430';g.beginPath();g.arc(11.5,-102.5,o.open?6.4:5,0,Math.PI);g.fill();rr(6.4,-102.9,10.2,2.2,1,'#fff')}};
 const lamp=(x,y,a,on)=>at(x,y,1,()=>{if(on){g.globalAlpha=.28;poly('#fff3a0',11,-4,120,-34,120,34,11,4);g.globalAlpha=1}rr(-9,-4,15,8,2.5,INK);rr(-7.4,-2.6,12,5.2,2,q('#5f6a9a'));poly(INK,4,-4,12,-7,12,7,4,4);poly('#fff3a0',6,-3,10.6,-5,10.6,5,6,3)},a);
 if(roll){for(let i=0;i<3;i++)limb(3,'#ffffffaa',-56-i*5,-12-i*11,-78-i*5,-12-i*11);for(const X of[-34,-6,26]){el(X,-5,5.5,5.5,INK);el(X,-5,2.4,2.4,'#c9ced8')}rr(-46,-14,84,7,3,INK);rr(-44,-12.5,80,4,2,q('#e5484d'));
  limb(9,bd,-8,-21,-28,-20,-43,-21);rr(-52,-27,8,13,3,INK);rr(-14,-32,34,17,7,vt);rr(-2,-32,5,17,0,'#fff');limb(7,bl,12,-26,24,-18,34,-22);lamp(41,-23,-.06,true);
  g.save();g.translate(23,72);g.rotate(.12);g.translate(-14,0);g.scale(.96,.96);head();g.restore();g.scale(f,1);0;return}
 if(o.tell&&!calm)g.translate(Math.sin(T*50)*1.3,0);
 limb(10,bd,-5,-48,-8-w*10,-26,-7-w*15,-6);limb(10,bl,5,-48,9+w*10,-26,7+w*15,-6);rr(-16-w*15,-8,20,8,4,INK);rr(0+w*15,-8,20,8,4,INK);
 limb(8,bd,-12,-84,-21,-66,-16,-50);el(-16,-48,4.6,4.6,sd);rr(-24,-56,14,19,2,q('#b5763c'));rr(-22,-53,10,14,1,'#fff');for(const y of[-50,-46,-42])limb(1.3,'#2fa866',-20,y,-19,y+1.4,-16,y-1.4);
 rr(-15,-91,30,48,9,bl);rr(-16,-90,32,40,7,vt);g.save();g.beginPath();g.roundRect(-16,-90,32,40,7);g.clip();rr(-18,-92,10,44,0,vd);rr(-18,-62,36,4.5,0,'#fff');rr(-8,-92,4,32,0,'#fff');rr(9,-92,4,32,0,'#fff');g.restore();head();
 const up=o.st==='tagT',pt=o.sayT>0&&!up;if(up){limb(8,bl,12,-84,27,-100,23,-120);el(23,-122,4.8,4.8,sk);at(24,-135,1,()=>{g.scale(f,1);tag(0,0,1,.1,'TJEK!')})}else if(pt){limb(8,bl,12,-84,27,-92,32,-110);el(32,-112,4.8,4.8,sk);limb(3.4,sk,32,-113,33,-123)}else{limb(8,bl,12,-84,23,-70,30,-72);lamp(35,-72,.12,!o.dead);el(31,-71,4.8,4.8,sk)}
 g.scale(f,1);0}
function palle(f,o){const q=c=>o.hurt?'#fff':c,hop=calm||o.dead?0:Math.abs(Math.sin(T*7))*4,w=Math.sin(o.walk||0)*(o.dead?0:1),sk=q('#f9c3a0'),sd=q('#e39b78'),gr=q('#d5d9e2'),gd=q('#aab0c0');el(0,0,26,5,'#3a163844');g.translate(0,-hop);g.scale(f*1.16,1.16);
 rr(-12-w*5,-8,12,8,4,INK);rr(1+w*5,-8,12,8,4,INK);limb(7,q('#4f5a3a'),-6,-14,-6-w*4,-7);limb(7,q('#4f5a3a'),6,-14,6+w*4,-7);
 limb(7,q('#2a435c'),-14,-30,-20,-22,-16,-15);el(-16,-14,3.6,3.6,sd);
 g.fillStyle=q('#35526e');g.beginPath();g.moveTo(-14,-36);g.quadraticCurveTo(-22,-18,-17,-10);g.lineTo(17,-10);g.quadraticCurveTo(22,-18,14,-36);g.fill();rr(-18,-17,36,4.5,0,q('#2a435c'));rr(-12,-18,24,3,1,q('#2f4961'));
 el(-12,-46,7,9,gr);el(1,-45,15,13,sk);g.save();g.beginPath();g.ellipse(1,-45,15,13,0,0,7);g.clip();el(-12,-42,8,14,sd);g.restore();el(-13,-44,3.6,5,sd);
 for(const[a,b,r]of[[-9,-57,6],[-2,-60,6.5],[6,-59,5.5],[12,-55,4],[-14,-52,5]])el(a,b,r,r*.85,gr);el(-6,-55,6,3,gd);
 for(const[a,b,r]of[[-6,-36,5],[1,-33,6.5],[9,-34,5.5],[14,-38,3.6]])el(a,b,r*.5,r*.32,q('#b4a596'));
 if(o.dead)face(4,12,-48,3,true);else{limb(2.2,INK,0,-47,3,-50,6.5,-47);limb(2.2,INK,10,-47,12.6,-50,15,-47)}if(!o.dead){g.strokeStyle=q('#15151c');g.lineWidth=1.5;g.beginPath();g.ellipse(3,-46.5,4,3.4,0,0,7);g.ellipse(12,-46.5,4,3.4,0,0,7);g.moveTo(7.6,-46.5);g.lineTo(8.4,-46.5);g.stroke()}limb(2.8,gr,0,-53,6,-55);limb(2.8,gr,10,-55,15,-53);el(10,-43.5,4.4,3.8,'#f2806b');el(2,-42,3,2,'#ff9f8a');
 g.fillStyle='#7a2430';g.beginPath();g.arc(7,-38.5,5.6,0,Math.PI);g.fill();rr(2.5,-38.8,9,2,1,'#fff');
 limb(7,q('#35526e'),14,-30,o.tell?26:20,o.tell?-36:-22,o.tell?32:15,o.tell?-42:-17);el(o.tell?33:15,o.tell?-43:-17,3.8,3.8,sk);if(o.tell)limb(2.6,sk,33,-43,40,-45);
 g.scale(f,1);0}
function piet(f,o){const q=c=>o.hurt?'#fff':c,w=Math.sin(o.walk||0)*(o.dead?0:1),sk=q('#fbd3b6'),sd=q('#e5a988'),ha=q('#e0622b');el(0,0,32,6,'#3a163844');g.scale(f,1);if(o.tell&&!calm)g.translate(Math.sin(T*55)*1.2,0);
 limb(11,q('#1d2433'),-5,-62,-7-w*9,-32,-6-w*13,-5);limb(11,q('#2c364c'),5,-62,8+w*9,-32,6+w*13,-5);rr(-14-w*13,-7,20,7,3.5,INK);rr(0+w*13,-7,20,7,3.5,INK);
 limb(8.5,q('#1d2433'),-12,-106,-21,-84,-17,-62);el(-17,-60,4.8,4.8,sd);
 rr(-15,-113,30,56,8,q('#37445f'));g.save();g.beginPath();g.roundRect(-15,-113,30,56,8);g.clip();rr(-17,-115,11,62,0,q('#28324a'));g.restore();poly('#fff',-2,-113,14,-113,6,-88);poly(q('#c22f3a'),4,-111,9,-111,9.5,-92,6.5,-87,3.5,-92);
 rr(0,-124,10,15,4,sd);rr(-9,-158,29,38,11,sk);g.save();g.beginPath();g.roundRect(-9,-158,29,38,11);g.clip();rr(-9,-158,7,40,0,sd);rr(-10,-160,8,20,0,q('#bd4c1f'));g.restore();el(-8,-138,3.4,5,sd);
 poly(ha,-11,-146,-11,-164,-8,-168,19,-168,21,-164,20,-153,-4,-153,-6,-146);for(let i=0;i<9;i++)limb(1.4,q('#ff8a4d'),-8+i*3.2,-162,-7.6+i*3.2,-168.5);
 for(const[a,b]of[[4,-131],[8,-129],[16,-131],[19,-129]])el(a,b,.9,.9,'#d98a5e');
 if(o.dead)face(6,16,-139,3.8,true);else{for(const x of[6,17]){el(x,-139,5,4.4,'#e9f7ff');el(x+1.2,-139,1.7,2.2,INK)}limb(2.2,q('#bd4c1f'),1,-146,5,-148,10,-146.5);limb(2.2,q('#bd4c1f'),14,-146.5,18,-148,21.5,-146)}specs(6,17,-139,5);
 el(3,-131,3.4,2.2,'#f5a58a');if(o.dead)limb(2.2,'#7a2430',7,-126,17,-126);else{g.fillStyle='#7a2430';g.beginPath();g.arc(12,-129,o.open?7:5.6,0,Math.PI);g.fill();rr(6.4,-129.4,11.2,2.4,1,'#fff')}
 const up=o.st==='rainT',lo=o.st==='sheetT';if(up){limb(8.5,q('#37445f'),12,-106,27,-126,22,-152);el(22,-155,4.8,4.8,sk);at(24,-170,1,()=>{g.scale(f,1);paper(0,0,1,.08,Math.floor(T/3)%4)})}else if(lo){limb(8.5,q('#37445f'),12,-106,0,-84,-12,-74);at(-20,-70,1,()=>{g.scale(f,1);paper(0,0,1,.1,Math.floor(T/3)%4)})}else{limb(8.5,q('#37445f'),12,-106,23,-86,19,-64);el(19,-62,4.8,4.8,sk)}
 g.scale(f,1);0}
const LKS=[['#f3c3a0','#d99f7c','#6b4322',0,0,0],['#e8b48c','#c98d66','#1d1716',1,0,1],['#fbd3b6','#e5a988','#c9a46a',2,1,0],['#8a5a3c','#6e4329','#151010',3,0,1],['#f3c19b','#da9d77','#8a8a8a',4,1,1],['#d9a27a','#b97f58','#7a3a1c',5,0,0]];
function role(k,f,o){const q=c=>o.hurt?'#fff':c,w=Math.sin(o.walk||0)*(o.dead?0:1),L=LKS[(o.lk|0)%6],sk=q(L[0]),sd=q(L[1]),ha=q(L[2]),hs=L[3],TRC=[['#c93c40','#2f5d8a','#e8e4dc'],['#3f6ea8','#6b5a3a','#d9a441'],['#e0a020','#3a5a2a','#3f6ea8'],['#7a3a8a','#2b2b2b','#2aa194'],['#2aa194','#5a4a8a','#c93c40'],['#d8653a','#33507a','#e9eef2']][(o.lk|0)%6],
 C={tl:['#8d939c','#737983','#2b2f3a'],gl:['#24252b','#16171b','#17181c'],amr:['#2f9a4a','#237a39','#2b3a2e'],tr:[TRC[0],TRC[0],TRC[1]]}[k],top=q(C[0]),tsd=q(C[1]),pa=q(C[2]);
 el(0,0,32,6,'#3a163844');g.scale(f,1);if(o.tell&&!calm)g.translate(Math.sin(T*55)*1.2,0);
 const ru=o.st==='rush';if(ru)g.rotate(.14);
 limb(11,pa,-5,-62,-7-w*9,-32,-6-w*13,-5);limb(11,q(k==='tr'?TRC[1]:C[2]),5,-62,8+w*9,-32,6+w*13,-5);rr(-14-w*13,-7,20,7,3.5,INK);rr(0+w*13,-7,20,7,3.5,INK);
 if(hs===1||hs===3){g.fillStyle=ha;g.beginPath();g.moveTo(-10,-150);g.quadraticCurveTo(-20,-122,-14,-100);g.lineTo(2,-104);g.lineTo(4,-150);g.fill()}
 limb(8.5,top,-12,-106,-21,-84,-17,-62);el(-17,-60,4.8,4.8,sd);
 rr(-15,-113,30,56,8,top);g.save();g.beginPath();g.roundRect(-15,-113,30,56,8);g.clip();rr(-17,-115,11,62,0,tsd);
 if(k==='tl'){poly('#fff',-1,-113,13,-113,6,-104);for(let i=0;i<4;i++)rr(-15,-72+i*3,32,1.2,0,q('#7a808a'));limb(1.6,'#3f6ea8',0,-112,3,-92);limb(1.6,'#3f6ea8',12,-112,8,-92);rr(1,-92,10,12,2,'#fff');rr(2,-91,8,3,1,'#3f6ea8')}
 else if(k==='gl'){rr(-1,-113,14,8,3,q('#111'));limb(1.2,'#3a3c46',6,-104,6,-60)}
 else if(k==='amr'){for(const y of[-96,-78])rr(-17,y,34,5,0,'#e9eef2');rr(-17,-95,34,1.4,0,'#c9d6ea');rr(6,-109,7,9,1,q('#1d6b31'))}
 else{rr(-17,-115,9,62,0,q(TRC[2]));rr(9,-115,9,62,0,q(TRC[2]));limb(1.4,INK,-8,-113,-8,-58);limb(1.4,INK,9,-113,9,-58)}
 g.restore();
 rr(0,-124,10,15,4,sd);rr(-9,-158,29,38,11,sk);g.save();g.beginPath();g.roundRect(-9,-158,29,38,11);g.clip();rr(-9,-158,7,40,0,sd);g.restore();el(-8,-138,3.4,5,sd);
 if(hs===0){poly(ha,-11,-146,-11,-162,-6,-167,19,-167,21,-160,20,-153,-4,-155,-6,-146)}
 else if(hs===1||hs===3){poly(ha,-12,-138,-11,-162,-5,-168,19,-168,22,-160,21,-151,4,-156,-6,-150,-8,-136);if(hs===3){el(-14,-150,6,5,ha);limb(5,ha,-16,-148,-24,-128,-20,-112)}}
 else if(hs===2){rr(-11,-150,6,14,3,ha);el(-1,-158,12,4,sk)}
 else if(hs===4){for(const[a,c]of[[-8,-158],[0,-163],[8,-165],[16,-161],[-10,-148],[20,-153]])el(a,c,7,6.5,ha)}
 else{poly(ha,-10,-148,-10,-160,-4,-165,18,-165,20,-158,-5,-158)}
 if(k==='amr'){el(5,-157,17,9,q('#2f9a4a'));rr(-14,-156,38,5,2,q('#237a39'));rr(1,-168,8,6,2,q('#3fb35a'))}
 if(L[4]){g.fillStyle=ha;g.beginPath();g.moveTo(-3,-133);g.quadraticCurveTo(-2,-116,10,-115);g.quadraticCurveTo(22,-117,21,-134);g.quadraticCurveTo(14,-124,10,-124);g.quadraticCurveTo(2,-124,-3,-133);g.fill()}
 if(o.dead)face(6,16,-139,3.8,true);else{for(const x of[6,17]){el(x,-139,5,4.4,'#fff');el(x+1.2,-139,1.7,2.2,INK)}limb(2.2,q(L[2]),1,-146,5,-148,10,-146.5);limb(2.2,q(L[2]),14,-146.5,18,-148,21.5,-146)}if(L[5])specs(6,17,-139,5);
 el(3,-131,3,2,sd);if(o.dead)limb(2.2,'#7a2430',7,-126,17,-126);else if(o.open){el(12,-127,4.6,3.6,'#5a1220');rr(8.4,-129.6,7.2,1.8,1,'#fff')}else limb(2.2,'#7a2430',8,-127,16,-126.5);
 const up=o.tell&&o.st!=='rushT',fw=ru||o.st==='rushT';
 if(fw){limb(8.5,top,12,-106,30,-104,42,-110);el(43,-111,4.8,4.8,sk)}
 else if(up){limb(8.5,top,12,-106,27,-126,22,-150);el(22,-153,4.8,4.8,sk);at(24,-168,1,()=>{g.scale(f,1);if(k==='tr'){rr(-13,-17,26,34,3,INK);rr(-11,-15,22,30,2,'#c93c40');txt('OK',0,-4,10,PAPER);txt('§',0,8,10,PAPER)}else if(k==='gl'){rr(-18,-12,36,24,3,INK);rr(-16,-10,32,18,2,'#2b3d55');limb(2,'#3fc46a',-12,4,-4,-2,3,1,12,-7)}else if(k==='amr'){rr(-14,-16,28,32,3,INK);rr(-12,-14,24,28,2,'#fff');for(let i=0;i<4;i++){rr(-8,-9+i*6,3,3,0,'#2f9a4a');rr(-3,-8.5+i*6,12,1.6,0,'#9aa3b5')}}else paper(0,0,1,.08,Math.floor(T/3)%4)})}
 else{limb(8.5,top,12,-106,23,-86,19,-64);el(19,-62,4.8,4.8,sk)}
 g.scale(f,1);if(ru)g.rotate(-.14);txt({tl:'TL',gl:'GL',amr:'AMR',tr:'TR'}[k],-f*1,-76,11,PAPER,INK)}
function rideBoard(k,x,y,a){at(x,y-4,1,()=>{if(k==='surf'){el(0,0,40,8,INK);el(0,-1,38,6,'#ff8a2f');rr(-30,-3,60,3,1.5,'#fff3d0');poly('#ffd83d',30,-3,40,-1,30,3);for(const q of[-16,16]){g.globalAlpha=.5;el(q-20,6,10,3,'#e9f7ff');g.globalAlpha=1}}else{rr(-30,-6,60,8,4,INK);rr(-28,-5,56,5,3,'#e5484d');rr(-18,-5,36,2,1,'#ffd83d');for(const q of[-19,19]){el(q,5,5.5,5.5,INK);el(q,5,3.6,3.6,'#eef4ff')}}},a)}
function hazard(u,q){const n=u.n||'',eyes=(dx,y)=>{const d=Math.sign(u.v||-1)*3;el(dx-5+d,y,4.6,5,PAPER);el(dx+5+d,y,4.6,5,PAPER);el(dx-5+d*1.4,y+1,2,2.6,INK);el(dx+5+d*1.4,y+1,2,2.6,INK)};
 if(u.fly){const r=15+Math.sin(T*5+u.x)*1.5;el(0,-18,r+2.5,r+2.5,INK);g.globalAlpha=.75;el(0,-18,r,r,n==='Porøsitet'?'#9fd0ff':'#cfe9ff');g.globalAlpha=1;el(-5,-25,4,3,'#fff');eyes(0,-17);return}
 if(n==='Indikation'){el(0,0,18,3,'#3a163844');g.fillStyle=INK;g.beginPath();g.moveTo(-18,0);g.lineTo(-10,-30-q);g.lineTo(-3,-12);g.lineTo(4,-40+q);g.lineTo(10,-14);g.lineTo(18,0);g.closePath();g.fill();g.fillStyle='#e5484d';g.beginPath();g.moveTo(-14,-2);g.lineTo(-10,-24-q);g.lineTo(-3,-8);g.lineTo(4,-33+q);g.lineTo(9,-10);g.lineTo(14,-2);g.closePath();g.fill();eyes(0,-9);return}
 if(n==='Delaminering'){el(0,0,20,3,'#3a163844');for(let i=0;i<3;i++){rr(-20+i*2,-10-i*9-(i===1?q:0),40-i*4,8,2,INK);rr(-18+i*2,-9-i*9-(i===1?q:0),36-i*4,6,2,['#d9c79a','#c9b583','#e8d9b0'][i])}limb(2.5,INK,-8,-14,-2,-20,4,-15,9,-22);eyes(0,-28);return}
 el(0,0,20,3,'#3a163844');g.fillStyle=INK;g.beginPath();g.moveTo(-22,0);for(let i=0;i<=8;i++){const x=-22+i*5.5;g.lineTo(x,(i%2?-18:-28)-q*(i%2))}g.lineTo(22,0);g.closePath();g.fill();g.fillStyle='#e8d9b0';g.beginPath();g.moveTo(-18,-1);for(let i=0;i<=7;i++){const x=-18+i*5.2;g.lineTo(x,(i%2?-15:-23)-q*(i%2))}g.lineTo(18,-1);g.closePath();g.fill();eyes(0,-12)}
const surf=(f,o)=>{g.save();g.scale(1.7,1.7);rideBoard('surf',0,0,0);ndt(0,-9,1,1,{qc:1,still:1});g.restore()},skate=(f,o)=>{g.save();g.scale(1.7,1.7);rideBoard('skate',0,0,0);ndt(0,-9,1,1,{qc:1,still:1});g.restore()};
const bald=(x,y,rx,ry,sk,sd,ha,f2=1)=>{el(x,y,rx,ry,sk);g.save();g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.clip();el(x-rx*.85,y+4,rx*.55,ry,sd);g.restore()};
function luther(f,o){const q=c=>o.hurt?'#fff':c,w=Math.sin(o.walk||0)*(o.dead?0:1),sk=q('#f3c19b'),sd=q('#da9d77'),ha=q('#5a3a26');el(0,0,34,6,'#3a163844');g.scale(f,1);if(o.tell&&!calm)g.translate(Math.sin(T*50)*1.2,0);
 limb(12,q('#1f1a24'),-6,-50,-8-w*9,-28,-7-w*13,-6);limb(12,q('#2d2734'),6,-50,9+w*9,-28,7+w*13,-6);rr(-17-w*13,-7,21,7,3.5,INK);rr(0+w*13,-7,21,7,3.5,INK);
 limb(10,q('#5f1230'),-16,-92,-25,-72,-19,-54);el(-19,-52,5,5,sd);rr(-20,-100,40,56,12,q('#8c1c3f'));g.save();g.beginPath();g.roundRect(-20,-100,40,56,12);g.clip();rr(-22,-102,14,62,0,q('#6d1430'));rr(-22,-62,46,6,0,q('#c9a24a'));g.restore();poly(q('#2a0f1a'),-6,-100,18,-100,8,-64);poly('#fff',-1,-100,14,-100,7,-78);poly(q('#1f1a24'),-1,-99,-1,-92,6.5,-95.5,14,-92,14,-99,6.5,-95.5);
 rr(0,-108,11,11,4,sd);bald(5,-120,15,17,sk,sd);el(-9,-118,3.6,5,sd);g.fillStyle=ha;g.beginPath();g.moveTo(-11,-116);g.bezierCurveTo(-15,-142,12,-146,20,-130);g.bezierCurveTo(8,-134,-2,-131,-6,-122);g.fill();
 face(8,17,-121,3.8,o.dead,false);limb(2.4,ha,4,-128,11,-129);limb(2.4,ha,15,-129,21,-127);el(20,-115,3.6,3,sd);el(6,-113,3.4,2,'#f28b7a');limb(2.6,ha,9,-110,14,-111,20,-109);if(o.open)el(14,-106,4,3.4,'#7a2430');
 const tw=o.st==='wineT',tc=o.st==='champT';if(tw){limb(10,q('#8c1c3f'),15,-92,28,-108,24,-128);el(24,-130,5,5,sk);bottle(25,-146,1,.2)}else if(tc){limb(10,q('#8c1c3f'),15,-92,4,-74,-10,-68);bottle(-18,-66,1,1.4,1)}else{limb(10,q('#8c1c3f'),15,-92,27,-78,31,-88);el(32,-90,4.6,4.6,sk);limb(1.6,'#e9f7ff',33,-93,33,-101);poly('#e9f7ffaa',27,-115,39,-115,35,-101,31,-101);poly('#a3224c',28.5,-109,37.5,-109,35,-101.5,31,-101.5)}
 g.scale(f,1);0}
function lasse(f,o){const q=c=>o.hurt?'#fff':c,sk=q('#eec3a4'),sd=q('#cf9c7c'),ha=q('#2b2226'),rd=o.st==='ride',bob=calm?0:Math.sin(T*(rd?30:3))*(rd?1:.8);el(0,0,40,6,'#3a163844');g.scale(f,1);if(!calm&&!o.dead)g.translate(Math.sin(T*(o.tell?55:38))*(o.tell?1.4:.6),0);if(rd)for(let i=0;i<3;i++)limb(3,'#ffffff99',-44-i*6,-20-i*20,-64-i*6,-20-i*20);
 for(const X of[-27,29]){el(X,-8,9,9,INK);el(X,-8,4.5,4.5,'#9aa3b5')}rr(-30,-13,56,6,3,q('#39d0b0'));limb(5,INK,26,-12,20,-66);limb(3,q('#39d0b0'),26,-12,20,-66);limb(4.5,INK,13,-68,27,-64);el(24,-58,3.4,3.4,o.tell||rd?'#fff3a0':'#b9a94a');
 g.translate(0,bob);rr(-17,-19,15,7,3,q('#d9d4dc'));rr(0,-19,15,7,3,q('#d9d4dc'));limb(10,q('#39435f'),-8,-44,-1,-32,-9,-18);limb(10,q('#4a5678'),-4,-44,9,-32,7,-18);
 g.fillStyle=q('#5b6478');g.beginPath();g.moveTo(-16,-40);g.bezierCurveTo(-36,-62,-24,-92,0,-86);g.bezierCurveTo(16,-82,14,-56,8,-40);g.fill();g.save();g.clip();el(-24,-58,14,32,q('#474f61'));el(2,-52,4,3,q('#8a7a55'));el(-6,-62,3,2.2,q('#8a7a55'));g.restore();el(-4,-82,11,7,q('#474f61'));
 limb(8,q('#5b6478'),0,-74,12,-58,19,-65);el(20,-66,4.4,4.4,sk);
 bald(14,-80,13,14,sk,sd);g.fillStyle=ha;g.beginPath();g.moveTo(0,-74);g.lineTo(-4,-84);g.lineTo(0,-86);g.lineTo(-2,-95);g.lineTo(5,-92);g.lineTo(6,-100);g.lineTo(12,-94);g.lineTo(18,-99);g.lineTo(20,-92);g.lineTo(27,-92);g.lineTo(25,-85);g.lineTo(18,-88);g.lineTo(12,-85);g.lineTo(6,-87);g.lineTo(4,-78);g.fill();
 face(16,24,-80,3.8,o.dead,false);if(!o.dead){limb(1.8,INK,12,-85,18,-89);limb(1.8,INK,21,-89,27,-86);const sw=calm?0:(T*1.4)%1;el(6,-86+sw*12,1.8,2.6,'#8fd3ff');el(30,-92+((sw+.5)%1)*12,1.6,2.4,'#8fd3ff')}for(const[a,b]of[[9,-71],[13,-69],[17,-68.5],[21,-69],[24,-71],[11,-74]])el(a,b,.9,.9,'#5a4a4a');
 if(o.open||!o.dead)el(20,-71,o.open?3.6:2.6,o.open?3.4:2.2,'#7a2430');else limb(2,'#7a2430',16,-70,20,-72,24,-70);if(!calm&&!rd)for(const i of[0,1]){const u=(T*.8+i*.5)%1;limb(1.2,'#b7c94f88',-22-i*5,-96-u*10,-19-i*5,-100-u*10,-23-i*5,-104-u*10)}
 g.scale(f,1);0}
function mbStar(x,y,r,c='#c9d0d8'){el(x,y,r+1.2,r+1.2,INK);el(x,y,r,r,c);g.strokeStyle='#3a414a';g.lineWidth=Math.max(1,r*.28);g.beginPath();for(let k=0;k<3;k++){const a=-Math.PI/2+k*2.094;g.moveTo(x,y);g.lineTo(x+Math.cos(a)*r*.9,y+Math.sin(a)*r*.9)}g.stroke();g.lineWidth=Math.max(.8,r*.18);g.beginPath();g.arc(x,y,r*.92,0,7);g.stroke()}
function carDraw(q,run){const W0=q('#f6f7f9'),SH=q('#dde2e8'),GL='rgba(30,44,66,.62)';
 const body=()=>{g.beginPath();g.moveTo(-64,-11);g.lineTo(-65,-25);g.quadraticCurveTo(-64,-31,-59,-33);g.lineTo(-53,-41);g.quadraticCurveTo(-50,-44,-45,-44);g.lineTo(5,-44);g.quadraticCurveTo(10,-44,14,-41);g.lineTo(26,-31);g.quadraticCurveTo(52,-30,60,-27);g.quadraticCurveTo(66,-25,66,-18);g.lineTo(65,-11);g.closePath()};
 body();g.fillStyle=INK;g.strokeStyle=INK;g.lineWidth=5;g.lineJoin='round';g.stroke();g.fill();body();g.fillStyle=W0;g.fill();
 g.save();body();g.clip();g.fillStyle=SH;g.fillRect(-70,-17,140,8);g.restore();limb(1.3,'#aab3bd',-63,-17,65,-17);
 limb(3,INK,-47,-46,2,-46);limb(1.6,'#c9d0d8',-47,-46,2,-46);for(const X of[-45,0])limb(1.8,INK,X,-46,X,-44);
 g.fillStyle=GL;g.beginPath();g.moveTo(-56,-34);g.lineTo(-51,-41);g.lineTo(-37,-41);g.lineTo(-37,-31);g.lineTo(-58,-31);g.closePath();g.fill();
 g.beginPath();g.moveTo(-34,-41);g.lineTo(-13,-41);g.lineTo(-13,-31);g.lineTo(-34,-31);g.closePath();g.fill();
 g.beginPath();g.moveTo(-10,-41);g.lineTo(5,-41);g.quadraticCurveTo(9,-41,12,-39);g.lineTo(22,-31);g.lineTo(-10,-31);g.closePath();g.fill();
 g.globalAlpha=.3;poly('#ffffff',-30,-40,-25,-40,-30,-32,-33,-32);poly('#ffffff',-4,-40,1,-40,-4,-32,-7,-32);g.globalAlpha=1;
 limb(1.3,'#c9d0d8',-58,-30.5,24,-30.5);
 g.strokeStyle='#b8c0c9';g.lineWidth=1.1;g.beginPath();g.moveTo(-36,-31);g.lineTo(-36,-13);g.moveTo(-11,-31);g.lineTo(-11,-13);g.moveTo(24,-31);g.lineTo(25,-14);g.stroke();rr(-31,-28,7,2,1,'#9aa3ad');rr(-6,-28,7,2,1,'#9aa3ad');
 rr(13,-36,6,4,2,INK);rr(14,-35,4,2.4,1.2,W0);
 g.fillStyle=INK;g.beginPath();g.moveTo(52,-29);g.lineTo(64,-25);g.lineTo(64,-22.5);g.lineTo(52,-25.5);g.closePath();g.fill();g.fillStyle='#eaf6ff';g.beginPath();g.moveTo(53,-28);g.lineTo(63,-24.6);g.lineTo(63,-23.4);g.lineTo(53,-26.4);g.closePath();g.fill();
 rr(62,-22,4.5,8,2,INK);rr(63,-21,2.6,6,1,'#2a2f35');
 rr(-66,-30,5,10,2,INK);rr(-65,-29,3,8,1,'#d8262f');
 limb(1.4,INK,58,-28.5,58,-31.5);mbStar(58,-34,2.8);mbStar(64.2,-18,1.8);
 for(const X of[-40,40]){g.fillStyle='#1d2228';g.beginPath();g.arc(X,-10,13,Math.PI,0);g.fill();el(X,-8.5,11,11,INK);el(X,-8.5,7.6,7.6,'#cfd6de');for(let i=0;i<5;i++){const a=(run&&!calm?T*20:0)+i*1.2566;limb(2,'#7f8892',X,-8.5,X+Math.cos(a)*6.8,-8.5+Math.sin(a)*6.8)}el(X,-8.5,2.2,2.2,'#3a414a')}}
function morten(f,o){const q=c=>o.hurt?'#fff':c,w=Math.sin(o.walk||0)*(o.dead?0:1),sk=q('#f2c39e'),sd=q('#d89f78'),inc=o.st==='car';el(0,0,inc?56:32,6,'#3a163844');g.scale(f,1);
 const head=(x,y)=>{el(x,y,14,15,INK);el(x,y,12.6,13.6,sk);el(x-12,y+1,3,4.4,sd);g.save();g.beginPath();g.ellipse(x,y-4,14,11,0,Math.PI,0);g.fillStyle=q('#1f7a8c');g.fill();g.restore();rr(x-14,y-6,28,4,2,q('#16606e'));rr(x+4,y-6,18,4,2,q('#16606e'));el(x,y-12,3.4,3.4,q('#ffe066'));limb(2.4,q('#4a2c1a'),x-13,y-4,x-13,y+4);
  if(o.dead)face(x+2,x+10,y+1,3.2,true);else{face(x+2,x+10,y+1,3,false,o.tell);g.strokeStyle=INK;g.lineWidth=1.8;g.beginPath();g.arc(x+7,y+7,4,.2,Math.PI-.2);g.stroke()}};
 if(inc){glimt(0,0,1.9,q,true);head(6,-108);limb(9,q('#2a6fdb'),-2,-96,-18,-86);limb(9,q('#2a6fdb'),12,-96,30,-104);el(31,-106,4.6,4.6,sk);for(let i=0;i<3;i++)limb(3,'#ffffffaa',-60-i*5,-14-i*12,-82-i*5,-14-i*12);g.scale(f,1);return}
 if(o.st==='carT')glimt(-44,0,1.05,q,false);
 limb(11,q('#2b3550'),-5,-50,-7-w*9,-28,-6-w*13,-6);limb(11,q('#3a4768'),5,-50,8+w*9,-28,6+w*13,-6);rr(-15-w*13,-7,20,7,3.5,q('#e5484d'));rr(0+w*13,-7,20,7,3.5,q('#e5484d'));
 rr(-25,-92,14,40,6,INK);rr(-23,-90,10,36,5,q('#ffb347'));
 limb(9,q('#2a6fdb'),-14,-88,-22,-68,-17,-52);el(-17,-50,4.8,4.8,sk);rr(-17,-95,34,54,11,INK);rr(-15,-93,30,50,10,q('#2a6fdb'));rr(-15,-80,30,5,0,q('#fff'));rr(-1,-93,2,50,0,INK);limb(3,q('#ffb347'),-12,-93,-10,-60);
 rr(0,-103,10,11,4,sd);head(5,-114);
 const c=o.st==='cashT';if(c){limb(9,q('#2a6fdb'),13,-88,26,-104,22,-124);el(22,-126,4.8,4.8,sk);capsule(24,-136,calm?0:Math.sin(T*8)*.3,1.1)}else{limb(9,q('#2a6fdb'),13,-88,24,-70,20,-54);el(20,-52,4.8,4.8,sk)}
 g.scale(f,1);0}
function jorgen(f,o){const q=c=>o.hurt?'#fff':c,w=Math.sin(o.walk||0)*(o.dead?0:1),sk=q('#f2c8ac'),sd=q('#d8a283'),gr=q('#d3d7de'),gd=q('#a6acb8');el(8,0,44,6,'#3a163844');g.scale(f,1);if(o.tell&&!calm)g.translate(Math.sin(T*45)*1,0);
 limb(10,q('#5a4a3a'),-12,-42,-13-w*6,-24,-14-w*8,-6);limb(10,q('#6f5c48'),-5,-42,-2+w*6,-24,-4+w*8,-6);rr(-23-w*8,-7,18,7,3.5,q('#8a4a3a'));rr(-12+w*8,-7,18,7,3.5,q('#8a4a3a'));
 g.save();g.translate(0,0);rr(-24,-82,34,46,13,q('#6f8a5a'));g.beginPath();g.roundRect(-24,-82,34,46,13);g.clip();rr(-26,-84,12,52,0,q('#58704a'));for(const y of[-70,-58,-46])el(4,y,1.7,1.7,q('#e8d9a0'));rr(-12,-52,9,8,1,q('#b5894e'));g.restore();
 rr(-9,-90,11,12,4,sd);bald(0,-96,14,15,sk,sd);el(-13,-94,3.6,5.4,sd);for(const[a,b,z]of[[-12,-103,6],[-7,-109,6.5],[1,-111,6],[8,-108,5],[-14,-97,4]])el(a,b,z,z*.85,gr);el(-8,-105,5,2.4,gd);
 face(4,12,-97,3.3,o.dead,false);if(!o.dead)specs(4,12.5,-97,4.4,'#7a6a4a');limb(3,gr,0,-104,7,-103);limb(3,gr,10,-103,15,-104);el(15,-92,3.6,3,sd);limb(4,gr,5,-88,9,-89,15,-87.5);if(o.open)el(10,-84.5,3.4,2.6,'#7a2430');for(const[a,b]of[[-3,-91],[-2,-88.5]])limb(1,sd,a,b,a+4,b+1);
 const th=o.st==='junkT';if(th){limb(8,q('#6f8a5a'),4,-74,16,-92,12,-112);el(12,-114,4.4,4.4,sk);junk(1,12,-128,.2)}else{limb(8,q('#6f8a5a'),4,-74,16,-60,25,-60);el(26,-60,4.4,4.4,sk)}
 for(const X of[20,46]){el(X,-6,6.5,6.5,INK);el(X,-6,3,3,'#c9ced8')}limb(4,INK,20,-8,26,-60);limb(4,INK,46,-8,34,-58,24,-61);limb(2,q('#c94f4f'),20,-8,26,-60);limb(2,q('#c94f4f'),46,-8,34,-58,24,-61);rr(20,-34,27,15,3,INK);rr(22,-32,23,11,2,q('#b5894e'));limb(2.2,'#c9ced8',27,-33,24,-46);el(36,-37,6,5,q('#5a8ab0'));junk(2,41,-44,.3);
 g.scale(f,1);0}
function jhh(f,o){const q=c=>o.hurt?'#fff':c,w=Math.sin(o.walk||0)*(o.dead?0:1),yl=o.st==='yellT',mad=yl||o.tell,sk=q(mad?'#f58a72':'#f7b99a'),sd=q(mad?'#d9654f':'#dc9375'),ha=q('#5b4636');el(0,0,42,6.5,'#3a163844');g.scale(f,1);if(o.sq)g.scale(1+o.sq*.1,1-o.sq*.12);if(o.tell&&!calm)g.translate(Math.sin(T*60)*1.8,0);
 limb(14,q('#23283a'),-9,-36,-11-w*8,-7);limb(14,q('#30374e'),9,-36,11+w*8,-7);rr(-23-w*8,-8,24,8,4,INK);rr(0+w*8,-8,24,8,4,INK);
 const up=o.st==='tagT'||o.st==='leap'||o.st==='enter';limb(11,q('#c9d6ea'),-25,-78,-36,up?-94:-62,up?-34:-27,up?-114:-48);el(up?-34:-27,up?-117:-46,6,6,sd);
 g.fillStyle=q('#eef4fc');g.beginPath();g.moveTo(-22,-92);g.bezierCurveTo(-40,-76,-40,-36,-24,-31);g.lineTo(26,-31);g.bezierCurveTo(44,-38,40,-78,22,-92);g.fill();g.save();g.clip();el(-34,-58,18,42,q('#c9d6ea'));rr(-44,-38,90,9,0,q('#23283a'));rr(5,-38,9,9,1,q('#c9a24a'));limb(1.2,'#aab9d0',20,-60,30,-52);limb(1.2,'#aab9d0',18,-50,29,-45);g.restore();poly(q('#c4161c'),4,-92,13,-92,11,-84,15,-56,9,-47,3,-56,6,-84);
 rr(-5,-99,18,11,5,sd);bald(4,-111,20,19,sk,sd);el(8,-95,13,5,sd);el(-14,-109,4.4,6,sd);limb(4,ha,-14,-118,-15,-110);for(let i=0;i<5;i++)limb(1.5,ha,-13+i*3,-122-i*1.6,-3+i*3,-131+(i%2)*1.5,7+i*2,-127+i*.5);
 if(o.dead)face(8,19,-112,4.4,true);else{el(8,-112,5,5.2,'#fff');el(19,-112,4.4,5,'#fff');el(9.8,-111,1.9,2.3,INK);el(20,-111,1.8,2.3,INK);limb(3.6,ha,1,-121,12,-115.5);limb(3.6,ha,16,-115.5,25,-120)}el(24,-105,4.4,3.8,sd);el(4,-103,4,2.4,'#e8604a88');
 if(o.open||mad){g.fillStyle='#5a1220';g.beginPath();g.ellipse(13,-97,8,yl?7:5,0,0,7);g.fill();rr(7,-102,12,3,1,'#fff');el(13,-93.5,4.5,2,'#f2545b')}else limb(2.8,'#7a2430',7,-96,13,-99,20,-96);
 if(mad&&!calm)for(const a of[-1,1]){const u=(T*2+(a>0?.5:0))%1;g.globalAlpha=1-u;el(4+a*(20+u*14),-124-u*14,4+u*5,4+u*4,'#fff');g.globalAlpha=1}if(mad){limb(2,'#c4161c',-6,-124,-2,-121,-6,-118);limb(2,'#c4161c',2,-125,-1,-121,3,-119)}
 if(up){limb(11,q('#eef4fc'),25,-78,38,-96,34,-116);el(34,-119,6,6,sk);if(o.st==='tagT')at(36,-132,1,()=>{g.scale(f,1);tag(0,0,1,.1)})}else if(yl){limb(11,q('#eef4fc'),25,-78,40,-82,52,-86);el(54,-86,6,6,sk);limb(4,sk,56,-87,66,-89)}else{limb(11,q('#eef4fc'),25,-78,40,-62,30,-48);el(29,-47,6,6,sk)}
 g.scale(f,1);0}
function moped(q,still){for(const X of[-26,28]){el(X,-10,10.5,10.5,INK);el(X,-10,6,6,'#c9ced8');for(let i=0;i<3;i++){const a=(calm||still?0:T*22)+i*2.1;limb(1.4,'#7a8398',X,-10,X+Math.cos(a)*5.6,-10+Math.sin(a)*5.6)}}
 limb(5,INK,28,-10,20,-38,13,-41);limb(2.4,'#c9ced8',28,-10,20,-38,13,-41);g.fillStyle=INK;g.beginPath();g.moveTo(-34,-22);g.lineTo(-30,-31);g.lineTo(-4,-30);g.lineTo(4,-18);g.lineTo(20,-32);g.lineTo(25,-20);g.lineTo(10,-8);g.lineTo(-16,-8);g.closePath();g.fill();g.fillStyle=q('#c93c40');g.beginPath();g.moveTo(-31,-23);g.lineTo(-5,-23);g.lineTo(3,-14.5);g.lineTo(19,-28);g.lineTo(22,-20);g.lineTo(8,-10.5);g.lineTo(-15,-10.5);g.closePath();g.fill();rr(-31,-31,28,6,3,'#23262f');limb(4,'#9aa3b5',-10,-7,-38,-9);el(25,-31,4.6,4.6,INK);el(26,-31,3.1,3.1,'#fff3a0')}
function pig(x,y,s){at(x,y,s,()=>{poly(INK,-13,-6,-12,-19,-2,-12);poly(INK,13,-6,12,-19,2,-12);poly('#f29ab0',-11,-8,-10.5,-15.5,-4,-11);poly('#f29ab0',11,-8,10.5,-15.5,4,-11);el(0,0,15,13,INK);el(0,0,13,11,'#f29ab0');el(0,3.5,6.6,5,INK);el(0,3.5,5.2,3.7,'#ffc4d2');el(-2,3.5,1,1.5,INK);el(2,3.5,1,1.5,INK);el(-5,-3.5,1.7,2,INK);el(5,-3.5,1.7,2,INK);limb(1.8,INK,-8,-7,-3,-5.5);limb(1.8,INK,8,-7,3,-5.5)})}
function kasper(f,o){const q=c=>o.hurt?'#fff':c,w=Math.sin(o.walk||0)*(o.dead?0:1),sk=q('#f3c3a0'),sd=q('#d99f7c'),ha=q('#8a5a30'),hd=q('#6b4322'),rd=o.st==='car';el(0,0,rd?52:34,6,'#3a163844');g.scale(f,1);if(o.tell&&!calm)g.translate(Math.sin(T*55)*1.6,0);
 if(rd){for(let i=0;i<3;i++)el(-48-i*13,-10-(i%2)*5,8-i*1.5,7-i*1.3,'#d8d2c8aa');g.translate(-4,-22);g.scale(.62,.62);limb(13,q('#33507a'),-4,-4,18,2,14,26);rr(6,22,22,9,4,INK)}
 else{if(o.st==='carT'){g.save();g.translate(-34,0);moped(q,1);g.restore()}limb(13,q('#2c456b'),-8,-42,-10-w*8,-24,-9-w*13,-7);limb(13,q('#33507a'),8,-42,10+w*8,-24,9+w*13,-7);rr(-22-w*13,-9,24,9,4,INK);rr(-1+w*13,-9,24,9,4,INK)}
 const O=rd?38:0;g.translate(0,O);if(rd)g.rotate(.12);
 const wv=calm?0:Math.sin(T*(rd?16:3))*(rd?4:1.5);g.fillStyle=hd;g.beginPath();g.moveTo(-13,-122);g.quadraticCurveTo(-24,-96,-22-wv-(rd?16:0),-60);g.quadraticCurveTo(-12,-54,-4,-62);g.lineTo(10,-116);g.fill();
 limb(10,sd,-18,-84,-27,-68,-21,-50);el(-21,-48,5.4,5.4,sd);limb(3,'#3f6ea8',-27,-72,-24,-64);
 rr(-20,-92,40,52,10,q('#e8e4dc'));g.save();g.beginPath();g.roundRect(-20,-92,40,52,10);g.clip();rr(-22,-94,20,56,0,q('#2b2320'));rr(9,-94,14,56,0,q('#3b302b'));limb(1.4,'#8a7a6a',-3,-92,-3,-40);limb(1.4,'#8a7a6a',9,-92,9,-40);g.restore();pig(-11,-58,.46);for(const y of[-70,-60,-50])el(12,y,1.3,1.3,'#c9ced8');rr(-20,-46,40,5,1,INK);rr(0,-47,9,7,1.5,'#c9a24a');
 rr(-3,-100,12,12,4,sd);bald(4,-112,14.5,16,sk,sd);g.fillStyle=ha;g.beginPath();g.moveTo(-13,-100);g.bezierCurveTo(-18,-136,12,-140,20,-121);g.bezierCurveTo(10,-127,0,-125,-4,-118);g.bezierCurveTo(-7,-108,-6,-92,-10-wv*.6,-76);g.quadraticCurveTo(-15,-84,-13,-100);g.fill();rr(-12,-122,32,5,1,q('#c93c40'));for(const a of[-6,1,8,15])el(a,-119.5,1.1,1.1,'#fff');
 face(7,17,-112,3.7,o.dead,true);el(19,-107,3.7,3.1,sd);
 g.fillStyle=ha;g.beginPath();g.moveTo(-7,-108);g.quadraticCurveTo(0,-103,8,-105);g.quadraticCurveTo(16,-104,20,-104);g.quadraticCurveTo(22,-86,12+wv,-62);g.quadraticCurveTo(2,-66,-4,-88);g.closePath();g.fill();limb(1.3,hd,2,-92,7+wv*.6,-72);limb(1.3,hd,12,-94,12+wv*.8,-72);if(o.open||o.st==='yellT'){el(13,-100,5.2,4.2,'#5a1220');rr(9.4,-103.4,7.4,2,1,'#fff')}else limb(2,'#7a2430',9,-100,17,-100);limb(3,hd,7,-104.5,13,-106,20,-104);
 const t=o.st==='beerT';if(rd){limb(10,sk,16,-84,30,-74,40,-76)}else if(t){limb(10,sk,18,-84,30,-102,26,-122);el(26,-124,5.4,5.4,sk);at(27,-140,1,()=>{g.scale(f,1);beer(0,0,1,.15*f)})}else{limb(10,sk,18,-84,30,-70,32,-82);el(32,-84,5.4,5.4,sk);at(34,-96,.9,()=>{g.scale(f,1);beer(0,0,1,0)});limb(3,'#3f6ea8',28,-74,31,-71)}
 if(rd){g.rotate(-.12);g.translate(0,-O);g.scale(1/.62,1/.62);g.translate(4,22);moped(q)}
 g.scale(f,1);0}
function bgKasper(c,gy){sky(gy,'#2a1d17','#5a3d2c');pit(gy,'#130d0a');reps(c,.12,50,x=>{rr(x,0,46,gy,0,'#4a3225');rr(x+46,0,4,gy,0,'#33221a')});rr(0,gy-50,vw,50,0,'#33221a');
 reps(c,.18,560,(x,n)=>{rr(x+20,gy-262,230,96,8,INK);rr(x+26,gy-256,218,84,6,'#1d1512');pig(x+66,gy-212,1.75);txt('MØGSVINENE',x+166,gy-226,21,'#ffb52e');txt('KNALLERTKLUB',x+166,gy-203,13,PAPER);txt('siden sidste fest',x+166,gy-186,11,'#c9b8a4');
  const on=calm||Math.sin(T*8+n)+Math.sin(T*21)>-1.5;txt('ØL',x+330,gy-214,50,on?'#6affc4':'#2f5a4a');rr(x+292,gy-182,78,4,2,on?'#6affc4':'#2f5a4a');
  el(x+460,gy-206,32,32,INK);for(const[q,v]of[[29,'#e9dfc0'],[22,'#23262f'],[15,'#e9dfc0'],[8,'#2fa866'],[3.5,'#e5484d']])el(x+460,gy-206,q,q,v);limb(2,SUN,x+468,gy-214,x+480,gy-224);limb(2,SUN,x+450,gy-198,x+440,gy-206)});
 reps(c,.4,560,(x,n)=>{rr(x+10,gy-84,190,12,3,'#8a5a34');rr(x+18,gy-72,174,72,2,'#5f3b22');for(let i=0;i<5;i++)rr(x+24+i*34,gy-66,28,60,2,'#6b4428');for(let i=0;i<5;i++)beer(x+40+i*22,gy-99,.95,i===3?.2:0);rr(x+160,gy-112,10,28,2,'#c9a24a');rr(x+154,gy-118,22,9,3,'#c9a24a');
  for(const[a,b]of[[230,0],[276,0],[253,-30]]){rr(x+a,gy+b-30,44,30,3,'#c93c40');rr(x+a+6,gy+b-24,32,9,2,'#e9dfc0');txt('ØL',x+a+22,gy+b-9,10,PAPER);for(const i of[8,18,28])rr(x+a+i,gy+b-36,6,7,1.5,'#8a4f1c')}
  at(x+412,gy,1.25,()=>moped(v=>v,1));rr(x+478,gy-86,40,86,6,'#3f6ea8');rr(x+478,gy-62,40,4,0,'#2c456b');rr(x+478,gy-30,40,4,0,'#2c456b');txt('OLIE',x+498,gy-46,12,PAPER)});
 reps(c,.5,330,x=>{limb(2,INK,x+90,0,x+90,gy-232);poly('#2fa866',x+58,gy-214,x+122,gy-214,x+104,gy-236,x+76,gy-236);g.globalAlpha=.13;poly('#fff3a0',x+58,gy-214,x+122,gy-214,x+190,gy,x-10,gy);g.globalAlpha=1})}
function ham(x,y,a){at(x,y,1,()=>{g.rotate(Math.PI/2);rr(-11,-14,22,28,3,INK);rr(-9.5,-12.5,19,25,2,q0('#b5763c'));rr(-7.5,-8,15,18,1,'#fff');rr(-4,-15,8,5,2,'#9aa3b5');for(const y of[-4,0,4])limb(1.2,'#c4161c',-5,y,-3.5,y+1.2,-1.5,y-1.2),limb(1,'#7a6a70',0,y,5,y);txt('NY QC',0,7.5,4.6,'#3f6ea8')},a)}
const q0=c=>c;
function bandit(f,o){const q=c=>o.hurt?'#fff':c,run=o.st==='run'||o.st==='leap'||o.st==='idle'&&o.run,w=run?Math.sin(o.run||0):0,sk=q('#eab896'),sd=q('#cf9474'),yl=o.st==='yell',st=o.st,sh=q('#8fb6de'),shd=q('#6f96c0'),jn=q('#3d5a8a'),jd=q('#2c4268'),ha=q('#c9c9c9'),had=q('#9a9a9a');el(0,0,34,6,'#3a163844');g.scale(f,1);if(/T$/.test(st)&&!calm)g.translate(Math.sin(T*55)*1.4,0);g.rotate(run?.2:.11);
 // ben: cowboybukser og lakskoe
 limb(13,jd,-7,-44,-9-w*12,-24,-8-w*17,-6);limb(13,jn,7,-44,9+w*12,-24,8+w*17,-6);limb(1.2,'#6f8fc0',9,-42,9.5+w*12,-25);rr(-21-w*17,-9,24,9,4,'#0c0c10');rr(-1+w*17,-9,24,9,4,'#0c0c10');rr(-17-w*17,-8,10,2,1,'#ffffffaa');rr(3+w*17,-8,10,2,1,'#ffffffaa');
 // bagerste arm med mappe
 const bc=yl||st==='swingT'?[-22,-118]:[-18,-46];limb(10,shd,-12,-86,-20,yl?-104:-66,bc[0],bc[1]+(yl?-2:-8));el(bc[0],bc[1]-6,5.2,5.2,sk);g.save();g.translate(bc[0]-4,bc[1]+(yl?-26:6));rr(-14,0,28,20,3,INK);rr(-12,2,24,16,2,q('#7a4a2a'));rr(-5,-4,10,5,2,INK);rr(-2,8,4,3,1,SUN);g.restore();
 // krop: kraftig, skjorte, mave, baelte
 rr(-20,-96,40,56,15,sh);g.save();g.beginPath();g.roundRect(-20,-96,40,56,15);g.clip();rr(-21,-98,11,60,0,shd);for(let x=-14;x<20;x+=7)rr(x,-96,1.4,56,0,'#ffffff30');g.restore();el(9,-60,17,15,sh);el(9,-60,17,15,'#ffffff10');
 for(const y of[-86,-76,-66,-56])el(10,y,1.6,1.6,'#e8eef6');poly(q('#e8f0fa'),0,-96,10,-96,4,-88);poly(q('#e8f0fa'),10,-96,20,-96,15,-88);
 rr(-19,-47,40,7,2,q('#5a3a22'));rr(6,-47,8,7,1,SUN);rr(8,-45,4,3,1,q('#5a3a22'));txt(_T('BANDITTEN'),f*1,-66,8,INK);
 // hoved: aeldre, graat haar, overskaeg
 rr(-3,-104,13,11,5,sd);el(4,-116,14.5,15.5,sk);g.save();g.beginPath();g.ellipse(4,-116,14.5,15.5,0,0,7);g.clip();el(-8,-110,7,17,sd);g.restore();el(-10,-114,3.4,4.8,sd);el(12,-104,6,3.6,'#0000000d');
 g.fillStyle=ha;g.beginPath();g.moveTo(-11,-110);g.bezierCurveTo(-15,-126,-6,-132,0,-131);g.lineTo(-2,-122);g.lineTo(-7,-112);g.fill();el(-8,-118,5,8,had);
 for(const y of[-126,-123])limb(1,'#c99a7c',4,y,14,y-1);
 for(const x of[6,15]){el(x,-115,3.2,3.4,'#fff');el(x+.9,-114.6,1.4,1.8,INK)}const ang=yl||/T$/.test(st)||st==='swing';limb(3,ha,0,ang?-121:-120.5,9,ang?-118:-121);limb(3,ha,12,ang?-118:-121,20,ang?-121:-120.5);el(18.5,-109,3,2.6,sd);
 g.fillStyle=ha;g.beginPath();g.moveTo(7,-104);g.quadraticCurveTo(13,-108,20,-104);g.quadraticCurveTo(14,-101,7,-104);g.fill();
 if(yl||ang){g.fillStyle='#5a1220';g.beginPath();g.ellipse(13,-99,yl?6.5:4.6,yl?5.6:3.4,0,0,7);g.fill();rr(8.5,-102,9,2,1,'#fff')}else{limb(1.8,'#7a2430',9,-99.5,16,-100)}
 // forreste arm med hammer
 const sw=st==='swing',up=st==='swingT'||yl;limb(10,sh,12,-86,up?25:sw?37:23,up?-104:sw?-74:-66,up?21:sw?45:29,up?-124:sw?-62:-56);el(up?21:sw?46:30,up?-127:sw?-61:-55,5.4,5.4,sk);ham(up?21:sw?51:33,up?-138:sw?-50:-64,up?-1.7:sw?.2:-.6);g.scale(f,1)}
function bgBandit(c,gy){sky(gy,'#0b0d1a','#22233a','#3b2c45');pit(gy,'#08090f');el(vw*.78,gy-236,26,26,'#f3efd8');el(vw*.78-8,gy-241,6,5,'#d8d2b8');
 reps(c,.1,260,(x,n)=>{const h=170+R(n)*100;rr(x,gy-h,232,h,0,'#141626');for(let k=0;k<7;k++)for(let i=0;i<5;i++)if(R(n*17+k*5+i)>.62)rr(x+16+i*42,gy-h+16+k*30,18,14,1,'#f2c94c66')});
 reps(c,.3,90,(x,n)=>{rr(x,gy-196,90,196,0,'#3a2230');for(let y=gy-194,k=0;y<gy;y+=14,k++)for(let i=-1;i<3;i++)rr(x+(k%2?0:15)+i*30,y,28,12,1,'#4a2a38')});rr(0,gy-200,vw,6,0,'#24141e');
 reps(c,.3,640,(x,n)=>{g.save();g.translate(x+190,gy-140);g.rotate(-.05);txt('FRESH MEAT!',0,0,34,'#e0202a');for(const[a,h]of[[-80,18],[-30,30],[25,14],[70,24]]){rr(a,14,3,h,1.5,'#e0202a');el(a+1.5,14+h,2.4,3,'#e0202a')}g.restore();
  rr(x+400,gy-192,176,40,4,INK);rr(x+404,gy-188,168,32,3,'#2fa866');txt('VELKOMMEN, NYE QC’ERE!',x+488,gy-171,13.5,PAPER);rr(x+470,gy-148,132,92,4,INK);rr(x+474,gy-144,124,84,3,'#f4efe0');txt('REGLER FOR NYE QC’ERE',x+536,gy-132,10.5,'#b0342f');rr(x+484,gy-124,104,1.5,0,'#b0342f');txt('1. Mød til tiden',x+536,gy-112,11,INK);txt('2. Ryd op efter dig',x+536,gy-96,11,INK);txt('3. Ingen undskyldninger',x+536,gy-80,11,INK);for(const q of[480,592])el(x+q,gy-140,2.4,2.4,'#c4161c');for(let i=0;i<4;i++){limb(2,'#0c0d16',x+20+i*0,gy-196+i*44,x+120,gy-196+i*44);limb(2,'#0c0d16',x+20,gy-196+i*44,x+70,gy-174+i*44)}});
 reps(c,.45,520,(x,n)=>{rr(x+40,gy-56,110,56,4,'#2f6b3f');rr(x+34,gy-64,122,12,3,'#24553a');rr(x+50,gy-46,90,4,1,'#24553a');txt('AFFALD',x+95,gy-28,11,'#9fd6a8');for(const a of[52,138])el(x+a,gy-2,7,7,INK);el(x+184,gy-16,20,16,'#1b1d24');el(x+206,gy-11,14,11,'#23262f');limb(3,'#3a3f4c',x+184,gy-31,x+188,gy-36);
  limb(5,'#0c0d16',x+330,gy,x+330,gy-170,x+352,gy-182);poly('#0c0d16',x+342,gy-190,x+372,gy-184,x+364,gy-172,x+346,gy-176);if(calm||Math.sin(T*7+n)>-.7){el(x+356,gy-176,6,3,'#ffe08a');g.globalAlpha=.15;poly('#ffe08a',x+348,gy-176,x+366,gy-172,x+430,gy,x+290,gy);g.globalAlpha=1}rr(x+420,gy-34,40,34,2,'#5a3a24');rr(x+444,gy-58,30,24,2,'#6b4428')})}
function fmDraw(){const t=S.fmT,u=1.6-t,k=Math.min(1,u*6),a=Math.min(1,t*2.5);g.globalAlpha=.32*a*(.6+.4*Math.sin(T*30));g.fillStyle='#c4161c';g.fillRect(0,0,cssW,cssH);g.globalAlpha=a;const z=Math.min(cssW/7,92)*(.55+.45*k);g.save();g.translate(cssW/2+(calm?0:rnd(-5,5)*a),cssH*.4+(calm?0:rnd(-5,5)*a));g.rotate(-.07);txt('FRESH MEAT!',0,0,z,'#ff3b30',INK);g.restore();g.globalAlpha=1}
const tl=(f,o)=>role('tl',f,o),gl=(f,o)=>role('gl',f,o),amr=(f,o)=>role('amr',f,o),tr=(f,o)=>role('tr',f,o);
const FIG={surf,skate,tl,gl,amr,tr,tang,bo,jul,jari,palle,piet,luther,lasse,morten,jorgen,jhh,kasper,bandit};
// ===== ID Buzz: endless top-down bane =====
const BZR=[[10,'B10',10],[20,'B20',15],[30,'B30',20],[40,'B40',30],[50,'B50',50]];
const bzRng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const BZD=[[1,0],[0,1],[-1,0],[0,-1]];
function bzDiff(l){const k=Math.min(l,50);return{gs:.66+.0061*(k-1),ng:k<5?2:k<15?3:k<40?4:5,fr:Math.max(1.3,7-.117*(k-1)),sc:Math.max(.6,7-.13*k),wob:Math.max(.05,.35-.01*k),rel:Math.max(.5,2.4-.04*k),ph:Math.min(14,2+Math.floor(k/4)),extra:Math.max(2,10-Math.floor(k/6))}}
function bzMaze(l){const R=bzRng(l*7919+1337),NX=8,NY=4,C=NX*3,RW=NY*3,G=[];for(let y=0;y<RW;y++)G.push(Array(C).fill(1));
 const N=i=>1+3*i,E=new Set(),key=(a,b)=>a<b?a+'-'+b:b+'-'+a,id=(i,j)=>j*NX+i,nb=(i,j)=>[[i+1,j],[i-1,j],[i,j+1],[i,j-1]].filter(([a,b])=>a>=0&&b>=0&&a<NX&&b<NY);
 const seen=new Set([0]),st=[[0,0]];while(st.length){const[i,j]=st[st.length-1],o=nb(i,j).filter(([a,b])=>!seen.has(id(a,b)));if(!o.length){st.pop();continue}const[a,b]=o[Math.floor(R()*o.length)];E.add(key(id(i,j),id(a,b)));seen.add(id(a,b));st.push([a,b])}
 const deg=(i,j)=>nb(i,j).filter(([a,b])=>E.has(key(id(i,j),id(a,b)))).length;
 for(let j=0;j<NY;j++)for(let i=0;i<NX;i++)while(deg(i,j)<2){const o=nb(i,j).filter(([a,b])=>!E.has(key(id(i,j),id(a,b))));if(!o.length)break;const[a,b]=o[Math.floor(R()*o.length)];E.add(key(id(i,j),id(a,b)))}
 const dz=bzDiff(l);for(let n=0;n<dz.extra;n++){const i=Math.floor(R()*NX),j=Math.floor(R()*NY),o=nb(i,j);const[a,b]=o[Math.floor(R()*o.length)];E.add(key(id(i,j),id(a,b)))}
 for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){G[N(j)][N(i)]=0;if(i<NX-1&&E.has(key(id(i,j),id(i+1,j)))){G[N(j)][N(i)+1]=0;G[N(j)][N(i)+2]=0}if(j<NY-1&&E.has(key(id(i,j),id(i,j+1)))){G[N(j)+1][N(i)]=0;G[N(j)+2][N(i)]=0}}
 // bygninger: sammenhængende blokke
 const comp=[],cid=G.map(r=>r.map(()=>-1));for(let y=1;y<RW-1;y++)for(let x=1;x<C-1;x++)if(G[y][x]&&cid[y][x]<0){const t=[],q=[[x,y]];cid[y][x]=comp.length;while(q.length){const[a,b]=q.pop();t.push([a,b]);for(const[dx,dy]of BZD){const u=a+dx,v=b+dy;if(u>0&&v>0&&u<C-1&&v<RW-1&&G[v][u]&&cid[v][u]<0){cid[v][u]=comp.length;q.push([u,v])}}}comp.push(t)}
 const HAL=['HAL 1','HAL 2','HAL 3','HAL 4','HAL 5','HAL 6'],MID=['KANTINE','LAGER','VÆRKSTED','KONTOR','MALERI','FORM-HAL','NDT-HAL'];let hn=Math.floor(R()*3),mn=Math.floor(R()*MID.length);
 const B=comp.map(t=>{const n=t.length,x0=Math.min(...t.map(a=>a[0])),y0=Math.min(...t.map(a=>a[1])),x1=Math.max(...t.map(a=>a[0])),y1=Math.max(...t.map(a=>a[1]));let k,lab='';
  if(n>=9){k='hal';lab=HAL[hn++%HAL.length]}else if(n>=6){k='mid';lab=MID[mn++%MID.length]}else{const r=R();k=r<.5?'cont':r<.78?'grass':'mid';if(k==='mid')lab=['VAGT','LAGER','KAFFE','KONTOR'][Math.floor(R()*4)]}
  return{t,k,lab,x0,y0,x1,y1,c:Math.floor(R()*4),v:R()}});
 const road=[];for(let y=0;y<RW;y++)for(let x=0;x<C;x++)if(!G[y][x])road.push([x,y]);
 const start=[N(Math.floor(NX/2)),N(NY-1)],gsp=[[N(0),N(0)],[N(NX-1),N(0)],[N(Math.floor(NX/2)-1),N(0)],[N(Math.floor(NX/2)+1),N(0)],[N(0),N(1)]];
 const cof=[[N(0),N(0)],[N(NX-1),N(0)],[N(0),N(NY-1)],[N(NX-1),N(NY-1)]];
 const isN=(x,y)=>(x-1)%3===0&&(y-1)%3===0,ph=[];let tries=0;while(ph.length<dz.ph&&tries++<500){const[x,y]=road[Math.floor(R()*road.length)];if(isN(x,y)||Math.abs(x-start[0])+Math.abs(y-start[1])<4||ph.some(p=>Math.abs(p[0]-x)+Math.abs(p[1]-y)<3))continue;ph.push([x,y])}
 const pel=new Set();for(const[x,y]of road){if(x===start[0]&&y===start[1])continue;if(ph.some(p=>p[0]===x&&p[1]===y))continue;if(cof.some(p=>p[0]===x&&p[1]===y))continue;pel.add(x+','+y)}
 return{C,RW,G,B,start,gsp,cof:cof.map(p=>p.slice()),ph,pel,tot:pel.size}}
const bzOpen=(M,x,y)=>y>=0&&x>=0&&y<M.RW&&x<M.C&&!M.G[y][x];
function bzStart(){const z=SHOP.bz;S={mode:'buzz',bz:{l:1,lives:3,score:0,best:z.b}};bzLevel(1);hide();document.body.classList.add('buzz');snd(400,800,.2,'triangle',.06)}
function bzLevel(l){const b=S.bz,M=bzMaze(l),dz=bzDiff(l);b.l=l;b.M=M;b.dz=dz;b.cl=0;b.msg='';b.msgT=0;b.fr=0;b.chain=0;b.slow=0;b.t=0;bzReset();b.ready=1.6}
function bzReset(){const b=S.bz,M=b.M,dz=b.dz;b.p={x:M.start[0],y:M.start[1],u:0,d:-1,w:-1,a:-Math.PI/2};b.ready=1.2;
 b.g=[];for(let i=0;i<dz.ng;i++){const s=M.gsp[i%M.gsp.length];b.g.push({x:s[0],y:s[1],u:0,d:-1,sx:s[0],sy:s[1],k:i,wait:.4+i*dz.rel,dead:0,a:0})}b.mt=0}
function bzStep(d){const b=S.bz;if(!b)return;b.t+=d;b.msgT=Math.max(0,b.msgT-d);
 if(b.over)return;if(b.cl>0){b.cl-=d;if(b.cl<=0)bzNext();return}
 if(b.ready>0){b.ready-=d;return}if(b.hit>0){b.hit-=d;if(b.hit<=0){if(b.lives<=0)return bzOver();bzReset()}return}
 const M=b.M,dz=b.dz,p=b.p;b.slow=Math.max(0,b.slow-d);b.fr=Math.max(0,b.fr-d);b.mt+=d;
 bzMove(p,5.1*(b.slow>0?.5:1)*d,M,e=>bzChooseP(e,M),true);
 const dirAng=[0,Math.PI/2,Math.PI,-Math.PI/2];if(p.d>=0){let da=dirAng[p.d]-p.a;while(da>Math.PI)da-=2*Math.PI;while(da<-Math.PI)da+=2*Math.PI;p.a+=da*Math.min(1,d*16)}
 const cyc=dz.sc+20,chase=(b.mt%cyc)>dz.sc;
 for(const q of b.g){if(q.dead>0){q.dead-=d;if(q.dead<=0){q.x=q.sx;q.y=q.sy;q.u=0;q.d=-1;q.wait=.6}continue}if(q.wait>0){q.wait-=d;continue}
  const sp=5.1*dz.gs*(b.fr>0?.55:1);bzMove(q,sp*d,M,e=>bzChooseG(e,M,b,chase),false);
  const qx=q.d>=0?q.x+BZD[q.d][0]*q.u:q.x,qy=q.d>=0?q.y+BZD[q.d][1]*q.u:q.y,px=p.d>=0?p.x+BZD[p.d][0]*p.u:p.x,py=p.d>=0?p.y+BZD[p.d][1]*p.u:p.y;
  if(Math.hypot(qx-px,qy-py)<.62){if(b.fr>0){q.dead=2.5;b.chain++;achStat('guard');const v=200*Math.pow(2,Math.min(3,b.chain-1));b.score+=v;bzMsg('Vagt snydt! +'+v);snd(300,1200,.2,'square',.06)}else{b.lives--;b.hit=1.4;bzMsg(b.lives>0?'Fanget af vagten!':'Game over');snd(500,90,.6,'sawtooth',.08);return}}}}
function bzMsg(s){const b=S.bz;b.msg=s;b.msgT=1.6}
function bzMove(e,dist,M,choose,isP){let n=0;while(dist>1e-6&&n++<8){if(e.u===0){const nd=choose(e);if(nd<0){e.d=-1;return}e.d=nd;if(isP)bzArrive(e)}
  if(isP&&e.w>=0&&e.d>=0&&e.w===(e.d+2)%4&&e.u>0){e.x+=BZD[e.d][0];e.y+=BZD[e.d][1];e.d=e.w;e.u=1-e.u}
  const r=1-e.u;if(dist<r){e.u+=dist;return}dist-=r;e.x+=BZD[e.d][0];e.y+=BZD[e.d][1];e.u=0;if(isP)bzArrive(e)}}
function bzChooseP(e,M){if(e.w>=0&&bzOpen(M,e.x+BZD[e.w][0],e.y+BZD[e.w][1]))return e.w;if(e.d>=0&&bzOpen(M,e.x+BZD[e.d][0],e.y+BZD[e.d][1]))return e.d;return-1}
function bzChooseG(e,M,b,chase){const o=[0,1,2,3].filter(k=>bzOpen(M,e.x+BZD[k][0],e.y+BZD[k][1]));let c=o.filter(k=>e.d<0||k!==(e.d+2)%4);if(!c.length)c=o;if(!c.length)return-1;
 if(b.fr>0||Math.random()<b.dz.wob&&c.length>1)return c[Math.floor(Math.random()*c.length)];
 const p=b.p,pd=p.d>=0?p.d:3;let tx=p.x,ty=p.y;
 if(!chase){const cs=[[M.C,-2],[-2,-2],[M.C,M.RW+2],[-2,M.RW+2],[M.C/2,-3]][e.k];tx=cs[0];ty=cs[1]}
 else if(e.k===1){tx+=BZD[pd][0]*4;ty+=BZD[pd][1]*4}else if(e.k===2){const a=b.g[0];tx=2*(p.x+BZD[pd][0]*2)-a.x;ty=2*(p.y+BZD[pd][1]*2)-a.y}else if(e.k===3&&Math.hypot(e.x-p.x,e.y-p.y)<6){tx=0;ty=M.RW}else if(e.k===4){tx+=BZD[pd][0]*2;ty+=BZD[pd][1]*2}
 let best=c[0],bd=1e9;for(const k of c){const dd=Math.hypot(e.x+BZD[k][0]-tx,e.y+BZD[k][1]-ty);if(dd<bd){bd=dd;best=k}}return best}
function bzArrive(e){const b=S.bz,M=b.M,k=e.x+','+e.y;if(M.pel.delete(k)){b.score+=10;if(M.pel.size%6===0)snd(880,990,.04,'square',.025)}
 const ci=M.cof.findIndex(c=>c[0]===e.x&&c[1]===e.y);if(ci>=0){M.cof.splice(ci,1);b.fr=b.dz.fr;b.chain=0;b.score+=50;bzMsg('Kaffe! Vagterne er på pause');snd(500,1000,.25,'triangle',.07)}
 if(M.ph.some(q=>q[0]===e.x&&q[1]===e.y)&&!(b.slow>2.6)){b.slow=3;bzMsg('Hul i vejen! Langsom i 3 sek.');achStat('hole');snd(120,60,.25,'square',.06);S.shake=.3}
 if(!M.pel.size&&!M.cof.length&&!b.cl){b.cl=1.8;b.score+=500+b.l*50;snd(600,1400,.5,'triangle',.08)}}
function bzNext(){const b=S.bz,z=SHOP.bz,l=b.l;let got='';if(l>z.b){z.b=l}achStat('bzlv');achCheck('bzbest');if(l>=50)achGet('fos_bz50');if(l%10===0&&!z.r.includes(l)){z.r.push(l);const r=BZR.find(x=>x[0]===l),te=r?r[2]:20;SHOP.bank+=te;got='+'+te+' TE';if(r){const n=givePrize(r[1]);if(n)got+=' og '+n}snd(500,1500,.6,'triangle',.09)}
 if(l%10===0&&b.lives<5)b.lives++;saveShop();bzLevel(l+1);if(got){b.msg='Level '+l+' klaret! '+got;b.msgT=4;b.ready=3}}
function bzOver(){const b=S.bz,z=SHOP.bz;b.over=1;const lv=b.l-1;if(b.score>z.s)z.s=b.score;saveShop();document.body.classList.remove('buzz');
 show('Fanget!','Du klarede '+lv+' level'+(lv===1?'':'s')+' og fik '+b.score+' point. Bedste: level '+z.b+', '+z.s+' point.',[btn('Kør igen',()=>bzStart()),btn('ID Buzz-menu',bzMenu,1),btn('Menu',menu,1)],null,'bzover')}
function bzMenu(){const z=SHOP.bz,w=mk('div','cards wide');for(const[l,k,te]of BZR){const pz=prize(k),on=z.r.includes(l),e=mk('div','card'+(on?' sel':' lock'));e.append(mk('em','',l),mk('strong','',pz?pz.n:''),mk('span','',(pz?CAT[pz.k][0]:'')+' + '+te+' TE'),mk('span',on?'nt':'tb',on?'Vundet!':'Klar level '+l));w.append(e)}
 show('ID Buzz: Endless','Kør rundt på pladsen i en ID Buzz, saml alle fejlkoder op, og undgå vagterne. Kaffe giver vagterne pause, så du kan snyde dem. Huller i vejen gør dig langsom i 3 sekunder. Det bliver sværere for hvert level. Bedste: level '+z.b+' · '+z.s+' point.',[btn('Start',()=>{wake();bzStart()}),btn('Menu',menu,1)],w,'menu')}
function bzPause(){const b=S.bz;if(!b||b.over)return;if(S.mode==='bzpause'){S.mode='buzz';hide();document.body.classList.add('buzz');return}document.body.classList.remove('buzz');show('Pause','ID Buzz, level '+b.l+'. '+b.score+' point.',[btn('Fortsæt',()=>{S.mode='buzz';hide();document.body.classList.add('buzz')}),btn('Afslut',()=>{b.lives=0;bzOver()},1)],null,'bzpause')}
addEventListener('keydown',e=>{if(S.mode!=='buzz'||!S.bz)return;const k={r:0,d:1,l:2,j:3}[KM[e.code]];if(k==null)return;e.preventDefault();S.bz.p.w=k},true);
{let sx=0,sy=0,dn=0;addEventListener('pointerdown',e=>{if(S.mode!=='buzz'||e.target.closest('button'))return;dn=1;sx=e.clientX;sy=e.clientY},true);
 addEventListener('pointermove',e=>{if(!dn||S.mode!=='buzz')return;const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.hypot(dx,dy)>16){S.bz.p.w=Math.abs(dx)>Math.abs(dy)?(dx>0?0:2):(dy>0?1:3);sx=e.clientX;sy=e.clientY}},true);
 for(const n of['pointerup','pointercancel'])addEventListener(n,()=>{dn=0},true)}
function bzVan(x,y,s,a,slow){g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);el(1,3,22,13,'#0005');rr(-21,-13,42,26,9,INK);rr(-19,-11,38,22,8,'#f7f8f6');rr(-15,-8,24,16,5,'#e6eaec');rr(9,-10,9,20,4,'#1f2a35');rr(-19,-11,4,22,3,'#c9cfd2');rr(-12,-1,18,2,1,'#2fb8a6');el(18,-8,2.6,2.2,'#fff6a0');el(18,8,2.6,2.2,'#fff6a0');rr(-6,-12.5,9,2,1,INK);rr(-6,10.5,9,2,1,INK);g.restore();
 if(slow){g.globalAlpha=.5;for(let i=0;i<3;i++){const u=(T*2+i/3)%1;el(x-Math.cos(a)*(14+u*18)+Math.sin(T*7+i)*3,y-Math.sin(a)*(14+u*18),(3+u*6)*s,(3+u*6)*s,'#8a8f99')}g.globalAlpha=1}}
function bzGuard(x,y,s,a,q,fr){g.save();g.translate(x,y);g.scale(s,s);
 if(!fr){g.save();g.rotate(a);g.globalAlpha=.18;g.fillStyle='#fff3a0';g.beginPath();g.moveTo(8,0);g.lineTo(46,-15);g.lineTo(46,15);g.closePath();g.fill();g.globalAlpha=1;g.restore()}
 const blink=fr>0&&fr<1.5&&Math.floor(T*8)%2,vest=fr>0?(blink?'#fff':'#4a6cf0'):['#ff7a2f','#ffd23d','#3fd07a','#ff5fa8','#38c7ff'][q.k%5];
 el(0,2,13,11,'#0004');el(0,0,13,11,INK);el(0,0,11,9.5,vest);rr(-9,-1.5,18,3,1,fr>0?'#c8d4ff':'#eef4ff');g.rotate(a);el(1,0,7,7,INK);el(1,0,5.6,5.6,fr>0?'#c7b3a0':'#f0c4a0');rr(-1,-6,6,12,3,'#1d2840');rr(4,-4,4,8,2,'#1d2840');g.restore();
 if(fr>0)txt('?!',x,y-15*s,12*s,'#fff',INK)}
function bzDraw(){const b=S.bz,dpr=cv.width/cssW;g.setTransform(dpr,0,0,dpr,0,0);g.fillStyle='#1d2b22';g.fillRect(0,0,cssW,cssH);if(!b)return;
 const M=b.M,top=44,ts=Math.min((cssW-12)/M.C,(cssH-top-6)/M.RW),ox=(cssW-M.C*ts)/2,oy=top+(cssH-top-M.RW*ts)/2,k=calm?0:(S.shake||0)*10;S.shake=Math.max(0,(S.shake||0)-.016);
 g.save();g.translate(ox+rnd(-k,k),oy+rnd(-k,k));const X=x=>(x+.5)*ts,Y=y=>(y+.5)*ts;
 rr(-4,-4,M.C*ts+8,M.RW*ts+8,8,'#2c6b3f');rr(0,0,M.C*ts,M.RW*ts,4,'#474c55');
 for(let y=0;y<M.RW;y++)for(let x=0;x<M.C;x++)if(!M.G[y][x]){if(M.G[y][x-1]===0&&M.G[y][x+1]===0&&(M.G[y-1]?.[x]??1)&&(M.G[y+1]?.[x]??1))rr(x*ts+ts*.3,y*ts+ts*.47,ts*.4,ts*.06,1,'#c9c27a88');else if(M.G[y-1]?.[x]===0&&M.G[y+1]?.[x]===0&&M.G[y][x-1]&&M.G[y][x+1])rr(x*ts+ts*.47,y*ts+ts*.3,ts*.06,ts*.4,1,'#c9c27a88')}
 for(let y=0;y<M.RW;y++)for(let x=0;x<M.C;x++)if(M.G[y][x]&&(x===0||y===0||x===M.C-1||y===M.RW-1)){rr(x*ts,y*ts,ts,ts,0,'#2f7a46');for(let i=1;i<4;i++)el(x*ts+ts*i/4,y*ts+ts*(.3+.4*((x+y+i)%2)),ts*.13,ts*.13,'#3d9a5a')}
 const CC=['#d9483b','#3f7fd6','#2f9f5a','#e89a2c'],ROOF={hal:['#9aa7b8','#7e8b9c'],mid:['#c9b79c','#a99678']};
 for(const B of M.B){if(B.k==='grass'){for(const[x,y]of B.t)rr(x*ts,y*ts,ts,ts,0,'#3f8a4f');for(const[x,y]of B.t){el(X(x),Y(y)+ts*.05,ts*.36,ts*.33,'#2a6b3a');el(X(x)-ts*.06,Y(y)-ts*.06,ts*.28,ts*.26,'#4fae62')}continue}
  if(B.k==='cont'){for(const[x,y]of B.t){const c=CC[(x*3+y+B.c)%4];rr(x*ts+2,y*ts+2,ts-4,ts-4,2,INK);rr(x*ts+3.5,y*ts+3.5,ts-7,ts-7,1.5,c);for(let i=1;i<5;i++)rr(x*ts+3.5+(ts-7)*i/5,y*ts+4,1.2,ts-8,0,'#0003')}continue}
  const[r1,r2]=ROOF[B.k];for(const[x,y]of B.t)rr(x*ts-.5,y*ts-.5,ts+1,ts+1,0,r1);for(const[x,y]of B.t){rr(x*ts+ts*.2,y*ts+ts*.2,ts*.18,ts*.18,2,r2);if(B.k==='hal')rr(x*ts,y*ts+ts*.62,ts,ts*.07,0,r2)}
  g.strokeStyle=INK;g.lineWidth=2;for(const[x,y]of B.t){g.beginPath();if(!M.G[y-1]?.[x]){g.moveTo(x*ts,y*ts);g.lineTo(x*ts+ts,y*ts)}if(!M.G[y+1]?.[x]){g.moveTo(x*ts,y*ts+ts);g.lineTo(x*ts+ts,y*ts+ts)}if(!M.G[y][x-1]){g.moveTo(x*ts,y*ts);g.lineTo(x*ts,y*ts+ts)}if(!M.G[y][x+1]){g.moveTo(x*ts+ts,y*ts);g.lineTo(x*ts+ts,y*ts+ts)}g.stroke()}
  if(B.lab){const cx=((B.x0+B.x1+1)/2)*ts,cy=((B.y0+B.y1+1)/2)*ts,w=(B.x1-B.x0+1)*ts;g.font=Math.round(Math.min(ts*.42,w/B.lab.length*1.5))+'px '+F;txt(B.lab,cx,cy,Math.round(Math.min(ts*.42,w/B.lab.length*1.5)),'#fff',INK)}}
 for(const[x,y]of M.ph){el(X(x),Y(y),ts*.3,ts*.22,'#1c1e22');el(X(x),Y(y)-ts*.03,ts*.24,ts*.15,'#2c2f36');limb(1.2,'#1c1e22',X(x)+ts*.2,Y(y),X(x)+ts*.36,Y(y)-ts*.12)}
 for(const k of M.pel){const[x,y]=k.split(',').map(Number);el(X(x),Y(y),ts*.11,ts*.11,INK);el(X(x),Y(y),ts*.08,ts*.08,SUN)}
 for(const[x,y]of M.cof){const s=1+(calm?0:Math.sin(T*6)*.1);rr(X(x)-ts*.2*s,Y(y)-ts*.22*s,ts*.4*s,ts*.44*s,3,INK);rr(X(x)-ts*.16*s,Y(y)-ts*.18*s,ts*.32*s,ts*.36*s,2,'#fff');rr(X(x)-ts*.16*s,Y(y)-ts*.18*s,ts*.32*s,ts*.1*s,1,'#6b4226');g.globalAlpha=.6;for(let i=0;i<2;i++)el(X(x)-ts*.06+i*ts*.12,Y(y)-ts*.34-Math.sin(T*4+i)*2,ts*.05,ts*.08,'#fff');g.globalAlpha=1}
 const pos=e=>[X(e.d>=0?e.x+BZD[e.d][0]*e.u:e.x),Y(e.d>=0?e.y+BZD[e.d][1]*e.u:e.y)],s=ts/34;
 for(const q of b.g){if(q.dead>0){g.globalAlpha=.4;const[x,y]=[X(q.sx),Y(q.sy)];txt('zZ',x,y,ts*.4,'#fff',INK);g.globalAlpha=1;continue}const[x,y]=pos(q),dirA=q.d>=0?[0,Math.PI/2,Math.PI,-Math.PI/2][q.d]:q.a;q.a=dirA;bzGuard(x,y,s*1.05,dirA,q,b.fr)}
 const[px,py]=pos(b.p);if(!(b.hit>0&&Math.floor(T*10)%2))bzVan(px,py,s*.92,b.p.a,b.slow>0);
 g.restore();
 rr(8,6,cssW-16,32,10,'#0b141099');txt('ID Buzz · Level '+b.l,cssW/2,22,17,SUN,INK);txt(b.score+' p',20,22,15,PAPER,INK,'left');
 for(let i=0;i<b.lives;i++)at(100+i*24,22,.42,()=>bzVan(0,0,1,0,0));if(cssW>640)txt(M.pel.size+' tilbage',cssW/2+130,22,12,'#cfe3d4','','left');
 if(b.fr>0){rr(cssW/2-60,42,120*Math.min(1,b.fr/b.dz.fr),5,2,'#6fa0ff')}
 if(b.ready>0&&!b.msgT)txt(b.l===1&&b.t<2?'Swipe eller brug piletasterne':'Level '+b.l+': klar?',cssW/2,cssH/2,26,'#fff',INK);
 if(b.msgT>0){g.globalAlpha=Math.min(1,b.msgT*3);txt(b.msg,cssW/2,cssH/2-30,22,SUN,INK);g.globalAlpha=1}
 if(b.cl>0)txt('Level '+b.l+' klaret!',cssW/2,cssH/2,30,'#7dffa0',INK)}
// ===== kister og liv på kortet =====
const CHC=[3,5,8];
function chInit(){if(!run||Array.isArray(run.ch))return;const N=NL(),s=[...Array(Math.max(0,N-2)).keys()];for(let i=s.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[s[i],s[j]]=[s[j],s[i]]}run.ch=s.slice(0,5).sort((a,b)=>a-b).map(p=>({p,z:[0,0,1,1,2][Math.floor(Math.random()*5)],o:0}))}
function chOpen(i){const c=run.ch[i];if(!c||c.o||c.s||i!==chPend())return;const cost=CHC[c.z];if(run.st<cost){S.chMsg=['Du mangler TE. Kisten koster '+cost+' TE.','#ff8a7a'];S.chT=2.4;snd(200,140,.15,'square',.04);return}
 run.st-=cost;c.o=1;c.at=T;achStat('chest');const r=Math.random();let m;
 if(r>=.4)SHOP.st.er=0;if(r<.4){achStat('empty');SHOP.st.er=(SHOP.st.er||0)+1;if(SHOP.st.er>=3)achGet('tom3');saveShop();c.r=[0];m=['Tom! Bare støv og en gammel kaffekop.','#d8cbb4'];snd(300,150,.3,'sine',.06)}
 else if(r<.75){const k=Math.floor(Math.random()*6),n=[2,4,7][c.z]+Math.floor(Math.random()*3);SHOP.mat[k]+=n;saveShop();c.r=[1,k,n];m=['+'+n+' '+MATN()[k]+'!',SUN];snd(600,1100,.3,'triangle',.07)}
 else{const n=[2,4,7][c.z]+Math.floor(Math.random()*3);run.st+=n;c.r=[2,0,n];m=['+'+n+' TE!',SUN];snd(700,1400,.35,'triangle',.08)}
 store.set('qcRun',run);map('c'+i);S.chMsg=m;S.chT=3}
function chestDraw(x,y,z,c,hov){const s=[.8,1,1.22][z]*(hov?1.08:1),op=c.o,u=op?cl((T-(c.at||0))*3,0,1):0;g.save();g.translate(x,y);g.scale(s,s);el(0,10,17,4,'#0003');
 if(F4.ikon(g,op?'kuffert2':'kuffert',0,op?-6:-3,op?34:31)){if(op){const k=c.r||[0],up=-18-u*10;if(k[0]===0)txt('Tom',0,up,9,'#8a7f70');else if(k[0]===1)tIcon(k[1],-3,up-3,.45);else{star(0,up,6);txt('+'+k[2],0,up+11,8,INK)}}g.restore();if(!op){rr(x-15,y+14*s,30,12,4,INK);txt(CHC[z]+' TE',x,y+20*s,9,SUN)}return}
 rr(-15,-6,30,17,3,INK);rr(-13.5,-4.5,27,14,2,['#9a6a3a','#8a5a2c','#6e3f9a'][z]);rr(-13.5,0,27,2.4,0,SUN);rr(-2.4,-2,4.8,6,1,SUN);
 if(op){const ly=-6-14*u;rr(-15,ly-9,30,9,3,INK);rr(-13.5,ly-7.5,27,6,2,['#c48a50','#b47a40','#9460c4'][z]);rr(-13.5,-4.5,27,4,0,'#3a2412');
  const k=c.r||[0],up=-14-u*10;if(k[0]===0){g.globalAlpha=.7;txt('Tom',0,up,9,'#8a7f70');g.globalAlpha=1}else if(k[0]===1)tIcon(k[1],-3,up-3,.45);else{star(0,up,6);txt('+'+k[2],0,up+11,8,INK)}}
 else{rr(-15,-14,30,10,4,INK);rr(-13.5,-12.5,27,7,3,['#b07a44','#a06a34','#8350b4'][z]);rr(-13.5,-8.5,27,2,0,SUN);if(!calm&&z===2){g.globalAlpha=.5+.5*Math.sin(T*5);star(12,-16,3);g.globalAlpha=1}}
 g.restore();if(!op){rr(x-15,y+14*s,30,12,4,INK);txt(CHC[z]+' TE',x,y+20*s,9,SUN)}}
function mapDecor(px,pt,pw,ph,yA,yB,N){const R=bzRng((run.order||[]).reduce((a,v,i)=>a+v*(i+3),7)),mid=(yA+yB)/2,band=N>7?Math.max(0,yB-yA-60):0;
 // vej med lastbil i bunden
 const ry=pt+ph-9;rr(px+8,ry-4,pw-16,8,3,'#b9ab8c');g.setLineDash([6,6]);g.strokeStyle='#fff8';g.lineWidth=1;g.beginPath();g.moveTo(px+10,ry);g.lineTo(px+pw-10,ry);g.stroke();g.setLineDash([]);
 const tx=px+12+((T*38)%(pw-40));rr(tx,ry-8,20,9,2,INK);rr(tx+1,ry-7,13,7,1,'#e5484d');rr(tx+14,ry-6,5,6,1,'#7fc8ff');el(tx+5,ry+1,2.4,2.4,INK);el(tx+16,ry+1,2.4,2.4,INK);
 // vindmøller, træer og sø i midten
 if(band>20){const th=Math.min(46,band*.9);for(const f of[.2,.52,.84]){const x=px+pw*f,y=mid+th*.45;limb(2.4,'#8c8c8c',x,y,x,y-th);el(x,y,4,1.6,'#0002');const a=calm?0:T*2.2+f*9;for(let k=0;k<3;k++){const b=a+k*2.094;limb(2,'#f4f4f4',x,y-th,x+Math.cos(b)*th*.38,y-th+Math.sin(b)*th*.38)}el(x,y-th,2.2,2.2,'#d0d0d0')}
  const lx=px+pw*.36,ly=mid+6;el(lx,ly,34,10,'#6fb4d6');el(lx,ly-1,30,7.5,'#8fd0ee');if(!calm)for(let i=0;i<2;i++){const q=(T*.6+i*.5)%1;g.globalAlpha=1-q;g.strokeStyle='#fff';g.lineWidth=1;g.beginPath();g.ellipse(lx-8+i*14,ly,4+q*9,1.4+q*3,0,0,7);g.stroke();g.globalAlpha=1}
  for(let i=0;i<9;i++){const x=px+20+R()*(pw-40),y=mid-band*.35+R()*band*.7;if(Math.abs(x-lx)<44&&Math.abs(y-ly)<16)continue;if([.2,.52,.84].some(f=>Math.abs(x-(px+pw*f))<14))continue;const sw=calm?0:Math.sin(T*1.6+i)*1.2;rr(x-1,y-2,2.4,6,1,'#7a5530');el(x+sw,y-6,6,6,'#3f8f4c');el(x+sw-1.5,y-7.5,3.4,3.4,'#5ab066')}}
 // fugle og skyskygger
 if(!calm){for(let i=0;i<3;i++){const x=px+((T*(26+i*7)+i*140)%(pw+60))-30,y=pt+14+i*9+Math.sin(T*2+i)*3,w=Math.sin(T*9+i)*2.5;g.strokeStyle='#3a3a3a';g.lineWidth=1.3;g.beginPath();g.moveTo(x-5,y-w);g.lineTo(x,y);g.lineTo(x+5,y-w);g.stroke()}
  g.globalAlpha=.09;for(let i=0;i<2;i++){const x=px+((T*12+i*pw*.55)%(pw+160))-80;el(x,pt+ph*(.3+i*.4),70,22,'#000')}g.globalAlpha=1}}
function mapSeq(){const N=NL(),q=[];for(let i=0;i<N;i++){q.push(['l',i]);(run.ch||[]).forEach((c,ci)=>{if(c.p===i)q.push(['c',ci])})}return q}
function chPend(){if(!run||run.hid===1||!Array.isArray(run.ch))return-1;return run.ch.findIndex(c=>c.p===run.lv-1&&!c.o&&!c.s)}
function skull(x,y,p){p=p||1;g.save();g.translate(x,y);g.scale(p,p);el(0,-2,10.5,9.5,INK);el(0,-2.5,9,8,'#f3ead8');rr(-6,3,12,7,2.5,INK);rr(-4.8,3,9.6,5.6,2,'#f3ead8');el(-3.6,-2.5,2.8,3,INK);el(3.6,-2.5,2.8,3,INK);g.fillStyle=INK;g.beginPath();g.moveTo(0,1);g.lineTo(-1.5,3.6);g.lineTo(1.5,3.6);g.closePath();g.fill();g.fillRect(-2.6,5.4,1,3);g.fillRect(-.5,5.4,1,3);g.fillRect(1.6,5.4,1,3);g.restore()}
const F0=F;
// Lille billede af en boss, der må vises. Ukendte baner tegnes aldrig herfra.
const KFN='tang bo jul jari palle luther lasse morten jorgen jhh piet kasper tl gl amr tr bandit'.split(' ');function kortFig(k,x,y){const i=KFN.indexOf(k);if(i<0||!picOK(KFIG)||!F4.on)return false;const s=2.5/F4C[k].unit,w=54*s,h=57.7*s;g.imageSmoothingQuality='high';g.drawImage(KFIG,i%9*160,Math.floor(i/9)*171,160,171,x-w/2,y-h*.953,w,h);return true}
// Kortet: baggrunden har tre tomme stræk ved y 225, 475 og 750, som banernes rækker lægges på. Billedet skaleres, så rækkerne er fri af overskrift og knapper.
const KORTY=[225,475,750];
function mapScene(gy){const pic=picOK(KPIC),RW0=(n=>n<=8?1:n<=15?2:3)(mapSeq().length),R1=pic?KORTY.slice(...(RW0===1?[1,2]:RW0===2?[0,2]:[0,3])):0,t0=44/sc,b0=vh-68/sc,kk=pic?Math.min(Math.max(vw/1672,vh/941),vw/1500,(b0-t0-104)/Math.max(1,R1.at(-1)-R1[0])):1,kx=(vw-1672*kk)/2,kq=(t0+b0)/2-4-(R1?(R1[0]+R1.at(-1))/2:487)*kk,ky=941*kk>=vh?cl(kq,vh-941*kk,0):kq,
 top=60/sc,bot=vh-88/sc,L0=pic?kx+165*kk:vw*.1,R0=pic?kx+1507*kk:vw*.9,lv=run.lv,h=run.hid||0,showH=h&&!(S.fmDelay>0);
 const k=calm?0:S.shake*12;g.save();g.translate(rnd(-k,k),rnd(-k,k));const px=vw*.035,pw=vw*.93,pt=top-10,ph=bot-top+24;if(pic){picFyld(KPIC,{k:kk,ox:kx,oy:ky,W:1672*kk,H:941*kk},'#1b83e6','#1273d2');nat()}else{sky(vh,'#14262a','#223d3e');for(let i=0;i<vw/74+1;i++)rr(i*74,0,1.6,vh,0,'#0c1a1f55');
 rr(px+5,pt+6,pw,ph,8,'#00000066');rr(px,pt,pw,ph,8,'#efe3c6');g.strokeStyle='#ddcda6';g.lineWidth=1;g.beginPath();for(let x=px+30;x<px+pw;x+=40){g.moveTo(x,pt+4);g.lineTo(x,pt+ph-4)}for(let y=pt+30;y<pt+ph;y+=40){g.moveTo(px+4,y);g.lineTo(px+pw-4,y)}g.stroke();for(const[a,b]of[[px+14,pt+12],[px+pw-14,pt+12],[px+14,pt+ph-12],[px+pw-14,pt+ph-12]]){el(a,b,5,5,'#c4161c');el(a-1,b-1,1.6,1.6,'#ff9a9a')}}
 const Q=mapSeq(),M=Q.length,RW=M<=8?1:M<=15?2:3,CO=Math.ceil(M/RW),y0=pic?ky+R1[0]*kk:top+46,y1=pic?ky+R1.at(-1)*kk:bot-46,gap=RW>1?(y1-y0)/(RW-1):0,mid=pic&&RW===1?y0:(y0+y1)/2,F=pic?cl(Math.min((RW>1?gap:200)/112,(R0-L0)/Math.max(1,CO-1)/76),.5,1.35):RW>1?Math.min(1,gap/118):1,rækY=r=>pic?ky+R1[r]*kk:RW>1?y0+r*gap:mid,Z=(x,y,fn)=>{g.save();g.translate(x,y);g.scale(F,F);g.translate(-x,-y);fn();g.restore()};
 if(!pic)mapDecor(px,pt,pw,ph,y0,y1,RW===2?NL():0);S.afxHit=[];if(afxOn()&&AFXM.length){const n=AFXM.length,sw=28,tw=n*sw+14,tx=pic?70/sc:px+pw-tw-26,ty=pic?18/sc:pt-13;rr(tx+3,ty+3,tw,28,9,'#00000055');rr(tx,ty,tw,28,9,'#2a1f2e');rr(tx+2,ty+2,tw-4,24,8,'#3b2c40');AFXM.forEach((a,i)=>{const cx=tx+7+sw*i+sw/2,cy=ty+14,p=(S.afxSel===i?1.12:.92)*(calm?1:1+Math.sin(T*3+i)*.03);skull(cx,cy,p);S.afxHit.push([cx,cy,i])})}
 const PK=k=>{const r=Math.floor(k/CO),j=k%CO,x=L0+(R0-L0)*(CO>1?(r%2?CO-1-j:j)/(CO-1):.5);return[x,rækY(r)+(j%2?6:-6)*(pic?F:1),r]},
  KI=key=>typeof key==='number'?Q.findIndex(q=>q[0]==='l'&&q[1]===key):String(key)[0]==='c'?Q.findIndex(q=>q[0]==='c'&&q[1]===+String(key).slice(1)):-1,
  P=key=>{if(key==='h'){const a=PK(KI(run.hidPos)),b=PK(KI(run.hidPos+1));if(a[2]===b[2]){const d=a[2]<RW-1?1:-1;return[(a[0]+b[0])/2,(a[1]+b[1])/2+d*(RW>1?gap*.5:52)]}const rt=a[2]%2===0;return[a[0]+(rt?-62:62),(a[1]+b[1])/2]}return PK(KI(key))};
 const pend=chPend(),tg=h===1?'h':pend>=0?'c'+pend:lv,curK=h===1?KI(run.hidPos):KI(tg);
 // stien som en slange
 const streg=(a,b,k)=>{g.beginPath();g.moveTo(a[0],a[1]);if(a[2]!==b[2]){const o=(a[2]%2===0?1:-1)*Math.min(pic?92*kk:70,vw*.08);g.bezierCurveTo(a[0]+o,a[1],b[0]+o,b[1],b[0],b[1])}else{const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2+((k%2)?-10:10);g.quadraticCurveTo(mx,my,b[0],b[1])}g.stroke()};g.lineCap='round';
 for(const lag of pic?[0,1]:[1])for(let k=0;k<M-1;k++){const a=PK(k),b=PK(k+1),det=showH&&Q[k][0]==='l'&&Q[k][1]===run.hidPos,done=k+1<=curK&&!(det&&h===1);
  if(pic){g.setLineDash(done||!lag?[]:[7*F,8*F]);g.strokeStyle=!lag?(done?INK:'#5a4326aa'):done?'#38c274':'#fff3cf';g.lineWidth=(!lag?(done?13:11):done?8:5)*F}else{g.setLineDash(done?[]:[8,7]);g.strokeStyle=done?'#2fa866':'#9a7a52';g.lineWidth=done?5:3}streg(a,b,k);g.setLineDash([])}
 if(showH){const a=P(run.hidPos),m=P('h'),b=P(run.hidPos+1),c=h===2?'#2fa866':h===3?'#8a8a8a':'#c4161c',zz=(p1,p2)=>{g.setLineDash([]);g.strokeStyle=c;g.lineWidth=3.5;g.lineJoin='round';g.beginPath();g.moveTo(p1[0],p1[1]);for(let i=1;i<6;i++){const t=i/6;g.lineTo(p1[0]+(p2[0]-p1[0])*t+(i%2?7:-7),p1[1]+(p2[1]-p1[1])*t)}g.lineTo(p2[0],p2[1]);g.stroke()};zz(a,m);zz(m,b)}
 const plade=(t,x,y,z,c)=>{g.font=z+'px '+F0;const w=g.measureText(t).width+10;rr(x-w/2,y-z*.72,w,z*1.42,z*.45,'#2a1230e6');txt(t,x,y+.5,z,c)},puls=calm?.5:.5+.5*Math.sin(T*4),
  node=(x,y,col,fn,label,done,lab2)=>Z(x,y,()=>{el(x,y+3,27,8.5,'#00000030');if(pic&&col===SUN){g.globalAlpha=.35+.4*puls;el(x,y,34+3*puls,13+puls,SUN);g.globalAlpha=1}el(x,y,25,8.5,INK);el(x,y-1,23,7,col);fn();if(done){el(x+19,y-30,9,9,INK);el(x+19,y-30,7.5,7.5,done===1?'#2fa866':'#8a8a8a');if(done===1)limb(2.4,'#fff',x+15.5,y-30,x+18.5,y-27,x+23,y-33.5);else{limb(2.4,'#fff',x+16,y-33,x+22,y-27);limb(2.4,'#fff',x+22,y-33,x+16,y-27)}}if(pic){plade(label,x,y+19,13.5,PAPER);if(lab2)plade(lab2,x,y+34,10.5,'#ffe9a8')}else{txt(label,x,y+17,12.5,INK);if(lab2)txt(lab2,x,y+30,10,'#7a6a5a')}});
 S.pkt=Q.map((q,k)=>{const p=PK(k);return[p[0]*sc,p[1]*sc,F*sc,q[0],q[1]]});S.chHit=[];S.lvHit=[];const N=NL(),unkCol='#8a7f90';
 for(let k=0;k<M;k++){const[x,y]=PK(k);if(Q[k][0]==='c'){const ci=Q[k][1],c=run.ch[ci],cur=ci===pend,sk=c.s||(!c.o&&c.p<lv-1);Z(x,y,()=>{el(x,y+3,22,7,'#00000030');el(x,y,20,7,INK);el(x,y-1,18,5.6,cur?SUN:c.o?'#9fd6a8':sk?'#c9bfae':'#d8c49a');g.globalAlpha=sk?.45:1;chestDraw(x,y-8,c.z,c,cur&&S.chHov===ci);g.globalAlpha=1;if(sk)pic?plade('Sprunget over',x,y+17,9,'#d8cbb4'):txt('Sprunget over',x,y+17,9,'#8a7f70');else if(c.o)pic?plade('Åbnet',x,y+17,10,'#a8f0b8'):txt('Åbnet',x,y+17,10,'#5a7a5a');if(cur&&!calm){const a=(Math.sin(T*5)+1)/2;txt('▼',x,y-44-a*4,12,SUN,INK)}});if(cur)S.chHit.push([x,y-8*F,ci]);continue}
  const i=Q[k][1],d=LV[run.order[i]],lock=i===N-1&&(lv<N-1||pietLocked()),unk=!lock&&i>=lv;node(x,y,i<lv?'#9fd6a8':i===lv&&h!==1&&pend<0?SUN:unkCol,()=>{if(lock){rr(x-12,y-36,24,36,2,INK);rr(x-10,y-34,20,34,1,'#7a4c2c');el(x+5,y-17,1.7,1.7,SUN);txt('?',x,y-50,20,'#c4161c',INK)}else if(unk){g.fillStyle='#4a3f52';g.beginPath();g.ellipse(x,y-34,9,10,0,0,7);g.fill();rr(x-11,y-25,22,25,8,'#4a3f52');txt('?',x,y-33,15,PAPER)}else if(!kortFig(d.kind,x,y))at(x,y,.27,()=>FIG[d.kind](1,{}))},lock||unk?'???':d.boss,i<lv?1:0,lock?'':i<lv&&Array.isArray(run.rate)?'':'Bane '+(i+1));if(i<lv)S.lvHit.push([x,y,i]);Z(x,y,()=>{if(i<lv&&Array.isArray(run.rate)&&!(i===N-1)){const n=run.rate[i]|0;if(pic)rr(x-27,y+28,54,12,6,'#2a1230cc');for(let q=0;q<5;q++){g.globalAlpha=q<n?1:.25;star(x-20+q*10,y+(pic?34:29),4.6);g.globalAlpha=1}}if(lock&&pietLocked())pic?plade(fmt(RATE_MIN)+' ★ i snit',x,y+35,10.5,'#ff9a8a'):txt(fmt(RATE_MIN)+' ★ i snit',x,y+30,10,'#c4161c')})}
 if(showH){const[x,y]=P('h');node(x,y,h===1?'#ff6a5a':'#c9a29a',()=>kortFig('bandit',x,y)||at(x,y,.27,()=>bandit(1,{st:h===1?'yell':'idle'})),'Banditten',h===2?1:h===3?2:0,'Hemmelig')}
 const a=S.from==null||S.from===tg?P(tg):P(S.from),b=P(tg),u=cl(S.wt,0,1),e=u*u*(3-2*u),x=a[0]+(b[0]-a[0])*e-24*F,y=a[1]+(b[1]-a[1])*e+2,fp=h===1?run.hidPos+1:lv;
 ndt(x,y,(pic?.66:.55)*F,b[0]>=a[0]?1:-1,{mv:u>0&&u<1,run:T*14,qc:fp>=QS(),fear:FEAR(fp),still:!(u>0&&u<1)});
 g.restore();if(S.chT>0&&S.chMsg){g.globalAlpha=Math.min(1,S.chT*3);rr(vw/2-170,mid-16,340,30,12,'#000a');txt(S.chMsg[0],vw/2,mid-1,16,S.chMsg[1],INK);g.globalAlpha=1}}
function bubble(b){if(!(b.sayT>0)||b.st==='dead')return;g.font='16px '+F;const w=g.measureText(b.say).width+24,c=S.cam,x=cl(b.x+b.f*30,c+w/2+8,c+vw-w/2-8),y=Math.max(b.y-b.h-78,-(vh-GM)+(cssH<520?125:120)/sc);g.globalAlpha=Math.min(1,b.sayT*4);poly(INK,b.x-9,y+12,b.x+11,y+12,b.x+b.f*4,y+34);rr(x-w/2-3,y-19,w+6,38,14,INK);rr(x-w/2,y-16,w,32,12,PAPER);poly(PAPER,b.x-5,y+12,b.x+7,y+12,b.x+b.f*4,y+27);txt(b.say,x,y+1,16,INK);g.globalAlpha=1}
// ===== levende baggrunde: stemning pr. bane (tegnes bag banen) =====
const AMB=['motes','birds','sparks','night','glitter','fog','clothes','birds','flies','papers','papers','flies','rain','papers','papers','factory','steam','gulls',''];
function ambient(i,c,gy){const k=AMB[i];if(!k||calm)return;const H=gy,wrap=(v,m)=>((v%m)+m)%m;
 if(k==='clothes'){for(let n=0;n<3;n++){const u=wrap(T*.09+n*.33,1),x=vw*1.1-u*vw*1.3,y=H*.2+n*H*.18+Math.sin(T*2+n)*20-Math.sin(u*Math.PI)*40;cloth(['sock','shirt','towel'][n],x,y,T*3+n,['#fff','#3fc4b4','#f2efe8'][n])}}
 if(k==='motes'||k==='papers'||k==='factory'||k==='sparks'){g.fillStyle='#fff6d8';for(let n=0;n<26;n++){const x=wrap(n*137-c*.25+Math.sin(T*.4+n)*20,vw+40)-20,y=wrap(n*71+Math.sin(T*.6+n*2)*14-T*(4+n%5),H);g.globalAlpha=.18+.2*Math.sin(T*1.7+n);g.beginPath();g.arc(x,y,1+(n%3)*.6,0,7);g.fill()}g.globalAlpha=1}
 if(k==='papers'||(k==='motes'&&(T%11)<5.5)){for(let n=0;n<2;n++){const u=wrap(T*.06+n*.5,1),x=vw*1.1-u*vw*1.3,y=H*.25+n*H*.2+Math.sin(T*2+n)*18,a=Math.sin(T*3+n)*.4;g.save();g.translate(x,y);g.rotate(a);if(k==='papers'){poly(INK,-11,0,9,-5,4,0,9,5);poly('#f4f7ff',-9,0,7,-4,3,0,7,4);limb(1,'#b9c4e8',-9,0,4,0)}else{rr(-6,-8,12,16,1,'#f4ecd6');for(let l=0;l<4;l++)limb(.8,'#b8a274',-4,-5+l*3.4,4,-5+l*3.4)}g.restore()}}
 if(k==='sparks'||k==='factory'){for(let n=0;n<14;n++){const ph=wrap(T*1.3+n*.37,1),bx=wrap(n*233+300-c*.6,vw+200)-100,x=bx+Math.sin(n*5)*30*ph,y=H*.55+ph*ph*H*.4-ph*40;g.globalAlpha=1-ph;el(x,y,2.2,2.2,n%2?'#ffd23d':'#ff8a2c');g.globalAlpha=1}}
 if(k==='factory'){const u=wrap(T*.035,1),x=u*(vw+260)-130,y=H-6;g.globalAlpha=.32;rr(x-40,y-34,60,26,4,'#1a1f24');rr(x+18,y-56,6,50,1,'#1a1f24');rr(x+24,y-14,26,5,1,'#1a1f24');rr(x-30,y-52,30,20,3,'#1a1f24');el(x-26,y-6,8,8,'#1a1f24');el(x+8,y-6,8,8,'#1a1f24');g.globalAlpha=Math.floor(T*3)%2?.8:.2;el(x-15,y-55,3,3,'#ffb14a');g.globalAlpha=1}
 if(k==='birds'||k==='gulls'){for(let n=0;n<4;n++){const u=wrap(T*(.025+n*.006)+n*.27,1),x=u*(vw+120)-60,y=H*(.12+n*.07)+Math.sin(T*1.3+n)*8,w=Math.sin(T*(9+n)+n)*5,sz=k==='gulls'?1.4:1;g.strokeStyle=k==='gulls'?'#f4f7ff':'#2a2f35';g.lineWidth=2*sz;g.beginPath();g.moveTo(x-8*sz,y-w*sz);g.quadraticCurveTo(x-3*sz,y-4*sz,x,y);g.quadraticCurveTo(x+3*sz,y-4*sz,x+8*sz,y-w*sz);g.stroke()}}
 if(k==='night'||k==='birds'&&i===1){for(let n=0;n<16;n++){const x=wrap(n*97-c*.3+Math.sin(T*.8+n)*24,vw),y=H*.45+wrap(n*53,H*.5)+Math.cos(T*1.1+n)*12;g.globalAlpha=.35+.45*Math.max(0,Math.sin(T*2.4+n*1.7));el(x,y,5,5,'#d9ff7a55');el(x,y,1.8,1.8,'#efffb0');g.globalAlpha=1}}
 if(k==='glitter'){for(let n=0;n<22;n++){const x=wrap(n*113-c*.2,vw),y=wrap(n*67+T*(10+n%4*4),H);g.globalAlpha=.3+.6*Math.max(0,Math.sin(T*4+n));star(x,y,2.6+(n%3));g.globalAlpha=1}}
 if(k==='fog'){for(let n=0;n<5;n++){const x=wrap(n*260+T*(8+n*3)-c*.15,vw+400)-200,y=H*(.55+n*.09);g.globalAlpha=.07+.03*Math.sin(T*.7+n);el(x,y,170,26,'#cfd8ff');g.globalAlpha=1}for(let n=0;n<2;n++){const u=wrap(T*.05+n*.5,1),x=vw*1.1-u*vw*1.3,y=H*.2+n*40+Math.sin(T*2.5+n)*14,w=Math.sin(T*14+n)*5;g.fillStyle='#120a1c';g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x-6,y-4-w,x-13,y-1);g.quadraticCurveTo(x-7,y+1,x,y+3);g.quadraticCurveTo(x+7,y+1,x+13,y-1);g.quadraticCurveTo(x+6,y-4-w,x,y);g.fill()}}
 if(k==='flies'){for(let n=0;n<9;n++){const cx=wrap(n*180-c*.7,vw+100)-50,cy=H*.6+(n%3)*20,x=cx+Math.sin(T*7+n)*16+Math.sin(T*13+n*2)*5,y=cy+Math.cos(T*9+n)*10;el(x,y,2,1.6,'#1a1a1a');g.globalAlpha=.4;el(x-1,y-2,1.8,1.2,'#fff');g.globalAlpha=1}}
 if(k==='rain'){g.strokeStyle='#a8c4ff';g.lineWidth=1.2;g.globalAlpha=.35;g.beginPath();for(let n=0;n<50;n++){const x=wrap(n*41-c*.1-T*60,vw+40)-20,y=wrap(n*97+T*520,H+40)-20;g.moveTo(x,y);g.lineTo(x-4,y+12)}g.stroke();g.globalAlpha=1}
 if(k==='steam'){for(let n=0;n<6;n++){const bx=wrap(n*170+90-c*.5,vw+200)-100;for(let m=0;m<3;m++){const ph=wrap(T*.35+m/3+n*.13,1);g.globalAlpha=(1-ph)*.18;el(bx+Math.sin(ph*6+n)*8,H*.62-ph*80,8+ph*14,8+ph*12,'#ffffff')}}g.globalAlpha=1}}
// ===== bosser: varsel, nedslag og et ordentligt fald =====
function bossBoom(b){const y=b.y-b.h*.5;for(const c of['#ffd23d','#e5484d','#5fc8ff','#2fa866','#ffffff'])burst(b.x,y,c,10);ring(b.x,y,'#ffffff',60);ring(b.x,y,SUN,90);setTimeout(()=>{if(S.boss===b){ring(b.x,y,'#ff8a2c',120);burst(b.x,y,SUN,16)}},140);S.flash=0;S.wflash=.35;S.shake=.8;vib([50,40,160]);dust(b.x,0,14,2)}
function bossFx(b){if(b.stp!=null){const R=BW(b)+95,u=b.stp/.85;g.globalAlpha=.18+u*.3;el(b.x,2,R,10,'#e5484d');g.globalAlpha=.8;g.strokeStyle='#e5484d';g.lineWidth=3;g.beginPath();g.ellipse(b.x,2,R*u,10*u,0,0,7);g.stroke();g.globalAlpha=1;txt('TRAMP! HOP!',b.x,b.y-BH(b)-58,15,'#ff8a7a',INK)}if(calm)return;const st=b.st,tell=/T$/.test(st);
 if(tell){const u=.5+.5*Math.sin(T*14);g.globalAlpha=.25+u*.3;g.strokeStyle='#e5484d';g.lineWidth=3;g.beginPath();g.ellipse(b.x,b.y+2,b.w+14+u*8,10+u*3,0,0,7);g.stroke();g.globalAlpha=1}
 if(st==='dead'&&b.t<.12){for(let n=0;n<3;n++){const a=T*4+n*2.09,x=b.x+Math.cos(a)*26,y=b.y-b.h*s0(b)-10+Math.sin(a)*7;star(x,y,6)}}}
const s0=b=>Math.max(.62,1-b.t*.3);

// ===== world boss: én fælles boss for alle, en uge ad gangen =====
const WB={total:600,left:null,rows:null};
const wbInfo=()=>{const W0=wkInfo(),P=LV.map((d,i)=>i).filter(i=>i!==12&&i!==9&&i!==10&&!AUTO(LV[i].kind)&&LV[i].kind!=='jorgen'),h=dayHash('wb'+W0.st);return{wk:W0.st,en:W0.en,lv:P[h%P.length]}};
async function wbFetch(){const I=wbInfo();try{const a=await sbReq('wb_hits?select=name,dmg,sec&wk=eq.'+I.wk+'&ver=gte.'+SBV+'&limit=5000');const by={},sv={};let sum=0;for(const x of a){sum+=x.dmg;by[x.name]=(by[x.name]||0)+x.dmg;const q=x.sec||0;if(!sv[x.name]||q>sv[x.name][0]||q===sv[x.name][0]&&x.dmg>sv[x.name][1])sv[x.name]=[q,x.dmg]}WB.left=Math.max(0,WB.total-sum);WB.rows=Object.entries(by).sort((p,q)=>q[1]-p[1]);WB.surv=Object.entries(sv).sort((p,q)=>q[1][0]-p[1][0]||q[1][1]-p[1][1]);return true}catch(e){return false}}
const stok=n=>{if(!XMAS||!n)return 0;SHOP.st.stok=(SHOP.st.stok||0)+n;saveShop();return n};
function wbBar(box){const r=WB.left==null?1:WB.left/WB.total,d=mk('div','pb');d.innerHTML='<i style="width:'+Math.max(0,r*100).toFixed(1)+'%;background:#f2545b"></i>';box.append(d)}
function wbMenu(tab){tab=tab||'d';wake();const I=wbInfo(),d=LV[I.lv],box=mk('div',''),p=mk('p','st','Henter bossens liv …');box.append(mk('p','st','Kæmpe-'+d.boss+' er landet på den store platform. Alle slår på den samme boss, og al jeres skade trækkes fra det fælles liv. Du har ét forsøg på 75 sekunder om ugen, så gør det godt. Falder bossen inden onsdag, får alle, der har været med, en belønning.'),p);
 const used=store.get('qcWbTry','')===I.wk,fb=btn(used?'Du har brugt ugens forsøg':'Kæmp (ugens eneste forsøg)',()=>{if(store.get('qcWbTry','')===I.wk)return;store.set('qcWbTry',I.wk);spxStart('wb',[I.lv],3,{wk:I.wk});saved={bag:[],te:0,st:0,t:0,kills:0,left:75,el:0};fresh(0,true)});fb.disabled=used;
 show('World boss: Kæmpe-'+d.boss,'',[fb,btn('Tilbage',chalMenu,1)],panel(box),'menu');
 if(!ONLINE()){p.textContent='World bossen virker kun på spillets rigtige adresse.';return}
 wbFetch().then(ok=>{if(!p.isConnected)return;if(!ok){p.textContent='Kunne ikke hente bossen. Prøv igen senere.';return}const me=store.get('ndtName',''),mine=(WB.rows.find(x=>x[0]===me)||[0,0])[1],dead=WB.left<=0,cl=store.get('qcWbClaim','')===I.wk;
  p.textContent=dead?'Bossen er besejret! En ny lander onsdag.':'Fælles liv: '+WB.left+' af '+WB.total+'.';const f=document.createDocumentFragment();wbBar(box);if(mine){box.append(mk('p','st','Din skade i denne uge: '+mine+'.'));if(store.get('qcWbTry','')!==I.wk){store.set('qcWbTry',I.wk);fb.disabled=true;fb.textContent='Du har brugt ugens forsøg'}}
  if(dead&&mine&&!cl){const b=btn('Hent belønning',()=>{store.set('qcWbClaim',I.wk);SHOP.bank+=15;stok(10);achGet('wbkill');saveShop();snd(523,1046,.4,'triangle',.08);wbMenu()});box.append(b)}else if(dead&&cl)box.append(mk('p','st','Du har hentet din belønning.'));
  const tr=mk('div','nivrow');for(const[k,t]of[['d','Mest skade'],['s','Længst overlevet']]){const b=mk('button','niv'+(k===tab?' on':''),t);b.onclick=()=>wbMenu(k);tr.append(b)}box.append(tr);const R=tab==='s'?WB.surv:WB.rows;if(R.length){const ol=mk('ol');ol.id='lb';R.slice(0,10).forEach(([n,v],i)=>{const li=mk('li',n===me?'me':'');li.append(mk('b','',i+1),mk('span','',n),mk('b','',tab==='s'?(v[0]>=75?'Hele kampen':v[0]+' sek'):v+' skade'),mk('span','wv',tab==='s'?v[1]+' skade':''),mk('span','wv',''));ol.append(li)});box.append(ol)}else box.append(mk('p','st','Ingen har kæmpet mod bossen endnu i denne uge.'))})}
function wbSpawn(b){b.w*=1.4;b.h*=1.4;b.big=1.4;b.hp=b.max=99999;S.wb0=99999;S.left=75}
function wbPost(final){if(run.spx!=='wb'||S.wbDoneP)return;const b=S.boss,dmg=Math.max(0,Math.round((S.wb0||0)-(b?b.hp:S.wb0||0))),d=Math.min(dmg,5000)-(S.wbSent||0);if(final)S.wbDoneP=1;if(d<=0||!ONLINE())return;S.wbSent=(S.wbSent||0)+d;sbReq('wb_hits',{method:'POST',keepalive:true,headers:{Prefer:'return=minimal'},body:JSON.stringify({wk:run.wk,name:String(store.get('ndtName','')||'QC').slice(0,12),dmg:d,sec:Math.min(75,Math.round(S.el||0)),ver:SBV})}).catch(()=>{})}
addEventListener('visibilitychange',()=>{if(document.hidden&&run&&run.spx==='wb'&&S&&['play','pause'].includes(S.mode)){if(S.mode==='play')pause();wbPost(0)}});addEventListener('pagehide',()=>{if(run&&run.spx==='wb'&&S&&['play','pause'].includes(S.mode))wbPost(0)});
function wbDone(){const b=S.boss,dmg=Math.max(0,Math.round((S.wb0||0)-(b?b.hp:S.wb0||0))),I={wk:run.wk};let got='';
 if(dmg>0){achStat('wbdmg',dmg);wbPost(1);const s=stok(1+Math.floor(dmg/40));if(s)got=' +'+s+' julestokke.';}
 show('Kampen er slut','Du gjorde '+dmg+' skade på Kæmpe-'+D().boss+(S.left<=0?' og overlevede hele kampen':' og holdt ud i '+Math.round(S.el||0)+' sekunder')+'.'+got+' Næste forsøg: når en ny boss lander onsdag.',[btn('Se bossen',()=>spxEnd(wbMenu)),btn('Til menuen',()=>spxEnd(),1)],null,'end')}
function wbBack(gy){const g0=g.createLinearGradient(0,0,0,gy);g0.addColorStop(0,'#120a2a');g0.addColorStop(.6,'#3a1b5c');g0.addColorStop(1,'#7a3a8a');g.fillStyle=g0;g.fillRect(0,0,vw,vh);
 for(let i=0;i<60;i++){g.globalAlpha=.3+.5*Math.abs(Math.sin(T*1.3+i));el((i*137)%vw,(i*71)%(gy*.7),1.2,1.2,'#fff')}g.globalAlpha=1;
 const mx=vw*.7,my=gy*.3;el(mx,my,90,90,'#ffd9f533');el(mx,my,70,70,'#f6e4ff');el(mx-18,my-12,12,10,'#e0c8f0');el(mx+20,my+16,16,12,'#e0c8f0');
 for(let i=0;i<7;i++){const x=((i*211-S.cam*.15)%(vw+200)+vw+200)%(vw+200)-100,y=gy*(.35+(i%3)*.15)+Math.sin(T*.8+i)*8,s=10+(i%3)*8;poly('#2a1640',x-s,y,x+s,y-s*.3,x+s*.7,y+s*.8,x-s*.6,y+s*.9);poly('#4a2a6a',x-s,y,x+s,y-s*.3,x+s*.2,y+s*.1)}}
function wbFloor(){const L=S.L,a=L.A0-120,e=L.A1+120,c=S.cam;g.fillStyle='#3a1b5c';g.fillRect(c-200,1,vw+400,600);const g1=g.createLinearGradient(0,0,0,300);g1.addColorStop(0,'#6a5a7a');g1.addColorStop(1,'#1c1028');g.fillStyle=g1;g.beginPath();g.moveTo(a,0);g.lineTo(e,0);g.quadraticCurveTo(e+10,120,(a+e)/2,300);g.quadraticCurveTo(a-10,120,a,0);g.fill();
 rr(a-6,-2,e-a+12,16,8,INK);rr(a-3,0,e-a+6,11,6,'#c9b8e0');for(let x=a+40;x<e;x+=90)rr(x,2,40,4,2,'#ffffff55');
 for(let i=0;i<10;i++){const x=a+(e-a)*(i+.5)/10,on=calm||Math.floor(T*2+i)%2;el(x,22,4,4,on?'#b46cf0':'#4a2a6a')}
 g.globalAlpha=.35+.15*Math.sin(T*2);el((a+e)/2,0,(e-a)*.5,14,'#b46cf0');g.globalAlpha=1}
// ===== vinger og auraer (julebutik) =====
function wingAura(x,y,s,f){const w=SHOP.wng|0,a=SHOP.aur|0;if(a){const C=[0,['#ffffff','#cfe8ff'],['#6affc8','#6ab0ff'],['#ffd23d','#fff3a0'],['#ff6a2c','#ffd23d']][a];g.globalAlpha=.28+.1*Math.sin(T*3);el(x,y-30*s,26*s,40*s,C[1]);g.globalAlpha=1;for(let i=0;i<8;i++){const u=((T*.6+i/8)%1),px=x+Math.sin(i*2.4+T)*20*s,py=y-u*70*s;g.globalAlpha=(1-u)*.9;if(a===3)star(px,py,3*s);else el(px,py,(2+(i%2))*s,(2+(i%2))*s,C[i%2]);g.globalAlpha=1}}
 if(w){const C=[0,['#ffffff','#e8eef8'],['#a8743f','#d9a46a'],['#bfe8ff','#e8f7ff'],['#ffd23d','#ffe98a']][w],fl=calm?0:Math.sin(T*6)*.25;for(const sd of[0,1]){g.save();g.translate(x-f*(6+sd*3)*s,y-(32-sd*3)*s);g.scale(-f*s*(1.05-sd*.1),s*(1.05-sd*.1));g.rotate((sd?-.15:-.55)-fl*(sd?1:.7));if(!sd)g.globalAlpha=.75;g.fillStyle=INK;g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(26,-30,40,-10);g.quadraticCurveTo(34,0,30,4);g.quadraticCurveTo(24,10,18,8);g.quadraticCurveTo(12,14,4,10);g.closePath();g.fill();g.fillStyle=C[0];g.beginPath();g.moveTo(2,1);g.quadraticCurveTo(25,-26,37,-9);g.quadraticCurveTo(31,-1,28,2);g.quadraticCurveTo(22,7,17,5);g.quadraticCurveTo(11,11,4,7);g.closePath();g.fill();g.strokeStyle=C[1];g.lineWidth=1.4;for(const[q,r]of[[14,-6],[22,-10],[28,-8]]){g.beginPath();g.moveTo(4,3);g.lineTo(q,r+8);g.stroke()}if(w===3){g.globalAlpha=.6;el(30,-8,2,2,'#fff')}g.globalAlpha=1;g.restore()}}}
function julebutik(){wake();shop('w')}

function bossDraw(b){if(b.f6)return f6Boss2(b);const st=b.st,dead=st==='dead',tell=/T$/.test(st),h=b.hurt>0,s=(h&&!calm?1.04:1)*(b.big||1),fly=dead?Math.max(0,b.t-.12):0,fy=dead?-(fly*720-fly*fly*120):0,fx=dead?-b.f*fly*170:0;
 const sq=st==='crouch'?1:st==='leap'?-.5:dead?.8:0;
 {if(dead&&b.t<.12){g.save();g.translate(b.x,b.y);g.scale(1+b.t*2.4,1-b.t*2.2);g.translate(-b.x,-b.y)}at(b.x+fx+(h&&!calm?Math.sin(T*95)*2.5:0),b.y+fy,s,()=>F4.boss(({tang,bo,jul,jari,palle,piet,luther,lasse,morten,jorgen,jhh,kasper,tl,gl,amr,tr})[b.k],g,{S,T,calm,at,P:{book,ball,ftool,tag,paper,bottle,beer,capsule,junk}},b,b.f,{lk:b.lk,st,sayT:b.sayT,walk:b.walk,tell,open:tell||st==='reach'||dead||b.sayT>1.2,dead,sq,hurt:h}),dead?-b.f*fly*11:0);if(dead&&b.t<.12)g.restore();if(dead&&fly>0&&!calm){for(let n=0;n<6;n++){const q=Math.max(0,fly-n*.05);g.globalAlpha=.5-n*.08;el(b.x-b.f*q*170+Math.sin(n*3)*8,b.y-(q*720-q*q*120)+30+n*10,9-n,9-n,n%2?SUN:'#ff8a2c')}g.globalAlpha=1}if(dead&&b.y+fy<-1400&&!b.ping){b.ping=1;snd(1400,1900,.25,'triangle',.06)}
  if(b.k==='tang'&&b.tl>0&&!F4.arm(g,b,h)){const a=b.x+b.f*11,e=a+b.f*(b.tl+9),sk=h?'#fff':'#f0c4a0';limb(8,'#2a9d8f',a,-104,a+b.f*22,-62,a+b.f*(22+b.tl*.35),-24);limb(5,sk,a+b.f*(22+b.tl*.35),-24,e-b.f*30,-17);for(let i=0;i<4;i++)limb(3,sk,e-b.f*32,-17,e-b.f*14,-25+i*6,e,-21+i*5)}}
 if(b.shield>0){g.globalAlpha=.28+.08*Math.sin(T*12);el(b.x,b.y-b.h*.55,b.w+24,b.h*.66,'#9fd0ff');g.globalAlpha=1;txt('BUDGETSKJOLD',b.x,b.y-b.h*1.18,12,'#9fd0ff',INK)}
 bossFx(b);if(tell)txt('!',b.x,b.y-b.h-(b.k==='jorgen'?58:['tang','piet',...RK].includes(b.k)?78:b.k==='palle'?44:b.sayT>0?999:62),36,SUN,INK)}

// ---- fælder: hver bane har sine egne
const trapZone=x=>S.L.t.some(t=>t.k==='roll'?x>t.x-40&&x<t.x+t.w+40:t.k==='press'?x>t.x-50&&x<t.x+110:['vent','laser','swing'].includes(t.k)&&Math.abs(x-t.x)<(t.k==='swing'?330:70));
function th(p){if(p.inv>0||S.imm>0)return;hurt();p.vy=-380;p.hold=false}
function trapStep(d,p,oy){const L=S.L,f=Math.min(W().f||1,1.25);S.ice=S.mud=0;
 for(const q of L.plat){if(q.fl==='bl0'||q.fl==='bl1'){const u=(S.clock+(q.fl==='bl1'?1.6:0))%4;q.off=u>2.9;q.warn=!q.off&&u>2.2}
  else if(q.fl==='cr'){if(q.ct==null)q.ct=-1;if(q.ct<0&&p.std===q){q.ct=0;snd(180,120,.2,'square',.03)}if(q.ct>=0){q.ct+=d;q.warn=q.ct<=1.3;q.off=q.ct>1.3&&q.ct<3.3;if(q.ct>=3.3)q.ct=-1}}}
 const og=p.on&&!p.std&&p.y>=-1;
 for(const t of L.t){const k=t.k;
  if(k==='ice'||k==='mud'||k==='belt'){if(og&&p.x>t.x&&p.x<t.x+t.w){if(k==='ice')S.ice=1;else if(k==='mud')S.mud=1;else p.x+=t.v*d}}
  else if(k==='wind'){t.on=(S.clock+t.ph)%4<2.2;if(t.on&&p.x>t.x&&p.x<t.x+t.w)p.x+=t.v*(p.on?70:100)*d}
  else if(k==='bounce'){t.sq=Math.max(0,(t.sq||0)-d);if(p.vy>0&&oy<=-13&&p.y>=-14&&p.x>t.x-6&&p.x<t.x+t.w+6){p.y=-14;p.vy=-830;p.on=false;p.hold=false;t.sq=.25;snd(200,520,.16,'sine',.07)}}
  else if(k==='fall'){t.o=t.o||[];t.cd=(t.cd??t.ph)-d;if(t.cd<=0){t.cd=t.per/f;t.o.push({x:t.x+rnd(0,t.w),y:-470,vy:0,w:.75,r:rnd(-1,1)})}
   for(const o of t.o){if(o.w>0){o.w-=d;continue}o.vy+=1100*d;o.y+=o.vy*d;o.r+=d*5;if(Math.abs(o.x-p.x)<22&&o.y>p.y-56&&o.y<p.y+4){th(p);o.dead=1;burst(o.x,o.y,'#c9b79c',6)}else if(o.y>=0){o.dead=1;burst(o.x,-6,'#c9b79c',5);snd(140,70,.08,'square',.03)}}
   t.o=t.o.filter(o=>!o.dead)}
  else if(k==='press'){const P=3/f,u=(S.clock+t.ph)%P;t.u=u;t.y=u<1.2?-330:u<1.6?-330+Math.sin(u*90)*3:u<1.75?-330*(1-(u-1.6)/.15):u<2.2?0:-330*(u-2.2)/(P-2.2);
   if(u>1.6&&u<2.2&&p.x>t.x-6&&p.x<t.x+66&&t.y>p.y-50){th(p);p.x=p.x<t.x+30?t.x-14:t.x+74;p.vx=0}if(u>1.74&&u-d<=1.75&&Math.abs(p.x-t.x)<600)snd(90,40,.2,'sawtooth',.07)}
  else if(k==='vent'){const P=2.8/f,u=(S.clock+t.ph)%P;t.st=u<.7?1:u<1.8?2:0;if(t.st===2&&Math.abs(p.x-t.x)<20&&p.y>-150)th(p)}
  else if(k==='swing'){const a=Math.sin((S.clock+t.ph)*1.9*f)*1.05;t.bx=t.x+Math.sin(a)*300;t.by=-340+Math.cos(a)*300;if(Math.hypot(p.x-t.bx,p.y-25-t.by)<34)th(p)}
  else if(k==='roll'){if(t.px==null){t.px=t.x;t.dir=1}t.px+=t.dir*t.v*f*d;if(t.px>t.x+t.w)t.dir=-1;if(t.px<t.x)t.dir=1;if(Math.abs(p.x-t.px)<24&&p.y>-28)th(p)}
  else if(k==='laser'){const P=2.8/f,u=(S.clock+t.ph)%P;t.st=u<1.2?0:u<1.6?1:2;if(t.st===2&&Math.abs(p.x-t.x)<11)th(p)}}}
function fallItem(s,x,y,r){g.save();g.translate(x,y);g.rotate(r);
 if(s==='book'){rr(-15,-10,30,20,3,INK);rr(-13,-8,26,16,2,['#c0392b','#2a9d8f','#e9c46a'][Math.abs(Math.round(x))%3]);rr(-13,-2,26,3,0,PAPER)}
 else if(s==='gift'){rr(-14,-14,28,28,4,INK);rr(-12,-12,24,24,3,'#e5484d');rr(-3,-12,6,24,0,SUN);rr(-12,-3,24,6,0,SUN)}
 else if(s==='scrap'){poly(INK,-16,8,-10,-14,6,-16,16,-4,10,14);poly('#8b96a5',-13,6,-8,-11,5,-13,13,-3,8,11);el(0,0,4,4,INK)}
 else if(s==='cup'){rr(-11,-13,22,26,4,INK);rr(-9,-11,18,22,3,PAPER);rr(-9,-11,18,6,2,'#6b4226');g.lineWidth=3;g.strokeStyle=INK;g.beginPath();g.arc(12,0,6,-1.4,1.4);g.stroke()}
 else {rr(-13,-13,26,26,2,INK);rr(-11,-11,22,22,1,'#ffe14d');rr(-7,-5,14,2,1,'#0004');rr(-7,0,10,2,1,'#0004')}
 g.restore()}
function trapDraw(vis){const L=S.L;
 for(const t of L.t){const k=t.k;if(!vis(t.x,(t.w||0)+340))continue;
  if(k==='ice'){rr(t.x,-3,t.w,9,3,'#bfeaff');for(let x=t.x+20;x<t.x+t.w-10;x+=60)rr(x,-1,18,2,1,'#fff')}
  else if(k==='mud'){const c=t.s==='coffee'?['#6b4226','#8a5a34']:['#4a3520','#634a2c'];rr(t.x,-3,t.w,8,4,c[0]);for(let x=t.x+15;x<t.x+t.w-10;x+=45){const b=(Math.sin(T*3+x)+1)*2.5;el(x,-3-b*.4,4+b,2+b*.5,c[1])}}
  else if(k==='belt'){rr(t.x,-6,t.w,12,6,INK);rr(t.x+3,-4,t.w-6,8,4,'#4b5563');const o=((T*t.v)%30+30)%30,s=Math.sign(t.v);for(let x=t.x+8+o;x<t.x+t.w-8;x+=30)poly(SUN,x-3*s,-3,x+3*s,0,x-3*s,3)}
  else if(k==='wind'){const fx=t.v<0?t.x+t.w+6:t.x-6;rr(fx-10,-70,20,70,3,INK);el(fx,-58,16,16,'#9aa5b5');el(fx,-58,4,4,INK);if(t.on){g.globalAlpha=.55;for(let i=0;i<9;i++){const y=-20-((i*37)%150),x=t.x+((i*97+T*260*-t.v)%t.w+t.w)%t.w;rr(x,y,38,3,1.5,'#e6f2ff')}g.globalAlpha=1}}
  else if(k==='bounce'){const q=(t.sq||0)*24;rr(t.x,-14+q,t.w,14-q,7,INK);rr(t.x+2,-12+q,t.w-4,10-q,5,'#e5484d');for(let x=t.x+12;x<t.x+t.w-8;x+=14)rr(x,-11+q,3,8-q,1,'#ff8f8f')}
  else if(k==='fall'){for(const o of t.o||[]){const z=o.w>0?1-o.w/.75:1;g.globalAlpha=.35*z;el(o.x,0,16,4,INK);g.globalAlpha=1;if(o.w>0){if(Math.floor(T*8)%2)txt('!',o.x,-30,20,SUN,INK)}else fallItem(t.s,o.x,o.y,o.r)}}
  else if(k==='press'){const y=t.y??-330;rr(t.x+24,-600,12,600+y-40,2,'#6b7280');rr(t.x,y-44,60,44,5,INK);rr(t.x+2,y-42,56,40,4,'#9aa5b5');for(let i=0;i<5;i++)rr(t.x+3+i*12,y-12,6,9,0,SUN);if(t.u>1.2&&t.u<1.6)txt('!',t.x+30,-30,24,SUN,INK)}
  else if(k==='vent'){rr(t.x-20,-5,40,7,2,INK);for(let i=-14;i<15;i+=7)rr(t.x+i,-4,3,5,1,'#666');const fire=t.s==='fire';
   if(t.st===1){g.globalAlpha=.6;for(let i=0;i<3;i++)el(t.x+Math.sin(T*9+i)*6,-10-((T*60+i*12)%30),5,5,fire?'#ff8a3d':'#e6eef5');g.globalAlpha=1}
   else if(t.st===2){g.globalAlpha=fire?.95:.8;for(let i=0;i<8;i++){const y=-i*20-8,w=12+i*1.8+Math.sin(T*20+i)*3;el(t.x+Math.sin(T*14+i)*4,y,w,13,fire?(i<3?'#ffd166':'#ff7a2f'):'#eef4fa')}g.globalAlpha=1}}
  else if(k==='swing'){if(t.bx==null)continue;rr(t.x-14,-350,28,10,3,INK);g.strokeStyle=INK;g.lineWidth=3;g.beginPath();g.moveTo(t.x,-342);g.lineTo(t.bx,t.by);g.stroke();poly(INK,t.bx-30,t.by-6,t.bx+30,t.by-6,t.bx+16,t.by+16,t.bx-16,t.by+16);poly('#e9b949',t.bx-26,t.by-4,t.bx+26,t.by-4,t.bx+13,t.by+13,t.bx-13,t.by+13);for(const s of[-18,0,18])el(t.bx+s,t.by-10,4,6,'#fff3b0')}
  else if(k==='roll'){const x=t.px??t.x;if(t.s==='mower'){g.save();g.translate(x,0);g.scale((t.dir||1)<0?-1:1,1);glimt(0,0,.62,null,true);g.restore()}else{g.save();g.translate(x,-16);g.rotate((x/16)*(t.dir||1));el(0,0,17,17,INK);el(0,0,15,15,'#a0522d');rr(-15,-3,30,6,0,'#5c3a21');g.restore()}}
  else if(k==='laser'){rr(t.x-9,-340,18,12,3,INK);rr(t.x-9,-6,18,8,3,INK);if(t.st===1&&Math.floor(T*14)%2){g.globalAlpha=.5;rr(t.x-1,-328,2,322,1,'#ff3b30');g.globalAlpha=1}else if(t.st===2){g.globalAlpha=.35;rr(t.x-9,-328,18,322,6,'#ff3b30');g.globalAlpha=1;rr(t.x-3,-328,6,322,3,'#ff6b5e');rr(t.x-1,-328,2,322,1,'#fff')}}}}
function darkDraw(c,p,a){const x=p.x,y=p.y-30,G=g.createRadialGradient(x,y,70,x,y,260);G.addColorStop(0,'rgba(4,5,18,0)');G.addColorStop(1,'rgba(4,5,18,'+(.94*a)+')');g.fillStyle=G;g.fillRect(c-200,-2000,vw+400,2300)}
function world(gy){const c=S.cam,p=S.p,b=S.boss,L=S.L,[gf,gb]=D().gc,vis=(x,m=80)=>x>c-m&&x<c+vw+m;
 for(const[a,e]of L.ground){if(e<c||a>c+vw)continue;g.fillStyle=gf;g.fillRect(a,0,e-a,200);rr(a-3,-1,e-a+6,15,5,PAPER);g.fillStyle='#cdb9c9';g.fillRect(a+2,9,e-a-4,5);for(let x=Math.ceil(Math.max(a,c-60)/90)*90;x<Math.min(e,c+vw)-20;x+=90)rr(x,24,46,16,3,gb)}
 for(const z of L.z)if(vis(z[0],220))for(let x=z[0];x<z[0]+z[1]-6;x+=12){poly(INK,x-1,2,x+6,-19,x+13,2);poly('#f2545b',x+2,1,x+6,-13,x+10,1)}
 for(const q of L.plat)if(vis(q.cx,180)){if(q.off){g.globalAlpha=.13;blade(q.cx,q.cy,q.w);g.globalAlpha=1;continue}if(q.warn&&q.fl!=='cr'&&Math.floor(T*12)%2)g.globalAlpha=.45;blade(q.cx+(q.warn&&q.fl==='cr'?Math.sin(T*70)*2.5:0),q.cy,q.w);g.globalAlpha=1;if(q.dx||q.dy)rr(q.cx+q.w/2-9,q.cy+1,18,4,2,SUN);if(q.fl[0]==='b')rr(q.cx+q.w/2-6,q.cy+2,12,4,2,'#b48cff');if(q.fl==='cr')for(let i=8;i<q.w-8;i+=16)rr(q.cx+i,q.cy+3,2,4,1,'#8a5a3a')}
 trapDraw(vis);if(S.f6)f6Gulv();
 if(vis(L.A0,220)){const X=L.A0;rr(X-46,-190,24,190,4,'#56196a');rr(X-40,-190,6,190,2,'#7b2d8b');if(!b||S.chase){const s=S.chase?'MÅL! Her er du sikker':'Pas på '+D().boss+'!';g.font='19px '+F;const w=g.measureText(s).width+26;rr(X-34-w/2-4,-214,w+8,38,8,INK);rr(X-34-w/2,-210,w,30,6,SUN);txt(s,X-34,-194,19,INK)}}
 if(vis(110)&&c<400){rr(105,-62,6,62,2,INK);rr(72,-84,72,30,6,INK);rr(75,-81,66,24,4,PAPER);txt(S.chase?'LØB!':run.spx==='daily'?'I DAG':run.spx==='weekly'?'UGEN':run.spx==='wb'?'WORLD BOSS':run.spx==='rush'?'BOSS '+(S.pos+1):'Bane '+(S.pos+1),108,-68.5,15,INK)}
 const fl=i=>calm?0:Math.sin(T*3+i)*3;
 S.gear.forEach(o=>vis(o.x)&&tool(o.k,o.x,o.y+fl(o.x)));S.pots.forEach(o=>vis(o.x)&&potDraw(o,o.y+(o.vy==null?fl(o.x):0)));S.coins.forEach(o=>coinDraw(o.x,o.y));S.stars.forEach(o=>vis(o.x)&&(teStar(o.x,o.y+(o.vy==null?fl(o.x):0))||star(o.x,o.y+(o.vy==null?fl(o.x):0),13)));
 for(const u of S.bugs)if(vis(u.x))at(u.x,u.y,1,()=>{const q=Math.sin(T*9+u.x)*1.5;if(S.auto){hazard(u,q);return}if(u.fly){const a=calm?0:Math.sin(T*26)*.5;for(const s of[-1,1]){g.save();g.translate(s*9,-22);g.scale(s,1);g.rotate(-.5+a);el(14,0,15,7,INK);el(14,0,13,5,'#d9f4ff');g.restore()}}else{el(0,0,17,3,'#3a163844');for(let i=-1;i<2;i++)rr(i*9-3,-5,6,5,2,'#12564f')}
  const col=u.fly?'#e0568c':'#2aa194';g.beginPath();g.moveTo(-17,-3);g.bezierCurveTo(-20,-28-q,-8,-24+q,-4,-29);g.bezierCurveTo(3,-22-q,18,-32+q,17,-3);g.closePath();g.lineWidth=3.5;g.strokeStyle=INK;g.stroke();g.fillStyle=col;g.fill();const d=Math.sign(u.v)*4;el(d-5,-16,5,5.5,PAPER);el(d+6,-16,5,5.5,PAPER);el(d*1.4-5,-15,2.2,2.8,INK);el(d*1.4+6,-15,2.2,2.8,INK);rr(d-5,-8,11,3,1.5,INK)});
 for(const o of S.tears){const q=Math.min(1,o.t*1.6)*Math.min(1,(7-o.t)*1.5);if(q>0){el(o.x,1,28*q,5*q,'#2f8fd0');el(o.x,0,25*q,3.8*q,'#7fd4ff');el(o.x-8*q,-1,7*q,1.2*q,'#e6f8ff')}}
 for(const w of S.waves){if(w.fart){fart(w.x,0,Math.min(1,.5+w.t*2),cl((2.5-w.t)*2.5,0,.93));continue}const h=16+Math.sin(w.t*20)*3;poly('#ffc876',w.x-16,0,w.x-6,-h*.7,w.x,-h-6,w.x+7,-h*.7,w.x+16,0);poly('#f2545b',w.x-8,0,w.x,-h*.7,w.x+8,0)}
 for(const o of S.globs){g.globalAlpha=o.land?1-o.t*4:1;const a=o.land?0:o.t*(o.vx<0?-7:7);if(o.k===12){if(o.land){g.globalAlpha=Math.min(1,(1.5-o.t)*3);el(o.x,-1,22,4.5,o.beer?'#e0a02c':'#8c1c3f');if(o.beer)el(o.x,-2,15,2.4,'#fff3cf');for(const i of[-12,-3,7,14])poly(o.beer?'#8a5a24':'#3d8f5f',o.x+i-3,-1,o.x+i,-8-(i&3),o.x+i+3,-1)}else if(o.beer)beer(o.x,o.y-9,1,a);else bottle(o.x,o.y-9,1,a)}else if(o.k===13)bottle(o.x,o.y-8,1,Math.PI/2*Math.sign(o.vx)+Math.sin(o.t*20)*.1,1);else if(o.k===14){const z=(o.s||'').length%4;cloth(['sock','shirt','towel','shoe'][z],o.x,o.y+2,calm?0:o.t*9*Math.sign(o.vx||1),['#ffe066','#e5484d','#f2efe8','#1a1a1a'][z])}else if(o.k===15){capsule(o.x,o.y-8,Math.sin(o.t*4)*.4,1.15);if(!o.land)el(o.x0,-1,13,2.5,'#f2545b88')}else if(o.k===16)junk(o.v,o.x,o.y-11,o.land?0:a);else if(o.k===17)ball(o.x,o.y-10,o.t*9*Math.sign(o.vx||1),o.c);else if(o.k===3)book(o.x,o.y-9,1,a);else if(o.k===6)tag(o.x,o.y-9,1,a,b&&b.k==='jari'?'TJEK!':'FEJL!');else if(o.k===7||o.k===10||o.k===18){if(o.k===18&&!o.land)el(o.x0,-1,13,2.5,'#f2545b88');const W=o.hw+5;rr(o.x-W-2,o.y-13,W*2+4,26,11,INK);rr(o.x-W,o.y-11,W*2,22,9,PAPER);txt(o.s,o.x,o.y+1,12,'#c22f3a')}else if(o.k===8||o.k===11)paper(o.x,o.y-8,1,o.k===8?Math.sin(o.t*18)*.08:Math.sin(o.t*9)*.3,o.v??(o.v=Math.floor(Math.random()*4)));else if(o.k===9){paper(o.x,o.y-8,1,Math.sin(o.t*4)*.25,o.v??(o.v=Math.floor(Math.random()*4)));if(!o.land)el(o.x0,-1,13,2.5,'#f2545b88')}else ftool(o.k,o.x,o.y-9,1,o.k===4?Math.sin(o.t*20)*.15:a);g.globalAlpha=1}
 if(b){bossDraw(b);if(S.f6)f6Farer();for(const o of S.fly){const q=o.t/.45;tool(o.k,o.x+(b.x+b.f*18-o.x)*q,o.y+(b.y-b.h*.45-o.y)*q-Math.sin(q*3.1)*40,1-q*.5,false)}}
 {const X=F4X();for(const s of S.shots)F4.skud(shotDraw,g,X,s);F4.slut(g,S,T)};if(b)bubble(b);
 if(S.mini){const m=S.mini;const X=L.A0-50;for(const q of[-26,26])rr(X+q-3,-70,6,70,2,INK);for(let i=0;i<2;i++){rr(X-30,-62+i*26,60,12,2,INK);for(let k=0;k<5;k++)rr(X-28+k*12,-60+i*26,10,8,0,k%2?'#fff':'#e5484d')}txt('SPÆRRET',X,-82,13,'#ff8a7a',INK);at(m.x,m.y,1.22,()=>F4.bandit(bandit,g,{S,T,calm},m,m.f,{st:m.st,run:m.run,hurt:m.hurt>0}));if(/T$/.test(m.st))txt('!',m.x,m.y-158,34,SUN,INK)}
 if(S.chase){const B=S.bandit;at(B.x,B.y,1,()=>F4.bandit(bandit,g,{S,T,calm},B,1,{st:B.t<1.5?'yell':B.stun>0?'swingT':'run',run:B.run},1));if(B.x<c+8&&B.t>1.5){const y=-70;poly('#ff3b30',c+8,y,c+30,y-16,c+30,y+16);txt('!',c+40,y,22,'#ff3b30',INK)}}
 if(SHOP.tra&&S.tr)for(const o of S.tr)trailDot(SHOP.tra,o);if(SHOP.pet&&S.pt&&!S.ptl&&S.mode!=='dead')petDraw(SHOP.pet,S.pt.x,S.pt.y,S.pt.f,S.pt.mv);if(S.mn&&S.pt){const n=S.mn,m=S.pt,o=n.o,ox=o.x,oy=o===S.boss?o.y-o.h*.5:o===p?p.y-24:o.y,u=cl((n.t-.8)/.3,0,1);if(n.a==='hent'?n.t>.4:u>0){const q=n.a==='hent'?cl((n.t-.4)/.7,0,1):u;if(n.a==='hent')limb(2,'#8cffb0',m.x,m.y-12,m.x+(ox-m.x)*Math.min(1,q*2),m.y-12+(oy-m.y+12)*Math.min(1,q*2));else{el(m.x+(ox-m.x)*q,m.y-10+(oy-m.y+10)*q,8,8,INK);el(m.x+(ox-m.x)*q,m.y-10+(oy-m.y+10)*q,6,6,'#8cffb0')}}}
 dustDraw();ghDraw();{const k=(p.sq||0)/.18,j=(p.js||0)/.16,air=!p.on&&S.mode==='play',idle=p.on&&Math.abs(p.vx)<15&&!calm;let sx=1+.24*k-.1*j,sy=1-.2*k+.14*j;if(air&&!j){const v=cl(p.vy/700,-1,1);sx*=1-Math.abs(v)*.05;sy*=1+Math.abs(v)*.06}if(idle){sy*=1+.02*Math.sin(T*3.2);sx*=1-.01*Math.sin(T*3.2)}const lean=p.on&&!S.auto?cl(p.vx/2600,-.07,.07):0;g.save();g.translate(p.x,p.y);g.rotate(lean);g.scale(sx,sy);g.translate(-p.x,-p.y)}if(!(p.inv>0&&S.mode==='play'&&Math.floor(T*14)%2)){if(S.auto)rideBoard(D().kind,p.x,p.y,p.on?Math.sin(T*9)*.03:-.12);F4.tegn(ndt0,g,F4X(),p.x,p.y-(S.auto?9:0),1.05,p.f,{run:p.run,mv:!S.auto&&p.on&&Math.abs(p.vx)>15,air:!p.on,thr:p.thr>0,qc:QC(),fear:G('mod')?Math.min(FEAR(S.pos),2):FEAR(S.pos),diz:S.ci>0,gun:1,sw:p.sw||0,wm:WMODE()})}g.restore();if(p.rl>0&&S.mode==='play'){const u=1-p.rl;rr(p.x-20,p.y-96,40,8,4,INK);rr(p.x-18.5,p.y-94.5,37*u,5,2.5,'#8fdcff');txt('Lader …',p.x,p.y-104,9,PAPER,INK)}if(p.sw>0&&!calm){const u=p.sw/.2;g.globalAlpha=u*.8;g.strokeStyle='#fff6ea';g.lineWidth=5*u+1;g.beginPath();g.arc(p.x+p.f*10,p.y-34,50,p.f>0?-1.9:Math.PI-1.2,p.f>0?.3:Math.PI+1.9-(p.f>0?0:0));g.stroke();g.globalAlpha=1}
 alkTegn();if(S.imm>0&&S.mode==='play'&&!(S.imm<1&&Math.floor(T*10)%2)){g.globalAlpha=.28;el(p.x,p.y-25,30,35,'#8fe9ff');g.globalAlpha=1;g.strokeStyle='#d9faff';g.lineWidth=2.5;g.beginPath();g.ellipse(p.x,p.y-25,30,35,0,0,7);g.stroke()}if(S.amm>0&&S.mode==='play')for(let i=0;i<3;i++)star(p.x+Math.cos(T*6+i*2.1)*27,p.y-26+Math.sin(T*6+i*2.1)*12,6);if(S.slow>0&&S.mode==='play'){for(const i of[-9,0,9])el(p.x+i,p.y-66+(i?2:-1),8,i?6:8,'#8b96c4');for(let i=0;i<3;i++){const u=calm?.5:(T*1.5+i/3)%1;limb(1.6,'#9fd0ff',p.x-8+i*8,p.y-60+u*12,p.x-9+i*8,p.y-56+u*12)}}
 if(D().dark&&L.A0){const a=cl((L.A0-140-p.x)/220,0,1);if(a>0)darkDraw(c,p,a)}
 for(const o of S.bits){g.globalAlpha=1-o.t/.8;el(o.x,o.y,o.r,o.r,o.c)}g.globalAlpha=1;
 for(const o of S.pops){g.globalAlpha=Math.min(1,(1.3-o.t)*3);g.font='15px '+F;const h=g.measureText(o.s).width/2+6;txt(o.s,cl(o.x,c+h,c+vw-h),o.y-o.t*26,15,o.c,INK)}g.globalAlpha=1}
const vib=p=>{try{if(!calm&&navigator.vibrate&&store.get('qcVib',1))navigator.vibrate(p)}catch(e){}};
const VSQ={tang:'STILLE! ZCI!',bo:'Velkommen til campingpladsen!',jul:'Det kan du ikke reparere!',jari:'Gør det ordentligt!',palle:'Nej nej nej, lav det om!',luther:'Butler, tag ham!',lasse:'Jeg gør bare, hvad Monika siger …',morten:'Klar til monsterkamp?',jorgen:'Den kan bruges endnu!',jhh:'EVALUER SELV!',piet:'Budgettet er lukket.',kasper:'Hvad fanden!',tl:'Har du læst proceduren?',gl:'Lad os tage et møde om det.',amr:'BIP BIP. FLYT DIG.',tr:'Det står i overenskomsten!'};
// Boss- og spillerportrætter (fase 2). Kun grafik i VS-introen; gameplay-figurer er uændrede.
// Billederne hentes først, når de skal bruges (spilleren ved start, bossen når banen starter), så mobilen ikke henter 11 MB på én gang.
const PORTF={tang:'tang',bo:'bo',jul:'jul',jari:'jari',palle:'palle',luther:'luther',lasse:'lasse',morten:'morten',jorgen:'jorgen',jhh:'jan',piet:'piet',tl:'tl',gl:'gl',amr:'amr',tr:'tr'},PORT={};
const portLoad=k=>{if(PORT[k]||!(k in PORTF||k==='qc'))return;const i=new Image();i.decoding='async';i.onerror=()=>{i.bad=1};i.src=k==='qc'?'img/player/qc-player-vs.png':'img/bosses/'+PORTF[k]+'.png';PORT[k]=i};
const portOK=k=>{const i=PORT[k];return !!(i&&!i.bad&&!window.QCNOPORT&&i.complete&&i.naturalWidth>0)};
setTimeout(()=>portLoad('qc'),1500);
function vsDraw(){const v=S.vs;if(!v)return;const t=v.t,L0=v.len,W=cssW,H=cssH,inn=Math.min(1,t/.28),out=t>L0-.25?Math.max(0,(L0-t)/.25):1,e=u=>1-Math.pow(1-u,3),k=e(inn)*out,b=S.boss;
 g.globalAlpha=.55*k;g.fillStyle='#0c0a14';g.fillRect(0,0,W,H);g.globalAlpha=1;
 const sl=W*.08;g.save();g.translate(-W*(1-k),0);g.fillStyle=INK;g.beginPath();g.moveTo(0,H*.18);g.lineTo(W*.52+sl,H*.18);g.lineTo(W*.52-sl,H*.82);g.lineTo(0,H*.82);g.fill();g.fillStyle='#ffb21e';g.beginPath();g.moveTo(0,H*.2);g.lineTo(W*.515+sl,H*.2);g.lineTo(W*.515-sl,H*.8);g.lineTo(0,H*.8);g.fill();
 g.save();g.beginPath();g.moveTo(0,H*.2);g.lineTo(W*.515+sl,H*.2);g.lineTo(W*.515-sl,H*.8);g.lineTo(0,H*.8);g.clip();for(let n=0;n<9;n++){g.globalAlpha=.18;limb(14,'#fff',((n*90+T*400)%(W*.7))-80,H*.2,((n*90+T*400)%(W*.7))-140,H*.8)}g.globalAlpha=1;if(v.pp===undefined)v.pp=portOK('qc');if(v.pp){const sz=Math.min(H*.64,W*.34,460),pz=1+(t>.5&&!calm?.012*Math.sin(T*8+1):0);g.save();g.translate(W*.24,H*.8+2);g.scale(pz,pz);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(PORT.qc,-sz/2,-sz*.95,sz,sz);g.restore()}else{const ps=Math.min(2.6,H/150);ndt(W*.22,H*.8+6,ps,1,{qc:1,run:0,still:1})}g.restore();
 txt(store.get('ndtName','')||'QC',v.pp?W*.4:W*.27,v.pp?H*.3:H*.26,Math.min(26,W/26),INK);g.restore();
 g.save();g.translate(W*(1-k),0);g.fillStyle=INK;g.beginPath();g.moveTo(W,H*.18);g.lineTo(W*.48+sl,H*.18);g.lineTo(W*.48-sl,H*.82);g.lineTo(W,H*.82);g.fill();g.fillStyle='#d8262f';g.beginPath();g.moveTo(W,H*.2);g.lineTo(W*.485+sl,H*.2);g.lineTo(W*.485-sl,H*.8);g.lineTo(W,H*.8);g.fill();
 g.save();g.beginPath();g.moveTo(W,H*.2);g.lineTo(W*.485+sl,H*.2);g.lineTo(W*.485-sl,H*.8);g.lineTo(W,H*.8);g.clip();for(let n=0;n<9;n++){g.globalAlpha=.15;limb(14,'#fff',W-((n*90+T*400)%(W*.7))+80,H*.2,W-((n*90+T*400)%(W*.7))+20,H*.8)}g.globalAlpha=1;
 if(b&&v.pk===undefined)v.pk=portOK(b.k);if(b&&v.pk){const im=PORT[b.k],sz=Math.min(H*.64,W*.34,460),pz=1+(t>.5&&!calm?.015*Math.sin(T*9):0),cx=W*.76,by=H*.8+2;g.save();g.translate(cx,by);g.scale(-pz,pz);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(im,-sz/2,-sz*.95,sz,sz);g.restore()}else if(b){const bs=Math.min(2.2,H*.44/b.h);at(W*.76,H*.8+4,bs,()=>({tang,bo,jul,jari,palle,piet,luther,lasse,morten,jorgen,jhh,kasper,tl,gl,amr,tr})[b.k](-1,{lk:b.lk,st:'idle',sayT:0,walk:0,tell:t>.5,open:t>.5,dead:false,sq:0,hurt:false}))}g.restore();
 txt(D().boss,v.pk?W*.6:W*.72,v.pk?H*.3:H*.26,Math.min(30,W/22),'#fff',INK);g.restore();
 if(t>.22){const z=Math.min(1,(t-.22)/.18),sc=(1+(1-z)*1.6)*(1+(calm?0:.04*Math.sin(T*18)));g.save();g.translate(W/2,H*.5);g.scale(sc*out,sc*out);txt('VS',0,0,Math.min(90,W/8),SUN,INK);g.restore()}
 if(t>.55&&out>0){g.globalAlpha=Math.min(1,(t-.55)/.2)*out;const q='"'+(VSQ[b?b.k:'']||'')+'"';g.font=Math.min(22,W/30)+'px '+F;const tw=g.measureText(q).width+30,padOn=!document.getElementById('pad')||getComputedStyle(document.getElementById('pad')).display!=='none',qx=padOn?Math.min(W*.66,W-tw/2-8):W*.72,qy=padOn?H*.72:H*.88;rr(qx-tw/2,qy-18,tw,36,12,INK);rr(qx-tw/2+3,qy-15,tw-6,30,10,PAPER);txt(q,qx,qy,Math.min(22,W/30),INK);g.globalAlpha=1}}
function cdDraw(){const W=cssW,H=cssH,go=S.cd3<=0,n=Math.ceil(S.cd3),u=go?1-S.go/.6:1-(S.cd3-(n-1)),pop=go?1.1+u*.4:1.9-Math.min(1,u*4)*.9,a=go?Math.max(0,1-u*1.4):u>.82?(1-u)/.18:1;if(!go){g.globalAlpha=.35;g.fillStyle='#0c0a14';g.fillRect(0,0,W,H)}g.globalAlpha=Math.max(0,a);g.save();g.translate(W/2,H*.45);g.scale(pop,pop);if(!go){g.strokeStyle=SUN;g.lineWidth=8;g.beginPath();g.arc(0,0,Math.min(W,H)*.17,-Math.PI/2,-Math.PI/2+Math.PI*2*(1-u));g.stroke()}txt(go?'KØR!':String(n),0,0,Math.min(W,H)*(go?.2:.26),go?'#8cff5a':SUN,INK);g.restore();g.globalAlpha=1}
function hudToasts(){S.toasts=(S.toasts||[]).filter(o=>o.t<1.5);let y=WMODE()==='pistol'?92:78;for(const o of S.toasts){const u=o.t,a=u<.15?u/.15:u>1.2?(1.5-u)/.3:1,dx=(1-Math.min(1,u/.15))*-40;g.globalAlpha=a;rr(10+dx,y,78,26,9,'#3a1638d9');tool(o.k,26+dx,y+13,.5,false);txt('+1',62+dx,y+13.5,15,SUN);g.globalAlpha=1;y+=30}}
function hud(){const b=S.boss;let x=10;hudToasts();alkHud();if(S.f6)f6Hud();if(WMODE()==='pistol'&&S.p){const am=S.p.rl>0?0:(S.p.am??6);rr(10,70,62,16,6,'#3a1638d9');for(let i=0;i<6;i++)el(18+i*9.2,78,3.2,3.2,i<am?'#5fc8ff':'#5a4a6a')}
 const sec=Math.ceil(S.left),dd=S.chase?Math.max(0,Math.round((S.p.x-S.bandit.x-18)/10)):0,low=S.chase?dd<14:S.left<20,tm=S.chase?dd+' m':Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');rr(10,40,62,26,9,low&&S.mode==='play'&&Math.floor(T*4)%2?'#c4161c':'#3a1638d9');txt(tm,41,53.5,16,low?SUN:PAPER);
 rr(10,10,S.max*23+3,26,9,'#3a1638d9');for(let i=0;i<S.max;i++)at(23+i*23,23,i<S.life?1:.86,()=>{if(i<S.life&&F4.ikon(g,i+1>S.life?'hjerte2':'hjerte',0,0,22))return;const h=(c,z)=>{g.fillStyle=c;g.beginPath();g.moveTo(0,9*z);g.bezierCurveTo(-14*z,-1*z,-9*z,-11*z,0,-4.5*z);g.bezierCurveTo(9*z,-11*z,14*z,-1*z,0,9*z);g.fill()};h(INK,1.28);const hf=i<S.life&&i+1>S.life;h(i<S.life&&!hf?'#f2545b':'#7d5a7a',1);if(hf){g.save();g.beginPath();g.rect(-20,-20,20,40);g.clip();h('#f2545b',1);g.restore()}if(i<S.life)el(-3.6,-3,1.7,1.3,'#ffc0ba')});
 if(SHOP.wear&&!ARM()){rr(76,40,34,26,9,'#3a1638d9');at(93,53,.42,()=>{g.translate(-34,-24);gearIcon(SHOP.wear)})}if(TWO()&&SHOP.wear2&&!ARM()){rr(114,40,34,26,9,'#3a1638d9');at(131,53,.42,()=>{g.translate(-34,-24);gearIcon(SHOP.wear2)})}
 if(b&&b.k==='jorgen'&&b.st!=='dead'){const Q=cssW/2-62;rr(Q,46,124,23,9,b.coins>6?'#c4161c':'#3a1638d9');coinDraw(Q+14,57.5);txt('Jørgen: '+b.coins+'/10',Q+72,58,14,PAPER)}
 for(const[v,m,c,n]of[[S.imm,TAG('MAL')?6:4,'#8fe9ff','Immun'],[S.amm,TAG('MAL')?4.5:3,SUN,'Turbo']])if(v>0&&S.mode==='play'){const X=cssW/2-60,Yy=n==='Immun'?84:104;rr(X,Yy,120,16,8,'#3a1638d9');rr(X+2,Yy+2,Math.max(12,116*v/m),12,6,c);txt(n,X+60,Yy+8.5,12,PAPER,INK)}
 if(S.amb&&S.ambT>=0&&S.mode==='play'){const t=S.ambT,big=t<1,w=big?'KNOCK KNOCK!':'BANK! BANK! BANK!',sz=(big?44:38)*(1+Math.max(0,.25-((t%(big?.28:.25))))*.8),j=calm?0:rnd(-4,4);g.globalAlpha=Math.min(1,(2.3-t)*3);txt(w,cssW/2+j,cssH*.36+j,sz,big?SUN:'#ff5a4a',INK);if(!big)txt('Banditten er her!',cssW/2,cssH*.36+44,18,PAPER,INK);g.globalAlpha=1}
 if(S.mini){const m=S.mini,W2=Math.min(cssW-2*Math.max(28+S.max*23,124)-8,300),X=(cssW-W2)/2,Y=b&&b.st!=='dead'?48:12;rr(X,Y,W2,30,10,'#3a1638d9');txt('Banditten',X+50,Y+16,15,'#ff8a7a');rr(X+96,Y+8,W2-106,14,7,'#6b3565');if(m.hp>0)rr(X+96,Y+8,Math.max(14,(W2-106)*m.hp/m.max),14,7,'#ff5a4a')}
 if(b&&b.st!=='dead'){const side=Math.max(28+S.max*23,124),Y=12,W=Math.min(cssW-2*side-8,460),X=(cssW-W)/2,n=(run.spx==='wb'?'Kæmpe-':'')+D().boss;g.font='16px '+F;const tw=g.measureText(n).width+22;rr(X,Y,W,30,10,'#3a1638d9');txt(n,X+tw/2,Y+16,16,SUN);const q=W-tw-10;rr(X+tw,Y+8,q,14,7,'#6b3565');const rat=run.spx==='wb'?Math.max(0,(WB.left??WB.total)-((S.wb0||0)-b.hp))/WB.total:b.hp/b.max;if(rat>0)rr(X+tw,Y+8,Math.max(14,q*rat),14,7,'#f2545b');if(run.spx==='wb'){txt(Math.round((S.wb0||0)-b.hp)+' skade',cssW/2,Y+44,14,SUN,INK)}}
 if(S.tip>0&&!b){const y=Math.max(90,cssH*.27),z=Math.min(34,cssW/11);g.globalAlpha=Math.min(1,S.tip*2);txt((run.spx==='daily'?'Dagens udfordring: ':run.spx==='weekly'?'Ugens udfordring: ':run.spx==='rush'?'Boss rush '+(S.pos+1)+'/'+run.order.length+': ':'Bane '+(S.pos+1)+': ')+D().n,cssW/2,y,z,PAPER,INK);
  const t=S.pos?({jorgen:'Jørgen må ikke få 10 mønter',luther:'Flaskerne giver stålskjold eller slagkraft',lasse:'Bliver du ramt af tøj, bliver du langsom'})[D().kind]||['','Blå potion: immun. Gul potion: turbo','Gule plader flytter sig','Forvirret? Så går du modsat af det, du trykker','Hold hovedet koldt, hvis du kan','Du har kun 3 liv, og du kan glide i dine tårer','Han vil bare gerne snakke sikkerhed'][S.pos]||'':matchMedia('(hover:hover) and (pointer:fine)').matches?keyTip():'Hop oven på afvigelser, eller skyd dem';txt(t,cssW/2,y+z,Math.min(18,cssW/21),SUN,INK);g.globalAlpha=1}}
let FADE=0,FT=0;function draw(){alkUI();drawM();if(!S.bz)snowFx();if(S.vs&&S.mode==='play'){const dpr=cv.width/cssW;g.setTransform(dpr,0,0,dpr,0,0);vsDraw()}if((S.cd3>0||S.go>0)&&S.mode==='play'){const dpr=cv.width/cssW;g.setTransform(dpr,0,0,dpr,0,0);cdDraw()}const dpr=cv.width/cssW;S.wflash=Math.max(0,(S.wflash||0)-1/60);if(S.wflash>0&&!calm){g.setTransform(dpr,0,0,dpr,0,0);g.fillStyle='rgba(255,250,230,'+(S.wflash*1.6).toFixed(2)+')';g.fillRect(0,0,cssW,cssH)}if(S.flash>0&&S.mode==='play'){g.setTransform(dpr,0,0,dpr,0,0);const r=g.createRadialGradient(cssW/2,cssH/2,Math.min(cssW,cssH)*.3,cssW/2,cssH/2,Math.max(cssW,cssH)*.7);r.addColorStop(0,'#e5484d00');r.addColorStop(1,'rgba(229,72,77,'+(S.flash*1.6).toFixed(2)+')');g.fillStyle=r;g.fillRect(0,0,cssW,cssH)}const now=performance.now();if(FADE>0&&!calm){FADE=Math.max(0,FADE-(now-(FT||now))/1000);g.setTransform(dpr,0,0,dpr,0,0);g.fillStyle='rgba(12,10,20,'+Math.min(1,FADE*2.6).toFixed(2)+')';g.fillRect(0,0,cssW,cssH)}FT=now}
function drawM(){
 const z=S.boss?1:0;S.zoom=(S.zoom||0)+(z-(S.zoom||0))*.05;const asp=cssW/cssH;vw=Math.max(360+70*S.zoom,340*asp);sc=cssW/vw;vh=cssH/sc;GM=cssH<520&&touch?82:56;if(GM>56){vh=372;sc=cssH/vh;vw=cssW/sc}if(sc>SCMAX){sc=SCMAX;vw=cssW/sc;vh=cssH/sc}if(S.mode==='menu'&&!S.login&&!S.bz&&vh<HOMEH){vh=HOMEH;sc=cssH/vh;vw=cssW/sc}const gy=vh-(S.mode==='menu'&&GM>56?42:GM),dpr=cv.width/cssW;
 g.setTransform(dpr*sc,0,0,dpr*sc,0,0);if(S.bz){bzDraw();return}
 if(S.mode==='menu'){if(S.login){loginScene();return}homeScene(gy,!S.home);return}if(S.mode==='map'){mapScene(gy);g.setTransform(dpr,0,0,dpr,0,0);if(S.fmT>0)fmDraw();return}
 if(S.t3){t3Draw(gy);g.setTransform(dpr,0,0,dpr,0,0);if(['play','won','dead'].includes(S.mode))hud();return}
 const p=S.p,L=S.L;let tx=p.x+p.f*26-vw*.45;if(S.boss)tx=vw>L.A1-L.A0+40?(L.A0+L.A1-vw)/2:cl(p.x*.6+S.boss.x*.4-vw/2,L.A0-20,L.A1+20-vw);S.cam+=(Math.max(tx,-60)-S.cam)*.1;
 if(run.spx==='wb')wbBack(gy);else if(S.f6&&S.f6.def)f6Back(gy);else back(S.lv,S.cam,gy);const dim=run.spx==='wb'||S.f6&&S.f6.def?0:LVIMG[S.lv]&&lvOK(S.lv)?LVIMG[S.lv].DIM:[.34,.06,.2,.12,.2,.12,0,0,.04,.1,0,.12,0][S.lv];if(dim){g.globalAlpha=dim;g.fillStyle='#0d0a14';g.fillRect(0,0,vw,gy);g.globalAlpha=1}g.save();const k=calm?0:S.shake*14;g.translate(-S.cam+rnd(-k,k),gy+rnd(-k,k));world(gy);if(run.spx==='wb')wbFloor();g.restore();g.setTransform(dpr,0,0,dpr,0,0);afxDark((S.p.x-S.cam)*sc,(gy+S.p.y-26)*sc);if(['play','won','dead'].includes(S.mode))hud();if(S.fmT>0)fmDraw()}
function size(){const r=$('stage').getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);cssW=r.width||1;cssH=r.height||1;cv.width=cssW*d;cv.height=cssH*d;draw()}
const ro=new ResizeObserver(size);ro.observe($('stage'));
let last=0,acc=0;function loop(n){const d=Math.min(.05,(n-last)/1000||0);last=n;if(S.mode!=='pause'){acc+=d;while(acc>=1/120){step(1/120);acc-=1/120}draw()}requestAnimationFrame(loop)}
// ---- styring
const jump=()=>{buf=.12;keys.j=1};
for(const[id,k]of[['bL','l'],['bR','r'],['bJ','j'],['bT','t']]){const e=$(id),on=v=>{e.classList.toggle('on',!!v);if(v&&k==='j')jump();else keys[k]=v};
 e.addEventListener('pointerdown',v=>{v.preventDefault();wake();try{e.setPointerCapture(v.pointerId)}catch(x){}on(1)});for(const n of['pointerup','pointercancel','lostpointercapture'])e.addEventListener(n,()=>on(0));
 if(k==='l'||k==='r'){e.addEventListener('pointermove',v=>{if(!e.hasPointerCapture(v.pointerId))return;const a=$('bL').getBoundingClientRect(),m=$('bR').getBoundingClientRect(),right=v.clientX>(a.right+m.left)/2;keys.l=right?0:1;keys.r=right?1:0;$('bL').classList.toggle('on',!right);$('bR').classList.toggle('on',right)});
 for(const n of['pointerup','pointercancel'])e.addEventListener(n,()=>{keys.l=keys.r=0;$('bL').classList.remove('on');$('bR').classList.remove('on')})}}
const KB0={l:['ArrowLeft','KeyA'],r:['ArrowRight','KeyD'],j:['ArrowUp','Space'],t:['KeyX','KeyF'],d:['ArrowDown','KeyS'],p:['Escape','KeyP']},KACT=[['l','Løb til venstre'],['r','Løb til højre'],['j','Hop'],['t','Skyd'],['d','Ned (kun ID Buzz)'],['p','Pause']];
let KB=(()=>{const v=store.get('qcKeys',null),o=JSON.parse(JSON.stringify(KB0));if(v&&typeof v==='object')for(const k in o)if(Array.isArray(v[k]))o[k]=[v[k][0]||null,v[k][1]||null];return o})(),KM={};
function kbBuild(){KM={};for(const k of['l','r','j','t','d','p'])for(const c of KB[k])if(c&&KM[c]==null)KM[c]=k}kbBuild();
const keyName=c=>{if(!c)return'–';const m={ArrowLeft:'←',ArrowRight:'→',ArrowUp:'↑',ArrowDown:'↓',Space:'Mellemrum',Escape:'Esc',Enter:'Enter',ShiftLeft:'Shift',ShiftRight:'Højre Shift',ControlLeft:'Ctrl',ControlRight:'Højre Ctrl',AltLeft:'Alt',Tab:'Tab',Backquote:'½',Semicolon:'Æ',Quote:'Ø',BracketLeft:'Å',Comma:',',Period:'.',Slash:'-'};return m[c]||c.replace(/^Key/,'').replace(/^Digit/,'').replace(/^Numpad/,'Num ')};
const keyTip=()=>keyName(KB.l[0])+keyName(KB.r[0])+': løb · '+keyName(KB.j[0])+': hop · '+keyName(KB.t[0])+': skyd';
let KCAP=null;
function keysMenu(){wake();const box=mk('div','kbt');for(const[a,n]of KACT){const row=mk('div','kbr');row.append(mk('span','kbn',n));for(let i=0;i<2;i++){const b=mk('button','kbk'+(KCAP&&KCAP[0]===a&&KCAP[1]===i?' cap':''),KCAP&&KCAP[0]===a&&KCAP[1]===i?'Tryk en tast …':keyName(KB[a][i]));b.onclick=()=>{KCAP=[a,i];keysMenu()};row.append(b)}box.append(row)}
 box.append(mk('p','st',KCAP?'Tryk den tast, du vil bruge. Esc fortryder, Delete fjerner tasten.':'Klik på en tast for at ændre den. Hver handling kan have to taster.'));
 show('Taster','',[btn('Færdig',()=>{KCAP=null;menu()}),btn('Nulstil',()=>{KB=JSON.parse(JSON.stringify(KB0));store.set('qcKeys',KB);kbBuild();KCAP=null;keysMenu()},1)],panel(box),'menu')}
addEventListener('keydown',e=>{if(!KCAP)return;e.preventDefault();e.stopImmediatePropagation();const[a,i]=KCAP;KCAP=null;if(e.code==='Escape'&&!(a==='p'&&i===0)){keysMenu();return}if(e.code==='Delete'||e.code==='Backspace'){if(KB[a].filter(Boolean).length>1||i===1)KB[a][i]=null}else{for(const k in KB)for(let n=0;n<2;n++)if(KB[k][n]===e.code)KB[k][n]=null;KB[a][i]=e.code}store.set('qcKeys',KB);kbBuild();keysMenu()},true);
addEventListener('keydown',e=>{if(/^(INPUT|TEXTAREA)$/.test(e.target.tagName))return;const k=KM[e.code];if(k==='p'||(e.code==='Escape'&&!KM.Escape)){pause();return}if(!k||k==='d'||S.mode!=='play')return;e.preventDefault();if(e.repeat)return;wake();k==='j'?jump():keys[k]=1});
addEventListener('keyup',e=>{const k=KM[e.code];if(k&&k!=='p'&&k!=='d')keys[k]=0});addEventListener('contextmenu',e=>!/^(INPUT|TEXTAREA)$/.test(e.target.tagName)&&e.preventDefault());
function off(){Object.assign(keys,{l:0,r:0,j:0,t:0});for(const i of['bL','bR','bJ','bT'])$(i).classList.remove('on')}
const leave=()=>{off();if(S.mode==='play')pause()};window.ndtLeave=leave;addEventListener('blur',leave);document.addEventListener('visibilitychange',()=>document.hidden&&leave());
$('pause').onclick=e=>{e.currentTarget.blur();pause()};
{const hit=e=>{if(S.mode!=='map'||!S.chHit)return-1;const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/sc,y=(e.clientY-r.top)/sc;const h=S.chHit.find(q=>Math.abs(q[0]-x)<22&&Math.abs(q[1]-y)<22);return h?h[2]:-1};cv.addEventListener('pointerdown',e=>{if(S.mode==='map'&&S.afxHit&&S.afxHit.length){const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/sc,y=(e.clientY-r.top)/sc,a=S.afxHit.find(q=>Math.abs(q[0]-x)<17&&Math.abs(q[1]-y)<18);if(a){wake();S.afxSel=a[2];const f=AFXM[a[2]],t=$('toast');if(t){t.textContent='💀 '+_T(f[1])+': '+_T(f[2]);t.hidden=false;clearTimeout(S.afxTT);S.afxTT=setTimeout(()=>{t.hidden=true;S.afxSel=-1},4000)}return}}const i=hit(e);if(i>=0){wake();chOpen(i)}else if(S.mode==='map'&&S.lvHit&&S.lvHit.length){const r2=cv.getBoundingClientRect(),X=(e.clientX-r2.left)/sc,Y=(e.clientY-r2.top)/sc,L=S.lvHit.find(q=>Math.abs(q[0]-X)<24&&Math.abs(q[1]-Y)<26);if(L){wake();run.rp=L[2];run.rpw=run.w||1;run.st0=run.st;store.set('qcRun',run);fresh(L[2])}}});cv.addEventListener('pointermove',e=>{const i=hit(e);S.chHov=i;let cur=i>=0&&!run.ch[i].o?'pointer':'';if(!cur&&S.mode==='map'&&S.lvHit&&S.lvHit.length){const r2=cv.getBoundingClientRect(),X=(e.clientX-r2.left)/sc,Y=(e.clientY-r2.top)/sc;if(S.lvHit.find(q=>Math.abs(q[0]-X)<24&&Math.abs(q[1]-Y)<26))cur='pointer'}cv.style.cursor=cur})}
// ---- fuldskærm
const de=document.documentElement,fsEl=()=>document.fullscreenElement||document.webkitFullscreenElement,fsOk=()=>!!((document.fullscreenEnabled||document.webkitFullscreenEnabled)&&(de.requestFullscreen||de.webkitRequestFullscreen));
let toastT;const toast=t=>{const e=$('toast');e.textContent=t;e.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>e.hidden=true,9000)};
const noFs=()=>toast(/iPhone|iPod/.test(navigator.userAgent)?'iPhone tillader ikke fuldskærm her. Prøv Del og Føj til hjemmeskærm, og åbn spillet derfra. Tag en Gem-kode med, for det bliver et nyt gem.':'Din browser tillader ikke fuldskærm her. Åbn linket direkte i Chrome, og prøv igen.');
async function full(on){wake();if(!on){try{await(document.exitFullscreen||document.webkitExitFullscreen).call(document)}catch(e){}return}if(!fsOk()){noFs();return}
 try{await(de.requestFullscreen?de.requestFullscreen({navigationUI:'hide'}):de.webkitRequestFullscreen())}catch(e){noFs();return}$('toast').hidden=true;try{await screen.orientation.lock('landscape')}catch(e){}}
const fi=()=>{const on=!!fsEl();$('fs').setAttribute('aria-label',on?'Luk fuldskærm':'Fuldskærm');$('fs').innerHTML='<svg viewBox="0 0 24 24"><path d="'+(on?'M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5':'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5')+'"/></svg>'};fi();
for(const n of['fullscreenchange','webkitfullscreenchange'])document.addEventListener(n,fi);$('fs').onclick=e=>{e.currentTarget.blur();full(!fsEl())};$('turnfs').onclick=()=>full(true);$('del').setAttribute('aria-label','Del spillet');$('del').onclick=e=>{e.currentTarget.blur();snd(700,900,.06,'triangle',.05);shareGame()};$('turnfs').hidden=!fsOk();if(/; wv\)/.test(navigator.userAgent))$('fs').hidden=true;
const APP=matchMedia('(display-mode: fullscreen),(display-mode: standalone)').matches||navigator.standalone;if(APP){$('fs').hidden=true;$('turnfs').hidden=true}
if('serviceWorker'in navigator&&/github\.io$/.test(location.hostname))navigator.serviceWorker.register('sw.js').catch(()=>{});
const mi=()=>$('mute').innerHTML='<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9z"/>'+(muted?'<path d="M17 9l5 6M22 9l-5 6"/>':'<path d="M17 9q2 3 0 6M20 6q4 6 0 12"/>')+'</svg>';mi();
$('mute').onclick=e=>{e.currentTarget.blur();muted=!muted;mi();wake();store.set('ndtMute2',muted)};
//@@ALKYMI@@
if(location.hash==='#test')window.NT={AIT,GK,tegn6:(c,k,o)=>{const z=g;g=c;f6Krop(k,o);g=z},tegnPet:(c,i,x,y,s)=>{const z=g;g=c;g.save();g.translate(x,y);g.scale(s,s);petDraw(i,0,0,1,0);g.restore();g=z},get lvMax(){return lvMax},set lvMax(v){lvMax=v},get noPts(){return noPts()},get S(){return S},lvOK,LVIMG,LVP,LVPAR,LVOV,get vw(){return vw},get vh(){return vh},get GM(){return GM},bzStart,bzLevel,bzMenu,chOpen,get SHOP(){return SHOP},get ME(){return ME},CAT,F4X,shop,armory,figure,petDraw,trailDot,get T(){return T},billeder:()=>[HPIC,KPIC,KFIG].every(im=>im.naturalWidth>0),get DIPLOMTE(){return ACH.filter(a=>a[4]!=='e'&&a[0]!=='veteran').reduce((s,a)=>s+a[3],0)},F6,F6B,F6N,F6J,F6TAL,F6A,WBS,f6Start,f6Rens,f6Giv,f6Genbrug,f6Kan,f6Byg,f6BygPris,f6Op,f6OpPris,f6KanOp,f6Værdi,f6Rul,f6Fjer,f6Kilde,jagt,dybStart,dybBande,dybSlut,wb2Kamp,wb2Skade,lost,LANG,get mats(){return MATN()},F5,F5TAL,F5BYG,f5Skal,f5Omregn,f5Sejr,f5Pris,F5T,F5S,F5G,F5B,F5D,F5U,f5Rens,f5Lær,f5Nulstil,f5Point,f5Lv,f5Mis,f5Tæl,f5Hent,f5Frisk,f5Klar,f5Byt,f5Xp,karakter,get AST(){return AST},ALK,ALKO,ALKT,alkBryg,alkVælg,alkBrug,alkymist,alkRens,makeCode,readCode,useCode,saveShop,pause,cleared,get run(){return run},set run(v){run=v},step,draw,keys,jump,fresh,menu,map,hurt,bench,rack,HS,SB,LV,achGet,diplomas,set saved(v){saved=v}};
if(!lvMax&&board().some(r=>r.v&&(r.v<5?r.l>=6:r.l>=30))){lvMax=1;store.set('qcNiv',1)}for(let i=1;i<=lvMax;i++)givePrize(i);
if(!store.get('qcJanV',0)){store.set('qcJanV',1);if(SHOP.ach.includes('jhh')){givePrize('V1');achGet('veteran');saveShop()}}
menu();if(location.hash!=='#test'&&!/[?&]v=/.test(location.search)&&!wnShown&&!store.get('qcDiscl',0)){store.set('qcDiscl',1);disclaimer()}size();document.fonts?.ready.then(draw);requestAnimationFrame(loop)}

if(LANG==='en'){document.documentElement.lang='en';const W=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=W.nextNode()){const t=n.nodeValue.trim();if(t&&EN[t])n.nodeValue=n.nodeValue.replace(t,EN[t])}for(const e of document.querySelectorAll('[aria-label]')){const t=e.getAttribute('aria-label');if(EN[t])e.setAttribute('aria-label',EN[t])}}
