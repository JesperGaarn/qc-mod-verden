"""Tester den nye spillertegning i arenaen og gemmer et billede af alle tilstande.

python tools/spillertest.py [billede.png]      standard: docs/fase4/spiller-i-arena.png
Kræver Playwright og Microsoft Edge eller Chromium.
"""
import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent));import arena,kamptest
from playwright.sync_api import sync_playwright
import dansk
OPSTIL="""()=>{window.STIL=(q,fig,dragt)=>{F4.on=fig==='ny';Object.assign(ARENA.opt,{scene:'arena',angreb:'auto',udstyr:'intet',dragt});ARENA.after=null;ARENA.start();const S=NT.S,p=S.p,k=NT.keys;S.imm=99;for(const z in k)k[z]=false;
 const n=(s,f)=>{for(let i=0;i<Math.round(s*120);i++){S.cw=99;S.tw=99;S.left=99;NT.step(1/120);f&&f()}};window.TRIN=n;p.x=S.L.A0+130;n(1.2);const hop=()=>{NT.jump();k.j=true};
 ({stå:()=>n(.3),løb:()=>{p.x=S.L.A0+60;k.r=true;n(.5)},skud:()=>{k.t=true;n(.06)},rekyl:()=>{k.t=true;n(.12);k.t=false},løbskud:()=>{p.x=S.L.A0+60;k.r=true;n(.4);k.t=true;n(.1)},
  hop:()=>{hop();n(.15)},fald:()=>{hop();n(.5)},hopskud:()=>{hop();k.t=true;n(.12)},landing:()=>{hop();n(.2);let g=0;while(!p.on&&g++<200)n(1/120);n(1/120)},venstre:()=>{k.l=true;n(.3);k.t=true;n(.1)},
  skade:()=>{NT.draw();S.imm=0;p.inv=0;NT.hurt();NT.draw();n(.05);S.imm=0},død:()=>{NT.draw();S.imm=0;p.inv=0;S.life=1;NT.hurt();n(.1)}})[q]();F4.stat.pose='';p.inv=S.imm=0;NT.draw();return F4.stat.pose}}"""
BILLED="""()=>{const p=NT.S.p,c=document.getElementById('c'),s=c.width/NT.vw,o=document.createElement('canvas');for(let i=0;i<90;i++)NT.draw();o.width=300;o.height=270;o.getContext('2d').drawImage(c,(p.x-NT.S.cam-45)*s,(NT.vh-NT.GM+p.y-80)*s,100*s,90*s,0,0,300,270);return o.toDataURL()}"""
VENT={'stå':r'idle\d','løb':r'run\d','skud':'shoot0','rekyl':'shoot1','løbskud':r'run\d\+shoot0','hop':'jump_up0','fald':'jump_fall0','hopskud':r'jump_up0\+shoot0','landing':'land0','venstre':r'run\d\+shoot0','skade':'hurt0','død':'hurt0'}
FALD="""()=>{const r={};const prøv=(n,f,u)=>{STIL('stå','ny','qc');f();F4.stat.ny=F4.stat.gammel=0;NT.draw();r[n]=[F4.stat.ny,F4.stat.gammel];u&&u()};
 prøv('standard',()=>{});prøv('svimmel',()=>{NT.S.ci=1});for(const n of['qc','ndt','dele']){const a=F4.ark[n];prøv('ark mangler: '+n,()=>{delete F4.ark[n]},()=>{F4.ark[n]=a})}return r}"""
ANDET="""()=>{STIL('stå','ny','qc');const S=NT.S,p=S.p,seen=[];S.imm=99;p.x=S.L.A0+30;NT.keys.r=true;TRIN(.1);TRIN(.9,()=>{NT.draw();const q=F4.stat.pose;if(seen.at(-1)!==q)seen.push(q)});const i=seen.map(q=>+q.slice(3));
 const orden=i.length>8&&i.every((v,n)=>!n||v===(i[n-1]+1)%6);
 // Skade skal kunne ses, selv om spillet blinker figuren: tæl tegnede billeder ved 60 i sekundet, fra ti forskellige tidspunkter
 let min=99;for(let t=0;t<10;t++){STIL('stå','ny','qc');TRIN(t/70);NT.draw();NT.S.imm=0;NT.S.p.inv=0;NT.hurt();let n=0;F4.stat.pose='';for(let f=0;f<14;f++){TRIN(1/60);F4.stat.pose='';NT.draw();if(F4.stat.pose.startsWith('hurt'))n++}min=Math.min(min,n)}
 const tid=fig=>{STIL('løb',fig,'qc');const t=performance.now();for(let k=0;k<400;k++)NT.draw();document.getElementById('c').getContext('2d').getImageData(0,0,1,1);return(performance.now()-t)/400};tid('ny');
 return{orden,skade:min,ny:tid('ny'),gammel:tid('gammel')}}"""
