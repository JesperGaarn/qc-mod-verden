// ===== Fase 5: karakterniveau, talenter, bossbelønninger, sætbonusser og missioner =====
// Alle tal er foreløbige og kan justeres frit. Alt er slået fra i udfordringer med fælles rekordliste (run.spx).
// ---- balancen samlet ét sted. Beregningerne står i docs/fase5/BALANCE.md og laves af tools/balance.py.
const F5TAL={drop:.09,dropIgen:.025,held:.02,sikker:12,bossdelIgen:.25,ejet:3,xpBoss:60,xpBane:40,xpRen:10,xpNiv:.25};
// Udrustning: værktøjsprisen ganges op efter sjældenhed (Almindelig, Sjælden, Episk, Unik), og de bedste dele kræver også bossdele.
const F5BYG=[4,8,14,10],F5BD=[0,10,30,25];
for(const k in AIT)if(k!=='pen'){const r=AIT[k][2];AIT[k][4]=AIT[k][4].map(n=>n*F5BYG[r]);AIT[k][6]=F5BD[r]}
// Butikken: billige ting stiger mindst. Ting, der vindes eller købes for julestokke, er uændrede.
const f5Pris=p=>Math.round(p*(p<=10?3:p<=20?4:p<=40?5:p<=60?6:4)/5)*5;
for(const k in CAT)for(const x of CAT[k][2])if(x[1]>0&&!x[2])x[1]=f5Pris(x[1]);
const F5G={
 kamp:{n:'Kamp',c:'#e5484d',t:['blik','greb','bryg','slut']},
 sikkerhed:{n:'Sikkerhed',c:'#3f8fe0',t:['tid','puls','polst','hjælp']},
 samler:{n:'Samler',c:'#2fa866',t:['tå','øje','held','genbrug']}};
const F5T={
 blik:{n:'Skarpt blik',t:'+2 % skade pr. trin.',m:3,s:{skade:2}},
 greb:{n:'Fast greb',t:'+2 % chance for at blokere pr. trin.',m:3,s:{blok:2}},
 bryg:{n:'Stærk bryg',t:'Slagkraft, Stålskjold og Overgear holder 1 sekund længere pr. trin.',m:2},
 slut:{n:'Afslutteren',t:'+15 % skade, når bossen har under en fjerdedel liv tilbage.',m:1},
 tid:{n:'God tid',t:'+2 sekunder på banen pr. trin.',m:3,s:{tid:2}},
 puls:{n:'Rolig puls',t:'+0,1 sekund usårlig efter et slag pr. trin.',m:3,s:{pust:.1}},
 polst:{n:'Ekstra polstring',t:'+0,5 hjerte pr. trin.',m:2,s:{liv:.5}},
 'hjælp':{n:'Førstehjælp',t:'Et dødeligt slag efterlader dig med et halvt hjerte. Én gang pr. forsøg.',m:1},
 'tå':{n:'Let på tå',t:'+1 % løbefart pr. trin.',m:3,s:{fart:1}},
 'øje':{n:'Skarpt øje',t:'+1 stykke værktøj i bossens kuffert pr. trin.',m:3},
 held:{n:'Heldig hånd',t:'+2 % chance for udrustning i bossens kuffert pr. trin.',m:2},
 genbrug:{n:'Genbrug',t:'20 % chance for, at en brugt eliksir bliver på lageret.',m:1}};
const F5TK=Object.keys(F5T),F5MAX=20,F5B='tang bo jul jari palle luther lasse morten jorgen jhh piet kasper tl gl amr tr'.split(' ');
const F5S=[
 {n:'Montørsættet',d:['h1','s1','b1','l1','f1'],b:{3:{tid:3},5:{skade:3}}},
 {n:'Teknikersættet',d:['h2','s2','b2','l2','f2'],b:{3:{fart:2},5:{skade:5}}},
 {n:'Vingesættet',d:['h3','s3','b3','l3','f3'],b:{3:{pust:.15},5:{skade:6,liv:.5}}},
 {n:'Sikkerhed først',d:['zci','mod','vest'],b:{2:{tid:5},3:{liv:1}}}];
