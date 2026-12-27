"""Kontrollerer spriteark til fase 4 mod docs/fase4/kontrakt.json.

python tools/atlas.py player|tang|scanner [fil.png]   kontrollerer et ark (og fil.json ved siden af)
python tools/atlas.py --skabeloner                    tegner nutidens figurer i de rigtige celler til docs/fase4/
Kræver Playwright og Microsoft Edge eller Chromium.
"""
import base64,json,struct,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
sys.path.insert(0,str(Path(__file__).resolve().parent));import arena,kamptest
K=json.loads((arena.ROOT/'docs/fase4/kontrakt.json').read_text(encoding='utf-8'))
# Yderkanter for synlige pixels i hver celle: [venstre, top, højre, bund] eller null
BOXES="""async([src,w,h,cols,rows])=>{const im=new Image();im.src=src;await im.decode();const c=document.createElement('canvas');c.width=im.width;c.height=im.height;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,0,0);const out=[];
 for(let r=0;r<rows;r++)for(let k=0;k<cols;k++){const d=g.getImageData(k*w,r*h,w,h).data;let a=w,b=h,e=-1,f=-1;for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]){if(x<a)a=x;if(x>e)e=x;if(y<b)b=y;if(y>f)f=y}out.push(e<0?null:[a,b,e,f])}return out}"""
def check(name,file,page):
    k=K[name];raw=Path(file).read_bytes();bad=[];w,h=k['cell'];cols,rows=k['grid']
    if raw[:8]!=b'\x89PNG\r\n\x1a\n':return ['ikke en PNG']
    W,H,depth,kind=struct.unpack('>IIBB',raw[16:26])
    if (W,H)!=(w*cols,h*rows):return [f'størrelse {W}x{H}, skal være {w*cols}x{h*rows}']
    if (depth,kind)!=(8,6):bad.append('skal være RGBA med 8 bit pr. kanal')
    if len(raw)>k['maxKB']*1024:bad.append(f"{len(raw)//1024} KB, højst {k['maxKB']} KB")
    boxes=page.evaluate(BOXES,['data:image/png;base64,'+base64.b64encode(raw).decode(),w,h,cols,rows]);used={r*cols+c:(s,i) for s,f in k['frames'].items() for i,(r,c) in enumerate(f)};m=k['margin']
    for n,b in enumerate(boxes):
        if n not in used:
            if b:bad.append(f'række {n//cols}, kolonne {n%cols} skal være tom')
            continue
        s,i=used[n];who=f'{s}{i}'
        if not b:bad.append(who+' er tom');continue
        if b[0]<m or b[1]<m or b[2]>=w-m or b[3]>=h-m:bad.append(f'{who} er under {m} px fra cellens kant')
        if 'height' in k and s not in k['airborne']:
            size=(b[3]-b[1]+1)/k['unit'];lo,hi=k['height']
            up=k['pivot'][1]-b[3]-1;lift=6*k['unit']+4 if s in('run','walk') else 4 # løb må have svævefase
            if not -4<=up<=lift:bad.append(f"{who}: fødder ved y={b[3]+1}, skal være {k['pivot'][1]} (±4)")
            if s=='idle' and not lo<=size<=hi:bad.append(f'{who}: {size:.0f} enheder høj, skal være {lo}-{hi}')
        if s in('wave','wave_hit') and max(b[2]-b[0],b[3]-b[1])+1>k['maxWaveUnits']*k['unit']:bad.append(f"{who} er større end {k['maxWaveUnits']} enheder")
    meta=Path(file).with_suffix('.json')
    if k['needAnchors']:
        a={**k.get('anchors',{}),**(json.loads(meta.read_text(encoding='utf-8')).get('anchors',{}) if meta.is_file() else {})}
        for s in k['needFor']:
            for x in k['needAnchors']:
                if len(a.get(x,{}).get(s,[]) if isinstance(a.get(x),dict) else [])!=len(k['frames'][s]):bad.append(f'{meta.name}: anchors.{x}.{s} skal have {len(k["frames"][s])} værdier')
    return bad
DRAW="""([k,who])=>{const [w,h]=k.cell;const cv=document.getElementById('c');cv.width=w*k.grid[0];cv.height=h*k.grid[1];const g=cv.getContext('2d');g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,cv.width,cv.height);
 for(const[s,f]of Object.entries(k.frames))f.forEach(([r,q],i)=>{g.save();g.beginPath();g.rect(q*w,r*h,w,h);g.clip();g.setTransform(k.unit,0,0,k.unit,q*w+k.pivot[0],r*h+k.pivot[1]);const u=i/f.length*Math.PI*2;
  if(who==='tang')tang(1,{st:{throw_tell:'throwT',throw_release:'idle',reach_tell:'reachT',reach:'reach',crouch:'crouch',dead:'dead'}[s]||'idle',walk:s==='walk'?u:0,tell:false,dead:s==='dead',open:/tell|reach|dead/.test(s)});
  else ndt(0,0,1,1,{run:s==='run'?u:0,mv:s==='run',air:/jump/.test(s),thr:s==='shoot',qc:true,gun:0,wm:'melee',fear:0});g.restore()});
 const D=g.getImageData(0,0,cv.width,cv.height),d=D.data;for(let i=3;i<d.length;i+=4)if(d[i]<90)d[i]=0;g.putImageData(D,0,0); // fjerner spillets egen skygge
 return cv.toDataURL('image/png')}"""
def main(a):
    s=arena.serve();rc=0
    with sync_playwright() as p:
        b=kamptest.browser(p);g=b.new_page()
        if a[:1]==['--skabeloner']:
            g.goto(f'http://127.0.0.1:{s.server_port}/kladde/arena?frys=1');g.wait_for_function('window.ARENA&&ARENA.start&&NT.S')
            for n in('player','tang'):
                f=arena.ROOT/f'docs/fase4/skabelon-{n}.png';f.write_bytes(base64.b64decode(g.evaluate(DRAW,[K[n],n]).split(',')[1]));print(f.name,'|',[x for x in check(n,f,g) if '.json' not in x] or 'passer i alle celler')
        else:
            bad=check(a[0],a[1] if len(a)>1 else arena.ROOT/K[a[0]]['png'],g);rc=bool(bad);print('\n'.join('FAIL '+x for x in bad) or 'PASS '+a[0])
        b.close()
    s.shutdown();return rc
if __name__=='__main__':
    if len(sys.argv)<2 or sys.argv[1] not in(*K,'--skabeloner') or sys.argv[1] in('version','note'):sys.exit(__doc__)
    sys.exit(main(sys.argv[1:]))
