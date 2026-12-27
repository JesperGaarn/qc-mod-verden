"""Pakker et tegnet ark om til de præcise celler i docs/fase4/kontrakt.json.

python tools/pak.py player|tang ark.png ud.png        skriver også ud.webp til spillet

python tools/pak.py kilder tang|scanner|… mappe ud.png   samler flere kildeark (kontraktens "sources", 4 x 2 felter i hvert)

python tools/pak.py ndt qc.webp ndt.png                farver et pakket QC-ark om til NDT-dragten (forslag)

Finder poserne automatisk (luft mellem dem er nok), fjerner glød, bruger én fælles skala, stiller fødderne på
samme linje og centrerer efter kroppen. Stopper, hvis antallet af poser er forkert. Ændrer aldrig kildefilen.
"""
import base64,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
sys.path.insert(0,str(Path(__file__).resolve().parent));import atlas,kamptest
PACK="""async([src,k,who])=>{const im=new Image();im.src=src;await im.decode();const W=im.width,H=im.height,mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},c=mk(W,H),g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0);
 const D=g.getImageData(0,0,W,H),d=D.data,on=new Uint8Array(W*H);let removed=0;
 for(let i=0;i<W*H;i++){const a=d[i*4+3];if(a>=128)on[i]=1;else if(a<48){if(a)removed++;d[i*4+3]=0}}
 const id=new Int32Array(W*H),comps=[],st=[];
 for(let s=0;s<W*H;s++)if(on[s]&&!id[s]){const n=comps.length+1,q={n,x0:W,y0:H,x1:0,y1:0,area:0};id[s]=n;st.push(s);while(st.length){const i=st.pop(),x=i%W,y=i/W|0;q.area++;q.x0=Math.min(q.x0,x);q.x1=Math.max(q.x1,x);q.y0=Math.min(q.y0,y);q.y1=Math.max(q.y1,y);
   for(let v=-2;v<3;v++)for(let u=-2;u<3;u++){const X=x+u,Y=y+v,j=Y*W+X;if(X>=0&&Y>=0&&X<W&&Y<H&&on[j]&&!id[j]){id[j]=n;st.push(j)}}}comps.push(q)}
 const poses=comps.filter(q=>q.area>1500),want=Object.values(k.frames).flat().length;if(poses.length!==want)return{error:`fandt ${poses.length} poser, skal være ${want}`};
 // rækkefølge: rækker efter fodlinje, derefter venstre mod højre
 const cells=Object.entries(k.frames).flatMap(([s,f])=>f.map(([r,c],i)=>({s,i,r,c}))).sort((a,b)=>a.r-b.r||a.c-b.c);poses.sort((a,b)=>(a.y0+a.y1)-(b.y0+b.y1));let at=0;const rows=[];for(let r=0;r<k.grid[1];r++){const n=cells.filter(x=>x.r===r).length,p=poses.slice(at,at+n).sort((a,b)=>a.x0-b.x0);at+=n;rows.push(p);cells.filter(x=>x.r===r).forEach((x,i)=>x.p=p[i])}
 const mean=a=>a.reduce((x,y)=>x+y,0)/a.length,idle=mean(cells.filter(x=>x.s==='idle').map(x=>x.p.y1-x.p.y0+1)),goal=(k.height[0]+k.height[1])/2*k.unit,scale=goal/idle;
 const body=who==='player'?(r,g,b)=>g>170&&r>150&&b<110:(r,g,b)=>Math.max(r,g,b)-Math.min(r,g,b)<16&&r>38&&r<100,out=mk(k.cell[0]*k.grid[0],k.cell[1]*k.grid[1]),o=out.getContext('2d');o.imageSmoothingQuality='high';const info=[];
 for(const x of cells){const p=x.p,w=p.x1-p.x0+5,h=p.y1-p.y0+5,t=mk(w,h),tg=t.getContext('2d'),T=tg.createImageData(w,h);let sx=0,n=0;
  for(let y=0;y<h;y++)for(let u=0;u<w;u++){const X=p.x0-2+u,Y=p.y0-2+y;if(X<0||Y<0||X>=W||Y>=H)continue;const i=Y*W+X;let near=id[i]===p.n;if(!near&&!id[i]&&d[i*4+3])for(const j of[i-1,i+1,i-W,i+W,i-2,i+2,i-2*W,i+2*W])if(id[j]===p.n){near=true;break}if(!near)continue;const q=(y*w+u)*4;for(let z=0;z<4;z++)T.data[q+z]=d[i*4+z];if(body(d[i*4],d[i*4+1],d[i*4+2])&&d[i*4+3]>200){sx+=u;n++}}
  tg.putImageData(T,0,0);const cx=n?sx/n:w/2,row=rows[x.r],line=[...row.map(q=>q.y1)].sort((a,b)=>a-b)[row.length>>1],lift=/^(run|walk)$/.test(x.s)?Math.max(0,Math.min(6*k.unit,(line-p.y1)*scale)):0;
  const px=x.c*k.cell[0]+k.pivot[0],py=x.r*k.cell[1]+k.pivot[1]-lift;o.save();o.beginPath();o.rect(x.c*k.cell[0],x.r*k.cell[1],...k.cell);o.clip();o.drawImage(t,px-cx*scale,py-(h-2)*scale,w*scale,h*scale);o.restore();
  info.push([x.s+x.i,Math.round((p.y1-p.y0+1)*scale/k.unit),Math.round(w*scale/k.unit)])}
 const O=o.getImageData(0,0,out.width,out.height),e=O.data;for(let i=3;i<e.length;i+=4)if(e[i]<16)e[i]=0;o.putImageData(O,0,0);
 return{scale,removed,idle,info,webp:out.toDataURL('image/webp',.9).split(',')[1],png:out.toDataURL('image/png').split(',')[1]}}"""