// Missioner: [tæller, mål, tekst]. Tællerne er de samme som diplomerne bruger, plus boss, urørt og brygget brug.
const F5D=[['lv',3,'Klar 3 baner'],['boss',2,'Slå 2 bosser'],['kills',20,'Find 20 afvigelser'],['stars',30,'Saml 30 stjerner'],['jump',120,'Hop 120 gange'],['urørt',1,'Klar en bane uden at blive ramt'],['mat',8,'Tag 8 stykker værktøj med hjem'],['eliksir',2,'Brug 2 eliksirer']];
const F5U=[['lv',15,'Klar 15 baner'],['boss',12,'Slå 12 bosser'],['kills',120,'Find 120 afvigelser'],['stars',200,'Saml 200 stjerner'],['mat',50,'Tag 50 stykker værktøj med hjem'],['mission',9,'Klar 9 daglige missioner']];
const F5PR={d:{te:3,mat:3,xp:40},u:{te:12,mat:9,xp:150}};
// ---- gemte data i egen nøgle, så en ældre udgave af spillet ikke kan slette dem
const f5Skal=n=>Math.round(14*n**1.5)*10,f5Lv=x=>{let l=1;while(l<F5MAX&&x>=f5Skal(l)){x-=f5Skal(l);l++}return{l,x,af:l<F5MAX?f5Skal(l):0}};
const f5Int=(v,b)=>Math.max(0,Math.min(b,Math.floor(+v)||0));
// Erfaring fra før balancen (uden v:2) regnes om, så man beholder både niveau og hvor langt man er mod det næste.
function f5Omregn(x){let l=1;while(l<F5MAX&&x>=40+20*l){x-=40+20*l;l++}let s=0;for(let i=1;i<l;i++)s+=f5Skal(i);return l<F5MAX?s+Math.floor(f5Skal(l)*x/(40+20*l)):s}
function f5Åbent(t,k){for(const g in F5G){const i=F5G[g].t.indexOf(k);if(i>=0)return i===0||(t[F5G[g].t[i-1]]|0)>=2}return false}
function f5Rens(q){const a={v:2,xp:f5Int(q?.xp,99999),t:{},b:{},tør:f5Int(q?.tør,99),del:f5Int(q?.del,9999),m:null};if(q?.v!==2)a.xp=f5Omregn(a.xp);for(const k of F5TK){const n=f5Int(q?.t?.[k],F5T[k].m);if(n)a.t[k]=n}
 // Flere talenter end point, eller et talent uden sit forrige, kan kun være en fejl. Så gives alle point tilbage.
 if(Object.values(a.t).reduce((x,y)=>x+y,0)>f5Lv(a.xp).l-1||Object.keys(a.t).some(k=>!f5Åbent(a.t,k)))a.t={};
 for(const k of F5B){const n=f5Int(q?.b?.[k],9999);if(n)a.b[k]=n}
 const m=q?.m;if(m&&typeof m.d==='string'&&typeof m.u==='string'&&/^\d{4}-\d\d-\d\d$/.test(m.d)&&/^\d{4}-\d\d-\d\d$/.test(m.u))a.m={d:m.d,u:m.u,n:[0,1,2,3,4].map(i=>f5Int(m.n?.[i],9999)),h:[0,1,2,3,4].map(i=>m.h?.[i]?1:0)};return a}
