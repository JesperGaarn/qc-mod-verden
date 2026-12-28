"""Tegner forlæg til grafikken i fase 6: bossens foreløbige figur, feltet hvor den kan rammes, og gulvet. python tools/forlaeg6.py -> docs/fase6/forlaeg/"""
import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent));import arena,kamptest,fase5test
from alkymitest import server
from playwright.sync_api import sync_playwright
P={'magnet':[('idle','idle'),('trækT','pull_tell'),('skubT','push_tell'),('åben','open')],'tryk':[('idle','idle'),('dampT','steam_tell'),('bølgeT','wave_tell'),('åben','open')],'vind':[('idle','idle'),('blæsT','gust_tell'),('kædeT','chain_tell'),('åben','open')]}
s=server();ud=arena.ROOT/'docs/fase6/forlaeg';ud.mkdir(parents=True,exist_ok=True)
with sync_playwright() as p:
    b=kamptest.browser(p);g=fase5test.side(b,s,1240,560)
    for k,l in P.items():
        g.evaluate("""([k,l])=>{const B=NT.F6B[k],c=document.createElement('canvas');c.id='fl';c.width=1200;c.height=520;c.style.cssText='position:fixed;inset:0;z-index:99999;width:1200px;height:520px';document.getElementById('fl')?.remove();document.body.append(c);const x=c.getContext('2d');x.fillStyle='#dfe5ea';x.fillRect(0,0,1200,520);l.forEach(([st,n],i)=>{x.save();x.translate(150+i*300,455);x.scale(1.75,1.75);NT.tegn6(x,k,{st,åben:st==='åben'?1:0,skjold:st==='åben'?0:1});x.strokeStyle='#c0106a';x.lineWidth=1.5;x.setLineDash([6,5]);x.strokeRect(-B.w,-B.h,B.w*2,B.h);x.setLineDash([]);x.strokeStyle='#101820';x.beginPath();x.moveTo(-84,0);x.lineTo(84,0);x.stroke();x.restore();x.fillStyle='#101820';x.textAlign='center';x.font='700 22px system-ui';x.fillText(n,150+i*300,500)});x.textAlign='left';x.font='700 20px system-ui';x.fillText(B.boss+': træffelt '+B.w*2+' x '+B.h+' enheder (stiplet), gulv (streg)',14,28)}""",[k,l])
        g.locator('#fl').screenshot(path=str(ud/f'{k}.png'))
    b.close()
s.shutdown()
