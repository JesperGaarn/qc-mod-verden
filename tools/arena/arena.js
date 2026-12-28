// Testarena til fase 4. Indlæses to gange af tools/arena.py: før og efter spillets eget script.
// Spillets kode og billeder er de rigtige fra kladde/. Her styres kun opstilling, tid og visning.
if(!window.ARENA){
 const mem=new Map(),raf=window.requestAnimationFrame.bind(window);
 // Gemte data ligger kun i hukommelsen og forsvinder ved genindlæsning.
 mem.set('qcLang','"da"'); // kasteordenes træffelt følger tekstens bredde, så facit er på dansk
 Object.defineProperty(window,'localStorage',{value:{getItem:k=>mem.has(k)?mem.get(k):null,setItem:(k,v)=>{mem.set(k,String(v))},removeItem:k=>{mem.delete(k)},clear:()=>mem.clear(),key:i=>[...mem.keys()][i]??null,get length(){return mem.size}}});
 history.replaceState(null,'',location.pathname+location.search+'#test');
 const A=window.ARENA={speed:/[?&]frys=1/.test(location.search)?0:1,stepOnce:0,mem,after:null};
 // Tiden skaleres uden om spillet, så spillets egen løkke også bruges i langsom gengivelse.
 let last=0,vt=0;
 window.requestAnimationFrame=cb=>raf(t=>{const d=last?Math.min(50,t-last):0;last=t;vt+=A.stepOnce?1000/119:d*A.speed;A.stepOnce=0;cb(vt);A.after&&A.after()});
}else{
 const A=window.ARENA,Q=new URLSearchParams(location.search),STEP=1/120,$$=(t,p={},...c)=>{const e=Object.assign(document.createElement(t),p);e.append(...c);return e};
 const GEAR={intet:{},'1-hånds':{vaab:'w1'},stav:{stav:'t1'},fuldt:{hjelm:'h2',skul:'s2',bryst:'b2',ben:'l2',stov:'f2',vaab:'w3',skjo:'d2'}};
 // Bossens nummer i spillets baneliste, navn og angreb (tilstandene fra bossStep). "crouch" er hoppet, som alle har.
 const B=A.bosser={tang:[0,'Tang','throwT reachT'],bo:[1,'Lasse Bo','fartT ballT mosleT'],jul:[2,'Julian','flatT lobT'],jari:[3,'Jari','spinT tagT'],palle:[4,'Palle','jokeT'],luther:[5,'Luther','wineT champT'],lasse:[6,'Lasse','sighT rideT'],morten:[7,'Stagis','cashT carT'],jorgen:[8,'Jørgen','junkT'],jhh:[9,'Jan','yellT tagT'],piet:[10,'Piet','sheetT rainT'],kasper:[11,'Kasper','carT beerT yellT'],tl:[13,'Team Lead','taskT meetT coffeeT rushT mailT'],gl:[14,'Group Lead','kpiT budgetT shieldT rushT waveT'],amr:[15,'AMR','stopT earT glassT checkT whistleT'],tr:[16,'TR','bookT voteT pauseT rushT strikeT']};
 const ANG={throwT:'Kast',reachT:'Arm'},alle=()=>[...B[o.boss][2].split(' '),'crouch'];
 const o=A.opt={boss:B[Q.get('boss')]?Q.get('boss'):'tang',scene:Q.get('scene')||'arena',angreb:Q.get('angreb')||'auto',udstyr:Q.get('udstyr')||'intet',dragt:Q.get('dragt')||'nd',vred:Q.get('vred')==='1',usaarlig:Q.get('usaarlig')==='1',felter:Q.get('felter')==='1',figur:Q.get('figur')||'ny'};
 window.QCF5=0;/* sætbonus og talenter er slået fra her, så kampen kan sammenlignes med den udgivne */F4.on=o.figur==='ny';A.ready=fetch('kontrakt.json').then(r=>r.json()).then(k=>F4.load(k.player,k)).then(()=>{A.klar=true});
 let base=null,turn=0,loopRun=0;
 // Minibossen sættes ind med de samme tal som i spillet. Alt andet klarer spillets egen miniStep.
 const nyMini=S=>{S.mini={x:base.a+330,y:-330,vy:0,vx:0,st:'enter',t:0,f:-1,hp:13,max:13,hurt:0,run:0}};
 const start=A.start=()=>{const jagt=o.scene==='jagt',mini=o.scene==='mini';
  for(const k in NT.keys)NT.keys[k]=false;
  const eq=GEAR[o.udstyr]||{};NT.SHOP.eq={...eq};NT.SHOP.arm=Object.values(eq);
  const R=[0,1,2,3,4,5,6,7,8,11,13,14,15,16,17,18,9,10],nr=jagt?12:B[o.boss][0];
  NT.run={order:[nr,...R.filter(i=>i!==nr)],rate:[],lv:0,score:0,st:0,st0:0,w:1,up:{tryk:0,fart:0,sko:0,liv:0}};
  NT.fresh(0,false,nr);const S=NT.S;Object.assign(S,{cd3:0,amb:0,mm:0,bugs:[],gear:[],stars:[],pots:[],tip:0});if(jagt){base={a:-1e9,b:1e9};turn=0;return}base={a:S.L.A0,b:S.L.A1};turn=0;
  S.p.x=S.p.safe=base.a+60;
  if(o.scene==='spiller'||mini){S.L.A0=1e9;if(mini)nyMini(S)}else{NT.step(STEP);if(o.vred)S.boss.hp=S.boss.max/2;if(o.scene==='tang'){S.boss.y=0;S.boss.vy=0}}
  if(o.dragt==='qc'){S.pos=Math.round((NT.run.order.length-2)*.6)}
 };
 // Et valgt angreb startes i spillets egen tilstandsmaskine. Timing og træf regnes stadig af bossStep.
 const attack=A.attack=n=>{const b=NT.S.boss;if(!b||b.st==='dead')return;b.y=0;b.vx=b.vy=0;b.tl=0;b.told=0;b.t=0;b.f=NT.S.p.x<b.x?-1:1;b.st={kast:'throwT',arm:'reachT',hop:'crouch'}[n]||n};
 A.after=()=>{const S=NT.S;if(!S||!S.p||!base)return;const p=S.p,b=S.boss;S.cw=99;S.tw=99;S.left=Math.max(S.left,60);
  if(!['play','pause','won','dead'].includes(S.mode))return start();
  if((S.mode==='dead'&&S.end>1.2)||(S.mode==='won'&&S.end>2.4))return start();
  if(S.mode!=='play'){return view()}
  if(!['arena','jagt'].includes(o.scene)||o.usaarlig)S.life=S.max;
  if(o.scene==='mini'){if(!S.mini&&(A.væk=(A.væk||0)+1)>90){A.væk=0;nyMini(S)}p.x=Math.max(base.a+14,Math.min(base.b-20,p.x))}
  if(o.scene==='tang'&&b)b.hp=o.vred?b.max/2:b.max;
  if(o.scene==='spiller'){if(p.x>base.b-20){p.x=base.b-20;p.vx=0}if(p.x<base.a+14){p.x=base.a+14;p.vx=0}
   if(loopRun){if(p.x>base.b-60)loopRun=-1;if(p.x<base.a+60)loopRun=1;NT.keys.r=loopRun>0;NT.keys.l=loopRun<0}}
  if(b&&o.angreb!=='auto'&&b.st==='idle'&&b.t>.45)attack(o.angreb==='alle'?alle()[turn++%alle().length]:o.angreb);
  view()};

 // ---- visning: tilstand og træffelter (kun oven på spillet)
 const cv=document.getElementById('c'),ov=$$('canvas',{id:'arena-felter'}),info=$$('pre'),g=ov.getContext('2d');
 function view(){const S=NT.S,p=S.p,b=S.boss;
  const ps=!p.on?(p.vy<0?'hop op':'fald'):p.sq>0?'landing':Math.abs(p.vx)>15?'løb':'stå';
  info.textContent=`Spiller: ${ps}${p.thr>0?' + skud':''}${p.kb>0?' + skade':''}  liv ${S.life}/${S.max}${p.rl>0?'  lader':''}\nTegnet som: ${F4.on&&F4.stat.pose&&F4.stat.gammel===(A.g0??0)?'ny · '+F4.stat.pose:'nuværende figur'}\n`+(b?`${B[o.boss][1]}: ${b.st} ${b.t.toFixed(2)} s  liv ${Math.max(0,b.hp).toFixed(1)}/${b.max}`:'Boss: ikke med');
  A.g0=F4.stat.gammel;
  const r=cv.getBoundingClientRect();ov.hidden=!o.felter;if(!o.felter)return;if(ov.width!==Math.round(r.width)||ov.height!==Math.round(r.height)){ov.width=r.width;ov.height=r.height}
  const k=r.width/NT.vw,gy=NT.vh-NT.GM,box=(x,y,w,h,c)=>{g.strokeStyle=c;g.lineWidth=2;g.strokeRect((x-S.cam)*k,(gy+y)*k,w*k,h*k)};g.clearRect(0,0,ov.width,ov.height);
  box(p.x-8,p.y-44,16,44,'#00e5ff');if(b){box(b.x-b.w,b.y-b.h-8,b.w*2,b.h+14,'#ff3b30');if(b.st==='reach'){const a=b.x+b.f*20,e=a+b.f*b.tl;box(Math.min(a,e)-6,-20,Math.abs(e-a)+12,20,b.t<.45?'#ff3b30':'#999999')}}
  for(const s of S.shots)box(s.x-3,s.y-3,6,6,'#ffd83d');for(const s of S.globs)box(s.x-10,s.y-18,20,18,'#ff9500')}

 // ---- betjening
 const css=$$('style',{textContent:'#arena-felter{position:fixed;inset:0;pointer-events:none;z-index:4}#arena-felter[hidden]{display:none}#arena{position:fixed;right:6px;top:6px;z-index:20;font:13px system-ui;color:#fff;background:#14101fe6;border-radius:10px;padding:6px;max-width:250px}#arena summary{cursor:pointer;padding:4px}#arena .r{display:flex;flex-wrap:wrap;gap:4px;margin:4px 0}#arena button,#arena select{font:13px system-ui;min-height:32px;padding:3px 8px;border-radius:7px;border:1px solid #777;background:#2c2540;color:#fff;box-shadow:none}#arena button.on{background:#ffd83d;color:#111}#arena pre{margin:4px 0;font:11px ui-monospace,monospace;white-space:pre-wrap}#toast,#ach{display:none!important}'});
 const draws=[],bt=(t,f,on)=>{const e=$$('button',{type:'button',textContent:t});e.onclick=()=>{f();e.blur();draws.forEach(x=>x())};if(on)draws.push(()=>e.classList.toggle('on',!!on()));return e},row=(...c)=>$$('div',{className:'r'},...c),
  pick=(k,vals)=>{const e=$$('select',{ariaLabel:k},...vals.map(([v,t])=>$$('option',{value:v,textContent:t,selected:o[k]===v})));e.onchange=()=>{o[k]=e.value;e.blur();loopRun=0;start()};return e};
 const knapper=row(),fyld=()=>{knapper.replaceChildren(...[['auto','Auto'],...alle().map(v=>[v,v==='crouch'?'Hop':ANG[v]||v.slice(0,-1)]),['alle','Alle']].map(([v,t])=>bt(t,()=>{o.angreb=v;turn=0;if(v!=='auto'&&v!=='alle')attack(v)},()=>o.angreb===v)));draws.forEach(x=>x())};
 const vælg=pick('boss',Object.entries(B).map(([k,v])=>[k,'Boss: '+v[1]+(F4.on&&v[0]===0?' (ny)':'')]));vælg.addEventListener('change',()=>{o.angreb='auto';draws.length=fast;fyld()});
 const box=$$('details',{id:'arena',open:innerHeight>450},$$('summary',{textContent:'Testarena · fase 4'}),
  row(pick('scene',[['arena','Kamp: QC mod boss'],['tang','Kun bossens animationer'],['spiller','Kun spilleren'],['mini','Banditten som miniboss'],['jagt','Bandittens jagt']]),bt('↻ Genstart (R)',start)),
  row(vælg),knapper,row(bt('Vred',()=>{o.vred=!o.vred;start()},()=>o.vred)),
  row(bt('Løb frem og tilbage',()=>{loopRun=loopRun?0:1;NT.keys.l=NT.keys.r=false},()=>loopRun),bt('Hop',()=>NT.jump()),bt('Skyd',()=>{NT.keys.t=true;setTimeout(()=>NT.keys.t=false,120)}),bt('Skade',()=>{NT.S.p.inv=0;NT.hurt()})),
  row(pick('udstyr',Object.keys(GEAR).map(k=>[k,'Udstyr: '+k])),pick('dragt',[['nd','NDT-dragt (bane 1-10)'],['qc','QC-dragt (fra bane 11)']]),bt('Ny figur',()=>{o.figur=F4.on?'gammel':'ny';F4.on=!F4.on},()=>F4.on)),
  row(...[[1,'1×'],[.25,'¼×'],[0,'Pause']].map(([v,t])=>bt(t,()=>{A.speed=v},()=>A.speed===v)),bt('Ét trin',()=>{A.speed=0;A.stepOnce=1}),bt('Træffelter',()=>{o.felter=!o.felter},()=>o.felter),bt('Usårlig',()=>{o.usaarlig=!o.usaarlig},()=>o.usaarlig)),info);
 const fast=draws.length;fyld();document.head.append(css);document.body.append(ov,box);draws.forEach(x=>x());
 addEventListener('keydown',e=>{if(e.key==='r'||e.key==='R')start()});start();
}
