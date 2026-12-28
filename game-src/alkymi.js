// ===== Alkymisten: brygning, medbragte eliksirer og brug i banen =====
// Regler (godkendt af Jesper 28/12-2026): højst to FORSKELLIGE eliksirer med i en bane, og hver kan bruges én gang pr. bane.
// Alle tal her er foreløbige og kan justeres frit. m = materialer til én eliksir i rækkefølgen T1 (UT-Pod, F90, F400).
const ALKT={stun:{sek:1.6,pause:6},skade:{sek:8,x:1.5},skjold:{sek:15},fart:{sek:8,x:1.3},helbred:{liv:2}},ALKMAX=9;
const ALKO={stun:{n:'Stun-granat',t:'Kastes mod bossen og bedøver kort. Rammer du forbi, er den brugt.',m:[2,1,1],c:'#8fd6ff'},skade:{n:'Slagkraft',t:'Mere skade i '+ALKT.skade.sek+' sekunder.',m:[1,2,1],c:'#ff8a4a'},skjold:{n:'Stålskjold',t:'Tager det næste slag for dig. Holder i '+ALKT.skjold.sek+' sekunder.',m:[1,1,2],c:'#c3cfdd'},fart:{n:'Overgear',t:'Løb hurtigere i '+ALKT.fart.sek+' sekunder.',m:[3,1,0],c:'#8cff5a'},helbred:{n:'Helbredseliksir',t:'Giver op til '+ALKT.helbred.liv+' liv tilbage.',m:[1,3,0],c:'#ff7fa8'}};
const ALKK=Object.keys(ALKO);
// Lageret ligger i sin egen nøgle, så en ældre udgave af spillet ikke kan komme til at slette det.
function alkRens(q){const a={n:{},v:[]};for(const k of ALKK)a.n[k]=Math.max(0,Math.min(ALKMAX,Math.floor(+q?.n?.[k])||0));if(Array.isArray(q?.v))for(const k of q.v)if(ALKO[k]&&!a.v.includes(k)&&a.v.length<2)a.v.push(k);return a}
const ALK=alkRens(store.get('qcAlk',null)),alkGem=()=>store.set('qcAlk',ALK);
const alkKode=()=>[ALKK.map(k=>ALK.n[k]),ALK.v.map(k=>ALKK.indexOf(k))],alkFraKode=q=>{if(!Array.isArray(q)||!Array.isArray(q[0]))return;Object.assign(ALK,alkRens({n:Object.fromEntries(ALKK.map((k,i)=>[k,q[0][i]])),v:(Array.isArray(q[1])?q[1]:[]).map(i=>ALKK[i])}));alkGem()};
// I en bane må valget ikke ændres. Det gælder også pause, og når banen lige er slut.
const alkÅben=()=>!!S&&['menu','map','over','end'].includes(S.mode);
function alkBryg(k){const o=ALKO[k];if(!alkÅben()||!o||ALK.n[k]>=ALKMAX||!o.m.every((n,i)=>SHOP.mat[i]>=n))return false;o.m.forEach((n,i)=>SHOP.mat[i]-=n);ALK.n[k]++;alkGem();saveShop();return true}
function alkVælg(k){if(!alkÅben()||!ALKO[k])return false;const i=ALK.v.indexOf(k);if(i>=0){ALK.v.splice(i,1);alkGem();return true}if(ALK.v.length>=2||!(ALK.n[k]>0))return false;ALK.v.push(k);alkGem();return true}
const alkMed=()=>ALK.v.filter(k=>ALK.n[k]>0),alkIkon=k=>{const e=mk('img','alki');e.src='img/alkymi/'+k+'.webp';e.alt='';e.draggable=false;return e};
function alkymist(fane='bryg',retur){if(!alkÅben())return;wake();const box=mk('div','bench alk'),w=mk('div','cards wide'),sted=retur?'map':'menu',igen=f=>alkymist(f,retur);
 if(fane==='med'){const pl=mk('div','alkp');for(const i of[0,1]){const k=ALK.v[i],b=mk('button','alks'+(k?' fuld':''));if(k){b.append(alkIkon(k),mk('span','',ALKO[k].n),mk('b','',ALK.n[k]>0?'Fjern':'Udsolgt'));b.onclick=()=>{alkVælg(k);igen('med')}}else{b.append(mk('span','','Tom plads '+(i+1)));b.disabled=true}pl.append(b)}box.append(pl)}else if(fane==='bryg')box.append(invRow());if(fane==='byt')f5BytVis(box,igen);else{const hj=mk('p','asum alkh',fane==='med'?'Tag op til to forskellige eliksirer med. Hver kan bruges én gang pr. bane.':'Bryg eliksirer af det udstyr, du samler på banerne.');box.append(hj);
 for(const k of ALKK){const o=ALKO[k],med=ALK.v.includes(k),e=mk('div','card'+(fane==='med'&&med?' sel':''));e.append(alkIkon(k),mk('strong','',o.n),mk('span','alkt',o.t));
  if(fane==='bryg'){const c=mk('div','cost');o.m.forEach((n,i)=>{if(n){const t=mk('span',SHOP.mat[i]>=n?'ok':'');t.title=MATN()[i];t.setAttribute('aria-label',MATN()[i]+' '+Math.min(SHOP.mat[i],n)+'/'+n);t.append(icon(20,18,()=>tIcon(i,10,10,.46)),mk('b','',n));c.append(t)}});const fuld=ALK.n[k]>=ALKMAX,b=mk('button','buy',fuld?'Fuldt lager':'Bryg');b.disabled=fuld||!o.m.every((n,i)=>SHOP.mat[i]>=n);b.onclick=()=>{if(alkBryg(k)){[420,640,980].forEach((f,i)=>setTimeout(()=>snd(f,f*1.25,.14,'sine',.08),i*90));igen('bryg')}};e.append(c,mk('span','nt','På lager: '+ALK.n[k]),b)}
  else{const b=mk('button','buy',med?'Fjern':ALK.n[k]<1?'Ikke på lager':ALK.v.length>1?'Pladser fyldt':'Tag med');b.disabled=!med&&(ALK.n[k]<1||ALK.v.length>1);b.onclick=()=>{if(alkVælg(k)){snd(600,1000,.12,'triangle',.08);igen('med')}};e.append(mk('span','nt','På lager: '+ALK.n[k]),b)}w.append(e)}}
 const f1=btn('Bryg',()=>igen('bryg'),1),f2=btn('Medbring ('+ALK.v.length+'/2)',()=>igen('med'),1);const f3=btn('Byt',()=>igen('byt'),1);({bryg:f1,med:f2,byt:f3})[fane].classList.add('on');for(const x of[f1,f2,f3])x.classList.add('sm');const fr=mk('div','alkf');fr.append(f1,f2,f3);box.prepend(fr);if(fane!=='byt')box.append(w);
 show('Alkymisten','',[],box,sted);retur?topBack(retur,'Kortet'):topBack()}
