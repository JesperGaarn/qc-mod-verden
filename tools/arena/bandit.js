// Fase 4: tegner Banditten (jagten og minibossen) med spriteark. Bruges kun i testarenaen (se BANDIT i tools/arena.py).
// Spillets tilstand læses, men ændres aldrig. Uden ark tegnes spillets egen figur.
Object.assign(F4,{banm:new WeakMap(),banstat:{ny:0,gammel:0,pose:''},
 // Hvilket billede hører til tilstanden? "run" er spillets egen benfase i radianer.
 banpose(c,m,o,jagt){const T=c.T,M=this.banm.get(m)||{st:o.st,før:'',at:-9,run:o.run,gik:-9};this.banm.set(m,M);
  if(M.st!==o.st){M.før=M.st;M.st=o.st;M.at=T}if(o.run!==M.run){M.run=o.run;M.gik=T}
  const løb='run'+(Math.floor(o.run/(Math.PI*2)*4)%4+4)%4;
  if(jagt)return o.st==='yell'?'yell0':o.st==='swingT'?'hurt0':løb;
  switch(o.st){case'enter':case'leap':return m.vy<0?'leap_up0':'leap_down0';case'leapT':return'crouch0';case'swingT':return'swing_tell0';case'swing':return m.t<.2?'swing0':'swing_after0';
   case'idle':if(o.hurt)return'hurt0';if((M.før==='leap'||M.før==='enter')&&T-M.at<.14)return'land0';return T-M.gik<.05?løb:'idle0'}return null},
 bandit(old,g,c,m,f,o,jagt){const k=this.K.bandit,im=this.ark.bandit,n=this.on&&k&&im?this.banpose(c,m,o,jagt):null;if(!n){this.banstat.gammel++;return old(f,o)}
  this.banstat.ny++;this.banstat.pose=n;const q=[n.slice(0,-1),+n.slice(-1)];
  if(m.y>-4){g.fillStyle='#3a163844';g.beginPath();g.ellipse(0,0,34,6,0,0,7);g.fill()}
  g.save();g.scale(f,1);if(/T$/.test(o.st)&&!c.calm)g.translate(Math.sin(c.T*55)*1.4,0);g.imageSmoothingQuality='high';this.cell(g,o.hurt?this.hvid(im,k,q):im,q,null,o.hurt?{...k,frames:{[q[0]]:Array(q[1]+1).fill([0,0])}}:k);g.restore()}});
