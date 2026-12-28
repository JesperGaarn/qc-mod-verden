"""Pakker alle løse dele (våben, rustning, hatte, ansigt, vinger, auraer, spor, kæledyr, dragter, gulveffekter, ikoner) i ét ark.

python tools/dele.py <mappe med kildeark>     skriver kladde/img/sprites/dele.webp og docs/fase4/dele-kort.json

python tools/dele.py --poser <qc-udstyr.png>  sætter slag0-2 og stav0-1 ind i de tomme celler i qc.webp og ndt.webp

docs/fase4/dele.json siger, hvad der ligger hvor, og hvor bred hver del er i spillets enheder. Lysstøj uden om den
mørke kontur skrælles af, undtagen på auraer og gulveffekter, som må gløde. Kildefilerne ændres aldrig.
"""
import base64,json,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
sys.path.insert(0,str(Path(__file__).resolve().parent));import kamptest
ROOT=Path(__file__).resolve().parents[1]
JS="""async([arks,C,PX])=>{const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},R=[],fejl=[],bredde=n=>C.bredde[n]??C.bredde[Object.keys(C.bredde).filter(k=>n.startsWith(k)).sort((a,b)=>b.length-a.length)[0]];
 for(const[ark,src]of arks){const im=new Image();im.src=src;await im.decode();const[K,L,navne]=C.ark[ark],cw=im.width/K,ch=im.height/L,W=im.width,H=im.height,c=mk(W,H),g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0);const d=g.getImageData(0,0,W,H).data;
  const glød=n=>C.glød.some(p=>n&&n.startsWith(p)),GL=navne.some(glød),on=new Uint8Array(W*H);
  for(let i=0;i<W*H;i++){const n=navne[Math.min(L-1,Math.floor((i/W|0)/ch))*K+Math.min(K-1,Math.floor((i%W)/cw))];if(d[i*4+3]>=(glød(n)?60:150))on[i]=1}
  for(let n=0;n<8;n++){const v=[];for(let i=W+1;i<W*H-W-1;i++)if(on[i]&&d[i*4+3]<245&&Math.max(d[i*4],d[i*4+1],d[i*4+2])>70&&(!on[i-1]||!on[i+1]||!on[i-W]||!on[i+W])){const q=navne[Math.min(L-1,Math.floor((i/W|0)/ch))*K+Math.min(K-1,Math.floor((i%W)/cw))];if(!glød(q))v.push(i)}if(!v.length)break;for(const i of v)on[i]=0}
  const id=new Int32Array(W*H),comps=[],st=[];for(let s=0;s<W*H;s++)if(on[s]&&!id[s]){const q={n:comps.length+1,x0:W,y0:H,x1:0,y1:0,a:0};id[s]=q.n;st.push(s);while(st.length){const i=st.pop(),x=i%W,y=i/W|0;q.a++;q.x0=Math.min(q.x0,x);q.x1=Math.max(q.x1,x);q.y0=Math.min(q.y0,y);q.y1=Math.max(q.y1,y);for(let v=-1;v<2;v++)for(let u=-1;u<2;u++){const X=x+u,Y=y+v,j=Y*W+X;if(X>=0&&Y>=0&&X<W&&Y<H&&on[j]&&!id[j]){id[j]=q.n;st.push(j)}}}comps.push(q)}
  navne.forEach((n,k)=>{const r=k/K|0,q=k%K,m=comps.filter(o=>o.a>(glød(n)?40:120)&&Math.floor((o.x0+o.x1)/2/cw)===q&&Math.floor((o.y0+o.y1)/2/ch)===r);if(!n){if(m.some(o=>o.a>2500)&&!C.ignorer.includes('pet5')||m.some(o=>o.a>2500)&&ark!=='shop-pets')fejl.push(ark+' celle '+k+' skulle være tom');return}if(!m.length){fejl.push(n+' mangler');return}
   const klip=(navn,L2,w)=>{const x0=Math.max(0,Math.min(...L2.map(o=>o.x0))-1),x1=Math.min(W-1,Math.max(...L2.map(o=>o.x1))+1),y0=Math.max(0,Math.min(...L2.map(o=>o.y0))-1),y1=Math.min(H-1,Math.max(...L2.map(o=>o.y1))+1),bw=x1-x0+1,bh=y1-y0+1,t=mk(bw,bh),tg=t.getContext('2d'),T=tg.createImageData(bw,bh),ok=new Set(L2.map(o=>o.n));
     for(let y=0;y<bh;y++)for(let x=0;x<bw;x++){const i=(y0+y)*W+x0+x,z=(y*bw+x)*4;let nb=-1;if(ok.has(id[i]))nb=i;else if(!id[i]&&d[i*4+3]>50)for(const j of[i-1,i+1,i-W,i+W])if(ok.has(id[j])){nb=j;break}if(nb<0)continue;for(let v=0;v<3;v++)T.data[z+v]=d[nb*4+v];T.data[z+3]=nb===i?(d[i*4+3]>=240?255:d[i*4+3]):d[i*4+3]>>1}
     tg.putImageData(T,0,0);const s=w*PX/bw,W2=Math.max(1,Math.round(bw*s)),H2=Math.max(1,Math.round(bh*s));let cur=t;while(cur.width>W2*2){const h=mk(cur.width>>1,cur.height>>1),hg=h.getContext('2d');hg.imageSmoothingQuality='high';hg.drawImage(cur,0,0,h.width,h.height);cur=h}const o=mk(W2,H2),og=o.getContext('2d');og.imageSmoothingQuality='high';og.drawImage(cur,0,0,W2,H2);R.push({n:navn,c:o,w:W2,h:H2})};
   if((C.kunStørste||[]).includes(n))m.splice(0,m.length,m.reduce((a,b)=>b.a>a.a?b:a));const pre=n.replace(/\\d+$/,''),B=bredde(n);
   if(C.stykker[pre]>0){const S=[...m].sort((a,b)=>b.a-a.a).slice(0,C.stykker[pre]);S.forEach((o,i)=>klip(n+'abc'[i],[o],B));klip(n,m,30)}
   else klip(n,m,B)})}
 for(const[n,[ark,B,pol]]of Object.entries(C.udklip||{})){const im=new Image();im.src=arks.find(a=>a[0]===ark)[1];await im.decode();const xs=pol.map(p=>p[0]),ys=pol.map(p=>p[1]),x0=Math.min(...xs),y0=Math.min(...ys),w=Math.max(...xs)-x0,h=Math.max(...ys)-y0,s=B*PX/w,c=mk(Math.round(B*PX),Math.round(h*s)),g=c.getContext('2d');g.imageSmoothingQuality='high';g.scale(s,s);g.beginPath();pol.forEach(([x,y],i)=>g[i?'lineTo':'moveTo'](x-x0,y-y0));g.clip();g.drawImage(im,-x0,-y0);R.push({n,c,w:c.width,h:c.height})}
 if(fejl.length)return{fejl};R.sort((a,b)=>b.h-a.h);const W=1024;let x=0,y=0,rh=0;const kort={};for(const r of R){if(x+r.w+2>W){x=0;y+=rh+2;rh=0}r.x=x;r.y=y;x+=r.w+2;rh=Math.max(rh,r.h);kort[r.n]=[r.x,r.y,r.w,r.h]}const o=mk(W,y+rh),og=o.getContext('2d');for(const r of R)og.drawImage(r.c,r.x,r.y);
 return{kort,b:W,h:y+rh,webp:o.toDataURL('image/webp',.9).split(',')[1]}}"""