// ---- i banen. S.brew findes kun, når eliksirer er tilladt. Udfordringer med fælles rekordliste er uden eliksirer.
let alkSidst=null;
function alkStart(boss){if(run.spx&&!f6Prog())return null;const s=boss&&alkSidst?alkSidst.s:[0,1].map(i=>{const k=ALK.v[i];return k?{k,u:0,tom:!(ALK.n[k]>0)}:null});return alkSidst={s,skade:0,skjold:0,fart:0,kast:[]}}
const alkLåst=()=>S.mode!=='play'||!!S.vs||S.cd3>0;
function alkNej(k){const p=S.p,b=S.boss;if(k==='stun')return b&&b.st!=='dead'&&b.st!=='enter'?'':'Gem den til bossen';if(k==='helbred')return S.life<S.max?'':'Du har fuldt liv';if((k==='fart'||k==='skade')&&(S.t3||S.auto))return'Virker ikke her';return''}
// Hele forbruget sker i ét hug, så to hurtige tryk aldrig kan bruge den samme eliksir to gange.
function alkBrug(i){const B=S.brew;if(!B||alkLåst())return false;const s=B.s[i];if(!s||s.u||s.tom||!(ALK.n[s.k]>0))return false;const k=s.k,p=S.p,nej=alkNej(k);if(nej){pop(p.x,p.y-70,nej,PAPER);return false}
 s.u=1;if(!(f5R('genbrug')&&Math.random()<.2))ALK.n[k]--;alkGem();f5Tæl('eliksir');const o=ALKO[k];pop(p.x,p.y-72,o.n+'!',o.c);[520,780,1170].forEach((f,i)=>setTimeout(()=>snd(f,f*1.2,.12,'triangle',.07),i*60));
 if(k==='stun'){const b=S.boss,t=.5,x=b.x-p.x,y=Math.min(0,b.y)-BH(b)*.5-(p.y-34);B.kast.push({x:p.x,y:p.y-34,vx:cl(x/t,-620,620),vy:y/t-.5*900*t,t:0});p.thr=.15;if(Math.abs(x)>4)p.f=x<0?-1:1}
 else if(k==='helbred'){S.life=Math.min(S.max,S.life+ALKT.helbred.liv);ring(p.x,p.y-26,o.c,46)}
 else{B[k]=f5Sek(k);ring(p.x,p.y-26,o.c,46)}return true}
