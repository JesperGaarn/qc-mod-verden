"""Måler, om kampen mod bosserne er uændret: samme input og tilfældige tal skal give præcis samme forløb.

python tools/kamptest.py --gem    gemmer facit i docs/fase4/kamp-facit.json (kun før en ændring)
python tools/kamptest.py          sammenligner kladden med facit
python tools/kamptest.py --ny     samme kamp med ny og nuværende spillertegning skal være ens
Kræver Playwright og Microsoft Edge eller Chromium.
"""
import json,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
sys.path.insert(0,str(Path(__file__).resolve().parent));import arena
FACIT=arena.ROOT/'docs/fase4/kamp-facit.json'
CASES=[{'navn':f'{u}{"-vred" if v else ""}{"-qc" if q else ""}','udstyr':u,'vred':v,'dragt':'qc' if q else 'nd'} for u,v,q in(('intet',0,0),('intet',1,0),('intet',0,1),('1-hånds',0,0),('stav',0,0),('fuldt',1,0))]
BOSSER='bo jul jari palle luther lasse morten jorgen jhh piet kasper tl gl amr tr'.split()
# De fire rolle-bosser har tre varianter med hver sit tredje angreb
CASES+=[{'navn':b+(f'-{v}' if v is not None else ''),'boss':b,'v':v,'udstyr':'intet','vred':0,'dragt':'nd'} for b in BOSSER for v in((0,1,2) if b in('tl','gl','amr','tr') else (None,))]
RUN="""c=>{ARENA.speed=0;ARENA.after=null;let s=20261227;Math.random=()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 const D=1/120,o=ARENA.opt;F4.on=c.tegn==='ny';F4.stat.ny=F4.bstat.ny=0;Object.assign(o,{boss:c.boss||'tang',scene:'arena',angreb:'auto',udstyr:c.udstyr,vred:!!c.vred,dragt:c.dragt});ARENA.start();if(NT.S.boss.k!==(c.boss||'tang'))throw Error('forkert boss');if(c.v!=null)NT.S.boss.v=c.v;let h=2166136261,prev='',ph=0,life=NT.S.life,hp=null;const log=[],add=v=>{for(const ch of String(v))h=Math.imul(h^ch.charCodeAt(0),16777619)},r=v=>typeof v==='number'?v.toFixed(6):v;
 let i=0;for(;i<120*40;i++){const S=NT.S,k=NT.keys,q=i%600;k.r=q<130||q>=420&&q<470;k.l=q>=250&&q<370;k.t=i%240>60;if(i%170===20){k.j=true;NT.jump()}if(i%170===50)k.j=false;S.cw=99;S.tw=99;S.left=99;
  NT.step(D);if(c.tegn&&i%2){const R=Math.random;Math.random=()=>.5;NT.draw();Math.random=R}const p=S.p,b=S.boss;if(S.mode!=='play'){log.push([i,S.mode]);break}
  add([p.x,p.y,p.vx,p.vy,p.cd,p.inv,S.life,b.x,b.y,b.st,b.t,b.tl,b.hp].map(r).join());for(const z of[...S.shots,...S.globs])add(r(z.x)+r(z.y));
  if(b.st!==prev){log.push([i,(c.boss||'tang')+' '+b.st]);prev=b.st}if(S.life!==life){log.push([i,'liv '+S.life]);life=S.life}if(hp!==null&&b.hp<hp)log.push([i,'træf '+(hp-b.hp).toFixed(3)]);hp=b.hp}
 if(c.tegn==='ny')ARENA.nyt=F4.stat.ny,ARENA.nyb=F4.bstat.ny;return{trin:i,sum:(h>>>0).toString(16),skud:NT.SHOP.st.shot||0,forløb:log}}"""
def browser(p):
    try:return p.chromium.launch(channel='msedge')
    except Exception:return p.chromium.launch()
def measure(tegn=None):
    from concurrent.futures import ProcessPoolExecutor
    with ProcessPoolExecutor(3) as e:out={k:v for r in e.map(del_,[(tegn,CASES[i::3]) for i in range(3)]) for k,v in r.items()}
    return{c['navn']:out[c['navn']] for c in CASES}
def del_(a):
    tegn,cases=a;s=arena.serve();out={}
    with sync_playwright() as p:
        b=browser(p)
        for c in cases:
            g=b.new_page(viewport={'width':844,'height':390});g.goto(f'http://127.0.0.1:{s.server_port}/kladde/arena?frys=1');g.wait_for_function('window.ARENA&&ARENA.klar&&!!NT.S',polling=100);out[c['navn']]=g.evaluate(RUN,{**c,'tegn':tegn})
            if tegn=='ny' and bool(g.evaluate('ARENA.nyt'))!=(c['udstyr']=='intet'):sys.exit('FAIL: forkert figur blev tegnet i '+c['navn'])
            if tegn=='ny' and bool(g.evaluate('ARENA.nyb'))!=(arena.JS.parent/f"sprites/{c.get('boss','tang')}.webp").is_file():sys.exit('FAIL: forkert boss blev tegnet i '+c['navn'])
            g.close()
        b.close()
    s.shutdown();return out
if __name__=='__main__':
    if '--ny' in sys.argv:
        a,b=measure('gammel'),measure('ny')
        for k in a:print('PASS' if a[k]==b[k] else 'FAIL',k,a[k]['trin'],'trin, ens med ny og nuværende tegning')
        sys.exit(a!=b)
    new=measure()
    if '--gem' in sys.argv:FACIT.write_text(json.dumps(new,ensure_ascii=False,separators=(',',':')).replace('},"','},\n"')+'\n',encoding='utf-8');print('Facit gemt:',{k:(v['trin'],v['sum']) for k,v in new.items()});sys.exit()
    old=json.loads(FACIT.read_text(encoding='utf-8'));bad=0
    for k,v in old.items():
        ok=new[k]==v;bad+=not ok;print('PASS' if ok else 'FAIL',k,v['trin'],'trin')
        if not ok:print('  første afvigelse:',next(((a,b) for a,b in zip(v['forløb'],new[k]['forløb']) if a!=b),'kun i positioner eller længde'))
    sys.exit(bool(bad))
