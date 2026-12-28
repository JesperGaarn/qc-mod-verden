"""Tester fase 5: bossens kuffert, sætbonusser, talenter, missioner, bytte af værktøj, gemte data og skærmene.

python tools/fase5test.py       gemmer docs/fase5/fase5.png. Kræver Playwright og Microsoft Edge eller Chromium.
Siden er kladdens egen (kladde/index.html#test). Gemte data ligger i en tom, midlertidig browserprofil.
"""
import base64,sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent));import arena,kamptest
from playwright.sync_api import sync_playwright
from alkymitest import server
HJÆLP="""()=>{window.QCAMB=0;window.QCMINI=[0,0,0,0,0,0];window.QCHID=0;window.D=1/120;window.R=[];window.ok=(n,v,x)=>R.push([n,!!v,x===undefined?'':JSON.stringify(x)]);
 window.NULSTIL=()=>{const F=NT.F5;F.xp=0;F.t={};F.b={};F.tør=0;F.del=0;F.m=null;NT.SHOP.eq={};NT.SHOP.arm=[];NT.SHOP.mat=[0,0,0,0,0,0];NT.saveShop();for(const k in NT.ALKO)NT.ALK.n[k]=0;NT.ALK.v=[]};
 window.BANE=(lv=0,x={},boss=1)=>{NT.run={order:[lv,...[0,1,2,3,4,5,6,7,8,9,10].filter(q=>q!==lv)],rate:[],lv:0,score:0,st:0,st0:0,w:1,up:{tryk:0,fart:0,sko:0,liv:0},...x};NT.fresh(0,false,lv);const S=NT.S;if(boss){S.p.x=S.L.A0+60;NT.step(D);S.vs=null;S.cd3=0}return S};
 window.TRIN=(s,f)=>{for(let i=0;i<Math.round(s*120);i++){const S=NT.S;S.cw=S.tw=99;S.left=99;f?f(i):S.p.inv=1;NT.step(D)}};
 window.SEJR=(lv=0,x={})=>{const S=BANE(lv,x);S.boss.y=0;S.boss.st='idle';S.boss.shield=0;S.boss.hp=.01;S.shots=[{x:S.boss.x,y:-40,v:0,u:0,t:0,m:1}];NT.step(D);const vandt=S.mode==='won';TRIN(3,()=>{});return vandt&&S.mode==='end'};
 window.FORM=n=>{const g=Math.random;let i=0;Math.random=()=>Array.isArray(n)?n[i++%n.length]:n;return()=>{Math.random=g}}}"""