# De nye stillinger er tegnet i NDT-farver. Til QC-arket farves hjelm, vest og tøj om til samme farver som resten.
POSER="""async([src,qc,ndt,P,cell,piv,sk])=>{const load=async s=>{const i=new Image();i.src=s;await i.decode();return i},mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},im=await load(src),W=im.width,H=im.height,ud={},hsv=(r,g,b)=>{const M=Math.max(r,g,b),d=M-Math.min(r,g,b);return[d?(M===r?((g-b)/d+6)%6:M===g?(b-r)/d+2:(r-g)/d+4)*60:0,M?d/M:0,M/255]};
 for(const[navn,ark]of[['qc',qc],['ndt',ndt]]){const c=mk(W,H),g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0);const D=g.getImageData(0,0,W,H),d=D.data;
  for(let n=0;n<6;n++){const v=[];for(let i=W+1;i<W*H-W-1;i++){const a=d[i*4+3];if(!a)continue;if(a<150||(a<245&&Math.max(d[i*4],d[i*4+1],d[i*4+2])>70&&(d[i*4-1]<150||d[i*4+7]<150||d[(i-W)*4+3]<150||d[(i+W)*4+3]<150)))v.push(i)}if(!v.length)break;for(const i of v)d[i*4+3]=0}
  if(navn==='qc')for(let i=0;i<W*H;i++){const e=i*4;if(!d[e+3])continue;const x=i%W,y=i/W|0,p=P.find(p=>x>=p.x0&&x<p.x1&&y>=p.y0&&y<p.y1);if(!p)continue;const[h,s,v]=hsv(d[e],d[e+1],d[e+2]);let u=null;
    if(y<p.hj&&h>=38&&h<=62&&s>.3&&v>.35&&Math.hypot(x-p.la[0],y-p.la[1])>34)u=[330,.03,Math.min(.95,v*.97)];else if(h>=12&&h<=36&&s>.72&&v>.55&&y>p.hj&&y<p.sko)u=[66,.96,Math.min(1,v*.96)];else if(h>=195&&h<=240&&s>.3)u=[229,.54,v*.68];
    if(u)for(let z=0;z<3;z++){const k=([5,3,1][z]+u[0]/60)%6;d[e+z]=255*(u[2]-u[2]*u[1]*Math.max(0,Math.min(k,4-k,1)))}}
  g.putImageData(D,0,0);const a=await load(ark),o=mk(a.width,a.height),og=o.getContext('2d');og.drawImage(a,0,0);og.imageSmoothingQuality='high';
  for(const p of P){const X=p.c*cell[0],Y=p.r*cell[1];og.clearRect(X,Y,...cell);og.save();og.beginPath();og.rect(X,Y,...cell);og.clip();const w=p.x1-p.x0,h=p.y1-p.y0,t=mk(w,h);t.getContext('2d').drawImage(c,p.x0,p.y0,w,h,0,0,w,h);const m=mk(w*.75|0,h*.75|0),mg=m.getContext('2d');mg.imageSmoothingQuality='high';mg.drawImage(t,0,0,m.width,m.height);og.drawImage(m,X+p.vx-(p.v-p.x0)*sk,Y+piv[1]-(p.fod-p.y0)*sk,w*sk,h*sk);og.restore()}
  ud[navn]=o.toDataURL('image/webp',.92).split(',')[1]}return ud}"""
