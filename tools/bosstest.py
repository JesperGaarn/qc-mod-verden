"""Tester bossernes nye tegninger i arenaen og gemmer billeder af alle poser.

python tools/bosstest.py            alle bosser, der har et ark i tools/arena/sprites
python tools/bosstest.py tang bo    kun disse
Kontrollerer også, at kontrakten passer til alle bossers angreb, også dem uden tegninger endnu.
Gemmer docs/fase4/<boss>-i-arena.png. Kræver Playwright og Microsoft Edge eller Chromium.
"""
import json,re,sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent));import arena,atlas,kamptest
from playwright.sync_api import sync_playwright
K=atlas.K
EFTER={'reachT':'reach','mosleT':'mosle','spinT':'spin','rideT':'ride','carT':'car','rushT':'rush','pauseT':'pause'}
ANGREB={k:a.split() for k,a in re.findall(r"(\w+):\[\d+,'[^']+','([^']+)'\]",arena.JS.read_text(encoding='utf-8'))}
def kontrakt(k):
    """Alle tilstande skal have en pose, alle poser skal bruges, og kildeark og celler skal passe sammen."""
    q=K[k];A=ANGREB[k];st=set(A)|{EFTER[x] for x in A if x in EFTER}|{'idle','walk','enter','dead','hurt'}|(set() if k=='jorgen' else {'crouch','leap'})
    har={f'{p}{i}' for p,f in q['frames'].items() for i in range(len(f))};brugt=set(re.findall(r'"(\w+\d)"',json.dumps(q['play'])))-{'ftool4','ftool5'}
    for r in q['play'].values():
        if isinstance(r,dict) and 'pose' in r:brugt|={f"{r['pose']}{i}" for i in range(len(q['frames'].get(r['pose'],[])))}
    ark={x for l in q['sources'].values() for r in l for x in r if x}
    return [f'{n}: {sorted(v)}' for n,v in(('tilstand uden pose',st-set(q['play'])),('ukendt pose',brugt-har),('ubrugt pose',har-brugt),('ark og celler er forskellige',ark^har)) if v]
# Hvert angreb startes i spillets egen tilstandsmaskine og spilles med rigtige trin. Der tegnes 60 gange i sekundet.
KØR="""([k,f])=>{ARENA.after=null;ARENA.speed=0;F4.on=true;Object.assign(ARENA.opt,{boss:k,scene:'arena',udstyr:'intet',dragt:'qc'});const S=NT.S,b=S.boss,p=S.p,D=1/120,set={},bil={},cv=document.getElementById('c');let ny=0,gl=0;
 const klar=()=>{S.imm=99;S.life=S.max;S.cw=S.tw=99;S.left=99;b.hp=b.max},foto=q=>{if(bil[q]||b.st==='enter'||b.y<-70)return;const s=cv.width/NT.vw,o=document.createElement('canvas');o.width=440;o.height=440;o.getContext('2d').drawImage(cv,(b.x-S.cam-110)*s,(NT.vh-NT.GM-205)*s,220*s,220*s,0,0,440,440);bil[q]=o.toDataURL('image/jpeg',.85)},
  tegn=(st,ta)=>{F4.bstat.ny=F4.bstat.gammel=0;NT.draw();ny+=F4.bstat.ny;gl+=F4.bstat.gammel;(set[st]=set[st]||new Set()).add(F4.bstat.pose);if(ta)foto(F4.bstat.pose)},
  kør=(sek,ta=1)=>{for(let i=0;i<sek*120;i++){klar();NT.step(D);if(i%2)tegn(b.st,ta)}};
 kør(1.6);S.globs=[];const m=(S.L.A0+S.L.A1)/2;
 for(const a of[...ARENA.bosser[k][2].split(' '),...(k==='jorgen'?[]:['crouch'])]){b.x=m;p.x=m+f*150;p.y=0;ARENA.attack(a);const start=b.st;let n=0;do{klar();NT.step(D);if(n%2)tegn(b.st,1);n++}while(b.st!=='idle'&&n<120*9);kør(.3)}
 for(const d of[260,90]){b.st='idle';b.t=-9;b.x=m;for(let i=0;i<200;i++){p.x=b.x+f*d;p.y=0;b.t=-1;b.f=f;klar();NT.step(D);if(i%2)tegn('walk',1)}}
 b.x=m;for(let i=0;i<200;i++){p.x=b.x+f*150;b.t=-1;klar();NT.step(D);if(i%2)tegn('stå',1)}
 // Jørgen går altid i kamp og står kun stille, når kampen er slut
 if(k==='jorgen'){b.st='idle';S.mode='dead';for(let i=0;i<200;i++){NT.step(D);if(i%2)tegn('slut',1)}S.mode='play'}
 b.hurt=.1;tegn('ramt',1);b.hurt=0;ARENA.attack(ARENA.bosser[k][2].split(' ')[0]);NT.step(D);tegn('v1');const v=F4.bstat.pose;b.hurt=.1;tegn('v2');const varsel=v===F4.bstat.pose;b.hurt=0;
 b.st='dead';b.t=.05;tegn('dead',1);const poser=new Set(Object.values(set).flatMap(x=>[...x]));
 F4.on=false;F4.bstat.ny=0;NT.draw();const fra=F4.bstat.ny===0;F4.on=true;const im=F4.ark[k];delete F4.ark[k];F4.bstat.ny=0;b.st='idle';NT.draw();const uden=F4.bstat.ny===0;F4.ark[k]=im;
 const t=on=>{F4.on=on;const t0=performance.now();for(let i=0;i<200;i++)NT.draw();cv.getContext('2d').getImageData(0,0,1,1);return(performance.now()-t0)/200};t(true);
 return{poser:[...poser],ny,gl,varsel,fra,uden,bil,tid:[t(true),t(false)]}}"""