KUFFERT="""()=>{const F=NT.F5,Q=NT.SHOP,sum=()=>Q.mat.reduce((a,b)=>a+b,0);
 NULSTIL();let g=FORM(.99);ok('en boss, der slås i kampen, giver en kuffert',SEJR(0));g();ok('kufferten har 2 stykker værktøj på niveau 1',sum()===2,Q.mat);ok('første sejr giver trofæ',F.b.tang===1&&/Nyt trofæ/.test(document.querySelector('.f5n').textContent));
 ok('erfaring: 60 og 10 for ikke at blive ramt',F.xp===70,F.xp);ok('gemt med det samme',JSON.parse(localStorage.getItem('qcF5')).xp===70);
 const før=[F.xp,sum(),F.b.tang];NT.cleared();ok('samme sejr kan ikke give belønning to gange',JSON.stringify([F.xp,sum(),F.b.tang])===JSON.stringify(før));
 NULSTIL();F.b.tang=3;g=FORM(.99);SEJR(0,{rp:1,rate:[0]});g();ok('en bane igen giver mindre: 1 stykke og halv erfaring',sum()===1&&F.xp===35&&F.tør===0&&F.del===0,[sum(),F.xp]);NULSTIL();F.tør=6;g=FORM(0);SEJR(0,{rp:1,rate:[0]});g();ok('en heldig gentagelse rører ikke tælleren mod den sikre del',Q.arm.length===1&&F.tør===6&&F.del===1,[Q.arm,F.tør]);
 NULSTIL();F.tør=10;g=FORM(.99);SEJR(0);ok('den 11. er ikke sikker',!Q.arm.length&&F.tør===11&&F.del===1);SEJR(1);g();ok('den 12. boss uden udrustning giver altid en del',Q.arm.length===1&&F.tør===0,Q.arm);ok('delen kræver ikke et højere niveau',NT.AIT[Q.arm[0]][5]<=1);
 NULSTIL();Q.arm=Object.keys(NT.AIT).filter(k=>NT.AIT[k][2]<3);const n0=Q.arm.length;F.tør=11;g=FORM(.99);SEJR(0);g();ok('ejer man alt, bliver delen til bossdele, og tælleren beholdes',Q.arm.length===n0&&sum()===2&&F.del===4&&F.tør===12,[sum(),F.del,F.tør]);
 const tal=[0,0,0,0];NULSTIL();let i=0;for(;i<1200;i++){Q.arm=[];F.tør=0;F.m=null;const S=BANE(0,{},0);S.mode='won';NT.cleared();if(Q.arm[0])tal[NT.AIT[Q.arm[0]][2]]++}const del=tal.reduce((a,b)=>a+b);ok('1200 kufferter: ca. 9 % med udrustning, mest almindelig, aldrig unik',del>70&&del<150&&tal[0]>tal[1]&&tal[3]===0,tal);
 for(const x of['daily','weekly','rush','wb']){NULSTIL();const S=BANE(0,{spx:x,wm:0,wk:'2026-01-07',dd:'2026-01-07',rl:5,rt:0},0);S.mode='won';try{NT.cleared()}catch(e){ok('fejl i '+x,0,String(e))}ok('ingen kuffert eller erfaring i udfordringen '+x,F.xp===0&&Q.arm.length===0&&sum()===0,[F.xp,sum()])}
 // alle bosser får trofæ, autobaner gør ikke
 NULSTIL();for(let l=0;l<NT.LV.length;l++){if(l===12)continue;const S=BANE(l,{},0);S.mode='won';NT.cleared()}ok('alle 16 bosser giver hver sit trofæ, og kun de',Object.keys(F.b).length===NT.F5B.filter(k=>NT.LV.some(x=>x.kind===k)).length&&Object.keys(F.b).length===16,Object.keys(F.b).length);
 return R}"""
