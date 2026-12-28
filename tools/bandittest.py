"""Tester Bandittens nye tegninger i arenaen: miniboss og jagt.

python tools/bandittest.py     gemmer docs/fase4/bandit-i-arena.png. Kræver Playwright og Microsoft Edge eller Chromium.
Kampen spilles to gange med samme tilfældige tal, med ny og nuværende tegning, og skal være helt ens.
"""
import json,sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent));import arena,atlas,kamptest
from playwright.sync_api import sync_playwright
UBRUGT={'dead0','tired0'} # spillet har ingen tilstand til dem: han forsvinder, når han er slået
KØR="""([scene,ny,side])=>{ARENA.after=null;let q=7;Math.random=()=>{q=q*16807%2147483647;return q/2147483647};F4.on=ny;const S=NT.S,p=S.p,D=1/120,set=new Set(),bil={},log=[],cv=document.getElementById('c');S.clock=9;F4.banstat.ny=F4.banstat.gammel=0;
 const x0=S.mini?S.mini.x:0;
 for(let i=0;i<120*(scene==='mini'?16:9);i++){S.life=S.max;S.left=99;if(S.mode!=='play')break;const m=S.mini||S.bandit;if(!m)break;
  if(scene==='mini'){m.hp=13;S.imm=0;p.inv=9;const s=Math.floor(i/480)%4;p.x=[x0+side*70,x0+side*230,m.x+side*60,x0-side*200][s];p.y=0;if(i%400===399)m.hurt=.1}
  else{S.bugs=[];p.inv=9;p.y=0;p.vy=0;p.x=m.x+(i>500&&i<620?40:110);S.imm=i>500&&i<620?9:0}
  NT.step(D);const M=S.mini||S.bandit;if(M)log.push([M.x,M.y,M.st,M.t,M.f,M.run,M.stun,S.life].map(v=>typeof v==='number'?+v.toFixed(6):v).join());
  if(i%2&&M){NT.draw();const n=F4.banstat.pose;if(ny){set.add(n);if(!bil[n]&&M.y>-90&&M.x-S.cam>75&&M.x-S.cam<NT.vw-75){const s=cv.width/NT.vw,o=document.createElement('canvas');o.width=o.height=440;o.getContext('2d').drawImage(cv,(M.x-S.cam-110)*s,(NT.vh-NT.GM-205)*s,220*s,220*s,0,0,440,440);bil[n]=o.toDataURL('image/jpeg',.85)}}}}
 return{poser:[...set],bil,trin:log.length,log:log.join('|'),ny:F4.banstat.ny,gl:F4.banstat.gammel}}"""
def main():
    res=[];ok=lambda n,v,x='':res.append(('PASS' if v else 'FAIL',n,str(x) if x else ''));s=arena.serve();alt={};bil={}
    f=arena.JS.parent/'sprites/bandit.webp';ok('ark er højst 700 KB',f.stat().st_size<=700*1024,f'{f.stat().st_size//1024} KB')
    with sync_playwright() as p:
        b=kamptest.browser(p);fejl=[]
        for scene,side in(('mini',-1),('mini',1),('jagt',1)):
            r={}
            for ny in(True,False):
                g=b.new_page(viewport={'width':844,'height':390},device_scale_factor=2);g.on('pageerror',lambda e:fejl.append(str(e)));g.goto(f'http://127.0.0.1:{s.server_port}/kladde/arena?frys=1');g.wait_for_function('window.ARENA&&ARENA.klar&&!!NT.S',polling=100);g.evaluate("k=>{ARENA.after=null;ARENA.speed=0;let q=7;Math.random=()=>{q=q*16807%2147483647;return q/2147483647};ARENA.opt.scene=k;ARENA.start();NT.S.clock=9;NT.draw()}",scene);g.wait_for_timeout(900);g.evaluate('()=>{for(let i=0;i<90;i++)NT.draw()}');r[ny]=g.evaluate(KØR,[scene,ny,side])
                if ny:g.evaluate("()=>{delete F4.ark.bandit;F4.on=true;F4.banstat.ny=F4.banstat.gammel=0;NT.draw()}");uden=g.evaluate('F4.banstat')
                g.close()
            navn={'mini':'miniboss, spiller til '+('højre' if side>0 else 'venstre'),'jagt':'jagt'}[scene];n,o=r[True],r[False]
            ok(navn+': den nye figur bruges hele tiden',n['ny']>0 and not n['gl'],n['gl']);ok(navn+': knappen »Ny figur« giver den nuværende',o['gl']>0 and not o['ny']);ok(navn+': uden ark bruges den nuværende',uden['ny']==0 and uden['gammel']>0)
            ok(navn+': kampen er ens med ny og nuværende tegning',n['trin']>600 and n['log']==o['log'],f"{n['trin']} trin");alt.setdefault(scene,set()).update(n['poser']);bil[navn]=n['bil']
        har={f'{p}{i}' for p,c in atlas.K['bandit']['frames'].items() for i in range(len(c))}-UBRUGT;set_=set().union(*alt.values());ok('alle poser, spillet har brug for, vises',set_==har,sorted(set_^har));ok('ingen fejl på siden',not fejl,fejl[:2])
        H=''.join(f'<h2>Banditten: {n}</h2><div class=r>'+''.join(f'<div><img src="{q[x]}"><br>{x}</div>' for x in sorted(q))+'</div>' for n,q in bil.items())
        v=b.new_page(viewport={'width':1300,'height':600});v.set_content('<style>body{margin:8px;font:14px system-ui;background:#fff}h2{margin:6px 0;font-size:18px}.r{display:grid;grid-template-columns:repeat(9,140px);gap:3px}img{width:140px;display:block}</style>'+H);v.screenshot(path=str(arena.ROOT/'docs/fase4/bandit-i-arena.png'),full_page=True);b.close()
    for r in res:print(*r)
    print(sum(r[0]=='PASS' for r in res),'af',len(res),'PASS');return any(r[0]=='FAIL' for r in res)
if __name__=='__main__':sys.exit(main())