def test(k):
    res=[];ok=lambda n,v,x='':res.append(('PASS' if v else 'FAIL',f'{k}: {n}',str(x) if x else ''))
    f=arena.JS.parent/f'sprites/{k}.webp';ok('ark er højst '+str(K[k]['webpKB'])+' KB',f.stat().st_size<=K[k]['webpKB']*1024,f'{f.stat().st_size//1024} KB')
    s=arena.serve()
    with sync_playwright() as p:
        b=kamptest.browser(p);g=b.new_page(viewport={'width':844,'height':390},device_scale_factor=2);fejl=[];g.on('pageerror',lambda e:fejl.append(str(e)))
        g.goto(f'http://127.0.0.1:{s.server_port}/kladde/arena?frys=1&boss={k}');g.wait_for_function('window.ARENA&&ARENA.klar&&!!NT.S',polling=100);r={}
        for n in(1,-1): # banen toner ind i rigtig tid efter hver start, så billederne først tages bagefter
            g.evaluate('()=>{ARENA.after=null;ARENA.speed=0;ARENA.start();NT.S.clock=9;NT.draw()}');g.wait_for_timeout(900);g.evaluate('()=>{for(let i=0;i<90;i++)NT.draw()}');r[n]=g.evaluate(KØR,[k,n])
        alle={f'{p}{i}' for p,c in K[k]['frames'].items() for i in range(len(c))}
        for n,q in r.items():
            navn='mod højre' if n>0 else 'mod venstre';ok('alle poser vises '+navn,set(q['poser'])==alle,sorted(alle^set(q['poser'])));ok('spillets egen figur bruges aldrig '+navn,q['ny']>0 and not q['gl'],q['gl'] or '')
        q=r[1];ok('et varsel kan stadig ses, når bossen rammes',q['varsel']);ok('knappen »Ny figur« giver den nuværende boss',q['fra']);ok('uden ark bruges den nuværende boss',q['uden']);ok('ingen fejl på siden',not fejl,fejl[:2])
        res.append(('INFO',f'{k}: tegnetid pr. billede',f"ny {q['tid'][0]:.2f} ms, nuværende {q['tid'][1]:.2f} ms"))
        H=''.join(f'<h2>{K[k].get("navn","Tang")} '+('mod højre' if n>0 else 'mod venstre')+'</h2><div class=r>'+''.join(f'<div><img src="{q["bil"][x]}"><br>{x}</div>' for x in sorted(q['bil'],key=lambda x:[*K[k]['frames']].index(x[:-1])*10+int(x[-1])))+'</div>' for n,q in r.items())
        v=b.new_page(viewport={'width':1300,'height':900});v.set_content('<style>body{margin:8px;font:14px system-ui;background:#fff}h2{margin:6px 0;font-size:18px}.r{display:grid;grid-template-columns:repeat(9,140px);gap:3px}img{width:140px;display:block}</style>'+H);v.screenshot(path=str(arena.ROOT/f'docs/fase4/{k}-i-arena.png'),full_page=True);b.close()
    s.shutdown();return res
def main(navne):
    res=[('FAIL' if kontrakt(k) else 'PASS',f'{k}: kontrakten dækker alle angreb','; '.join(kontrakt(k))) for k in ANGREB]
    navne=navne or [k for k in ANGREB if (arena.JS.parent/f'sprites/{k}.webp').is_file()]
    with ProcessPoolExecutor(3) as e:
        for r in e.map(test,navne):res+=r
    for r in res:print(*r)
    print(sum(r[0]=='PASS' for r in res),'af',sum(r[0]!='INFO' for r in res),'PASS');return any(r[0]=='FAIL' for r in res)
if __name__=='__main__':sys.exit(main(sys.argv[1:]))