const F5=f5Rens(store.get('qcF5',null)),f5Gem=()=>store.set('qcF5',F5);
const f5Kode=()=>[F5.xp,F5TK.map(k=>F5.t[k]|0),F5B.map(k=>F5.b[k]|0),F5.tør,F5.m,2,F5.del],f5FraKode=q=>{if(!Array.isArray(q))return;Object.assign(F5,f5Rens({xp:q[0],t:Object.fromEntries(F5TK.map((k,i)=>[k,q[1]?.[i]])),b:Object.fromEntries(F5B.map((k,i)=>[k,q[2]?.[i]])),tør:q[3],m:q[4],v:q[5],del:q[6]}));f5Gem()};
// ---- talenter og sæt
const f5Fri=()=>(!run.spx||f6Prog())&&window.QCF5!==0,f5R=k=>f5Fri()?F5.t[k]|0:0;
const f5Point=()=>f5Lv(F5.xp).l-1-Object.values(F5.t).reduce((x,y)=>x+y,0);
const f5Kan=k=>!!F5T[k]&&f5Point()>0&&(F5.t[k]|0)<F5T[k].m&&f5Åbent(F5.t,k);
function f5Lær(k){if(!alkÅben()||!f5Kan(k))return false;F5.t[k]=(F5.t[k]|0)+1;f5Gem();return true}
function f5Nulstil(){if(!alkÅben())return false;F5.t={};f5Gem();return true}
const f5Bæres=s=>{if(!ARM())return 0;aMigrate();return s.d.filter(k=>SHOP.eq[AIT[k][0]]===k&&aOwn(k)).length};
// Lægges oven på udrustningens egne lofter, så et talent aldrig er spildt.
function f5Plus(t){if(!f5Fri())return t;const læg=o=>{for(const n in o)t[n]=(t[n]||0)+o[n]};for(const s of F5S){const n=f5Bæres(s);for(const g in s.b)if(n>=+g)læg(s.b[g])}
 for(const k of F5TK)if(F5T[k].s)for(let i=0;i<f5R(k);i++)læg(F5T[k].s);return f6Plus(t)}
const f5X=b=>(f5R('slut')&&b.hp<b.max*.25?1.15:1)*(S.f6?f6X(b):1),f5Sek=k=>ALKT[k].sek+f5R('bryg');
function f5Red(){const p=S.p;if(S.f5r||!f5R('hjælp'))return false;S.f5r=1;S.life=.5;p.inv=Math.max(p.inv,2);pop(p.x,p.y-112,'Førstehjælp!','#8cff9a');ring(p.x,p.y-26,'#8cff9a',56);snd(500,1200,.3,'triangle',.08);return true}
// ---- missioner
const f5Valg=(l,h,n)=>{const r=l.slice(),u=[];for(let i=0;i<n;i++){u.push(r.splice(h%r.length,1)[0]);h=Math.floor(h/7)+dayHash('m'+h)%1e6}return u};
const f5Mis=m=>[...f5Valg(F5D,dayHash('dag'+m.d),3),...f5Valg(F5U,dayHash('uge'+m.u),2)];
const f5Klar=()=>F5.m?f5Mis(F5.m).filter((x,i)=>F5.m.n[i]>=x[1]&&!F5.m.h[i]).length:0;
function f5Betal(i){const p=i<3?F5PR.d:F5PR.u;SHOP.bank+=p.te;for(let k=0;k<p.mat;k++)SHOP.mat[(dayHash(F5.m.d+i)+k)%6]++;F5.m.h[i]=1;f5Xp(p.xp);saveShop();f5Gem()}
// Skifter dag eller uge. En klaret mission, der ikke er hentet, udbetales først, så intet går tabt.
function f5Frisk(){const d=cphDay(),u=wkInfo().st,m=F5.m;if(m&&m.d===d&&m.u===u)return;if(m)f5Mis(m).forEach((x,i)=>{if((i<3?m.d!==d:m.u!==u)&&m.n[i]>=x[1]&&!m.h[i])f5Betal(i)});
 const sd=m&&m.d===d,su=m&&m.u===u;F5.m={d,u,n:[0,1,2,3,4].map(i=>(i<3?sd:su)?m.n[i]:0),h:[0,1,2,3,4].map(i=>(i<3?sd:su)?m.h[i]:0)};f5Gem()}
function f5Tæl(k,n=1){if(!F5.m)f5Frisk();const m=F5.m;let nyt=0,ændret=0;f5Mis(m).forEach((x,i)=>{if(x[0]!==k||m.n[i]>=x[1])return;m.n[i]=Math.min(x[1],m.n[i]+n);ændret=1;if(m.n[i]>=x[1]){nyt++;if(i<3)setTimeout(()=>f5Tæl('mission'),0)}});
 if(ændret)f5Gem();if(nyt&&S.p&&S.mode==='play')pop(S.p.x,S.p.y-128,'Mission klaret!',SUN)}