const alkX=k=>S.brew&&S.brew[k]>0?ALKT[k].x:1;
// Skjoldet tager ét slag. Kaldes fra hurt, efter at usårlighed og blokering er prøvet.
function alkSkjold(){const B=S.brew,p=S.p;if(!B||!(B.skjold>0))return false;B.skjold=0;p.inv=.9;pop(p.x,p.y-90,'Skjoldet tog det!',ALKO.skjold.c);ring(p.x,p.y-26,ALKO.skjold.c,52);burst(p.x,p.y-26,ALKO.skjold.c,10);snd(1300,500,.2,'square',.06);return true}
function alkStep(d){const B=S.brew,b=S.boss;if(!B)return;for(const k of['skade','skjold','fart'])if(B[k]>0)B[k]=Math.max(0,B[k]-d);
 if(b&&b.stunP>0)b.stunP-=d;
 B.kast=B.kast.filter(o=>{o.t+=d;o.vy+=900*d;o.x+=o.vx*d;o.y+=o.vy*d;if(b&&b.st!=='dead'&&Math.abs(o.x-b.x)<BW(b)+6&&o.y>b.y-BH(b)-10&&o.y<b.y+8){burst(o.x,o.y,ALKO.stun.c,14);ring(o.x,o.y,ALKO.stun.c,60);snd(180,60,.3,'sawtooth',.09);
   if(b.stunP>0||b.st==='enter')pop(b.x,b.y-BH(b)-24,'Immun!',PAPER);else{b.stunV=1;b.stunP=ALKT.stun.sek+ALKT.stun.pause}return false}
  if(o.y>=0){burst(o.x,-4,ALKO.stun.c,10);snd(220,90,.18,'sawtooth',.06);pop(o.x,-40,'Forbi!',PAPER);return false}return o.t<3});}
// En bedøvet boss afbryder sit angreb og gør intet. Ting, der allerede flyver, flyver videre. Er han i luften, virker det, når han lander.
function alkBoss(d,b,p,L){if(b.stunV&&b.st!=='dead'&&b.st!=='enter'&&b.y>=0&&b.st!=='leap'){b.stunV=0;b.stun=ALKT.stun.sek;b.st='idle';b.t=0;b.tl=0;b.told=0;b.back=0;pop(b.x,-BH(b)-24,'Bedøvet!',ALKO.stun.c)}
 if(!(b.stun>0)||b.st==='dead')return bossStep(d,b,p,L);b.stun-=d;const f=b.f,x=b.x;b.st='stun';b.t=-d;b.stp=null;b.sc=Math.max(b.sc||0,1);bossStep(d,b,p,L);if(b.st==='stun'){b.st='idle';b.t=0;b.f=f;b.x=x}}
