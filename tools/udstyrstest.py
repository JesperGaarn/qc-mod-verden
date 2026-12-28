"""Tester prototypen, der viser rustning, våben og valgt udseende på den nye spillerfigur. Prototypen er slået fra som standard.

python tools/udstyrstest.py [billede.png]      standard: docs/fase4/udstyr-prototype.png
Kræver Playwright og Microsoft Edge eller Chromium.
"""
import sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent));import arena,kamptest,spillertest
from playwright.sync_api import sync_playwright
SÆT=[('Sjældent udstyr, 1-hånds våben og skjold','qc',dict(hjelm='h2',skul='s2',bryst='b2',ben='l2',stov='f2',vaab='w2',skjo='d2'),{}),('Episk udstyr og stav','qc',dict(hjelm='h3',skul='s3',bryst='b3',ben='l3',stov='f3',stav='t3'),{}),
 ('Unikt udstyr og Jans kuglepen, NDT-dragt','nd',dict(hjelm='zci',skul='mod',bryst='vest',vaab='pen'),{}),('Kun hjelm og støvler, scanner','qc',dict(hjelm='h2',stov='f3'),{}),('Udseende: mørk hud, sort hår, blå hjelm, pink vest','qc',{},dict(s=3,c=1,m=2,v=3))]
POSER='stå løb skud løbskud hop fald landing venstre skade'.split()
KLAR="""()=>{F4.gear=true;window.UDS={me:{},eq:{}};const t=F4.tegn.bind(F4),s=ARENA.start;F4.tegn=(n,g,c,...r)=>t(n,g,{...c,ME:{...c.ME,...UDS.me}},...r);ARENA.start=()=>{s();if(UDS.eq){NT.SHOP.eq={...UDS.eq};NT.SHOP.arm=Object.values(UDS.eq);NT.SHOP.gear=['zci','vest','mod'];NT.SHOP.ach=[...new Set([...NT.SHOP.ach,'ren'])]}}}"""
MÅL="""()=>{const r={},k=F4.k,F=F4.felter(),W=F4.ark.qc.width,[w,h]=k.cell;r.felter=Object.entries(k.frames).flatMap(([n,f])=>f.map(([R,C],i)=>{const a=[0,0,0,0,0,0,0];for(let y=0;y<h;y++)for(let x=0;x<w;x++)a[F[(R*h+y)*W+C*w+x]]++;return[n+i,a.slice(1),!!k.gear[n+i]]}));
 const tid=f=>{const v=[];for(let k=0;k<6;k++){const t=performance.now();for(let i=0;i<150;i++)f();document.getElementById('c').getContext('2d').getImageData(0,0,1,1);if(k)v.push((performance.now()-t)/150)}return v.sort((a,b)=>a-b)[2]};UDS.eq={hjelm:'h2',skul:'s2',bryst:'b2',ben:'l2',stov:'f2',vaab:'w2',skjo:'d2'};STIL('løb','ny','qc');F4.farvet.clear();let t=performance.now();NT.draw();r.farv=performance.now()-t;r.ny=tid(()=>NT.draw());F4.on=false;r.gammel=tid(()=>NT.draw());F4.on=true;
 const prøv=f=>{STIL('stå','ny','qc');const u=f();F4.stat.ny=F4.stat.gammel=0;NT.draw();const v=[F4.stat.ny,F4.stat.gammel];u&&u();return v},H=NT.SHOP;r.fald={};for(const n of['hat','out','fac','gun','wng','aur'])r.fald[n]=prøv(()=>{const a=H[n];H[n]=1;return()=>{H[n]=a}});for(const n of['g','h','x'])r.fald['udseende '+n]=prøv(()=>{UDS.me={[n]:1};return()=>{UDS.me={}}});r.fald.slukket=prøv(()=>{F4.gear=false;return()=>{F4.gear=true}});r.brug=prøv(()=>{});return r}"""