function f5Hent(i){f5Frisk();const x=f5Mis(F5.m)[i];if(!x||F5.m.n[i]<x[1]||F5.m.h[i])return false;f5Betal(i);return true}
// ---- erfaring og bossens kuffert
function f5Xp(n){const a=f5Lv(F5.xp).l;F5.xp=Math.min(99999,F5.xp+n);f5Gem();return f5Lv(F5.xp).l-a}
// Et heldigt fund kan være en dublet, som kan genbruges. Den sikre del er altid en, man ikke har.
function f5Del(w,alle){const c=Math.random(),v=c<.7?0:c<.94?1:2,fri=r=>Object.keys(AIT).filter(k=>AIT[k][2]===r&&AIT[k][5]<=w&&(alle||!aOwn(k)));for(let r=v;r>=0;r--){const l=fri(r);if(l.length)return l[Math.floor(Math.random()*l.length)]}const l=fri(1);return l[0]||null}
// Kaldes én gang, når en bane er klaret, lige før resultatet vises.
function f5Før(){if(run.spx||window.QCF5===0)return null;return{k:D().kind,boss:!AUTO(D().kind),igen:run.rp!=null,w:EW(),qc:QC(),ren:!(run.lvs&&run.lvs.hits)}}
function f5Sejr(o){if(!o)return[];f5Frisk();const r=[],T=MATN();if(o.ren)f5Tæl('urørt');let xp=Math.round(((o.boss?F5TAL.xpBoss:F5TAL.xpBane)+(o.ren?F5TAL.xpRen:0))*(1+F5TAL.xpNiv*(o.w-1)));if(o.igen)xp=Math.round(xp/2);
 if(o.boss){f5Tæl('boss');const ny=!F5.b[o.k];F5.b[o.k]=(F5.b[o.k]|0)+1;
  const n=o.igen?1:1+o.w+f5R('øje'),i=(o.qc?3:0)+Math.floor(Math.random()*3);SHOP.mat[i]+=n;r.push(['Bossens kuffert','+'+n+' '+T[i]]);
  if(!o.igen||Math.random()<F5TAL.bossdelIgen){F5.del=Math.min(9999,F5.del+1);r.push(['Bossdel','+1'])}
  // Tælleren mod den sikre del røres kun af nye sejre, og den nulstilles kun, når der faktisk kom en del.
  const sikker=!o.igen&&F5.tør>=F5TAL.sikker-1;if(!o.igen)F5.tør=Math.min(99,F5.tør+1);if(sikker||Math.random()<(o.igen?F5TAL.dropIgen:F5TAL.drop)+F5TAL.held*f5R('held')){const k=ARM()?f5Del(o.w,!sikker):null;if(k){const ny=f6Giv(k)==='ny';if(!o.igen&&ny)F5.tør=0;r.push([RAR[AIT[k][2]][0]+(ny?' udrustning':' dublet'),AIT[k][1],k])}else{F5.del=Math.min(9999,F5.del+F5TAL.ejet);r.push(['Du ejer alt, den kan give','+'+F5TAL.ejet+' bossdele'])}}
  if(ny)r.push(['Nyt trofæ',D().boss])}
 const op=f5Xp(xp);r.push(['Erfaring','+'+xp]);if(op)r.push(['Nyt karakterniveau',f5Lv(F5.xp).l+' · nyt talentpoint']);saveShop();f5Gem();return r}