TALENT="""()=>{const F=NT.F5,Q=NT.SHOP,T=NT.F5T;NULSTIL();NT.menu();
 ok('uden erfaring er der ingen point',NT.f5Point()===0&&!NT.f5Lær('blik'));ok('niveau 20 er det højeste',NT.f5Lv(99999).l===20&&NT.f5Lv(0).l===1&&NT.f5Lv(140).l===2&&NT.f5Lv(139).l===1);
 F.xp=99999;ok('19 point i alt, færre end der er trin',NT.f5Point()===19&&Object.values(T).reduce((a,x)=>a+x.m,0)>19);ok('næste talent er låst',!NT.f5Lær('greb'));NT.f5Lær('blik');NT.f5Lær('blik');ok('to trin låser det næste op',NT.f5Lær('greb'));NT.f5Lær('blik');ok('højst tre trin',!NT.f5Lær('blik')&&F.t.blik===3);
 NT.f5Nulstil();ok('nulstil giver alle point tilbage',NT.f5Point()===19);F.xp=4000;let k=0;while(NT.f5Lær(['blik','greb','bryg','tid'].find(t=>(F.t[t]|0)<T[t].m)))k++;ok('man kan aldrig bruge flere point, end man har',NT.f5Point()===0&&k===NT.f5Lv(4000).l-1&&k>2,k);
 BANE();ok('låst midt i en bane',!NT.f5Lær('tid')&&!NT.f5Nulstil());
 const med=(t,f)=>{NULSTIL();F.xp=99999;F.t=t;return f()},skade=(hp)=>{const S=BANE(),b=S.boss;b.y=0;b.st='idle';b.shield=0;if(hp)b.hp=b.max*hp;S.shots=[{x:b.x,y:-40,v:0,u:0,t:0,m:1}];const h=b.hp;NT.step(D);return h-b.hp};
 const s0=med({},()=>skade());ok('Skarpt blik giver 6 % skade',Math.abs(med({blik:3},()=>skade())/s0-1.06)<.001);ok('Afslutteren virker kun under en fjerdedel',Math.abs(med({slut:1},()=>skade(.2))/s0-1.15)<.001&&Math.abs(med({slut:1},()=>skade(.5))/s0-1)<.001);
 const l0=med({},()=>BANE()),l1=med({polst:2,tid:3},()=>BANE());ok('Ekstra polstring og God tid',l1.max===l0.max+1&&Math.round(l1.left-l0.left)===6,[l0.max,l1.max,l1.left-l0.left]);
 med({greb:3,'tå':3,puls:3},()=>BANE());ok('Fast greb, Let på tå og Rolig puls',NT.AST.blok===6&&NT.AST.fart===3&&Math.abs(NT.AST.pust-.3)<1e-9,NT.AST);
 med({'hjælp':1},()=>{const S=BANE();S.life=1;S.p.inv=0;NT.hurt('boss');ok('Førstehjælp redder én gang',S.mode==='play'&&S.life===.5&&S.p.inv>=2,S.life);S.p.inv=0;NT.hurt('boss');ok('anden gang dør man',S.mode==='dead')});
 med({},()=>{const S=BANE();S.life=1;S.p.inv=0;NT.hurt('boss');ok('uden Førstehjælp dør man',S.mode==='dead')});
 med({bryg:2},()=>{NT.ALK.n.fart=1;NT.ALK.v=['fart'];BANE();NT.alkBrug(0);ok('Stærk bryg giver 2 sekunder mere',NT.S.brew.fart===10,NT.S.brew.fart)});
 med({genbrug:1},()=>{let g=FORM(.1);NT.ALK.n.fart=2;NT.ALK.v=['fart'];BANE();NT.alkBrug(0);const a=NT.ALK.n.fart;const igen=NT.alkBrug(0);g();g=FORM(.5);BANE();NT.alkBrug(0);g();ok('Genbrug beholder eliksiren på lageret, men kun ét brug pr. bane',a===2&&!igen&&NT.ALK.n.fart===1,[a,NT.ALK.n.fart])});
 for(const x of['daily','weekly','rush','wb'])med({blik:3,polst:2,'hjælp':1,tid:3},()=>{Q.arm=['h2','s2','b2','l2','f2'];Q.eq={hjelm:'h2',skul:'s2',bryst:'b2',ben:'l2',stov:'f2'};BANE(0,{spx:x,wm:0,rl:5},0);ok('talenter og sæt er slået fra i '+x,!NT.AST.skade&&NT.AST.tid===6&&NT.AST.liv===.5,NT.AST)});
 // sæt
 const sæt=d=>{NULSTIL();Q.arm=d.slice();for(const k of d)Q.eq[NT.AIT[k][0]]=k;BANE(0,{},0);return NT.AST},grund=d=>{const t={};for(const k of d)for(const[n,v]of Object.entries(NT.AIT[k][3]))t[n]=(t[n]||0)+v;return t},forskel=d=>{const a=sæt(d),b=grund(d),o={};for(const n in a){const x=Math.round((a[n]-(b[n]||0))*100)/100;if(x)o[n]=x}return o};
 for(const s of NT.F5S){const g=Object.keys(s.b).map(Number);ok(s.n+': under grænsen gives intet',!Object.keys(forskel(s.d.slice(0,g[0]-1))).length);ok(s.n+': '+g[0]+' dele',JSON.stringify(forskel(s.d.slice(0,g[0])))===JSON.stringify(s.b[g[0]]),forskel(s.d.slice(0,g[0])));const alt={};for(const q of g)for(const n in s.b[q])alt[n]=(alt[n]||0)+s.b[q][n];const f=forskel(s.d);ok(s.n+': alle dele',Object.keys(alt).every(n=>f[n]===alt[n])&&Object.keys(f).length===Object.keys(alt).length,f)}
 NULSTIL();Q.eq={hjelm:'h1',skul:'s1',bryst:'b1'};BANE(0,{},0);ok('dele, man ikke ejer, tæller ikke med',!NT.AST.tid,NT.AST);
 return R}"""
