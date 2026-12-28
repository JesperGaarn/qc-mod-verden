// Fase 4: rustning, våben, udseende og pynt på spillerfiguren (løsning A).
// 1) Felterne hjelm, vest, støvler, tøj, hud og hår findes automatisk i arket og farves om. 2) Løse dele fra dele.webp sættes på målte punkter
// (kontraktens player.gear). Egenskaber, skade, priser og regler ligger i spillet og røres ikke her.
Object.assign(F4,{celler:new Map(),felt:{},
 hsv(r,g,b){const M=Math.max(r,g,b),d=M-Math.min(r,g,b);return[d?(M===r?((g-b)/d+6)%6:M===g?(b-r)/d+2:(r-g)/d+4)*60:0,M?d/M:0,M/255]},
 // ---- løse dele. x, y er punktet, delen hænger i (ax, ay som andel af delen). b er bredden i spillets enheder.
 har(n){return !!(this.ark.dele&&F4D.dele[n])},
 mål(n){const r=F4D.dele[n];return[r[2]/F4D.px,r[3]/F4D.px]},
 del(g,n,x,y,b,{ax=.5,ay=.5,rot=0,spejl=0,sy=1,ud}={}){const r=F4D.dele[n];if(!r||!this.ark.dele)return false;let[X,Y,W,H]=r;const s=(b||W/F4D.px)/W;if(ud){X+=W*ud[0];Y+=H*ud[1];W*=ud[2];H*=ud[3]}g.save();g.translate(x,y);if(rot)g.rotate(rot);g.scale(spejl?-s:s,s*sy);g.imageSmoothingQuality='high';g.drawImage(this.ark.dele,X,Y,W,H,-W*ax,-H*ay,W,H);g.restore();return true},
 // ---- felter: 1 hjelm, 2 vest (med refleks), 3 støvler, 4 ærmer, 5 hud, 6 hår, 7 bukser
 felter(id){if(this.felt[id])return this.felt[id];const[n,i]=[id.slice(0,-1),+id.slice(-1)],[w,h]=this.k.cell,[r,q]=this.k.frames[n][i],c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(this.ark.qc,q*w,r*h,w,h,0,0,w,h);const d=g.getImageData(0,0,w,h).data,F=new Uint8Array(w*h),ly=new Uint8Array(w*h),grp=new Uint16Array(w*h),G=this.k.gear[id],sko=G.sko.reduce((a,s)=>Math.min(a,s[1]),999)-22;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const j=y*w+x,e=j*4;if(d[e+3]<100)continue;const[A,S,V]=this.hsv(d[e],d[e+1],d[e+2]);let t=0;if(S<.2&&V>.42)ly[j]=1;else if(A>=57&&A<=90&&S>.35&&V>.25&&y>G.hjelm[1]+25)t=2;else if(A>=205&&A<=250&&S>.28&&V>.12)t=4;else if(A>=10&&A<=38){if(V>.72&&S>.22&&S<.68)t=5;else if(S>.4&&V>.16)t=y>sko&&y>G.vest[1]?3:y<G.hjelm[1]+62?6:0}F[j]=t}
  let best=0,hat=0,n2=0;for(let s=0;s<w*h;s++)if(ly[s]&&!grp[s]){n2++;const st=[s];grp[s]=n2;let a=0;while(st.length){const p=st.pop();a++;for(const v of[p-1,p+1,p-w,p+w,p-2,p+2,p-2*w,p+2*w,p-3,p+3,p-3*w,p+3*w])if(v>=0&&v<w*h&&ly[v]&&!grp[v]){grp[v]=n2;st.push(v)}}if(a>best){best=a;hat=n2}}
  // vestens ramme, og refleksen mellem de gule felter
  let x0=w,x1=0,y0=h,y1=0;for(let j=0;j<w*h;j++)if(F[j]===2){const x=j%w,y=j/w|0;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
  for(let j=0;j<w*h;j++){if(grp[j]===hat)F[j]=1;else if(ly[j]){const x=j%w,y=j/w|0;if(x>=x0&&x<=x1&&y>=y0&&y<=y1)F[j]=8}else if(F[j]===4&&(j/w|0)>y1-3)F[j]=7}
  return this.felt[id]={F,vest:[x0,y0,x1-x0+1,y1-y0+1]}},
 DRAGT:{1:{4:'#eef0f6',7:'#33406a'},2:{4:'#3a3b46',7:'#30313b'},3:{4:'#30313a',7:'#2a2b33'},4:{1:'#33374f',4:'#3a3c4a',7:'#33343f'},5:{4:'#41608f',7:'#39547f'},6:{1:'#ffe98a',4:'#eab52c',7:'#d9a020'},7:{4:'#22a096',7:'#1c877f'},8:{4:'#7a4cc4',7:'#5c3a96'},9:{4:'#34388a',7:'#2a2d70'}},
 // Udseendet samles ét sted. Synlig rustning går foran dragt, dragt går foran valgte farver.
 stil(c){const A=c.AL||{},m=c.ME,L=c.LOOK,H=c.SHOP,U=H.out|0,f={};if(m.s)f[5]=L.s.o[m.s][1];if(m.c)f[6]=L.c.o[m.c][1];if(m.h===5)f[6]=L.s.o[m.s][1];if(m.m)f[1]=L.m.o[m.m][1];if(m.v)f[2]=L.v.o[m.v][1];Object.assign(f,this.DRAGT[U]);if(A.hjelm)f[1]=A.hjelm.c;if(A.bryst)f[2]=A.bryst.k==='vest'?'#ff5414':A.bryst.c;if(A.stov)f[3]=A.stov.c;
  return{f,trøje:U&&!A.bryst?U:0,maske:H.fac===5?'#2d2e36':U===4?'#33343f':0,kort:m.h===1?L.s.o[m.s][1]:0}},
 // Én stilling i det valgte udseende som færdigt billede på 256 x 256. Gemmes, så farverne kun regnes ud, når noget ændres.
 billede(ark,q,st){const id=q[0]+q[1],key=ark+id+JSON.stringify(st);let c=this.celler.get(key);if(c){this.celler.delete(key);this.celler.set(key,c);return c}
  const[w,h]=this.k.cell,[r,s]=this.k.frames[q[0]][q[1]];c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(this.ark[ark],s*w,r*h,w,h,0,0,w,h);
  if(Object.keys(st.f).length||st.trøje||st.maske||st.kort){const{F,vest}=this.felter(id),D=g.getImageData(0,0,w,h),d=D.data,B=[0,.93,1,.62,.44,1,.42,.44],M={};for(const f in st.f){const v=parseInt(st.f[f].slice(1),16);M[f]=this.hsv(v>>16,v>>8&255,v&255)}
   const src=new Uint8ClampedArray(this.grå(id));let tr=null;
   if(st.trøje&&this.har('out'+st.trøje)){const[X,Y,W,H]=F4D.dele['out'+st.trøje],[a,b,e,z]=st.trøje===5?[.49,.13,.353,.37]:[.3,.13,.51,.37],t=document.createElement('canvas');t.width=w;t.height=h;const tg=t.getContext('2d',{willReadFrequently:true});tg.imageSmoothingQuality='high';tg.drawImage(this.ark.dele,X+W*a,Y+H*b,W*e,H*z,...vest);tr=tg.getImageData(0,0,w,h).data}
   let kt=null;if(st.kort){const v=parseInt(st.kort.slice(1),16);kt=this.hsv(v>>16,v>>8&255,v&255)}let mk=null;if(st.maske){const v=parseInt(st.maske.slice(1),16);mk=this.hsv(v>>16,v>>8&255,v&255)}const[ox,oy]=this.hoved(id,9.6,9),vx=Math.cos(this.hæld(id)),vy=Math.sin(this.hæld(id));
   for(let j=0;j<w*h;j++){const e=j*4;if(!d[e+3])continue;const x=j%w,y=j/w|0;
    if(tr&&(F[j]===2||F[j]===8)&&tr[e+3]>200){d[e]=tr[e];d[e+1]=tr[e+1];d[e+2]=tr[e+2];continue}
    let m=M[F[j]];if(kt&&F[j]===6&&(y-oy)*vx-(x-ox)*vy>-14)m=kt;if(mk&&(F[j]===5||F[j]===6)&&y<vest[1]+4&&this.ihoved(id,x,y)){const a=(x-ox)*vx+(y-oy)*vy,b=(y-oy)*vx-(x-ox)*vy;if((a/23)**2+(b/12)**2>1)m=mk}
    if(!m)continue;const V0=Math.max(src[e],src[e+1],src[e+2])/255/B[F[j]],V=Math.min(1,V0*m[2]),S=Math.min(1,m[1]*(V0>1?1/V0:1));for(let z=0;z<3;z++){const k=([5,3,1][z]+m[0]/60)%6;d[e+z]=255*(V-V*S*Math.max(0,Math.min(k,4-k,1)))}}
   g.putImageData(D,0,0)}
  // tegnes fra et rent lærred, så browseren kan holde det i grafikkortet
  const ud=document.createElement('canvas');ud.width=w;ud.height=h;ud.getContext('2d').drawImage(c,0,0);if(this.celler.size>90)this.celler.delete(this.celler.keys().next().value);this.celler.set(key,ud);return ud},
 // Lyset i tøjet læses altid fra QC-arket, så begge dragter får samme skygger.
 gråt:{},grå(id){if(this.gråt[id])return this.gråt[id];const[n,i]=[id.slice(0,-1),+id.slice(-1)],[w,h]=this.k.cell,[r,q]=this.k.frames[n][i],c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(this.ark.qc,q*w,r*h,w,h,0,0,w,h);return this.gråt[id]=g.getImageData(0,0,w,h).data},
 // ---- hovedet: hældningen findes af linjen fra hjelm til lampe. Mål i hovedet er i enheder fra hjelmens punkt.
 hæld(id){const G=this.k.gear[id].hjelm,L=this.k.lamp[id.slice(0,-1)][+id.slice(-1)];return Math.atan2(L[1]-G[1],L[0]-G[0])+.047},
 hoved(id,x,y){const a=this.hæld(id),u=this.k.unit,G=this.k.gear[id].hjelm;return[G[0]+(x*Math.cos(a)-y*Math.sin(a))*u,G[1]+(y*Math.cos(a)+x*Math.sin(a))*u]},
 ihoved(id,x,y){const[a,b]=this.hoved(id,6,10);return Math.hypot(x-a,y-b)<62},
 // [bredde, x, y, ax, ay]: punktet sidder i hovedets mål
 HAT:{1:[18,3,-3],2:[32,5,7],3:[34,3,8],4:[23,3.5,-1],5:[43,4.5,8],6:[35,4,7],7:[33,4,4],8:[34,5,8],9:[31,4,5],10:[25,3.5,-9],11:[28,3.5,3],12:[35,4,5],13:[25,3.5,3],14:[41,4.5,8.5],15:[37,5.5,20]},
 FJES:{1:[6.4,15,11.6],2:[20,8.4,9.8],3:[19,3.4,9.6],4:[10,7.2,9.4,.68,.38],6:[22,7.6,9.4],7:[7,3.6,13.2]},
 dæk:new Set([2,3,5,6,7,8,14,15]),
 ansigt(g,c,id,o,st){const H=c.SHOP,m=c.ME,I='#1a1216',u=this.k.unit,[px,py]=this.k.pivot,[hx,hy]=this.k.gear[id].hjelm,A=c.AL||{},el=(x,y,a,b,f)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,0,0,7);g.fill()},ln=(w,f,...p)=>{g.strokeStyle=f;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.beginPath();for(let i=0;i<p.length;i+=2)g[i?'lineTo':'moveTo'](p[i],p[i+1]);g.stroke()},hår=c.LOOK.c.o[m.c][1],E=[[7.4,9.3],[12,8.9]];
  g.save();g.translate((hx-px)/u,(hy-py)/u);g.rotate(this.hæld(id));
  if(m.h===4&&H.hat!==15)for(const[x,y]of[[-3.4,8.4],[-4.2,11.4],[-2.6,13.4],[-.8,9.4]]){el(x,y,2.5,2.5,I);el(x,y,1.9,1.9,hår)}
  if(m.g===1&&!o.diz)for(const[x,y]of E)ln(.7,I,x-1.4,y-2,x-2.4,y-3.2);if(m.g===1&&!st.maske)el(11.2,14.9,1.9,.8,'#d8425a');
  if(!st.maske){if(m.x===2){g.fillStyle=hår;g.beginPath();g.moveTo(1.5,12.5);g.quadraticCurveTo(7,15.5,14.8,12.8);g.quadraticCurveTo(15,19,9,19.3);g.quadraticCurveTo(2.5,18.8,1.5,12.5);g.fill();el(11,15,1.8,.8,'#8a2f35')}if(m.x===3){ln(2,hår,11.4,13.4,8.4,14.2);ln(2,hår,11.6,13.4,14.6,13.4)}if(m.x===5)for(const[x,y]of[[4,13],[5.6,13.8],[6.6,12.6],[13.2,12]])el(x,y,.42,.42,'#b5653c')}
  if(m.x===4){el(.4,14.2,1.1,1.4,'#ffd83d');el(.4,15.8,.7,.7,'#fff6c0')}
  // tårer og forvirring
  if(o.diz)for(const[x,y]of E){el(x,y,2.7,3.2,'#fff');g.strokeStyle=I;g.lineWidth=.7;g.beginPath();for(let i=0;i<18;i++){const a=i*.62+(c.calm?0:c.T*8),r=i*.14;g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}g.stroke()}
  else if((o.fear||0)>=5&&H.hat!==15)for(const[i,[x,y]]of E.entries()){g.fillStyle='#63c6ff';g.beginPath();g.roundRect(x-.8,y+2.4,1.6,5,.8);g.fill();for(let n=0;n<2;n++){const v=c.calm?.4:(c.T*1.6+n/2+i*.25)%1,s=i?1:-1;el(x+s*(2+v*8),y+1-Math.sin(v*2.6)*5+v*13,1,1.3,'#63c6ff')}}
  if(m.x===1&&![2,6].includes(H.fac)){g.strokeStyle=I;g.lineWidth=.9;g.beginPath();g.ellipse(E[0][0],E[0][1],3.3,3.6,0,0,7);g.moveTo(E[1][0]+2.7,E[1][1]);g.ellipse(E[1][0],E[1][1],2.7,3.5,0,0,7);g.moveTo(4.1,9.2);g.lineTo(.5,9.8);g.stroke()}
  const fj=this.FJES[H.fac];if(fj&&H.hat!==15)this.del(g,'fac'+H.fac,fj[1],fj[2],fj[0],{ax:fj[3]??.5,ay:fj[4]??.5,rot:H.fac===3?.05:-.05});
  if(A.hjelm&&!H.hat){if(A.hjelm.r===1)this.del(g,'lampe',10.4,-1.6,11,{spejl:1});if(A.hjelm.r===2&&A.hjelm.k!=='zci'){g.globalAlpha*=.82;this.del(g,'visir',9.6,10,17.5,{rot:-.22});g.globalAlpha/=.82}}
  const h=this.HAT[H.hat];if(h)this.del(g,'hat'+H.hat,h[1],h[2],h[0],{ay:H.hat===10?.5:1});
  g.restore();
  if(o.diz){g.save();g.font="9px 'Lilita One',sans-serif";g.textAlign='center';for(let i=0;i<3;i++){const a=c.T*4+i*2.09;g.fillStyle='#3a1638';g.lineWidth=2.4;g.strokeStyle='#3a1638';g.strokeText('?',Math.cos(a)*16+2,-58+Math.sin(a)*4);g.fillStyle='#ffd83d';g.fillText('?',Math.cos(a)*16+2,-58+Math.sin(a)*4)}g.restore()}},
 // ---- bag kroppen: hår, kappe og vinger
 bagved(g,c,id,o){const k=this.k,u=k.unit,G=k.gear[id],H=c.SHOP,m=c.ME,P=([x,y])=>[(x-k.pivot[0])/u,(y-k.pivot[1])/u],T=c.calm?0:c.T,[vx,vy]=P(G.vest),bev=o.mv||o.air?1:0;
  if(H.wng&&this.har('wng'+H.wng)){const fl=Math.sin(T*(bev?9:4))*(bev?.22:.1);for(const s of[-1,1]){g.save();g.translate(vx-2,vy-4);g.rotate(s*(-.1+fl));this.del(g,'wng'+H.wng,0,0,52,{ax:s<0?1:0,ay:.74,ud:s<0?[0,0,.5,1]:[.5,0,.5,1]});g.restore()}}
  if(H.out===5){const[sx,sy]=P(G.skul[0]);g.save();g.translate(sx+5,sy-3);g.rotate(bev?.28+Math.sin(T*11)*.07:-.18+Math.sin(T*2)*.03);this.del(g,'kappe',0,0,24,{ax:1,ay:0});g.restore()}
  if(m.h===2||m.h===3){const hc=c.LOOK.c.o[m.c][1];g.save();g.translate(...P(G.hjelm));g.rotate(this.hæld(id));const S=(z,f)=>{g.fillStyle=f;g.beginPath();if(m.h===2){g.ellipse(-2.5,14.5,6.4+z,9+z,.15,0,7);g.fill()}else{g.ellipse(-9.5,13.5+(bev?Math.sin(T*12)*1.2:0),3.4+z,7.6+z,.55,0,7);g.fill()}};S(1.1,'#1a1216');S(0,hc);g.restore()}},
 // ---- løse dele oven på kroppen
 dele(g,c,id,f){const A=c.AL||{},k=this.k,G=k.gear[id],u=k.unit,P=([x,y])=>[(x-k.pivot[0])/u,(y-k.pivot[1])/u];
  for(const s of G.sko){const v=s[2]*Math.PI/180;let nx=Math.sin(v),ny=-Math.cos(v);if(nx*(G.vest[0]-s[0])+ny*(G.vest[1]-s[1])<0){nx=-nx;ny=-ny}const rot=Math.atan2(nx,-ny);if(A.stov&&A.stov.r)this.del(g,A.stov.r===1?'fjeder':'fjedersko',...P([s[0]+nx*7-ny*-9,s[1]+ny*7+nx*-9]),A.stov.r===1?4.6:6,{rot});if(A.ben)this.del(g,A.ben.k,...P([s[0]+nx*23,s[1]+ny*23]),8.4,{rot,spejl:1})}
  if(A.bryst&&A.bryst.r===2)this.del(g,'rotor',...P([G.vest[0]+6,G.vest[1]-1]),8);
  if(A.hjelm&&A.hjelm.k==='zci'){const[x,y]=P([G.vest[0]+12,G.vest[1]-2]);this.del(g,'zci',x,y,9.5);g.save();g.translate(x,y+.9);g.scale(f,1);g.fillStyle='#2f63a0';g.font="4px 'Lilita One',sans-serif";g.textAlign='center';g.textBaseline='middle';g.fillText('ZCI',0,.2);g.restore()}
  if(A.skul){const e=A.skul.k==='s3'?1:0;this.del(g,A.skul.k,...P([G.skul[1][0]+3+e*3,G.skul[1][1]+e*8]),10.5-e*2,{spejl:1});this.del(g,A.skul.k,...P([G.skul[0][0]-3-e*3,G.skul[0][1]+e*7]),13-e*2)}
  if(A.skjo)this.del(g,A.skjo.k,...P(G.bag),17,{rot:-.05})},
 // [bredde, greb x, greb y] for butikkens våben, og [længdefaktor, greb x, greb y, vendt] for slagvåben og stave
 GREB:{1:[17,.24,.82],2:[18,.15,.74],3:[17,.17,.82],4:[18,.2,.2],5:[18,.17,.8]},SLAG:{w1:[.92,.5,.8],w2:[.92,.5,.8],w3:[.85,.32,.78],pen:[1,.5,.3,1],t1:[.95,.5,.42,1],t2:[1,.5,.7],t3:[1,.5,.7]},
 // Våbnet ligger bag fingrene: hånden tegnes igen ovenpå.
 våben(g,c,im,q,h,dx,dy,wm,aim){const k=this.k,u=k.unit,A=c.AL,x=(h[0]+dx-k.pivot[0])/u,y=(h[1]+dy-k.pivot[1])/u;
  if(wm==='melee'||wm==='stav'){const d=wm==='stav'?A.stav:A.vaab,s=this.SLAG[d.k]||this.SLAG.w1,rot=aim?(wm==='stav'?[1,.84][aim[1]]:[-.95,.75,1.65][aim[1]]):wm==='stav'?.12:.4;this.del(g,d.k,x,y,this.mål(d.k)[0]*s[0],{ax:s[1],ay:s[2],rot:rot+(s[3]?Math.PI:0)})}
  else{const G=this.GREB[c.SHOP.gun];this.del(g,'gun'+c.SHOP.gun,x,y,G[0],{ax:G[1],ay:G[2],rot:aim?(k.anchors.grip_angle.shoot[aim[1]]||0)*Math.PI/180:.12})}
  this.hånd(g,im,q,h[0],h[1],dx,dy)},
 // Aura og gulveffekt er kun pynt. De har rolige farver uden rød pulsering, så de ikke ligner bossens varsler.
 aura(g,c,for_){const a=c.SHOP.aur|0;if(!a||!this.har('aur'+a))return;const T=c.calm?0:c.T;g.save();g.globalAlpha*=.88;const y=-13+Math.sin(T*2)*1.4,b=50+Math.sin(T*3)*1.2;this.del(g,'aur'+a,0,y,b,for_?{ay:0,ud:[0,.5,1,.5]}:{ay:1,ud:[0,0,1,.5]});g.restore()},
 gulv(g,c){const n=c.SHOP.gul|0;if(!n||!c.p.on||!this.har('gul'+n))return;g.save();g.globalAlpha*=.8+(c.calm?0:.1*Math.sin(c.T*1.6));this.del(g,'gul'+n,0,0,54,{sy:.62});g.restore()},
 figur(g,c,x,y,s,f,o,q,ude){const ark=o.qc?'qc':'ndt',k=this.k,u=k.unit,B=k.upper,st=this.stil(c),L=q.legs,id=L.join(''),im=(p,clip)=>{const[px,py]=k.pivot;g.save();if(clip){g.beginPath();clip.forEach(([X,Y],i)=>g[i?'lineTo':'moveTo']((X-px)/u,(Y-py)/u));g.clip()}g.drawImage(this.billede(ark,p,st),-px/u,-py/u,k.cell[0]/u,k.cell[1]/u);g.restore()};
  this.stat.ny++;this.stat.pose=id+(q.aim&&q.aim!==L?'+'+q.aim.join(''):'');g.save();g.translate(x,y);g.scale(s,s);g.imageSmoothingQuality='high';this.gulv(g,c);if(c.p.on){g.save();g.globalAlpha*=.27;g.fillStyle='#3a1638';g.beginPath();g.ellipse(0,0,13,3,0,0,7);g.fill();g.restore()}
  this.aura(g,c,0);g.scale(f,1);const delt=q.aim&&q.aim!==L;let dx=0,dy=0,over=L,O=[0,0];if(delt){O=(B.offset[L[0]]||[])[L[1]]||[0,0];const F=(B.angreb[q.aim[0]]||[])[q.aim[1]]||[0,0];dx=O[0]+F[0];dy=O[1]+F[1];over=q.aim}
  const oid=over.join('');g.save();g.translate(dx/u,dy/u);this.bagved(g,c,oid,o);g.restore();
  if(delt){im(L,this.ben(L));g.save();g.translate(dx/u,dy/u);im(over,q.aim[0]==='shoot'?B.body:B.angreb.body);g.restore();this.delt(g,c,id,oid,dx/u,dy/u,f)}else{im(L);this.dele(g,c,id,f)}
  g.save();g.translate(dx/u,dy/u);this.ansigt(g,c,oid,o,st);g.restore();
  const wm=o.wm||(c.AL&&(c.AL.vaab||c.AL.stav)?c.WM:'pistol'),W=wm==='melee'||wm==='stav',h=q.aim?k.anchors.grip[q.aim[0]][q.aim[1]]:(k.carry[L[0]]||[])[L[1]];
  if(h&&o.tom!==1){if(W||c.SHOP.gun)this.våben(g,c,im,over,h,dx,dy,wm,q.aim);else if(q.aim){const i=q.aim[1];this.scanner(g,im,over,h[0],h[1],dx,dy,k.anchors.grip_angle.shoot[i]*Math.PI/180,c.p.thr>0?['scanner_fire',i]:['scanner_aim',0])}else this.scanner(g,im,L,h[0],h[1],0,0,0,['scanner_idle',0])}
  const t=c.SHOP.tag|0;if(t&&!this.dæk.has(c.SHOP.hat)&&c.TAGS)this.skilt(g,over,dx,dy,f,c.TAGS[t][0]);
  g.scale(f,1);this.aura(g,c,1);g.restore()},
 // Når overkroppen skyder, mens benene løber: benenes dele følger løbet, resten følger overkroppen.
 delt(g,c,ben,krop,dx,dy,f){const A=c.AL||{};this.dele(g,{...c,AL:{ben:A.ben,stov:A.stov}},ben,f);g.save();g.translate(dx,dy);this.dele(g,{...c,AL:{...A,ben:0,stov:0}},krop,f);g.restore()},
 // ---- butik, HUD og banen
 KÆL:{1:[27,0],2:[30,0],3:[34,4],4:[28,0],5:[31,0],6:[36,0]},
 kæledyr(g,c,i,x,y,f,mv){const K=this.KÆL[i];if(!this.on||!K||!this.har('pet'+i))return false;const T=c.calm?0:c.T,h=i===3?0:Math.abs(Math.sin(T*(mv?11:2.6)))*(mv?3.4:.8);if(i!==3){g.save();g.globalAlpha*=.27;g.fillStyle='#3a1638';g.beginPath();g.ellipse(x,y,11,2.2,0,0,7);g.fill();g.restore()}
  g.save();g.translate(x,y-(i===3?-Math.sin(T*4)*2.5:h));g.scale(f,1);if(i!==3&&i!==6)g.rotate(mv?Math.sin(T*11)*.07:0);this.del(g,'pet'+i,0,i===3?9:0,K[0],{ay:1});if(i===3&&T){g.globalAlpha=.45;g.fillStyle='#fff';for(const X of[-11.3,10.6]){g.beginPath();g.ellipse(X,-6.4,4+4*Math.abs(Math.cos(T*40)),1,0,0,7);g.fill()}}g.restore();return true},
 spor(g,c,i,o){if(!this.on||!this.har('tra'+i+'a'))return false;const u=o.t/.7,n='tra'+i+'abc'[o.i%3],b=(i===3?15:[8.5,10.5,7][o.i%3])*(1-u*.35);g.save();g.globalAlpha=Math.max(0,1-u);this.del(g,n,o.x,o.y-u*12+(i===7?u*18:0),b,{rot:c.calm?0:i===7||i===8?u*3+o.i:i===3?0:Math.sin(o.i)*.3,sy:1});g.restore();return true},
 skanIkon(g,x,y,s){if(!this.on||!this.ark.scanner)return false;g.save();g.translate(x-4*s,y+4*s);g.scale(s,s);this.cell(g,this.ark.scanner,['scanner_idle',0],null,this.sk);g.restore();return true},
 rustIkon(g,k){return this.ikon(g,k,34,24,60,44)},
 // Hjelme, brystplader og støvler farves på figuren. Deres særlige del vises som et lille mærke på ikonet.
 rustMærke(g,k){const m={h2:'lampe',h3:'visir',zci:'zci',b3:'rotor',f2:'fjeder',f3:'fjedersko'}[k];if(m)this.ikon(g,m,54,34,26,24)},
 ikon(g,n,x,y,b,h){if(!this.on||!this.har(n))return false;const[w,H]=this.mål(n);let B=b;if(h&&B*H/w>h)B=h*w/H;return this.del(g,n,x,y,B)}});
