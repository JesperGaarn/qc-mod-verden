"""Pakker baggrundene til hjemmebanen og kortet og laver det lille ark med figurer til kortet.

python tools/baggrund.py <hjemmebane-havnebyen.png> <verdenskort-aalborg.png>
Skriver kladde/img/home-havneby.webp, kladde/img/kort-aalborg.webp og kladde/img/kort-figurer.webp (stå-billedet af hver boss og Banditten).
"""
import base64,json,sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent));import arena,kamptest
from playwright.sync_api import sync_playwright
NAVNE='tang bo jul jari palle luther lasse morten jorgen jhh piet kasper tl gl amr tr bandit'.split() # samme rækkefølge som KFIG i game.js
JS="""async([l,b,h,n])=>{const c=document.createElement('canvas');c.width=b;c.height=h;const g=c.getContext('2d');g.imageSmoothingQuality='high';let i=0;for(const s of l){const m=new Image();m.src=s;await m.decode();if(n)g.drawImage(m,0,0,480,512,i%n*160,Math.floor(i/n)*171,160,171);else g.drawImage(m,0,0,b,h);i++}return c.toDataURL('image/webp',n?.9:.84).split(',')[1]}"""
def main(hjem,kort):
    u=lambda f:f'data:image/{Path(f).suffix[1:]};base64,'+base64.b64encode(Path(f).read_bytes()).decode();M=arena.ROOT/'kladde/img'
    with sync_playwright() as p:
        b=kamptest.browser(p);g=b.new_page()
        for navn,a in(('home-havneby',[[u(hjem)],1672,941,0]),('kort-aalborg',[[u(kort)],1672,941,0]),('kort-figurer',[[u(arena.SPRITES/(n+'.webp')) for n in NAVNE],1440,342,9])):
            d=base64.b64decode(g.evaluate(JS,a));(M/(navn+'.webp')).write_bytes(d);print('PASS',navn,len(d)//1024,'KB')
        b.close()
if __name__=='__main__':main(*sys.argv[1:]) if len(sys.argv)==3 else sys.exit(__doc__)