MISSION="""()=>{const F=NT.F5,Q=NT.SHOP,ægte=Date.now;let nu=Date.parse('2026-12-28T12:00:00Z');Date.now=()=>nu;NULSTIL();NT.menu();NT.f5Frisk();const m=()=>NT.f5Mis(F.m);
 ok('tre daglige og to ugentlige',m().length===5&&new Set(m().slice(0,3).map(x=>x[0])).size===3&&m()[3][0]!==m()[4][0],m().map(x=>x[2]));ok('samme dag giver de samme',JSON.stringify(m())===JSON.stringify(m()));
 const x=m()[0];ok('kan ikke hentes for tidligt',!NT.f5Hent(0));NT.f5Tæl(x[0],x[1]+5);ok('tælleren stopper ved målet',F.m.n[0]===x[1]);const b=Q.bank,s=Q.mat.reduce((a,c)=>a+c,0),e=F.xp;ok('kan hentes',NT.f5Hent(0)&&Q.bank===b+3&&Q.mat.reduce((a,c)=>a+c,0)===s+3&&F.xp===e+40,[Q.bank-b,F.xp-e]);ok('kun én gang',!NT.f5Hent(0)&&Q.bank===b+3);
 const y=m()[1];NT.f5Tæl(y[0],99);const b2=Q.bank,uge=F.m.u,u3=F.m.n[3];nu+=864e5;NT.f5Frisk();ok('ny dag: klaret mission udbetales, og dagens tal nulstilles',Q.bank===b2+3&&F.m.n.slice(0,3).join()==='0,0,0'&&F.m.h.slice(0,3).join()==='0,0,0',[Q.bank-b2,F.m]);ok('ugens missioner fortsætter',F.m.u===uge&&F.m.n[3]===u3);
 const z=m()[3];if(z[0]!=='mission')NT.f5Tæl(z[0],999);else F.m.n[3]=z[1];const b3=Q.bank;ok('ugens mission kan hentes',NT.f5Hent(3)&&Q.bank===b3+12);nu+=7*864e5;NT.f5Frisk();ok('ny uge nulstiller',F.m.u!==uge&&F.m.n.join()==='0,0,0,0,0'&&F.m.h.join()==='0,0,0,0,0');
 const set=new Set();let fejl=0;for(let i=0;i<120;i++){nu+=864e5;NT.f5Frisk();const l=m();if(new Set(l.slice(0,3)).size!==3||l.some(q=>!q))fejl++;l.forEach(q=>set.add(q[2]))}ok('120 dage: altid gyldige, og alle 14 missioner kommer på tur',!fejl&&set.size===14,set.size);
 // rigtigt spil tæller
 nu=Date.parse('2026-12-28T12:00:00Z');NT.f5Frisk();for(let i=0;i<60&&!m().slice(0,3).some(q=>q[0]==='boss');i++){nu+=864e5;NT.f5Frisk()}const i=m().findIndex(q=>q[0]==='boss');F.m.n=[0,0,0,0,0];SEJR(0);ok('en boss slået i kampen tæller på missionen',F.m.n[i]===1,F.m.n);Date.now=ægte;
 // bytte
 NULSTIL();NT.menu();Q.mat=[3,0,0,0,0,2];ok('3 bliver til 1',NT.f5Byt(0,4)&&Q.mat.join()==='0,0,0,0,1,2',Q.mat);ok('ikke med 2, ikke til sig selv, ikke til noget ukendt',!NT.f5Byt(5,0)&&!NT.f5Byt(5,5)&&!(Q.mat[5]=9,NT.f5Byt(5,6))&&!NT.f5Byt(5,-1));
 return R}"""
