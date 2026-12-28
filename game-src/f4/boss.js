// Fase 4: tegner bosser med spriteark. Bruges kun i testarenaen (se HOOKS i tools/arena.py).
// Alt om poser og tider står i docs/fase4/kontrakt.json under "play". Her læses spillets tilstand, den ændres aldrig.
Object.assign(F4,{bmem:new WeakMap(),bstat:{ny:0,gammel:0,pose:''},
 // Hvilket billede hører til bossens tilstand? null: brug spillets egen figur.
 bpose(c,b,k){const P=k.play,T=c.T,M=this.bmem.get(b)||{st:b.st,before:'',at:-9};this.bmem.set(b,M);if(M.st!==b.st){M.before=M.st;M.st=b.st;M.at=T}
  const seq=(s,t)=>{let q=s[0][1];for(const[a,n]of s)if(t>=a)q=n;return q},loop=(r,t)=>{const n=k.frames[r.pose].length;return r.pose+(Math.floor(t*n)%n+n)%n};
  const r=P[b.st==='idle'?'walk':b.st];
  if(b.st==='idle'){if(b.hurt>0&&P.hurt)return P.hurt;const a=(P[M.before]||{}).after;if(a&&T-M.at<a[1])return a[0];
   const D=Math.abs(c.p.x-b.x),I=P.idle;if(r&&(r.altid||D>r.far||D<r.near)&&c.S.mode==='play')return loop(r,(b.walk||0)/.09/r.unitsPerCycle);return loop(I,c.calm?0:T*I.fps/k.frames[I.pose].length)}
  if(!r)return null;if(r.seq)return seq(r.seq,b.t);if(r.up)return b.vy<0?r.up:r.down;if(r.unitsPerCycle)return loop(r,(b.walk||0)/.09/r.unitsPerCycle);if(r.fps)return loop(r,c.calm?0:b.t*r.fps/k.frames[r.pose].length);return null},
 // Kaldes i stedet for spillets egen bossfigur.
 boss(old,g,c,b,f,o){const k=this.K[b.k],im=this.ark[b.k],n=this.on&&k&&im?this.bpose({...c,p:c.S.p},b,k):null;if(!n){this.bstat.gammel++;return old(f,o)}
  this.bstat.ny++;this.bstat.pose=n;const q=[n.replace(/\d+$/,''),+n.match(/\d+$/)[0]];
  if(b.y>-4&&b.st!=='dead'){g.fillStyle='#3a163844';g.beginPath();g.ellipse(0,0,k.shadow||34,6,0,0,7);g.fill()}
  g.save();g.scale(f,1);if(o.tell&&!c.calm)g.translate(Math.sin(c.T*55)*1.2,0);g.imageSmoothingQuality='high';this.cell(g,o.hurt?this.hvid(im,k,q):im,q,null,o.hurt?{...k,frames:{[q[0]]:Array(q[1]+1).fill([0,0])}}:k);
  const H=(k.held||{})[n],R=k.play[b.st];if(H&&R&&R.prop)c.at((H[0]-k.pivot[0])/k.unit,(H[1]-k.pivot[1])/k.unit,1,()=>{g.scale(f,1);this.ting(R.prop,c,f)});g.restore()},
 // Genstande i hånden tegnes med spillets egne funktioner, så tekst ikke spejlvendes og kan oversættes.
 ting(n,c,f){const P=c.P,v=Math.floor(c.T/3)%4;({book:()=>P.book(0,0,1,.15*f),ball:()=>P.ball(0,0,0,1),ftool4:()=>P.ftool(4,0,0,1,.2*f),ftool5:()=>P.ftool(5,0,0,1,-.2*f),tag:()=>P.tag(0,0,1,.1),paper:()=>P.paper(0,0,1,.08,v),wine:()=>P.bottle(0,0,1,.2*f),champ:()=>P.bottle(0,0,1,1.4*f,1),beer:()=>P.beer(0,0,1,.15*f),capsule:()=>P.capsule(0,0,0,1.1),junk:()=>P.junk(1,0,0,.2)})[n]()},
 // Lys udgave af én celle, når bossen rammes. Ét lærred genbruges.
 hvid(im,k,q){const[w,h]=k.cell,[r,s]=k.frames[q[0]][q[1]],c=this.hv||(this.hv=document.createElement('canvas')),nøgle=im.src+q.join('');if(this.hvn!==nøgle){this.hvn=nøgle;c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(im,s*w,r*h,w,h,0,0,w,h);x.globalCompositeOperation='source-atop';x.fillStyle='#ffffffb8';x.fillRect(0,0,w,h)}return c},
 // Tangs lange arm: spillets egen længde og højde, men med startpunkt og farver fra arket.
 arm(g,b,hurt){const k=this.K[b.k],im=this.ark[b.k];if(!this.on||!k||!im||!k.arm)return false;const n=this.bstat.pose,A=k.arm.shoulder[n];if(!A)return false;const f=b.f,z=b.big||1,X=b.x+f*(A[0]-k.pivot[0])/k.unit*z,Y=b.y+(A[1]-k.pivot[1])/k.unit*z,e=b.x+f*11+f*(b.tl+9),w=k.arm.width,
   ex=b.x+f*(33+b.tl*.12),ey=(Y-24)/2-8,hx=e-f*24,C=hurt?['#fff','#fff']:[k.arm.sleeve,k.arm.skin];
  const L=(W,c,...a)=>{g.strokeStyle=c;g.lineWidth=W;g.lineCap=g.lineJoin='round';g.beginPath();for(let i=0;i<a.length;i+=2)g.lineTo(a[i],a[i+1]);g.stroke()},hand=(d,c)=>{for(let i=0;i<4;i++)L(3+d,c,hx+f*4,-17,hx+f*13,-25+i*5,e,-21+i*4.4);L(7+d,c,hx,-17,hx+f*6,-17)};
  L(w+3,'#141017',X,Y,ex,ey,hx,-17);hand(3,'#141017');L(w-1.5,C[1],ex,ey,hx,-17);hand(0,C[1]);const mx=ex+(hx-ex)*.18,my=ey+(-17-ey)*.18;L(w+4.5,'#141017',X,Y,ex,ey,mx,my);L(w+1.5,C[0],X,Y,ex,ey,mx,my);return true}});
