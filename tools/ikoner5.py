"""Pakker ChatGPTs talentikoner og bosskuffert (docs/concepts/fase5-talent-sources) til små filer i kladde/img/fase5.

python tools/ikoner5.py       skriver talenter.webp (4 x 3 felter à 128 px, rækkefølgen er F5T i fase5.js) og kuffert.webp
Hver celle findes ved at følge figuren ud fra midten af feltet, så støj mellem felterne ikke kommer med. Kilderne ændres ikke.
"""
import base64,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
R=Path(__file__).resolve().parents[1];K=R/'docs/concepts/fase5-talent-sources';U=R/'kladde/img/fase5'
JS="""async([a,b])=>{const hent=async s=>{const i=new Image();i.src=s;await i.decode();const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0);return[c,g]};
 const klip=(c,g,x0,y0,w,h,støv)=>{const D=g.getImageData(x0,y0,w,h),d=D.data,on=new Uint8Array(w*h),st=[(h>>1)*w+(w>>1)];let X0=w,Y0=h,X1=0,Y1=0;
  const fyld=()=>{while(st.length){const i=st.pop();if(on[i]||d[i*4+3]<150)continue;on[i]=1;const x=i%w,y=i/w|0;X0=Math.min(X0,x);X1=Math.max(X1,x);Y0=Math.min(Y0,y);Y1=Math.max(Y1,y);if(x)st.push(i-1);if(x<w-1)st.push(i+1);if(y)st.push(i-w);if(y<h-1)st.push(i+w)}};fyld();
  if(støv)for(let i=0;i<w*h;i++)if(!on[i]&&d[i*4+3]>200){st.push(i);fyld()}
  for(let i=0;i<w*h;i++)if(!on[i])d[i*4+3]=0;const t=document.createElement('canvas');t.width=w;t.height=h;t.getContext('2d').putImageData(D,0,0);return{t,X0,Y0,B:X1-X0+1,H:Y1-Y0+1}};
 const web=c=>c.toDataURL('image/webp',.9).split(',')[1],P=128,[A,ag]=await hent(a),ud=document.createElement('canvas');ud.width=4*P;ud.height=3*P;const o=ud.getContext('2d');o.imageSmoothingQuality='high';const info=[];
 for(let r=0;r<3;r++)for(let q=0;q<4;q++){const w=Math.floor(A.width/4),h=Math.floor(A.height/3),k=klip(A,ag,q*w,r*h,w,h),m=k.t.getContext('2d').getImageData(k.X0+k.B*.06|0,k.Y0+k.H*.3|0,1,1).data,s=(P-4)/Math.max(k.B,k.H);o.drawImage(k.t,k.X0,k.Y0,k.B,k.H,q*P+(P-k.B*s)/2,r*P+(P-k.H*s)/2,k.B*s,k.H*s);info.push([r,q,k.B,k.H,[...m]])}
 const[C,cg]=await hent(b),k=klip(C,cg,0,0,C.width,C.height,1),kd=document.createElement('canvas');kd.width=kd.height=224;const ko=kd.getContext('2d'),s=220/Math.max(k.B,k.H);ko.imageSmoothingQuality='high';ko.drawImage(k.t,k.X0,k.Y0,k.B,k.H,(224-k.B*s)/2,(224-k.H*s)/2,k.B*s,k.H*s);
 return{info,t:web(ud),k:web(kd)}}"""
def main():
    src=['data:image/png;base64,'+base64.b64encode((K/n).read_bytes()).decode() for n in('talent-atlas.png','boss-kuffert.png')]
    with sync_playwright() as p:
        b=p.chromium.launch(channel='msedge');r=b.new_page().evaluate(JS,src);b.close()
    farve=lambda c:'RGB'[max(range(3),key=lambda i:c[i])];fejl=0
    for række,kol,w,h,c in r['info']:
        ok=290<w<363 and 290<h<363 and farve(c)=='RBG'[række];fejl+=not ok;print('PASS' if ok else 'FAIL',f'felt {række+1}.{kol+1}: {w} x {h}, bund {farve(c)}')
    if fejl:return 1
    U.mkdir(parents=True,exist_ok=True)
    for n,k in(('talenter','t'),('kuffert','k')):f=U/(n+'.webp');f.write_bytes(base64.b64decode(r[k]));print(f.relative_to(R),f.stat().st_size,'bytes')
if __name__=='__main__':sys.exit(main())
