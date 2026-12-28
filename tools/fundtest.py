"""Fund 1, 3 og 4 fra den visuelle gennemgang: advarselsskiltet under kampen, MÅL!-skiltet i jagten, kortets knapper og Thomas uden hår.

python tools/fundtest.py      gemmer docs/fase4/fund-rettet.png. Kræver Playwright og Microsoft Edge eller Chromium.
"""
import base64,sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent));import arena,kamptest
from alkymitest import server
from playwright.sync_api import sync_playwright
import dansk
SPION="()=>{window.QCAMB=0;window.QCMINI=[0,0,0,0,0,0];window.TXT=[];window.LINJER=0;const P=CanvasRenderingContext2D.prototype,f=P.fillText;P.fillText=function(t,...a){TXT.push(String(t));return f.call(this,t,...a)}}"
BOSS="""lv=>{NT.run={order:[lv,...[0,1,2,3,4,5,6,7,8].filter(x=>x!==lv),9,10],rate:[],lv:0,score:0,st:0,st0:0,w:1,up:{tryk:0,fart:0,sko:0,liv:0}};NT.run.ch=[];NT.map();[...document.querySelectorAll('#bt button')].find(b=>/^Spil bane/.test(b.textContent)).click();const S=NT.S,D=1/120,set=()=>{for(let i=0;i<90;i++)NT.draw();TXT.length=0;NT.draw();return TXT.some(t=>/^Pas på /.test(t))};S.cd3=0;for(let i=0;i<360;i++){S.p.x=S.L.A0-150;S.p.y=Math.min(0,S.p.y);S.p.vy=0;S.p.inv=1;S.life=S.max;S.left=99;S.cw=S.tw=99;NT.step(D)}const før=set();S.p.x=S.L.A0+60;for(let i=0;i<420;i++){S.p.inv=1;S.p.x=Math.min(S.p.x,S.L.A0+90);S.cw=S.tw=99;S.life=S.max;NT.step(D)}S.vs=null;return[S.boss&&S.boss.k,før,set()]}"""
def main():
    s=server();res=[];ok=lambda n,v,x='':(res.append(bool(v)),print('PASS' if v else 'FAIL',n,x));fejl=[];bil=[];foto=lambda g,n:bil.append((n,base64.b64encode(g.screenshot()).decode()))
    with sync_playwright() as p:
        b=kamptest.browser(p)
        for w,h in((568,320),(667,375),(844,390)):
            g=b.new_page(viewport={'width':w,'height':h});g.on('pageerror',lambda e:fejl.append(str(e)));g.goto(f'http://127.0.0.1:{s.server_port}/kladde/index.html#test');g.wait_for_function('window.F4&&F4.klar()&&!!window.NT',polling=100,timeout=20000);g.evaluate(SPION)
            for lv in(range(17) if w==568 else(0,14)):
                if lv==12:continue
                q=g.evaluate(BOSS,lv);ok(f'{w}x{h} {q[0]}: skiltet vises før bossen og er væk under kampen',q[0] and q[1] and not q[2],q)
                if lv in(0,14):g.evaluate("()=>{NT.S.p.inv=9}");g.wait_for_timeout(900);foto(g,f'{w}x{h} kamp mod {q[0]}')
            q=g.evaluate("""()=>{NT.run.hid=1;NT.run.hidSeen=1;NT.run.hidPos=0;NT.run.ch=[];NT.map();[...document.querySelectorAll('#bt button')].find(b=>/^Løb fra/.test(b.textContent)).click();const S=NT.S;S.cd3=0;for(let i=0;i<300;i++){S.p.x=S.L.A0-120;S.p.y=Math.min(0,S.p.y);S.p.vy=0;S.bandit.x=S.p.x-400;S.p.inv=1;S.life=S.max;NT.step(1/120)}for(let i=0;i<90;i++)NT.draw();TXT.length=0;NT.draw();return[!!S.chase,TXT.some(t=>/^MÅL!/.test(t))]}""");ok(f'{w}x{h}: MÅL!-skiltet vises stadig i jagten',q==[True,True],q);g.wait_for_timeout(700);foto(g,f'{w}x{h} jagten')
            for n in(18,7):
                for k in('Spil bane','Opgrader','Eliksirer','Menu'):
                    g.evaluate("n=>{const a=[0,1,2,3,4,5,6,7,8,11,13,14,15,16,17,18];NT.run={order:[...a.slice(0,n-2),9,10],rate:[5,4],lv:2,score:0,st:9,st0:9,w:1,ch:[],hid:0,up:{tryk:0,fart:0,sko:0,liv:0}};NT.map()}",n);kn=g.locator('#bt button',has_text=k);kn.wait_for(state='visible');g.wait_for_timeout(700);syn=kn.evaluate("e=>{let o=1;for(let x=e;x&&x.nodeType===1;x=x.parentElement)o*=+getComputedStyle(x).opacity;return o}");foto(g,f'{w}x{h} kort, {n} baner') if k=='Menu' else 0;kn.click();q=g.evaluate("()=>[NT.S.mode,document.getElementById('ot').textContent]");ok(f'{w}x{h}, {n} baner: »{k}« er tydelig og virker',syn==1 and {'Spil bane':q[0]=='play','Opgrader':'pgrad' in q[1],'Eliksirer':q[1]=='Alkymisten','Menu':q[0]=='menu'}[k],[syn,*q])
            g.close()
        g=b.new_page(viewport={'width':520,'height':240});g.goto(f'http://127.0.0.1:{s.server_port}/kladde/index.html#test');g.wait_for_function('window.F4&&F4.klar()&&!!window.NT',polling=100,timeout=20000)
        q=g.evaluate("""()=>{const c=document.createElement('canvas');c.id='z';c.width=520;c.height=240;c.style.cssText='position:fixed;inset:0;z-index:99999;background:#cfe3df';document.body.append(c);const x=c.getContext('2d'),grå=[];
 for(const[i,on]of[[0,true],[1,false]]){F4.on=on;const e=document.createElement('canvas');e.width=e.height=240;NT.tegnPet(e.getContext('2d'),5,120,215,3.4);x.drawImage(e,i*260+10,0);const d=e.getContext('2d').getImageData(0,0,240,240).data;let top=240;for(let k=0;k<240*240;k++)if(d[k*4+3]>200){top=k/240|0;break}let n=0;for(let y=top;y<top+34;y++)for(let X=0;X<240;X++){const o=(y*240+X)*4,[r,gg,bb,al]=d.slice(o,o+4);if(al>200&&r>130&&Math.max(r,gg,bb)-Math.min(r,gg,bb)<28&&r<225)n++}grå.push(n)}F4.on=true;return grå}""");g.wait_for_timeout(100);foto(g,'Thomas: tegning og reserve');
        ok('Thomas: hårtotterne er væk i koden, øjenbrynene er der',(lambda k:"'#b9bec9',-11,-52" not in k and "limb(2,'#9aa0ad',-6,-66,0,-67.5)" in k)((arena.ROOT/'game-src/game.js').read_text(encoding='utf-8')),'se billedet')
        v=b.new_page(viewport={'width':1500,'height':800});v.set_content('<style>body{margin:6px;font:14px system-ui;columns:3;column-gap:6px}img{width:100%}div{break-inside:avoid}</style>'+''.join(f'<div>{n}<br><img src="data:image/png;base64,{d}"></div>' for n,d in bil));v.screenshot(path=str(arena.ROOT/'docs/fase4/fund-rettet.png'),full_page=True);b.close()
    s.shutdown();ok('ingen fejl på siden',not fejl,fejl[:2]);print(sum(res),'af',len(res),'PASS');return not all(res)
if __name__=='__main__':sys.exit(main())
