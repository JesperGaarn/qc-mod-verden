"""Tester hjemmebanen og kortet: alle klikzoner, skærmstørrelser, få og mange baner, kister, Banditten, Piet, årstider og reservebilleder.

python tools/korttest.py      gemmer docs/fase4/hjem-og-kort.png. Kræver Playwright og Microsoft Edge eller Chromium.
"""
import base64,datetime,sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent));import arena,kamptest
from alkymitest import server
from playwright.sync_api import sync_playwright
import dansk
STR=[(1024,576),(960,540),(1100,500),(1138,640),(1366,640),(1200,560),(568,320),(640,360),(667,375),(720,360),(736,414),(740,360),(780,360),(800,360),(812,375),(844,390),(851,393),(873,393),(892,412),(896,414),(915,412),(926,428),(932,430),(960,432),(1024,600),(1024,768),(1080,810),(1112,834),(1180,820),(1194,834),(1280,720),(1280,800),(1366,768),(1366,1024),(1440,900),(1536,864),(1600,900),(1920,1080),(2560,1080)]
# Skjuler intet for spillet. Skriver kun ned, hvilke tekster og figurer der tegnes.
SPION="""()=>{window.TXT=new Set();window.FIGS=new Set();const P=CanvasRenderingContext2D.prototype,f=P.fillText,d=P.drawImage;P.fillText=function(t,...a){TXT.add(String(t));return f.call(this,t,...a)};P.drawImage=function(im,...a){if(im.src&&/kort-figurer/.test(im.src)&&a.length===8)FIGS.add(a[0]/160+a[1]/171*9);return d.call(this,im,...a)};
 window.KN='tang bo jul jari palle luther lasse morten jorgen jhh piet kasper tl gl amr tr bandit'.split(' ');window.ALLE=[0,1,2,3,4,5,6,7,8,11,13,14,15,16,17,18,9,10];
 window.KORT=(o={})=>{const n=o.n??18,order=[...ALLE.slice(0,n-2),9,10];NT.run={order,rate:o.rate||order.map(()=>5).slice(0,o.lv||0),lv:o.lv||0,score:0,st:o.st??30,st0:0,w:o.w||1,hid:o.hid||0,hidPos:o.hidPos||0,hidSeen:1,ch:o.ch||[],up:{tryk:0,fart:0,sko:0,liv:0}};NT.map();NT.S.wt=1;for(let i=0;i<140;i++)NT.step(1/120);TXT.clear();FIGS.clear();NT.draw();NT.draw()};
 window.K5=n=>[{p:1,z:0,o:0},{p:3,z:1,o:0},{p:5,z:2,o:0},{p:9,z:1,o:0},{p:13,z:2,o:0}].filter(c=>c.p<n-2)}"""
HJEM="""()=>{const r=[],W=innerWidth,H=innerHeight,min=[];for(const e of document.querySelectorAll('#hs .hs')){const b=e.getBoundingClientRect(),x=b.left+b.width/2,y=b.top+b.height/2,t=document.elementFromPoint(x,y);if(b.left<0||b.top<0||b.right>W+1||b.bottom>H+1)r.push(e.id+' uden for skærmen');if(t!==e)r.push(e.id+' dækkes af '+(t&&(t.id||t.textContent)));min.push(Math.min(b.width,b.height));
  // hvor stor en del af zonen kan faktisk rammes?
  let n=0;for(let i=0;i<25;i++){const q=document.elementFromPoint(b.left+b.width*(.1+.2*(i%5)),b.top+b.height*(.1+.2*Math.floor(i/5)));if(q===e)n++}if(n<13)r.push(e.id+': kun '+n*4+' % kan rammes')}return[r,min.length,Math.round(Math.min(...min))]}"""