# Flere kildeark: hvert ark har et fast gitter, og kontrakten siger, hvilken pose der ligger hvor. Figurer må gerne bestå af løse dele.
KILDER="""async([arks,k])=>{const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c},got={},info=[],fejl=[];
 for(const[navn,src,map]of arks){const im=new Image();im.src=src;await im.decode();const W=im.width,H=im.height,c=mk(W,H),g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0);const d=g.getImageData(0,0,W,H).data,R=map.length,C=map[0].length,sw=W/C,sh=H/R,on=new Uint8Array(W*H),id=new Int32Array(W*H),st=[],comps=[];
  let svag=0;for(let i=0;i<W*H;i++){if(d[i*4+3]>=160)on[i]=1;else if(d[i*4+3])svag++}
  // kontraktens "rens": lys, halvgennemsigtig støj uden på den sorte kontur skrælles af
  if((k.rens||[]).includes(navn))for(let n=0;n<6;n++){const væk=[];for(let i=W;i<W*H-W;i++)if(on[i]&&d[i*4+3]<250&&Math.max(d[i*4],d[i*4+1],d[i*4+2])>70&&(!on[i-1]||!on[i+1]||!on[i-W]||!on[i+W]))væk.push(i);if(!væk.length)break;for(const i of væk){on[i]=0;d[i*4+3]=0}}
  for(let s=0;s<W*H;s++)if(on[s]&&!id[s]){const q={n:comps.length+1,x0:W,y0:H,x1:0,y1:0,area:0};id[s]=q.n;st.push(s);while(st.length){const i=st.pop(),x=i%W,y=i/W|0;q.area++;q.x0=Math.min(q.x0,x);q.x1=Math.max(q.x1,x);q.y0=Math.min(q.y0,y);q.y1=Math.max(q.y1,y);for(let v=-1;v<2;v++)for(let u=-1;u<2;u++){const X=x+u,Y=y+v,j=Y*W+X;if(X>=0&&Y>=0&&X<W&&Y<H&&on[j]&&!id[j]){id[j]=q.n;st.push(j)}}}comps.push(q)}
  for(let r=0;r<R;r++)for(let q=0;q<C;q++){const name=map[r][q],mine=comps.filter(o=>o.area>=(k.minDel||150)&&Math.floor((o.x0+o.x1)/2/sw)===q&&Math.floor((o.y0+o.y1)/2/sh)===r),stor=mine.filter(o=>o.area>1500);
   if(!name){if(stor.length)fejl.push(`${navn} r${r}k${q} skal være tom`);continue}if(!stor.length){fejl.push(`${name} mangler i ${navn}`);continue}
   const x0=Math.min(...mine.map(o=>o.x0)),x1=Math.max(...mine.map(o=>o.x1)),y0=Math.min(...mine.map(o=>o.y0)),y1=Math.max(...mine.map(o=>o.y1)),w=x1-x0+5,h=y1-y0+5,t=mk(w,h),tg=t.getContext('2d'),T=tg.createImageData(w,h),set=new Set(mine.map(o=>o.n));let sx=0,n=0;
   for(let y=0;y<h;y++)for(let u=0;u<w;u++){const X=x0-2+u,Y=y0-2+y;if(X<0||Y<0||X>=W||Y>=H)continue;const i=Y*W+X,z=(y*w+u)*4;let nb=-1;if(set.has(id[i]))nb=i;else if(d[i*4+3]>=64&&!id[i])for(const j of[i-1,i+1,i-W,i+W])if(set.has(id[j])){nb=j;break}if(nb<0)continue;
     // kantpixels får farve fra konturen ved siden af, så lys eller farvet støj ikke kommer med
     for(let v=0;v<3;v++)T.data[z+v]=d[nb*4+v];T.data[z+3]=nb===i?(d[i*4+3]>=245?255:d[i*4+3]):d[i*4+3];if(nb===i){sx+=u;n++}}
   tg.putImageData(T,0,0);got[name]={ark:navn,t,w,h,cx:sx/n,x0:x0-2-q*sw,y0:y0-2-r*sh,H:y1-y0+1,B:x1-x0+1}}
  info.push(`${navn}: ${svag} svage pixels`)}
 const cells=Object.entries(k.frames).flatMap(([s,f])=>f.map(([r,c],i)=>({n:s+i,s,r,c})));for(const x of cells)if(!got[x.n])fejl.push(x.n+' er ikke i et kildeark');if(fejl.length)return{error:fejl.join(', ')};
 const idle=cells.filter(x=>x.s==='idle').map(x=>got[x.n].H),mid=idle.reduce((a,b)=>a+b,0)/idle.length,skala=k.height?(k.height[0]+k.height[1])/2*k.unit/mid:1,out=mk(k.cell[0]*k.grid[0],k.cell[1]*k.grid[1]),o=out.getContext('2d');o.imageSmoothingQuality='high';const maal=[];
 for(const x of cells){const p=got[x.n],F=k.fit,G=F&&F.grip[x.n],s=!F?skala*((k.arkSkala||{})[p.ark]||1)*((k.poseSkala||{})[x.n]||1):G?F.scanner:F.wave,ox=x.c*k.cell[0],oy=x.r*k.cell[1];let X,Y;if(G){X=ox+k.pivot[0]-(G[0]-p.x0)*s;Y=oy+k.pivot[1]-(G[1]-p.y0)*s}else if(F){X=ox+(k.cell[0]-p.w*s)/2;Y=oy+(k.cell[1]-p.h*s)/2}else{X=ox+k.pivot[0]-(p.cx+((k.nudge||{})[x.n]||0))*s;Y=oy+k.pivot[1]-(p.h-2)*s}
  o.save();o.beginPath();o.rect(ox,oy,...k.cell);o.clip();if((k.spejl||[]).includes(x.n)){o.translate(2*(ox+k.pivot[0]),0);o.scale(-1,1)}o.drawImage(p.t,X,Y,p.w*s,p.h*s);o.restore();maal.push(`${x.n}=${Math.round(p.H*s/k.unit)}/${Math.round(p.B*s/k.unit)}`)}
 const O=o.getImageData(0,0,out.width,out.height),e=O.data;for(let i=3;i<e.length;i+=4)if(e[i]<16)e[i]=0;o.putImageData(O,0,0);
 return{skala,mid,info,maal,webp:out.toDataURL('image/webp',.9).split(',')[1],png:out.toDataURL('image/png').split(',')[1]}}"""
