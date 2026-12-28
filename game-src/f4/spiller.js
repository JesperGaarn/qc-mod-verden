// Fase 4: tegner spilleren med spriteark. Reglen er: læs spillets tilstand, ændr den aldrig. Timing, skud og træf ejes af spillet.
// Mangler et ark, eller er F4.on slået fra, tegnes spillets oprindelige figur (ndt0).
window.F4={on:true,K:{},ark:{},k:null,base:'img/sprites/',mem:new WeakMap(),stat:{ny:0,gammel:0,pose:''},
 load(k,K){this.k=k;for(const n in K)if(K[n].play)this.K[n]=K[n];this.sk=K.scanner;return Promise.all(['qc','ndt','scanner','dele',...Object.keys(this.K)].filter(n=>ARK.includes(n)).map(n=>this.hent(n)))},
 // Arket tages i brug, når det er hentet. Svarer nettet ikke inden for frist sekunder, eller går det galt, prøves der igen. decode() må kun forsinke det kort.
 frist:12,hent(n,rest=3){const im=new Image();return new Promise((ok,nej)=>{im.onload=ok;im.onerror=nej;setTimeout(nej,this.frist*1000);im.src=this.base+n+'.webp'+(rest<3?'?'+rest:'')}).then(()=>Promise.race([im.decode().catch(()=>{}),new Promise(r=>setTimeout(r,800))])).then(()=>{this.ark[n]=im})
  .catch(()=>rest>1?new Promise(r=>setTimeout(r,1500)).then(()=>this.hent(n,rest-1)):console.warn('Mangler ark',n))},
 // Bossens ark hentes først, når banen starter.
 need(n){if(this.on&&n&&!this.ark[n]&&this.K[n]&&!(this.vej||(this.vej={}))[n]){this.vej[n]=1;this.hent(n).then(()=>{delete this.vej[n]})}},
 klar(){return !!(this.on&&this.k&&this.ark.qc&&this.ark.ndt&&this.ark.dele)},
 // Hvilken pose hører til tilstanden? Hukommelsen her er kun til visning: hvornår blev der skudt og ramt.
 pose(c,o){const p=c.p,T=c.T,M=this.mem.get(p)||{inv:p.inv||0,shot:-9,hit:-9};this.mem.set(p,M);
  if((p.inv||0)>M.inv+.5)M.hit=T;M.inv=p.inv||0;if(p.thr>0)M.shot=T-(.15-p.thr);
  const since=T-M.shot,hit=T-M.hit,st=this.k.states;let legs;
  if(c.S.mode==='dead')return{legs:['hurt',0]};
  if(hit>=0&&hit<st.hurt.dur)return{legs:['hurt',hit<st.hurt.dur*.6?0:1]};
  if(c.S.auto)legs=p.on?['land',1]:p.vy<60?['jump_up',0]:['jump_fall',0];
  else if(!p.on)legs=p.vy<60?['jump_up',0]:['jump_fall',0];
  else if(o.mv)legs=this.løb(p.run);
  else if(p.sq>0)legs=['land',p.sq>st.land.dur/2?0:1];
  else legs=['idle',c.calm?0:Math.floor(T*st.idle.fps)%4];
  const med=aim=>legs[0]==='idle'||legs[0]==='land'&&!c.S.auto?{legs:aim,aim}:{legs,aim};
  // Slaget varer 0,2 s i spillet (p.sw). Staven vises lige så længe som skudposen.
  if(o.wm==='melee'){if(p.sw>0)return med(['slag',p.sw>.14?0:p.sw>.07?1:2]);return{legs}}
  if(o.wm==='stav'){if(since>=0&&since<.34)return med(['stav',since<.06?0:1]);return{legs}}
  // Skudposen holdes lidt efter skuddet, så armen ikke blinker mellem to skud.
  if(since>=0&&since<st.shoot.hold&&!(p.rl>0&&since>st.shoot.dur)){const aim=['shoot',since<st.shoot.dur/2?0:1];return legs[0]==='idle'||legs[0]==='land'?{legs:aim,aim}:{legs,aim:['shoot',0]}}
  return{legs}},
 løb(r){const n=this.k.frames.run.length;return['run',Math.floor((((r||0)/(Math.PI*2)%1+1)%1)*n)%n]},
 // Figuren uden for banen (menu, kort, butik, rekord): posen kommer kun fra de oplysninger, spillet selv sender med.
 pose0(c,o){return{legs:o.air?['jump_fall',0]:o.mv?this.løb(o.run):['idle',o.still||c.calm?0:Math.floor(c.T*this.k.states.idle.fps)%4]}},
 cell(g,im,q,clip,k=this.k){const [w,h]=k.cell,[r,c]=k.frames[q[0]][q[1]],[px,py]=k.pivot,u=k.unit;g.save();if(clip){g.beginPath();clip.forEach(([x,y],i)=>g[i?'lineTo':'moveTo']((x-px)/u,(y-py)/u));g.clip()}g.drawImage(im,c*w,r*h,w,h,-px/u,-py/u,w/u,h/u);g.restore()},
 ben([s,i]){const B=this.k.upper,[X,Y]=(B.cut[s]||[])[i]||[256,B.waist],t=B.waist+((B.offset[s]||[])[i]||[0,0])[1],[w,h]=this.k.cell;return[[0,t],[X,t],[X,Y],[w,Y],[w,h],[0,h]]},
 // Spilleren i banen. Kaldes i stedet for spillets egen figur.
 tegn(old,g,c,x,y,s,f,o){if(!this.klar()){this.stat.gammel++;return old(x,y,s,f,o)}this.figur(g,c,x,y,s,f,o,this.pose(c,o))},
 // Alle andre steder, figuren vises.
 ndt(old,g,c,x,y,s,f,o={}){if(!this.klar())return old(x,y,s,f,o);if(o.noarm)c={...c,AL:{}};if(o.nw)c={...c,SHOP:{...c.SHOP,wng:0,aur:0,gul:0}};this.figur(g,{...c,p:{on:!o.air,thr:0,sw:0}},x,y,s,f,o,this.pose0(c,o),1)},
 // Scanneren ligger på hånden, og knytnæven tegnes igen ovenpå, så den holder om grebet.
 scanner(g,im,q,x,y,dx,dy,a,s){const k=this.k,u=k.unit,ark=this.ark.scanner;if(!ark)return;g.save();g.translate((x+dx-k.pivot[0])/u,(y+dy-k.pivot[1])/u);g.rotate(a);this.cell(g,ark,s,null,this.sk);g.restore();this.hånd(g,im,q,x,y,dx,dy)},
 hånd(g,im,q,x,y,dx,dy,R=this.k.hand){const k=this.k,u=k.unit;g.save();g.translate(dx/u,dy/u);g.beginPath();g.arc((x-k.pivot[0])/u,(y-k.pivot[1])/u,R/u,0,7);g.clip();im(q);g.restore()},
 // Skiltet på hjelmen (QC, NDT, VIS …). Teksten vendes tilbage, når figuren er spejlet.
 skilt(g,[n,i],dx,dy,f,t){const k=this.k,L=(k.lamp[n]||[])[i];if(!L)return;const u=k.unit,[ox,oy]=k.sign,b=Math.max(12,t.length*4.2+4);g.save();g.translate((L[0]+dx+ox-k.pivot[0])/u,(L[1]+dy+oy-k.pivot[1])/u);g.rotate(-.2);g.scale(f,1);g.fillStyle='#3a1638';g.beginPath();g.roundRect(-b/2,-4,b,8,2.4);g.fill();g.fillStyle='#f4f7ff';g.beginPath();g.roundRect(-b/2+.9,-3.1,b-1.8,6.2,1.7);g.fill();g.fillStyle='#3a1638';g.font="6px 'Lilita One',sans-serif";g.textAlign='center';g.textBaseline='middle';g.fillText(t,0,.3);g.restore()},
 // Scannerens bølge er kun udseendet på det samme skud. Den starter ved spidsen og er nede på skuddets rigtige bane efter 0,14 sekund.
 bølge(c,s){return this.klar()&&this.ark.scanner&&!s.mel&&s.el==null&&!c.SHOP.gun},
 skud(old,g,c,s){if(!this.bølge(c,s))return old(s);this.set.set(s,[s.x,s.y,c.T]);if(s.t<.03)return;
  g.save();g.translate(s.x,s.y-9*Math.max(0,1-s.t/.14));g.rotate(Math.atan2(s.u,s.v));this.midt(g,['wave',s.t<.08?0:s.t<.15?1:2]);g.restore()},
 midt(g,q){const k=this.sk,[w,h]=k.cell;this.cell(g,this.ark.scanner,q,null,{...k,pivot:[w/2,h/2]})},
 // Et skud, der forsvandt ved bossen, vises kort som et træf.
 set:new Map(),hits:[],slut(g,S,T){const b=S.boss;for(const[s,q]of this.set)if(!S.shots.includes(s)){this.set.delete(s);if(b&&Math.abs(q[0]-b.x)<b.w+20&&T-q[2]<.2)this.hits.push([...q.slice(0,2),T])}
  this.hits=this.hits.filter(q=>T-q[2]<.12&&T>=q[2]);if(this.on)for(const q of this.hits){g.save();g.translate(q[0],q[1]);this.midt(g,['wave_hit',0]);g.restore()}}};