def main(ud):
    import re
    s=arena.serve();res=[];ok=lambda n,v,x='':(res.append(bool(v)),print('PASS' if v else 'FAIL',n,x))
    with sync_playwright() as p:
        b=kamptest.browser(p);g=b.new_page(viewport={'width':844,'height':390},device_scale_factor=2);fejl=[];ude=[]
        g.on('pageerror',lambda e:fejl.append(str(e)));g.on('request',lambda r:ude.append(r.url) if not r.url.startswith((f'http://127.0.0.1:{s.server_port}/','data:','blob:')) else None)
        g.goto(f'http://127.0.0.1:{s.server_port}/kladde/arena?frys=1');arena.klar(g);g.evaluate(OPSTIL);H=''
        for dragt,fig,navn in(('qc','ny','Ny QC-dragt'),('nd','ny','Ny NDT-dragt (omfarvet forslag)'),('qc','gammel','Nuværende figur')):
            H+=f'<h2>{navn}</h2><div class=r>'
            for q,v in VENT.items():
                if fig=='gammel' and q in('rekyl','landing','venstre','død','hopskud','fald'):continue
                pose=g.evaluate('a=>STIL(...a)',[q,fig,dragt])
                if fig=='ny':ok(f'{dragt} {q}',re.fullmatch(v,pose),pose)
                g.wait_for_timeout(450);g.evaluate('NT.draw()');H+=f'<div><img src="{g.evaluate(BILLED)}"><br>{q}</div>'
            H+='</div>'
        r=g.evaluate(FALD);[ok(k+(': bruger reservefiguren' if 'mangler' in k else ': bruger den nye figur'),(not ny and gl) if 'mangler' in k else (ny and not gl)) for k,(ny,gl) in r.items()]
        # Tabt net: første svar udebliver, andet fejler, tredje lykkes. Et ark, der aldrig kommer, må kun give reservefiguren.
        tal={'tabt':0,'væk':0}
        def net(rt):
            n='tabt' if 'net-tabt' in rt.request.url else 'væk';tal[n]+=1
            if n=='tabt' and tal[n]==1:return
            rt.abort() if n=='væk' or tal[n]==2 else rt.fulfill(path=str(arena.SPRITES/'qc.webp'))
        g.route('**/net-*',net);r=g.evaluate("()=>{F4.frist=.5;return Promise.all([F4.hent('net-tabt'),F4.hent('net-vaek')]).then(()=>{F4.frist=12;const r=[!!F4.ark['net-tabt'],!!F4.ark['net-vaek']];delete F4.ark['net-tabt'];return r})}");ok('et tabt billede hentes igen',r[0] and tal['tabt']==3,tal);ok('et billede, der aldrig kommer, stopper ikke spillet',not r[1])
        a=g.evaluate(ANDET);ok('løb viser alle seks billeder i rækkefølge',a['orden']);ok('skade ses trods blink',a['skade']>=3,f"mindst {a['skade']} billeder");print(f"INFO tegnetid pr. billede: ny {a['ny']:.2f} ms, nuværende {a['gammel']:.2f} ms")
        ok('ingen fejl på siden',not fejl,fejl[:2]);ok('ingen trafik ud af pc\'en',not ude,ude[:2])
        v=b.new_page(viewport={'width':1240,'height':900});v.set_content('<style>body{margin:10px;font:15px system-ui;background:#fff}h2{margin:8px 0 4px;font-size:18px}.r{display:grid;grid-template-columns:repeat(6,200px);gap:4px}img{width:200px}</style>'+H);v.screenshot(path=ud,full_page=True);b.close()
    s.shutdown();print(sum(res),'af',len(res),'PASS');return not all(res)
if __name__=='__main__':sys.exit(main(sys.argv[1] if len(sys.argv)>1 else str(arena.ROOT/'docs/fase4/spiller-i-arena.png')))