def kilder(who,folder,out):
    k=atlas.K[who];arks=[]
    for n,m in k['sources'].items():
        f=Path(folder)/(n+'.png')
        if not f.is_file():print('STOP: mangler',f.name);return 1
        arks.append([n,'data:image/png;base64,'+base64.b64encode(f.read_bytes()).decode(),m])
    with sync_playwright() as p:
        b=kamptest.browser(p);g=b.new_page();r=g.evaluate(KILDER,[arks,k])
        if r.get('error'):print('STOP:',r['error']);b.close();return 1
        out=Path(out);out.parent.mkdir(parents=True,exist_ok=True);out.write_bytes(base64.b64decode(r['png']));web=base64.b64decode(r['webp']);out.with_suffix('.webp').write_bytes(web);kb=len(web)//1024;mx=k.get('webpKB',k['maxKB'])
        print(f"{who}: skala {r['skala']:.2f}"+(' – ADVARSEL: tegningen forstørres og bliver uskarp' if r['skala']>1.05 else ''),'| '+'; '.join(r['info']),f'| WebP {kb} KB (højst {mx})');print('højde/bredde i enheder:',' '.join(r['maal']))
        bad=atlas.check(who,out,g)+(['WebP er for stor'] if kb>mx else []);print('\n'.join('FAIL '+x for x in bad) or 'PASS');b.close();return bool(bad)
