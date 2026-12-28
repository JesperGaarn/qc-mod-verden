// Fase 4: tegner standardspilleren med spriteark. Bruges kun i testarenaen (se HOOKS i tools/arena.py).
// Reglen er: læs spillets tilstand, ændr den aldrig. Timing, skud og træf ejes af spillet.
window.F4={on:true,K:{},ark:{},k:null,mem:new WeakMap(),stat:{ny:0,gammel:0,pose:''},
 load(k,K){this.k=k;for(const n in K)if(K[n].play)this.K[n]=K[n];this.sk=K.scanner;return Promise.all(['qc','ndt','scanner',...Object.keys(this.K)].filter(n=>ARK.includes(n)).map(async n=>{const im=new Image();im.src=(F4.base||'arena-sprites/')+n+'.webp';try{await im.decode();this.ark[n]=im}catch(e){console.warn('Mangler ark',n)}}))},
 // Kun den nøgne standardfigur. Alt udstyr og alt valgt udseende bruger spillets egen figur.
 plain(c,o){const s=c.SHOP,m=c.ME;return this.on&&this.k&&o.wm==='pistol'&&!o.diz&&!c.S.auto&&(o.fear||0)<5&&!Object.keys(c.AL).length&&!s.out&&!s.fac&&!s.hat&&!s.gun&&!s.wng&&!s.aur&&(s.tag===0||s.tag===2)&&!Object.values(m).some(v=>v)},
 // Hvilken pose hører til tilstanden? Hukommelsen her er kun til visning: hvornår blev der skudt og ramt.
 pose(c,o){const p=c.p,T=c.T,M=this.mem.get(p)||{inv:p.inv||0,shot:-9,hit:-9};this.mem.set(p,M);
  if((p.inv||0)>M.inv+.5)M.hit=T;M.inv=p.inv||0;if(p.thr>0)M.shot=T-(.15-p.thr);
  const since=T-M.shot,hit=T-M.hit,st=this.k.states;let legs;
  if(c.S.mode==='dead')return{legs:['hurt',0]};
  if(hit>=0&&hit<st.hurt.dur)return{legs:['hurt',hit<st.hurt.dur*.6?0:1]};
  if(!p.on)legs=p.vy<60?['jump_up',0]:['jump_fall',0];
  else if(o.mv){const n=this.k.frames.run.length;legs=['run',Math.floor((((p.run/(Math.PI*2))%1+1)%1)*n)%n]}
  else if(p.sq>0)legs=['land',p.sq>st.land.dur/2?0:1];
  else legs=['idle',c.calm?0:Math.floor(T*st.idle.fps)%4];
  // Skudposen holdes lidt efter skuddet, så armen ikke blinker mellem to skud.
  if(since>=0&&since<st.shoot.hold&&!(p.rl>0&&since>st.shoot.dur)){const aim=['shoot',since<st.shoot.dur/2?0:1];return legs[0]==='idle'||legs[0]==='land'?{legs:aim,aim}:{legs,aim:['shoot',0]}}
  return{legs}},
 cell(g,im,q,clip,k=this.k){const [w,h]=k.cell,[r,c]=k.frames[q[0]][q[1]],[px,py]=k.pivot,u=k.unit;g.save();if(clip){g.beginPath();clip.forEach(([x,y],i)=>g[i?'lineTo':'moveTo']((x-px)/u,(y-py)/u));g.clip()}g.drawImage(im,c*w,r*h,w,h,-px/u,-py/u,w/u,h/u);g.restore()},
 ben([s,i]){const B=this.k.upper,[X,Y]=B.cut[s][i],t=B.waist+B.offset[s][i][1],[w,h]=this.k.cell;return[[0,t],[X,t],[X,Y],[w,Y],[w,h],[0,h]]},
 // Kaldes i stedet for spillets ndt() på spillerens plads.
 tegn(ndt,g,c,x,y,s,f,o){let im=this.ark[o.qc?'qc':'ndt'];const ren=this.plain(c,o),ud=!ren&&this.kanUdstyr(c,o);if(!im||!ren&&!ud){this.stat.gammel++;return ndt(x,y,s,f,o)}
  if(ud)im=this.farv(o.qc?'qc':'ndt',this.valg(c));this.stat.ny++;const q=this.pose(c,o),k=this.k,u=k.unit,B=k.upper;this.stat.pose=q.legs.join('')+(q.aim&&q.aim!==q.legs?'+'+q.aim.join(''):'');
  g.save();g.translate(x,y);g.scale(s,s);if(c.p.on){g.fillStyle='#3a163844';g.beginPath();g.ellipse(0,0,13,3,0,0,7);g.fill()}g.scale(f,1);g.imageSmoothingQuality='high';
  let dx=0,dy=0;
  if(q.aim&&q.aim!==q.legs){[dx,dy]=B.offset[q.legs[0]][q.legs[1]];this.cell(g,im,q.legs,this.ben(q.legs));g.save();g.translate(dx/u,dy/u);this.cell(g,im,q.aim,B.body);g.restore()}
  else this.cell(g,im,q.legs);
  if(ud)this.dele(g,c,q.legs);
  const bær=(q.aim?null:(k.carry[q.legs[0]]||[])[q.legs[1]]);if(ud&&o.wm!=='pistol'){const h=q.aim?k.anchors.grip.shoot[q.aim[1]]:bær;if(h)this.våben(g,c,im,q.aim||q.legs,h[0],h[1],dx,dy,o.wm)}
  else if(q.aim){const a=k.anchors,i=q.aim[1],[gx,gy]=a.grip.shoot[i];this.scanner(g,im,q.aim,gx,gy,dx,dy,a.grip_angle.shoot[i]*Math.PI/180,c.p.thr>0?['scanner_fire',i]:['scanner_aim',0])}
  else{const h=bær;if(h)this.scanner(g,im,q.legs,h[0],h[1],0,0,0,['scanner_idle',0])}
  if(c.SHOP.tag===2)this.skilt(g,q.aim||q.legs,q.aim?dx:0,q.aim?dy:0,f);
  g.restore()},
 // Scanneren ligger på hånden, og knytnæven tegnes igen ovenpå, så den holder om grebet.
 scanner(g,im,q,x,y,dx,dy,a,s){const k=this.k,u=k.unit,sk=this.sk,ark=this.ark.scanner;if(!ark)return;g.save();g.translate((x+dx-k.pivot[0])/u,(y+dy-k.pivot[1])/u);g.rotate(a);this.cell(g,ark,s,null,sk);g.restore();
  const R=k.hand;g.save();g.translate(dx/u,dy/u);g.beginPath();g.arc((x-k.pivot[0])/u,(y-k.pivot[1])/u,R/u,0,7);g.clip();this.cell(g,im,q);g.restore()},
 // Spillets skilt "QC" på hjelmen. Teksten vendes tilbage, når figuren er spejlet.
 skilt(g,[n,i],dx,dy,f){const k=this.k,L=(k.lamp[n]||[])[i];if(!L)return;const u=k.unit,[ox,oy]=k.sign;g.save();g.translate((L[0]+dx+ox-k.pivot[0])/u,(L[1]+dy+oy-k.pivot[1])/u);g.rotate(-.2);g.scale(f,1);g.fillStyle='#3a1638';g.beginPath();g.roundRect(-6,-4,12,8,2.4);g.fill();g.fillStyle='#f4f7ff';g.beginPath();g.roundRect(-5.1,-3.1,10.2,6.2,1.7);g.fill();g.fillStyle='#3a1638';g.font="6px 'Lilita One',sans-serif";g.textAlign='center';g.textBaseline='middle';g.fillText('QC',0,.3);g.restore()},
 // Bølgen er kun udseendet på det samme skud. Den starter ved scannerens spids og er nede på skuddets rigtige bane efter 0,14 sekund.
 skud(old,g,c,s){if(!this.on||s.mel||s.el!=null||!this.ark[c.qc?'qc':'ndt']||!this.ark.scanner||!this.plain(c,{wm:c.wm,fear:c.fear,diz:c.S.ci>0}))return old(s);this.set.set(s,[s.x,s.y,c.T]);if(s.t<.03)return;
  g.save();g.translate(s.x,s.y-9*Math.max(0,1-s.t/.14));g.rotate(Math.atan2(s.u,s.v));this.midt(g,['wave',s.t<.08?0:s.t<.15?1:2]);g.restore()},
 midt(g,q){const k=this.sk,[w,h]=k.cell;this.cell(g,this.ark.scanner,q,null,{...k,pivot:[w/2,h/2]})},
 // Et skud, der forsvandt ved bossen, vises kort som et træf.
 set:new Map(),hits:[],slut(g,S,T){const b=S.boss;for(const[s,q]of this.set)if(!S.shots.includes(s)){this.set.delete(s);if(b&&Math.abs(q[0]-b.x)<b.w+20&&T-q[2]<.2)this.hits.push([...q.slice(0,2),T])}
  this.hits=this.hits.filter(q=>T-q[2]<.12&&T>=q[2]);if(this.on)for(const q of this.hits){g.save();g.translate(q[0],q[1]);this.midt(g,['wave_hit',0]);g.restore()}}};