def side(b,s,fejl):
    g=b.new_page(viewport={'width':844,'height':390},device_scale_factor=2);g.set_default_timeout(15000);g.on('pageerror',lambda e:fejl.append(str(e)));g.goto(f'http://127.0.0.1:{s.server_port}/kladde/arena?frys=1');g.wait_for_function('window.ARENA&&ARENA.klar&&!!NT.S',polling=100);return g
def job(a):
    slags,x=a;s=arena.serve();fejl=[];R=None
    with sync_playwright() as p:
        b=kamptest.browser(p)
        if slags=='kamp':
            R=[]
            for on in(0,1):
                g=side(b,s,fejl);g.evaluate(f'F4.gear=!!{on}');R.append((g.evaluate(kamptest.RUN,{'navn':x,'udstyr':x,'vred':0,'dragt':'qc','tegn':'ny'}),g.evaluate('ARENA.nyt')))
        else:
            g=side(b,s,fejl);g.evaluate(spillertest.OPSTIL);g.evaluate(KLAR)
            if slags=='mål':R=g.evaluate(MÅL)
            else:
                n,dragt,eq,me=SÆT[x];R=f'<h2>{n}</h2><div class=r>';brugt=[]
                for q in POSER:
                    g.evaluate('([eq,me])=>{UDS.eq=eq;UDS.me=me}',[eq,me]);g.evaluate('a=>STIL(...a)',[q,'ny',dragt]);g.wait_for_timeout(450);g.evaluate('F4.stat.ny=0');R+=f'<div><img src="{g.evaluate(spillertest.BILLED)}"><br>{q}</div>';brugt.append(g.evaluate('F4.stat.ny')>0)
                R=(R+'</div>',brugt)
        b.close()
    s.shutdown();return slags,x,R,fejl
def main(ud):
    res=[];ok=lambda n,v,x='':(res.append(bool(v)),print('PASS' if v else 'FAIL',n,x))
    with ProcessPoolExecutor(4) as e:alt=list(e.map(job,[('mål',0),*(('billede',i) for i in range(len(SÆT))),*(('kamp',u) for u in('1-hånds','stav','fuldt'))]))
    H=''
    for slags,x,r,fejl in alt:
        ok(f'{slags} {x}: ingen fejl på siden',not fejl,fejl[:2])
        if slags=='kamp':ok(f'{x}: kampen er ens med prototypen slået til og fra',r[0][0]==r[1][0],f"{r[1][0]['trin']} trin");ok(f'{x}: prototypen blev brugt',not r[0][1] and r[1][1])
        elif slags=='billede':H+=r[0];ok(f'{SÆT[x][0]}: ny figur i alle ni stillinger',all(r[1]))
        else:
            ok('alle 18 billeder har ankerpunkter',len(r['felter'])==18 and all(f[2] for f in r['felter']))
            for i,n,m in((0,'hjelm',900),(1,'vest',400),(2,'støvler',400),(4,'hud',1500)):
                v=min(r['felter'],key=lambda f:f[1][i]);ok(f'{n} findes i alle billeder',v[1][i]>m,f'mindst {v[1][i]} px ({v[0]})')
            ok('fuldt udstyr bruger den nye figur',r['brug'][0]>0 and not r['brug'][1])
            for n,(ny,gl) in r['fald'].items():ok(f'{n}: bruger nuværende figur',not ny and gl)
            print(f"INFO tegnetid pr. billede: prototype {r['ny']:.2f} ms, nuværende {r['gammel']:.2f} ms. Ny farve første gang: {r['farv']:.0f} ms")
    with sync_playwright() as p:
        b=kamptest.browser(p);v=b.new_page(viewport={'width':1640,'height':900});v.set_content('<style>body{margin:6px;font:13px system-ui;background:#fff}h2{margin:4px 0;font-size:16px}.r{display:grid;grid-template-columns:repeat(9,180px)}img{width:178px}</style>'+H);v.screenshot(path=ud,full_page=True);b.close()
    print(sum(res),'af',len(res),'PASS');return not all(res)
if __name__=='__main__':sys.exit(main(sys.argv[1] if len(sys.argv)>1 else str(arena.ROOT/'docs/fase4/udstyr-prototype.png')))