function f5Vis(r){if(!r.length)return;let u=$('ty');if(!u){u=mk('ul');u.id='ty';$('ex').append(u)}const e=mk('li','f5n');if(r[0][0]==='Bossens kuffert'){const i=mk('img','f5ku');i.src='img/fase5/kuffert.webp';i.alt='';i.onerror=()=>i.remove();e.append(i)}for(const[a,b,k]of r){const s=mk('span',k?'r'+AIT[k][2]:'',a+': ');s.append(mk('b','',b));e.append(s)}const f=u.querySelector('.rate');f?f.after(e):u.prepend(e)}
function cleared(){if(S.f6)return f6Vundet();const o=f5Før(),n=S.f5v?null:o;S.f5v=1;clearedGrund();f5Vis(f5Sejr(n))}
// ---- skærmene
const f5Tekst=o=>{const t=Object.entries(o).map(([a,v])=>ASTN[a](v)).join(', ');return LANG==='en'?t:t.replace(/(\d)\.(\d)/g,'$1,$2')};
const f5Nyt=()=>f5Klar()+(f5Point()>0?1:0);
let f5Sel='blik';
const f5Ikon=k=>{const i=F5TK.indexOf(k),e=mk('em','f5ic');e.style.backgroundPosition=(i%4)*100/3+'% '+Math.floor(i/4)*50+'%';return e},bdIkon=(x,y,s)=>{for(const[r,c]of[[12,INK],[9.6,'#e8a92c']]){g.fillStyle=c;g.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4;for(const[q,d]of[[r,-.24],[r,.24],[r*.76,.38]])g.lineTo(x+Math.cos(a+d)*q*s,y+Math.sin(a+d)*q*s)}g.closePath();g.fill()}el(x,y,4.6*s,4.6*s,INK);el(x,y,2.8*s,2.8*s,PAPER)};
function karakter(fane='mis'){if(!alkÅben())return;wake();f5Frisk();const box=mk('div','bench f5'),q=f5Lv(F5.xp),igen=f=>karakter(f),fr=mk('div','alkf');
 for(const[k,n]of[['mis','Missioner'+(f5Klar()?' ('+f5Klar()+')':'')],['tal','Talenter'+(f5Point()>0?' ('+f5Point()+')':'')],['sæt','Sæt'],['tro','Trofæer']]){const b=btn(n,()=>igen(k),1);b.classList.add('sm');if(k===fane)b.classList.add('on');fr.append(b)}box.append(fr);
 const lv=mk('div','f5lv'),bar=mk('i'),fy=mk('u');fy.style.width=(q.af?100*q.x/q.af:100)+'%';bar.append(fy);lv.append(mk('b','','Karakterniveau '+q.l),bar,mk('span','',q.af?q.x+'/'+q.af:'Højeste niveau'));
 if(fane==='mis'){box.append(lv);const w=mk('div','f5m');f5Mis(F5.m).forEach((x,i)=>{const n=F5.m.n[i],h=F5.m.h[i],ok=n>=x[1],p=i<3?F5PR.d:F5PR.u,e=mk('div','card'+(ok&&!h?' sel':'')),pr=mk('i','f5b'),pf=mk('u');pf.style.width=100*n/x[1]+'%';pr.append(pf);const b=mk('button','buy',h?'Hentet':ok?'Hent':n+'/'+x[1]);b.disabled=!ok||!!h;b.onclick=()=>{if(f5Hent(i)){[523,784,1046].forEach((f,j)=>setTimeout(()=>snd(f,f*1.2,.12,'triangle',.08),j*80));igen('mis')}};
   e.append(mk('em','f5u'+(i<3?'':' uge'),i<3?'I dag':'Ugen'),mk('strong','',x[2]),pr,mk('span','nt','+'+p.te+' TE · +'+p.mat+' værktøj'),mk('span','nt','+'+p.xp+' erfaring'),b);w.append(e)});box.append(w)}
 if(fane==='tal'){box.append(lv);const w=mk('div','f5t');for(const g in F5G){const G=F5G[g],s=mk('div','f5g');s.style.setProperty('--g',G.c);s.append(mk('strong','',G.n));for(const k of G.t){const r=F5.t[k]|0,o=F5T[k],b=mk('button',(r?'har ':'')+(f5Åbent(F5.t,k)?'':'lås ')+(k===f5Sel?'valgt':''));const å=f5Åbent(F5.t,k);b.setAttribute('aria-pressed',k===f5Sel);b.append(f5Ikon(k),mk('span','',o.n),mk('b','',(!å?'🔒 ':r>=o.m?'✓ ':'')+r+'/'+o.m));b.onclick=()=>{f5Sel=k;wake();igen('tal')};s.append(b)}w.append(s)}
  const o=F5T[f5Sel],r=F5.t[f5Sel]|0,l=mk('div','f5i'),b=mk('button','buy',r>=o.m?'Lært':!f5Åbent(F5.t,f5Sel)?'Låst':f5Point()<1?'Ingen point':'Lær');b.disabled=!f5Kan(f5Sel);b.onclick=()=>{if(f5Lær(f5Sel)){snd(700,1400,.2,'triangle',.08);igen('tal')}};const z=mk('button','buy nul','Nulstil');z.disabled=!Object.keys(F5.t).length;z.onclick=()=>{f5Nulstil();igen('tal')};const tx=mk('p');tx.append(mk('b','',o.n),mk('span','',o.t),...(f5Åbent(F5.t,f5Sel)?[]:[mk('span','','Kræver 2 trin i talentet ovenover.')]));l.append(f5Ikon(f5Sel),tx,b,z);box.append(w,l)}
 if(fane==='sæt'){const w=mk('div','f5m fire');for(const s of F5S){const n=f5Bæres(s),e=mk('div','card'+(Object.keys(s.b).some(g=>n>=+g)?' sel':'')),ik=mk('div','f5d');for(const k of s.d){const c=icon(34,26,()=>{g.scale(.5,.5);aIcon(AIT[k][0],AIT[k][2],k);F4.rustMærke(g,k)});c.title=AIT[k][1];if(!aOwn(k))c.className='mgl';else if(SHOP.eq?.[AIT[k][0]]===k)c.className='på';ik.append(c)}
   e.append(mk('strong','',s.n),ik,mk('span','nt','Du bærer '+n+' af '+s.d.length));for(const g in s.b){const l=mk('span','f5x'+(n>=+g?' på':''));l.append(mk('b','',g+' dele: '),mk('span','',f5Tekst(s.b[g])));e.append(l)}w.append(e)}box.append(w)}
 if(fane==='tro'){const w=mk('div','f5p'),fig=[];for(const k of F5B){const n=F5.b[k]|0,e=mk('div',n?'':'mgl'),c=icon(56,56,()=>{});fig.push([c,k,n]);e.append(c,mk('b','',n?LV.find(x=>x.kind===k).boss:'???'),mk('span','',n?'Slået '+n:'Ikke slået'));w.append(e)}
  const tegn=()=>{for(const[c,k,n]of fig){const z=g;g=c.getContext('2d');g.setTransform(2,0,0,2,0,0);g.clearRect(0,0,56,56);if(n){g.translate(28,53);kortFig(k,0,0)}else txt('?',28,30,26,'#a08a98');g=z}};tegn();if(!KFIG.naturalWidth)KFIG.addEventListener('load',tegn,{once:true});box.append(w,mk('p','asum f5h','Hver ny bossejr har 9 % chance for udrustning. Senest den 12. giver en del, du ikke har, hvis der er en tilbage: '+Math.min(F5.tør,11)+'/12.'))}
 show('Karakter','',[],box,'menu');topBack()}