KORTPLADS="""()=>{const r=[],W=innerWidth,st=document.getElementById('stage').getBoundingClientRect(),H=st.height,bt=[...document.querySelectorAll('#bt button')].map(b=>b.getBoundingClientRect()),ot=document.getElementById('ot').getBoundingClientRect(),P=NT.S.pkt,rør=(a,b)=>a[0]<b.right&&b.left<a[2]&&a[1]<b.bottom&&b.top<a[3];let mx=99;
 for(const[x,y,F,t,i]of P){const a=[x-25*F,y-10*F,x+25*F,y+(t==='l'?42:24)*F];if(a[0]<0||a[2]>W||a[1]<0||a[3]>H)r.push(t+i+' uden for skærmen');for(const b of bt)if(rør(a,b))r.push(t+i+' under knap '+b.width.toFixed());for(const[X,Y,,T,I]of P)if((T!==t||I!==i)&&Math.abs(Y-y)<30*F&&Math.abs(X-x)<48*F)r.push(t+i+' for tæt på '+T+I);mx=Math.min(mx,50*F)}return[r.slice(0,4),P.length,Math.round(mx)]}"""
def ny(b,s,fejl,w=844,h=390,dato=None,ro=False,skala=1,touch=True):
    c=b.new_context(viewport={'width':w,'height':h},device_scale_factor=skala,reduced_motion='reduce' if ro else 'no-preference',has_touch=touch,is_mobile=touch);g=c.new_page();g.on('pageerror',lambda e:fejl.append(str(e)))
    if dato:g.clock.install(time=dato)
    g.goto(f'http://127.0.0.1:{s.server_port}/kladde/index.html#test')
    if dato:g.clock.run_for(3000)
    g.wait_for_function('window.F4&&F4.klar()&&!!window.NT&&NT.billeder()',polling=100,timeout=20000)
    g.evaluate("()=>{const b=[...document.querySelectorAll('#bt button')].find(x=>/alligevel/.test(x.textContent));b&&b.click()}");g.evaluate(SPION);return g