GEM="""()=>{const F=NT.F5,Q=NT.SHOP,ren=q=>NT.f5Rens(q);NULSTIL();NT.menu();
 ok('tomme og ødelagte data giver en ny start',[null,5,'x',[],{t:5,b:'q',m:{}},{xp:-4}].every(q=>{const a=ren(q);return a.xp===0&&!Object.keys(a.t).length&&a.m===null}));ok('for mange talenter giver point tilbage',!Object.keys(ren({xp:60,t:{blik:3}}).t).length&&ren({xp:60,t:{blik:1}}).t.blik===1);ok('talent uden sit forrige fjernes',!Object.keys(ren({xp:99999,t:{slut:1}}).t).length);
 {let galt=[];for(let x=0;x<=6000;x+=7){let l=1,r=x;while(l<20&&r>=40+20*l){r-=40+20*l;l++}const q=NT.f5Lv(ren({xp:x}).xp);if(q.l!==l||l<20&&Math.abs(q.x/q.af-r/(40+20*l))>.01)galt.push(x)}ok('gammel erfaring bliver til samme niveau og samme andel af det næste',!galt.length,galt.slice(0,5));const a=ren({xp:1000});ok('omregnes kun én gang',ren(a).xp===a.xp&&a.v===2)}
 {Q.arm=['h1','t3'];Q.mat=[400,400,400,400,400,400];F.del=29;const klik=()=>{const e=[...document.querySelectorAll('.asel .card')].find(e=>/Kevlarhjelm/.test(e.textContent)),b=e.querySelector('.buy');b.click();return e.textContent};localStorage.setItem('qcNiv','5');NT.lvMax=3;NT.armory('hjelm');klik();ok('en episk del kan ikke bygges uden nok bossdele',!Q.arm.includes('h3')&&F.del===29);F.del=30;NT.armory('hjelm');const t=klik();ok('med nok bossdele kan den, og prisen trækkes',Q.arm.includes('h3')&&F.del===0&&Q.mat[0]===400-9*14&&/Bossdele 30\/30/.test(t),[Q.mat,t]);ok('det, man ejede i forvejen, er der stadig',Q.arm.includes('h1')&&Q.arm.includes('t3'))}
 {NULSTIL();const S=BANE(0,{rp:0,rate:[0]},0);S.bag=[0,0,0,0,0];S.mode='won';let g=FORM(.99);NT.cleared();g();ok('en bane igen giver halvdelen af værktøjet, rundet op',Q.mat[0]===3,Q.mat)}
 ok('priserne i butikken er hævet, og julestokke er uændrede',NT.CAT.g[2][5][1]===360&&NT.CAT.h[2][1][1]===25&&NT.CAT.w[2][4][1]===40);NULSTIL();NT.menu();
 F.xp=3000;F.t={blik:2,greb:1};F.b={tang:3,tr:1};F.tør=2;F.del=17;NT.f5Frisk();F.m.n=[1,0,0,3,0];const før=JSON.stringify(F),kode=NT.makeCode();NULSTIL();F.xp=0;NT.useCode(NT.readCode(kode));ok('gem-koden bevarer det hele',JSON.stringify(F)===før,[før,JSON.stringify(F)]);
 const d=NT.readCode(kode);delete d.f;F.xp=777;NT.useCode(d);ok('en gammel kode uden fase 5 sletter intet',F.xp===777);const l=NT.readCode(NT.makeCode());ok('koden er stadig kort nok til at kopiere',NT.makeCode().length<6000,NT.makeCode().length);
 return R}"""
SKÆRM="""()=>{const F=NT.F5,Q=NT.SHOP,W=innerWidth,H=innerHeight,ud=[];NULSTIL();F.xp=99999;F.t={blik:3,greb:2,tid:2};for(const k of NT.F5B)F.b[k]=12;Q.mat=[99,99,99,99,99,99];Q.arm=['h2','s2','b2'];Q.eq={hjelm:'h2',skul:'s2',bryst:'b2'};NT.f5Frisk();F.m.n=[999,999,999,999,999].map((_,i)=>NT.f5Mis(F.m)[i][1]);
 const boks=e=>e.getBoundingClientRect(),inde=e=>{const r=boks(e);return r.width>0&&r.left>=-.5&&r.top>=-.5&&r.right<=W+.5&&r.bottom<=H+.5},over=(a,b)=>{a=boks(a);b=boks(b);return a.left<b.right-1&&b.left<a.right-1&&a.top<b.bottom-1&&b.top<a.bottom-1};
 const se=(n,sel,min)=>{const l=[...document.querySelectorAll('#ex '+sel)],b=[...document.querySelectorAll('#ex button')],f=[];if(!l.length)f.push('intet');for(const e of[...l,...b])if(!inde(e))f.push('ude: '+e.textContent.slice(0,20));for(const e of b){if(over(e,document.getElementById('back')))f.push('under Menu: '+e.textContent);if(e.offsetHeight<min||e.offsetWidth<min)f.push('lille '+e.offsetHeight+': '+e.textContent)}for(const e of document.querySelectorAll('#ex .card strong,#ex .card span,#ex button,#ex .f5p b,#ex .f5h,#ex .f5i p'))if(e.scrollWidth>e.clientWidth+2&&getComputedStyle(e).display!=='inline')f.push('afskåret: '+e.textContent.slice(0,24));ud.push([n,!f.length,f.slice(0,4).join(' · ')])};
 NT.menu();{const k=document.querySelector('.kbtn'),f=[];if(!k||!inde(k))f.push('ude');else for(const id of['del','fs','mute'])if(document.getElementById(id)&&!document.getElementById(id).hidden&&over(k,document.getElementById(id)))f.push('over '+id);if(k&&k.offsetHeight<44)f.push('lille');if(k&&over(k,document.querySelector('.mbtn')))f.push('over Menu');ud.push(['hjem',!f.length,f.join()])}
 for(const[k,s]of[['mis','.card'],['tal','.f5g'],['sæt','.card'],['tro','.f5p div']]){NT.karakter(k);se(k,s,44)}{const e=document.querySelector('.f5h');ud.push(['forklaringen om kufferten kan ses',!!e&&inde(e),e?Math.round(boks(e).bottom):0])}NT.alkymist('byt');se('byt','.card',44);return ud}"""