# x0,y0,x1,y1: felt i kilden. v: vestens midte, fod: fodlinje, vx: hvor vestens midte lægges i cellen, hj: hjelm slutter, la: lampe, sko: støvler begynder
PLAN=[dict(n='slag0',c=2,r=2,x0=60,y0=30,x1=443,y1=425,v=222,fod=408,vx=113,hj=172,la=[300,80],sko=355),dict(n='slag1',c=3,r=2,x0=490,y0=30,x1=880,y1=425,v=685,fod=408,vx=110,hj=172,la=[743,83],sko=355),
 dict(n='slag2',c=4,r=2,x0=940,y0=30,x1=1320,y1=425,v=1125,fod=408,vx=113,hj=175,la=[1197,88],sko=355),dict(n='stav0',c=5,r=2,x0=55,y0=480,x1=430,y1=870,v=240,fod=850,vx=118,hj=625,la=[257,520],sko=800),dict(n='stav1',c=6,r=2,x0=470,y0=480,x1=870,y1=870,v=625,fod=850,vx=110,hj=630,la=[703,530],sko=800)]
SKALA=.56
def poser(kilde):
    k=json.loads((ROOT/'docs/fase4/kontrakt.json').read_text(encoding='utf-8'))['player'];u=lambda f,t:f'data:image/{t};base64,'+base64.b64encode(Path(f).read_bytes()).decode();M=ROOT/'kladde/img/sprites'
    with sync_playwright() as p:
        b=kamptest.browser(p);r=b.new_page().evaluate(POSER,[u(kilde,'png'),u(M/'qc.webp','webp'),u(M/'ndt.webp','webp'),PLAN,k['cell'],k['pivot'],SKALA]);b.close()
    for n in r:(M/(n+'.webp')).write_bytes(base64.b64decode(r[n]));print('PASS',n+'.webp',round(len(r[n])*.75/1024),'KB')
def main(mappe):
    C=json.loads((ROOT/'docs/fase4/dele.json').read_text(encoding='utf-8'));arks=[]
    for n in C['ark']:
        f=Path(mappe)/(n+'.png')
        if not f.is_file():sys.exit(f'STOP: {f} mangler')
        arks.append([n,'data:image/png;base64,'+base64.b64encode(f.read_bytes()).decode()])
    with sync_playwright() as p:
        b=kamptest.browser(p);g=b.new_page();r=g.evaluate(JS,[arks,C,5]);b.close()
    if r.get('fejl'):sys.exit('FAIL: '+', '.join(r['fejl']))
    w=base64.b64decode(r['webp']);(ROOT/'kladde/img/sprites/dele.webp').write_bytes(w)
    (ROOT/'docs/fase4/dele-kort.json').write_text(json.dumps({'px':5,'dele':r['kort']},separators=(',',':'))+'\n',encoding='utf-8',newline='\n')
    print('PASS',len(r['kort']),'dele,',r['b'],'x',r['h'],round(len(w)/1024),'KB')
if __name__=='__main__':
    if len(sys.argv)==3 and sys.argv[1]=='--poser':poser(sys.argv[2])
    elif len(sys.argv)==2:main(sys.argv[1])
    else:sys.exit(__doc__)