// ---- byt værktøj hos alkymisten: 3 af én slags bliver til 1 af en anden
let f5Fra=0;
function f5Byt(a,b){if(!alkÅben()||a===b||!(SHOP.mat[a]>=3)||!(b>=0&&b<6))return false;SHOP.mat[a]-=3;SHOP.mat[b]++;saveShop();return true}
function f5BytVis(box,igen){const r=mk('div','inv vælg');SHOP.mat.forEach((n,i)=>{const e=mk('button',i===f5Fra?'on':'');e.append(icon(26,24,()=>tIcon(i,13,13,.62)),mk('b','',n));e.setAttribute('aria-label',MATN()[i]+' '+n);e.onclick=()=>{wake();f5Fra=i;igen('byt')};r.append(e)});box.append(r,mk('p','asum alkh','Vælg det, du vil af med. 3 stykker bliver til 1 af en anden slags.'));const w=mk('div','cards wide byt');
 for(let i=0;i<6;i++){const e=mk('div','card'),b=mk('button','buy','Byt');b.disabled=i===f5Fra||SHOP.mat[f5Fra]<3;b.onclick=()=>{if(f5Byt(f5Fra,i)){snd(600,1000,.12,'triangle',.08);igen('byt')}};e.append(icon(48,42,()=>tIcon(i,24,23,1.05)),mk('strong','',MATN()[i]),mk('span','nt','Du har '+SHOP.mat[i]),b);w.append(e)}box.append(w)}