KÆDE="""()=>{const F=NT.F5,Q=NT.SHOP,klik=t=>{const b=[...document.querySelectorAll('#over button')].find(b=>b.textContent.startsWith(t)&&!b.disabled);if(b)b.click();return!!b};NULSTIL();NT.menu();NT.f5Frisk();
 F.tør=7;let g=FORM(.99);for(let i=0;i<5;i++)SEJR(i);g();ok('fem bosser giver værktøj, trofæer, niveau og en sikker del',Object.keys(F.b).length===5&&Q.arm.length===1&&NT.f5Point()>=1&&Q.mat.some(n=>n>=9),[F.xp,Q.arm,Q.mat]);
 NT.menu();ok('prikken på Karakter viser, at der er noget nyt',document.querySelector('.kbtn').classList.contains('nyt'));ok('knappen åbner skærmen',klik('★ Karakter')&&!!document.querySelector('.f5'));
 F.m.n[0]=NT.f5Mis(F.m)[0][1];NT.karakter('mis');const te=Q.bank;ok('missionen hentes med et klik',klik('Hent')&&Q.bank===te+3);ok('fanen Talenter åbnes',klik('Talenter'));ok('et talent læres med to klik',klik('God tid')&&klik('Lær')&&F.t.tid===1,F.t);
 NT.alkymist('byt');Q.mat=[9,0,0,0,0,0];NT.alkymist('byt');const c=()=>[...document.querySelectorAll('.byt .buy')];c()[1].click();c()[1].click();c()[2].click();ok('9 af én slags byttes til tre andre',Q.mat.join()==='0,2,1,0,0,0',Q.mat);
 Q.mat=[2,1,1,0,0,0];NT.alkymist('bryg');ok('og kan brygges',klik('Bryg')&&(document.querySelector('.alk .card .buy').click(),NT.ALK.n.stun===1),NT.ALK.n);
 const k=Q.arm[0];Q.eq={[NT.AIT[k][0]]:k};const S=BANE(5,{},0);ok('næste bane har talentets 2 sekunder',(NT.AST.tid||0)===2+(NT.AIT[k][3].tid||0),NT.AST);return R}"""
STR=[(568,320),(667,375),(740,360),(844,390),(915,412),(1024,576),(1024,768),(1280,720),(1920,1080)]
def side(b,s,w=1024,h=576,en=0,tæt=1):
    g=b.new_page(viewport={'width':w,'height':h},device_scale_factor=tæt);g.fejl=[];g.on('pageerror',lambda e:g.fejl.append(str(e)));g.add_init_script("localStorage.setItem('qcEpoch','2')"+(";localStorage.setItem('qcLang','\"en\"')" if en else ''))
    g.goto(f'http://127.0.0.1:{s.server_port}/kladde/index.html#test');g.wait_for_function('window.F4&&F4.klar()&&!!window.NT&&NT.billeder()',polling=100,timeout=20000);g.evaluate(HJÆLP);return g