# NDT-forslag: gul vest -> orange, hvid hjelm -> gul, mørkeblåt tøj -> blåt. Konturer, hud, refleks og lampe røres ikke.
NDT="""async([src,k])=>{const im=new Image();im.src=src;await im.decode();const [w,h]=k.cell,c=document.createElement('canvas');c.width=im.width;c.height=im.height;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0);
 const hsv=(r,g,b)=>{const M=Math.max(r,g,b),d=M-Math.min(r,g,b);return[d?(M===r?((g-b)/d+6)%6:M===g?(b-r)/d+2:(r-g)/d+4)*60:0,M?d/M:0,M/255]},rgb=(H,S,V)=>[5,3,1].map(n=>{const q=(n+H/60)%6;return 255*(V-V*S*Math.max(0,Math.min(q,4-q,1)))});
 for(const f of Object.values(k.frames).flat()){const X=f[1]*w,Y=f[0]*h,D=g.getImageData(X,Y,w,h),d=D.data,N=w*h,lys=new Uint8Array(N),id=new Int32Array(N);
  for(let i=0;i<N;i++){const[,s,v]=hsv(d[i*4],d[i*4+1],d[i*4+2]);lys[i]=d[i*4+3]>100&&s<.2&&v>.42?1:0}
  let hat=0,best=0,n=0;for(let s=0;s<N;s++)if(lys[s]&&!id[s]){n++;const st=[s];id[s]=n;let a=0;while(st.length){const i=st.pop();a++;for(const j of[i-1,i+1,i-w,i+w,i-2,i+2,i-2*w,i+2*w,i-3,i+3,i-3*w,i+3*w])if(j>=0&&j<N&&lys[j]&&!id[j]){id[j]=n;st.push(j)}}if(a>best){best=a;hat=n}}
  for(let i=0;i<N;i++){const q=i*4;if(!d[q+3])continue;const[H,S,V]=hsv(d[q],d[q+1],d[q+2]);let o=null;if(id[i]===hat)o=rgb(47,.76*(1-S),V);else if(H>=57&&H<=90&&S>.35&&V>.25)o=rgb(H>62?22:26,Math.min(1,S*.9),Math.min(1,V*1.05));else if(H>=205&&H<=250&&S>.28&&V>.12)o=rgb(212,Math.min(1,S*1.25),Math.min(1,V*1.55));if(o)for(let z=0;z<3;z++)d[q+z]=o[z]}
  g.putImageData(D,X,Y)}
 return{webp:c.toDataURL('image/webp',.9).split(',')[1],png:c.toDataURL('image/png').split(',')[1]}}"""
def ndt(src,out):
    k=atlas.K['player']
    with sync_playwright() as p:
        b=kamptest.browser(p);g=b.new_page();r=g.evaluate(NDT,['data:image/'+Path(src).suffix[1:]+';base64,'+base64.b64encode(Path(src).read_bytes()).decode(),k])
        Path(out).write_bytes(base64.b64decode(r['png']));web=base64.b64decode(r['webp']);Path(out).with_suffix('.webp').write_bytes(web);bad=atlas.check('player',out,g);print(f'WebP: {len(web)//1024} KB');print('\n'.join('FAIL '+x for x in bad) or 'PASS');b.close();return bool(bad)
def main(who,src,out):
    k=atlas.K[who]
    with sync_playwright() as p:
        b=kamptest.browser(p);g=b.new_page();r=g.evaluate(PACK,['data:image/png;base64,'+base64.b64encode(Path(src).read_bytes()).decode(),k,who])
        if r.get('error'):print('STOP:',r['error']);b.close();return 1
        Path(out).parent.mkdir(parents=True,exist_ok=True);Path(out).write_bytes(base64.b64decode(r['png']));web=base64.b64decode(r['webp']);Path(out).with_suffix('.webp').write_bytes(web);kb=len(web)//1024
        print(f"skala {r['scale']:.2f}"+(' – ADVARSEL: tegningen forstørres og bliver uskarp' if r['scale']>1.05 else ''),f"| idle er {r['idle']:.0f} px i kilden | {r['removed']} glød-pixels fjernet | WebP: {kb} KB (højst {k['webpKB']})");print('højde/bredde i enheder:',' '.join(f'{n}={h}/{w}' for n,h,w in r['info']))
        bad=atlas.check(who,out,g)+(['WebP er for stor'] if kb>k['webpKB'] else []);print('\n'.join('FAIL '+x for x in bad) or 'PASS');b.close();return bool(bad)
if __name__=='__main__':
    if len(sys.argv)==5 and sys.argv[1]=='kilder' and 'sources' in atlas.K.get(sys.argv[2],{}):sys.exit(kilder(*sys.argv[2:]))
    if len(sys.argv)!=4 or sys.argv[1] not in('player','tang','ndt'):sys.exit(__doc__)
    sys.exit(ndt(*sys.argv[2:]) if sys.argv[1]=='ndt' else main(*sys.argv[1:]))
