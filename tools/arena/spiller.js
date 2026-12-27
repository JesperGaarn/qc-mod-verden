// Fase 4: tegner standardspilleren med spriteark. Bruges kun i testarenaen (se HOOKS i tools/arena.py).
// Reglen er: læs spillets tilstand, ændr den aldrig. Timing, skud og træf ejes af spillet.
window.F4={on:true,ark:{},k:null,mem:new WeakMap(),stat:{ny:0,gammel:0,pose:''},
 load(k){this.k=k;return Promise.all(['qc','ndt'].map(async n=>{const im=new Image();im.src='arena-sprites/'+n+'.webp';try{await im.decode();this.ark[n]=im}catch(e){console.warn('Mangler ark',n)}}))},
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
 cell(g,im,q,clip){const k=this.k,[w,h]=k.cell,[r,c]=k.frames[q[0]][q[1]],[px,py]=k.pivot,u=k.unit;g.save();if(clip){g.beginPath();clip.forEach(([x,y],i)=>g[i?'lineTo':'moveTo']((x-px)/u,(y-py)/u));g.clip()}g.drawImage(im,c*w,r*h,w,h,-px/u,-py/u,w/u,h/u);g.restore()},
 ben([s,i]){const B=this.k.upper,[X,Y]=B.cut[s][i],t=B.waist+B.offset[s][i][1],[w,h]=this.k.cell;return[[0,t],[X,t],[X,Y],[w,Y],[w,h],[0,h]]},
 // Kaldes i stedet for spillets ndt() på spillerens plads.
 tegn(ndt,g,c,x,y,s,f,o){const im=this.ark[o.qc?'qc':'ndt'];if(!im||!this.plain(c,o)){this.stat.gammel++;return ndt(x,y,s,f,o)}
  this.stat.ny++;const q=this.pose(c,o),k=this.k,u=k.unit,B=k.upper;this.stat.pose=q.legs.join('')+(q.aim&&q.aim!==q.legs?'+'+q.aim.join(''):'');
  g.save();g.translate(x,y);g.scale(s,s);if(c.p.on){g.fillStyle='#3a163844';g.beginPath();g.ellipse(0,0,13,3,0,0,7);g.fill()}g.scale(f,1);g.imageSmoothingQuality='high';
  let dx=0,dy=0;
  if(q.aim&&q.aim!==q.legs){[dx,dy]=B.offset[q.legs[0]][q.legs[1]];this.cell(g,im,q.legs,this.ben(q.legs));g.save();g.translate(dx/u,dy/u);this.cell(g,im,q.aim,B.body);g.restore()}
  else this.cell(g,im,q.legs);
  if(q.aim){const a=k.anchors,i=q.aim[1],[gx,gy]=a.grip.shoot[i];this.scanner(g,(gx+dx-k.pivot[0])/u,(gy+dy-k.pivot[1])/u,a.grip_angle.shoot[i]*Math.PI/180)}
  g.restore()},
 // MIDLERTIDIG scanner, tegnet i kode, til scanner.png fra ChatGPT er klar.
 scanner(g,x,y,a){g.save();g.translate(x,y);g.rotate(a);const r=(X,Y,w,h,q,c)=>{g.fillStyle=c;g.beginPath();g.roundRect(X,Y,w,h,q);g.fill()};
  r(-4.5,-3.4,13,6.8,2.4,'#3a1638');r(-3.4,-2.4,9,4.8,1.6,'#e9eef8');r(5,-2.8,2.6,5.6,1,'#3f8fe0');r(-1.6,-1.3,3.6,2.6,.8,'#1f7fc4');g.restore()},
 // Bølgen er kun udseendet på det samme skud. Den vises først foran scannerens spids.
 skud(old,g,c,s){if(!this.on||s.mel||s.el!=null||!this.ark[c.qc?'qc':'ndt']||!this.plain(c,{wm:c.wm,fear:c.fear,diz:c.S.ci>0}))return old(s);if(s.t<.03)return;
  const m=this.k.maxWave,z=Math.min(1,.45+s.t*3);g.save();g.translate(s.x,s.y);g.rotate(Math.atan2(s.u,s.v));g.lineCap='round';for(let i=0;i<3;i++){const R=m*z*(1-i*.27),X=-i*3.4;for(const[w,C]of[[4.4,'#1f4f8f'],[2.3,['#e8f9ff','#8fdcff','#5fc8ff'][i]]]){g.strokeStyle=C;g.lineWidth=w;g.beginPath();g.arc(X-R*.55,0,R*.62,-.95,.95);g.stroke()}}g.restore()}};