// ---- tegning
function alkTegn(){const B=S.brew,p=S.p;if(!B)return;for(const o of B.kast){g.save();g.translate(o.x,o.y);g.rotate(calm?0:o.t*9);if(!F4.ikon(g,'b-stun',0,0,20,26))el(0,0,8,8,ALKO.stun.c);g.restore()}
 if(S.mode!=='play')return;if(B.skjold>0){const v=B.skjold<2&&Math.floor(T*6)%2?.25:.8;g.globalAlpha=v;g.strokeStyle=ALKO.skjold.c;g.lineWidth=3.5;g.beginPath();g.ellipse(p.x,p.y-26,33,38,0,0,7);g.stroke();g.globalAlpha=v*.18;el(p.x,p.y-26,33,38,'#eef5ff');g.globalAlpha=1}
 if(B.skade>0)for(let i=0;i<3;i++){const a=(calm?0:T*5)+i*2.09;poly(ALKO.skade.c,p.x+Math.cos(a)*24-3,p.y-24+Math.sin(a)*13,p.x+Math.cos(a)*24+3,p.y-24+Math.sin(a)*13,p.x+Math.cos(a)*24,p.y-34+Math.sin(a)*13)}
 if(B.fart>0&&Math.abs(p.vx)>60)for(let i=0;i<3;i++)limb(2.5,ALKO.fart.c,p.x-p.f*(20+i*5),p.y-12-i*13,p.x-p.f*(36+i*7),p.y-12-i*13);
 const b=S.boss;if(b&&b.stun>0&&b.st!=='dead')for(let i=0;i<4;i++){const a=(calm?0:T*4)+i*1.57;if(!F4.ikon(g,'stjerne',b.x+Math.cos(a)*30,b.y-BH(b)-14+Math.sin(a)*8,14))el(b.x+Math.cos(a)*30,b.y-BH(b)-14+Math.sin(a)*8,4,4,SUN)}}
// Aktive virkninger vises under pauseknappen, adskilt fra Immun og Turbo i midten.
function alkHud(){const B=S.brew;if(!B||S.mode!=='play')return;let y=62;for(const k of['skjold','skade','fart'])if(B[k]>0){const X=cssW-130;rr(X,y,120,18,8,'#3a1638d9');rr(X+2,y+2,Math.min(116,Math.max(12,116*B[k]/f5Sek(k))),14,6,ALKO[k].c);txt(ALKO[k].n,X+60,y+9.5,12,PAPER,INK);y+=22}}
// Knapperne er rigtige knapper, så de virker med touch, mus og skærmlæser. De skrives kun om, når noget ændrer sig.
let alkSig='';
function alkUI(){const e=$('brew'),B=S.brew,vis=!!B&&B.s.length>0&&(S.mode==='play'||S.mode==='pause'),sig=vis?JSON.stringify([B.s,alkLåst()]):'';if(sig===alkSig)return;alkSig=sig;e.hidden=!vis;if(!vis)return;
 B.s.forEach((s,i)=>{const b=e.children[i],brugt=!!s&&!!s.u,tom=!s||!!s.tom;b.className=tom&&!brugt?'tom':brugt?'brugt':'';b.disabled=tom||brugt||alkLåst();const n=s?ALKO[s.k].n:'';b.setAttribute('aria-label',!s?'Tom eliksirplads':n+(brugt?': brugt':s.tom?': ikke på lager':': kan bruges én gang'));b.replaceChildren();if(!s)return;b.append(alkIkon(s.k),mk('b','',brugt||tom?'0/1':'1/1'),mk('i','',brugt?'BRUGT':tom?'TOM':String(i+1)))})}
{const e=mk('div');e.id='brew';e.hidden=true;for(const i of[0,1]){const b=mk('button');b.type='button';b.addEventListener('pointerdown',v=>{v.preventDefault();v.stopPropagation();wake();alkBrug(i)});e.append(b)}$('stage').append(e)}
addEventListener('keydown',e=>{if(/^(INPUT|TEXTAREA)$/.test(e.target.tagName)||KM[e.code]!=null)return;const i={Digit1:0,Digit2:1,Numpad1:0,Numpad2:1}[e.code];if(i==null||S.mode!=='play'||!S.brew)return;e.preventDefault();if(!e.repeat)alkBrug(i)});