def job(n):
    s=server();ud=[]
    with sync_playwright() as p:
        b=kamptest.browser(p)
        if n in('KUFFERT','TALENT','MISSION','GEM','KÆDE'):
            g=side(b,s);ud=g.evaluate(globals()[n]);ud.append((f'ingen fejl i siden: {n}',not g.fejl,'; '.join(g.fejl)[:300]))
            if n=='GEM':
                g.evaluate("()=>{NT.F5.xp=1234;NT.f5Xp(1)}");g.reload();g.wait_for_function('!!window.NT');ud.append(('genindlæsning beholder erfaringen',g.evaluate('NT.F5.xp')==1235,''))
                g.evaluate("localStorage.setItem('qcF5','{ødelagt')");g.reload();g.wait_for_function('!!window.NT');ud.append(('ødelagt gemmefil stopper ikke spillet',g.evaluate('NT.F5.xp')==0 and not g.fejl,'; '.join(g.fejl)))
        elif n=='BILLEDE':
            h=''
            for t,js in(('Missioner',"NT.karakter('mis')"),('Talenter',"NT.karakter('tal')"),('Sæt',"NT.karakter('sæt')"),('Trofæer',"NT.karakter('tro')"),('Udrustning',"NT.F5.del=14;NT.armory('hjelm')"),('Bossens kuffert',"NT.F5.xp=0;NT.F5.t={};NT.F5.b={};NT.F5.tør=11;SEJR(0)"),('Byt værktøj',"NT.alkymist('byt')")):
                g=side(b,s,844,390,tæt=2);g.evaluate("()=>{NULSTIL();const F=NT.F5,Q=NT.SHOP;F.xp=16000;F.t={blik:3,greb:2,tid:2,'tå':1};F.b={tang:4,bo:2,jul:1,jari:1,palle:1,piet:1,tl:1,gl:2};Q.mat=[9,4,3,2,1,7];Q.arm=['h2','s2','b2','l1'];Q.eq={hjelm:'h2',skul:'s2',bryst:'b2',ben:'l1'};NT.f5Frisk();const m=NT.f5Mis(F.m);F.m.n=[1,m[1][1],0,4,0];NT.menu();"+js+"}")
                g.wait_for_timeout(3400 if 'kuffert' in t else 900);h+=f'<div><b>{t}</b><img src="data:image/png;base64,{base64.b64encode(g.screenshot()).decode()}"></div>';ud.append((f'billede: {t}',not g.fejl,'; '.join(g.fejl)[:200]));g.close()
            v=b.new_page(viewport={'width':1640,'height':600});v.set_content('<style>body{margin:8px;font:16px system-ui;display:grid;grid-template-columns:1fr 1fr;gap:8px}img{width:100%}</style>'+h);(arena.ROOT/'docs/fase5').mkdir(parents=True,exist_ok=True);v.screenshot(path=str(arena.ROOT/'docs/fase5/fase5.png'),full_page=True)
        else:
            _,en,w,h=n;g=side(b,s,w,h,en);r=g.evaluate(SKÆRM);ud=[(f'{w}x{h} {"engelsk" if en else "dansk"}: {a}',o,x) for a,o,x in r]
            if en:
                t=g.evaluate("()=>{let t='';for(const k of['mis','tal','sæt','tro']){NT.karakter(k);t+=document.getElementById('ex').textContent}for(const k in NT.F5T){[...document.querySelectorAll('.f5 .alkf button')][1].click();const l=Object.values(NT.F5G).flatMap(x=>x.t);document.querySelectorAll('.f5g button')[l.indexOf(k)].click();t+=document.querySelector('.f5i').textContent}for(const l of[NT.F5D,NT.F5U])for(const x of l)t+=x[2]+' ';return t.replaceAll('Jørgen','')}")
                rest=[c for c in 'æøåÆØÅ' if c in t];ud.append((f'{w}x{h} engelsk: ingen danske bogstaver tilbage',not rest,' '.join(x for x in t.split() if any(c in x for c in 'æøåÆØÅ'))[:200]))
            ud.append((f'{w}x{h}: ingen fejl i siden',not g.fejl,'; '.join(g.fejl)[:200]))
        b.close()
    s.shutdown();return ud
if __name__=='__main__':
    J=['KUFFERT','TALENT','MISSION','GEM','KÆDE','BILLEDE']+[('S',en,w,h) for w,h in STR for en in(0,1)];bad=0
    with ProcessPoolExecutor(4) as e:
        for r in e.map(job,J):
            for n,o,x in r:bad+=not o;print('PASS' if o else 'FAIL',n,x,flush=True)
    sys.exit(bool(bad))