def job(a):
    slags,x=a;s=server();fejl=[];r=[];bil=[];ok=lambda n,v,x='':r.append((n,bool(v),str(x)))
    foto=lambda g,n:bil.append((n,base64.b64encode(g.screenshot(type='jpeg',quality=82)).decode()))
    with sync_playwright() as p:
        b=kamptest.browser(p)
        if slags=='størrelser':
            g=None
            for w,h in x:
                g and g.context.close();g=ny(b,s,fejl,w,h,touch=w<1100 or h<500);g.evaluate("()=>{NT.menu()}");g.wait_for_timeout(420);q=g.evaluate(HJEM);ok(f'{w}x{h}: hjem, alle zoner kan rammes',not q[0] and q[1]==10,q[0] or f'mindste side {q[2]} px')
                if (w,h) in((667,375),(1024,768),(2560,1080)):foto(g,f'hjem {w}x{h}')
                for n,k in((18,'alle 18 baner og 5 kister'),(12,'12 baner'),(7,'7 baner')):
                    g.evaluate("n=>KORT({n,lv:4,ch:K5(n).map((c,i)=>i<2?{...c,o:1,r:[2,0,3]}:c)})",n);g.wait_for_timeout(60);q=g.evaluate(KORTPLADS);ok(f'{w}x{h}: kort, {k} har plads',not q[0],q[0] or f'{q[1]} punkter, mindste bredde {q[2]} px')
                    if n!=12 and (w,h) in((667,375),(1024,768),(1920,1080)):foto(g,f'kort {w}x{h}, {n} baner')
        elif slags=='klik':
            g=ny(b,s,fejl)
            for z,t in(('bench','Udrustning|Arbejdsbænk'),('rack','Udrustning|Knagerække'),('shop','Butik'),('alk','Alkymisten'),('me','Din figur'),('dip','iplom'),('tv','eaderboard|Top|Rekord'),('chal','dfordring'),('door','dygtig|Praktikant')):
                g.evaluate("()=>{NT.menu()}");g.wait_for_timeout(350);g.locator('#hs_'+z).tap();g.wait_for_timeout(120);q=g.evaluate("()=>[document.getElementById('ot').textContent+' '+document.getElementById('ex').textContent.slice(0,60),NT.S.mode]");import re;ok(f'klik på {z} åbner det rigtige',re.search(t,q[0]),q[0][:50])
                if z in('shop','alk'):g.locator('#back').tap();ok(f'{z}: tilbage fører hjem',g.evaluate("NT.S.home")==1)
            g.evaluate("()=>{NT.menu()}");g.wait_for_timeout(350);g.locator('#hs_buzz').tap();g.wait_for_timeout(200);ok('klik på bilen åbner ID Buzz',re.search('Buzz',g.evaluate("document.getElementById('over').textContent")))
            # kister, gennemførte baner og start fra kortet
            g.evaluate("()=>{KORT({lv:2,ch:[{p:1,z:1,o:0}],st:30})}");q=g.evaluate("()=>{const c=NT.S.pkt.find(q=>q[3]==='c');return[c[0],c[1]-8*c[2]]}");g.touchscreen.tap(*q);ok('tryk på kisten åbner den',g.evaluate("NT.run.ch[0].o===1&&NT.run.st>=0"))
            g.evaluate("()=>{KORT({lv:2,ch:[{p:1,z:2,o:0}],st:0})}");q=g.evaluate("()=>{const c=NT.S.pkt.find(q=>q[3]==='c');return[c[0],c[1]-8*c[2]]}");g.touchscreen.tap(*q);ok('uden TE åbner kisten ikke',g.evaluate("!NT.run.ch[0].o"));g.get_by_role('button',name='Spring over').tap();ok('Spring over virker',g.evaluate("NT.run.ch[0].s===1"))
            g.evaluate("()=>{KORT({lv:3})}");q=g.evaluate("()=>NT.S.pkt.find(q=>q[3]==='l'&&q[4]===1)");g.touchscreen.tap(q[0],q[1]-12);g.wait_for_timeout(100);ok('tryk på en klaret bane giver valget for den bane',g.evaluate("document.getElementById('over').textContent").find('Lasse Bo')>=0 or g.evaluate("NT.run.rp")==1,g.evaluate("document.getElementById('over').textContent")[:60])
            g.evaluate("()=>{KORT({lv:3})}");g.get_by_role('button',name='Spil bane 4').tap();ok('Spil bane starter den rigtige bane',g.evaluate("NT.S.mode==='play'&&NT.S.pos===3"))
        elif slags=='indhold':
            g=ny(b,s,fejl);q=g.evaluate("""()=>{const r=[],ok=(n,v,x)=>r.push([n,!!v,x===undefined?'':JSON.stringify(x)]),fig=()=>[...FIGS].map(i=>KN[i]).sort().join(),B=NT.LV;
 for(const n of[7,9,12,15,18])for(const lv of[0,1,Math.floor(n/2),n-2,n-1]){KORT({n,lv,ch:[]});const kendt=NT.run.order.slice(0,lv).map(i=>B[i].kind),F=[...FIGS].map(i=>KN[i]),navne=NT.run.order.slice(lv).map(i=>B[i].boss).filter(x=>x&&!NT.run.order.slice(0,lv).some(j=>B[j].boss===x));ok(n+' baner, '+lv+' klaret: kun klarede bosser vises',F.every(k=>kendt.includes(k))&&kendt.filter(k=>KN.includes(k)).every(k=>F.includes(k))&&!navne.some(x=>TXT.has(x)),fig())}
 KORT({lv:5,hid:0});ok('Banditten er skjult, til han findes',!TXT.has('Banditten')&&!FIGS.has(16));KORT({lv:5,hid:1,hidPos:4});ok('Banditten vises som hemmelig bane',TXT.has('Banditten')&&FIGS.has(16)&&/Banditten/.test(document.getElementById('bt').textContent));KORT({lv:5,hid:2,hidPos:4});ok('slået Banditten bliver på kortet',TXT.has('Banditten'));KORT({lv:8,hid:1,hidPos:7});ok('Banditten kan ligge i svinget mellem to rækker',TXT.has('Banditten'));
 KORT({n:7,lv:6,rate:[1,1,1,1,1,1]});ok('Piet er låst med for få stjerner',/låst/.test(document.getElementById('bt').textContent)&&document.querySelector('#bt button').disabled&&!FIGS.has(10)&&!TXT.has('Piet'));KORT({n:7,lv:6,rate:[5,5,5,5,5,5]});ok('Piet låses op med stjerner nok',!document.querySelector('#bt button').disabled);
 KORT({lv:4,ch:[{p:1,z:0,o:1,r:[0]},{p:2,z:1,s:1},{p:3,z:2,o:0}]});ok('kister viser åbnet, sprunget over og pris',TXT.has('Åbnet')&&TXT.has('Sprunget over')&&[...TXT].some(t=>/^\\d+ TE$/.test(t)));
 const a=JSON.stringify(NT.run);for(let i=0;i<60;i++)NT.draw();ok('tegningen ændrer intet i turen',a===JSON.stringify(NT.run));
 window.QCOLDHOME=1;KORT({lv:3});ok('reserve: kortet virker uden billeder',TXT.has('Tang')&&!FIGS.size);NT.menu();NT.draw();ok('reserve: hjemmebanen virker uden billede',[...document.querySelectorAll('#hs .hs')].every(e=>e.getBoundingClientRect().width>10)&&/Alkymisten/.test(document.getElementById('hs_alk').textContent));window.QCOLDHOME=0;NT.menu();NT.draw();
 const tid=f=>{f();const t=performance.now();for(let i=0;i<120;i++)NT.draw();document.getElementById('c').getContext('2d').getImageData(0,0,1,1);return(performance.now()-t)/120};const th=tid(()=>NT.menu()),tk=tid(()=>KORT({lv:9,ch:K5(18)}));ok('tegnetid under 6 ms',th<6&&tk<6,['hjem '+th.toFixed(1)+' ms','kort '+tk.toFixed(1)+' ms']);return r}""");r+=[tuple(z) for z in q]
            q=g.evaluate("()=>{KORT({lv:6,hid:1,hidPos:5,ch:[{p:1,z:0,o:1,r:[2,0,3]},{p:3,z:1,s:1},{p:9,z:2,o:0}]})}");g.wait_for_timeout(300);foto(g,'kort med Banditten')
        else:
            for n,d,ro in(('sommer',datetime.datetime(2026,7,8,12),False),('jul',datetime.datetime(2026,12,20,12),False),('halloween',datetime.datetime(2026,10,31,12),False),('reduceret bevægelse',None,True)):
                g=ny(b,s,fejl,dato=d,ro=ro);g.evaluate("()=>{NT.menu();TXT.clear();NT.draw()}");ok(f'{n}: hjemmebanen tegnes med alle skilte',g.evaluate("()=>['QC-HALLEN','BUTIK','ALKYMIST','VÆRKSTED','TOP 10'].every(t=>TXT.has(t))"))
                if ro:
                    ens="()=>{const c=document.getElementById('c');NT.draw();const a=c.toDataURL();for(let i=0;i<200;i++)NT.step(1/120);NT.draw();return a===c.toDataURL()}";g.evaluate("()=>{for(let i=0;i<90;i++)NT.draw()}");ok('hjemmebanen står stille ved reduceret bevægelse',g.evaluate(ens));g.evaluate("()=>{KORT({lv:5});for(let i=0;i<90;i++)NT.draw()}");ok('kortet står stille ved reduceret bevægelse',g.evaluate(ens))
                else:g.clock.run_for(600)
                foto(g,'hjem, '+n) if not ro else None;g.context.close()
        b.close()
    s.shutdown();return slags,r,fejl,bil
def main():
    res=[];ok=lambda n,v,x='':(res.append(bool(v)),print('PASS' if v else 'FAIL',n,x));B=[]
    with ProcessPoolExecutor(3) as e:alt=list(e.map(job,[*(('størrelser',STR[i::4]) for i in range(4)),('klik',0),('indhold',0),('årstider',0)]))
    for slags,r,fejl,bil in alt:
        ok(f'{slags}: ingen fejl på siden',not fejl,fejl[:2]);B+=bil
        for q in r:ok(*q)
    with sync_playwright() as p:
        b=kamptest.browser(p);v=b.new_page(viewport={'width':1500,'height':800});v.set_content('<style>body{margin:6px;font:14px system-ui;columns:3;column-gap:6px}img{width:100%}div{break-inside:avoid}</style>'+''.join(f'<div>{n}<br><img src="data:image/jpeg;base64,{d}"></div>' for n,d in B));v.screenshot(path=str(arena.ROOT/'docs/fase4/hjem-og-kort.png'),full_page=True);b.close()
    print(sum(res),'af',len(res),'PASS');return not all(res)
if __name__=='__main__':sys.exit(main())
