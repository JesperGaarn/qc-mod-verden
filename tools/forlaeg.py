"""Tegner et forlæg af én boss, som den ser ud i spillet i dag: alle tilstande i kontraktens målestok med træffelt.

python tools/forlaeg.py bo jul jari      gemmer docs/fase4/forlaeg/<boss>.png og skriver målene
"""
import base64,re,sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent));import arena,kamptest
from playwright.sync_api import sync_playwright
JS="""k=>{ARENA.after=null;ARENA.speed=0;F4.on=false;ARENA.opt.boss=k;ARENA.opt.scene='arena';ARENA.start();const b=NT.S.boss,A=ARENA.bosser[k][2].split(' '),efter={reachT:'reach',mosleT:'mosle',spinT:'spin',rideT:'ride',carT:'car',rushT:'rush',pauseT:'pause'},
 st=['idle','walk',...A.flatMap(a=>efter[a]?[a,efter[a]]:[a]),'crouch','leap','hurt','dead'],W=400,H=440,U=2,cols=6,cv=document.getElementById('c'),g=cv.getContext('2d'),R=Math.ceil(st.length/cols),out=document.createElement('canvas');out.width=W*cols;out.height=H*R;const o=out.getContext('2d');o.fillStyle='#dfe9f2';o.fillRect(0,0,out.width,out.height);const mål=[];
 st.forEach((s,i)=>{const X=i%cols*W,Y=Math.floor(i/cols)*H,w=b.w,h=s==='spin'?46:s==='car'?48:b.h,bw=s==='car'?54:b.w;cv.width=W;cv.height=H;g.setTransform(U,0,0,U,W/2,H-50);
  const tell=/T$/.test(s),q={...b,k,st:s==='walk'||s==='hurt'?'idle':s};FIGUR[k](1,{lk:b.lk,st:q.st,sayT:0,walk:s==='walk'||['mosle','rush'].includes(s)?1.2:0,tell,open:tell||s==='dead'||s==='reach',dead:s==='dead',sq:s==='crouch'?1:s==='leap'?-.5:s==='dead'?.8:0,hurt:s==='hurt'});
  g.setTransform(1,0,0,1,0,0);const d=g.getImageData(0,0,W,H).data;let a=W,t=H,e=0;for(let y=0;y<H-50;y++)for(let x=0;x<W;x++)if(d[(y*W+x)*4+3]>90){a=Math.min(a,x);e=Math.max(e,x);t=Math.min(t,y)}
  mål.push(s+' '+Math.round((H-50-t)/U)+'/'+Math.round((e-a+1)/U));o.drawImage(cv,X,Y);o.lineWidth=2;o.strokeStyle='#e5484d';o.setLineDash([8,6]);o.strokeRect(X+W/2-bw*U,Y+H-50-h*U,bw*2*U,h*U);o.setLineDash([]);o.strokeStyle='#8a93a5';o.beginPath();o.moveTo(X,Y+H-50);o.lineTo(X+W,Y+H-50);o.stroke();o.strokeRect(X,Y,W,H);o.fillStyle='#1b2230';o.font='bold 24px system-ui';o.fillText(s,X+12,Y+H-16)});
 return{png:out.toDataURL('image/png').split(',')[1],w:b.w,h:b.h,mål}}"""
def main(navne):
    s=arena.serve();ud=arena.ROOT/'docs/fase4/forlaeg';ud.mkdir(exist_ok=True)
    with sync_playwright() as p:
        b=kamptest.browser(p)
        # Spillets figurer er skjult i en blok: denne side får dem lagt frem, kun her i værktøjet
        def rute(r):
            h=arena.page();a="const FIG={surf,";assert h.count(a)==1;r.fulfill(body=h.replace(a,"window.FIGUR={tl:(f,o)=>tl(f,o),gl:(f,o)=>gl(f,o),amr:(f,o)=>amr(f,o),tr:(f,o)=>tr(f,o),tang,bo,jul,jari,palle,piet,luther,lasse,morten,jorgen,jhh,kasper};"+a),content_type='text/html; charset=utf-8')
        g=b.new_page(viewport={'width':844,'height':390});g.route(re.compile(r'/kladde/arena\?'),rute);g.goto(f'http://127.0.0.1:{s.server_port}/kladde/arena?frys=1');g.wait_for_function('window.ARENA&&ARENA.klar&&!!NT.S')
        for k in navne:
            r=g.evaluate(JS,k);(ud/f'{k}.png').write_bytes(base64.b64decode(r['png']));print(k,f"træffelt {2*r['w']}x{r['h']} | højde/bredde:",', '.join(r['mål']))
        b.close()
    s.shutdown()
if __name__=='__main__':
    if len(sys.argv)<2:sys.exit(__doc__)
    main(sys.argv[1:])
