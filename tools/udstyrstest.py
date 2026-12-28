"""Tester alt udstyr og al pynt på spillerfiguren: rustning, våben, hatte, dragter, ansigter, vinger, auraer, spor, kæledyr og gulveffekter.

python tools/udstyrstest.py [pynt rust andet kamp billede]      gemmer docs/fase4/udstyr-i-spillet.png og docs/fase4/pynt-i-spillet.png
Hver ting prøves for sig i flere stillinger og begge retninger og skal kunne ses. Kræver Playwright og Microsoft Edge eller Chromium.
"""
import base64,sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent));import arena,kamptest,spillertest
from playwright.sync_api import sync_playwright
import dansk
# Hjælpere i siden. TEGN tegner figuren alene på et lærred og giver dens pixels, så to udgaver kan sammenlignes.
KLAR="""()=>{const X=NT.F4X();window.TOM={hat:0,out:0,fac:0,gun:0,wng:0,aur:0,gul:0,pet:0,tra:0,tag:0};window.ME0={g:0,h:0,c:0,s:0,m:0,v:0,x:0};const IT={};for(const s of['hjelm','skul','bryst','ben','stov','vaab','skjo','stav'])IT[s]=0;
 window.CTX=(shop={},AL={},me={},T=1.3,calm=false,luft=0)=>({...X,T,calm,SHOP:{...X.SHOP,...TOM,...shop},ME:{...ME0,...me},AL,WM:AL.stav?'stav':AL.vaab?'melee':'pistol',p:{on:!luft,thr:0,sw:0}});
 const cv=document.createElement('canvas');cv.width=360;cv.height=330;const g=cv.getContext('2d',{willReadFrequently:true});window.CV=cv;
 window.TEGN=(c,q,f=1,qc=1)=>{g.clearRect(0,0,360,330);F4.figur(g,c,180,290,3,f,{qc,wm:c.WM,mv:q.legs[0]==='run'},q);return g.getImageData(0,0,360,330).data.slice()};
 window.FORSKEL=(a,b)=>{let n=0;for(let i=0;i<a.length;i+=4)if(Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2])+Math.abs(a[i+3]-b[i+3])>60)n++;return n};
 window.Q={stå:{legs:['idle',0]},løb:{legs:['run',2]},hop:{legs:['jump_up',0]},fald:{legs:['jump_fall',0]},skud:{legs:['shoot',0],aim:['shoot',0]},løbskud:{legs:['run',4],aim:['shoot',0]},ramt:{legs:['hurt',0]}};
 window.EQ=o=>{const S=NT.SHOP,e=S.eq,a=S.arm,G=S.gear,h=S.ach;S.eq={...o};S.arm=Object.values(o);S.gear=['zci','vest','mod'];S.ach=[...new Set([...S.ach,'ren'])];const AL=NT.F4X().AL;S.eq=e;S.arm=a;S.gear=G;S.ach=h;return AL}}"""
PYNT="""()=>{const r=[];for(const[k,[navn,u,L]]of Object.entries(NT.CAT)){if(['t'].includes(k)||u==='pet'||u==='tra')continue;for(let i=1;i<L.length;i++){const v={};for(const q in Q){if(u==='gul'&&['hop','fald'].includes(q)||u==='gun'&&q==='ramt')continue; /* gulv kun på jorden; hænderne er åbne, når man rammes */for(const f of[1,-1]){const a=TEGN(CTX({},{},{},1.3,false,/hop|fald/.test(q)),Q[q],f),b=TEGN(CTX({[u]:i},{},{},1.3,false,/hop|fald/.test(q)),Q[q],f);v[q+(f>0?'':' spejlet')]=FORSKEL(a,b)}}
  // ro: med »reducér bevægelse« må pynten ikke bevæge sig
  const ro=FORSKEL(TEGN(CTX({[u]:i},{},{},1.3,true),Q.stå),TEGN(CTX({[u]:i},{},{},4.9,true),Q.stå));r.push([navn+' '+i+' '+L[i][0],Math.min(...Object.values(v)),Object.entries(v).sort((a,b)=>a[1]-b[1])[0][0],ro])}}return r}"""
RUST="""()=>{const D={hjelm:['h1','h2','h3','zci'],skul:['s1','s2','s3','mod'],bryst:['b1','b2','b3','vest'],ben:['l1','l2','l3'],stov:['f1','f2','f3'],vaab:['w1','w2','w3','pen'],skjo:['d1','d2','d3'],stav:['t1','t2','t3']},r=[];const P={...Q,slag0:{legs:['slag',0],aim:['slag',0]},slag2:{legs:['slag',2],aim:['slag',2]},løbslag:{legs:['run',1],aim:['slag',1]},stav1:{legs:['stav',1],aim:['stav',1]}};
 for(const s in D)for(const k of D[s]){const AL=EQ({[s]:k});if(!AL[s]){r.push([s+' '+k,-1,'findes ikke i spillet']);continue}let m=1e9,w='';for(const q in P){if(/slag/.test(q)!==false&&s==='stav')continue;if(q==='stav1'&&s!=='stav'||q==='ramt'&&(s==='vaab'||s==='stav'))continue;for(const f of[1,-1])for(const qc of[1,0]){const n=FORSKEL(TEGN(CTX({},{}),P[q],f,qc),TEGN(CTX({},AL),P[q],f,qc));if(n<m){m=n;w=q+(f>0?'':' spejlet')+(qc?'':' NDT')}}}r.push([s+' '+k,m,w])}
 const LK=NT.F4X().LOOK;for(const n in ME0)for(let i=1;i<LK[n].o.length;i++){const me={[n]:i};if(n==='h'&&i===1||n==='c')me.h=n==='h'?i:2;const a=TEGN(CTX({},{},n==='c'?{h:2}:{}),Q.stå),b=TEGN(CTX({},{},me),Q.stå);r.push(['udseende '+n+i,FORSKEL(a,b),'stå'])}return r}"""
ANDET="""()=>{const r={},c=document.createElement('canvas');c.width=c.height=160;const g=c.getContext('2d',{willReadFrequently:true}),tom=()=>g.clearRect(0,0,160,160),n=()=>{const d=g.getImageData(0,0,160,160).data;let k=0;for(let i=3;i<d.length;i+=4)if(d[i]>40)k++;return k};
 r.kæledyr=NT.CAT.p[2].slice(1).map((p,i)=>{const v=[];for(const f of[1,-1])for(const mv of[0,1]){tom();g.save();g.translate(80,140);g.scale(2,2);v.push(F4.kæledyr(g,{T:1.1,calm:false},i+1,0,0,f,mv)?n():0);g.restore()}return[p[0],Math.min(...v)]});
 const tr=Object.values(NT.CAT).find(x=>x[1]==='tra')[2];r.spor=tr.slice(1).map((p,i)=>{const v=[];for(const m of[0,1,2]){tom();g.save();g.scale(3,3);v.push(F4.spor(g,{calm:false},i+1,{x:26,y:30,t:.05,i:m,w:4})?n():0);g.restore()}return[p[0],Math.min(...v)]});
 r.felter=Object.entries(F4.k.frames).flatMap(([a,f])=>f.map((_,i)=>{const F=F4.felter(a+i).F,s=Array(9).fill(0);for(const v of F)s[v]++;return[a+i,s,!!F4.k.gear[a+i]]}));
 // Gemt spil: en gulveffekt skal kunne købes og læses igen, og et gammelt gem uden den må ikke miste noget
 const S=NT.SHOP;r.gulv=[Array.isArray(S.f),S.gul];
 const tid=f=>{const v=[];for(let k=0;k<6;k++){const t=performance.now();for(let i=0;i<150;i++)f();document.getElementById('c').getContext('2d').getImageData(0,0,1,1);if(k)v.push((performance.now()-t)/150)}return v.sort((a,b)=>a-b)[2]};
 ARENA.opt.udstyr='fuldt';STIL('løb','ny','qc');ARENA.opt.udstyr='fuldt';ARENA.start();Object.assign(S,{hat:5,wng:1,aur:4,gul:4,out:5});F4.celler.clear();let t=performance.now();NT.draw();r.farv=performance.now()-t;r.ny=tid(()=>NT.draw());F4.on=false;r.gammel=tid(()=>NT.draw());F4.on=true;return r}"""
VIS="""([L,kol,sk])=>{const W=1500,cw=W/kol,ch=104*sk,c=document.createElement('canvas');c.width=W;c.height=Math.ceil(L.length/kol)*ch;const g=c.getContext('2d');g.fillStyle='#cfe3df';g.fillRect(0,0,W,c.height);L.forEach(([t,shop,eq,me,q,o={}],i)=>{const C=CTX(shop,EQ(eq),me);const x=(i%kol+.5)*cw,y=(Math.floor(i/kol)+1)*ch-13*sk;if(o.pet)F4.kæledyr(g,{T:1,calm:false},o.pet,0,0,1,0);g.save();if(o.kun){g.translate(x,y);g.scale(sk*1.6,sk*1.6);if(o.kun==='pet')F4.kæledyr(g,{T:1,calm:false},o.nr,0,o.nr===3?-14:0,1,0);else[0,1,2].forEach(m=>F4.spor(g,{calm:false},o.nr,{x:-14+m*14,y:-14,t:.02,i:m,w:4}));g.restore()}else{g.restore();F4.figur(g,C,x-3*sk,y,sk,o.f||1,{qc:o.nd?0:1,wm:C.WM,mv:q.legs[0]==='run'},q)}g.fillStyle='#222';g.font='14px system-ui';g.textAlign='center';g.fillText(t,x,y+11*sk)});return c.toDataURL('image/png')}"""
KAMP="""([c,p])=>{const f=NT.fresh,S=NT.SHOP;const t=F4.tegn;F4.tegn=function(o,g,x,...r){return t.call(this,o,g,{...x,SHOP:{...x.SHOP,...p}},...r)};const r=("""+kamptest.RUN+""")(c);F4.tegn=t;return r}"""
def side(b,s,fejl):
    g=b.new_page(viewport={'width':844,'height':390},device_scale_factor=2);g.set_default_timeout(20000);g.on('pageerror',lambda e:fejl.append(str(e)));g.goto(f'http://127.0.0.1:{s.server_port}/kladde/arena?frys=1');arena.klar(g);g.evaluate(spillertest.OPSTIL);g.evaluate(KLAR);return g
def job(slags):
    s=arena.serve();fejl=[]
    with sync_playwright() as p:
        b=kamptest.browser(p);g=side(b,s,fejl)
        if slags=='kamp':
            r=[]
            for u in('1-hånds','stav','fuldt'):
                c={'navn':u,'udstyr':u,'vred':0,'dragt':'qc','tegn':'ny'};q=[]
                for x in({},{'hat':5,'wng':1,'aur':4,'gul':3,'out':5,'fac':2}):g=side(b,s,fejl);q.append(g.evaluate(KAMP,[c,x]));g.close()
                r.append((u,*q))
        elif slags=='billede':
            navne=g.evaluate("()=>Object.fromEntries(Object.values(NT.CAT).map(([n,u,L])=>[u,L.map(x=>x[0])]))");i={'legs':['idle',0]};sl=lambda n:{'legs':['slag',n],'aim':['slag',n]};r=[]
            P=[[navne[u][n],{u:n},{},{},i] for u in('hat','fac','out','wng','aur','gul') for n in range(1,len(navne[u]))]+[[navne['gun'][n],{'gun':n},{},{},{'legs':['shoot',0],'aim':['shoot',0]}] for n in range(len(navne['gun']))]+[[navne[u][n],{},{},{},i,{'kun':u,'nr':n}] for u in('pet','tra') for n in range(1,len(navne[u]))]
            r.append(('pynt',g.evaluate(VIS,[P,10,1.55])));A=[]
            for n,e in(('Almindelig',dict(hjelm='h1',skul='s1',bryst='b1',ben='l1',stov='f1',vaab='w1',skjo='d1')),('Sjælden',dict(hjelm='h2',skul='s2',bryst='b2',ben='l2',stov='f2',vaab='w2',skjo='d2')),('Episk',dict(hjelm='h3',skul='s3',bryst='b3',ben='l3',stov='f3',vaab='w3',skjo='d3')),('Unik',dict(hjelm='zci',skul='mod',bryst='vest',vaab='pen'))):
                A+=[[n+t,{},e,{},q,o] for t,q,o in((': stå',i,{}),(': løb',{'legs':['run',2]},{}),(': hop',{'legs':['jump_up',0]},{}),(': slag 1',sl(0),{}),(': slag 2',sl(1),{}),(': slag 3',sl(2),{}),(': venstre',{'legs':['run',4]},{'f':-1}),(': NDT',i,{'nd':1}))]
            for t in('t1','t2','t3'):A+=[[f'Stav {t[1]}: '+n,{},{'stav':t,'stov':'f'+t[1]},{},q] for n,q in(('stå',i),('kast 1',{'legs':['stav',0],'aim':['stav',0]}),('kast 2',{'legs':['stav',1],'aim':['stav',1]}),('løb og kast',{'legs':['run',3],'aim':['stav',1]}))]
            r.append(('udstyr',g.evaluate(VIS,[A,8,1.9])))
        else:r=g.evaluate({'pynt':PYNT,'rust':RUST,'andet':ANDET}[slags])
        b.close()
    s.shutdown();return slags,r,fejl
def main(dele):
    res=[];ok=lambda n,v,x='':(res.append(bool(v)),print('PASS' if v else 'FAIL',n,x))
    with ProcessPoolExecutor(3) as e:alt=list(e.map(job,dele or ['pynt','rust','andet','kamp','billede']))
    for slags,r,fejl in alt:
        ok(f'{slags}: ingen fejl på siden',not fejl,fejl[:2])
        if slags=='pynt':
            for n,m,hvor,ro in r:ok(f'{n}: ses i alle stillinger, begge veje',m>=12,f'mindst {m} px ({hvor})');ok(f'{n}: står stille ved reduceret bevægelse',ro==0,ro or '')
        elif slags=='rust':
            for n,m,hvor in r:ok(f'{n}: ses',m>=12,f'mindst {m} px ({hvor})')
        elif slags=='kamp':
            for u,a,b in r:ok(f'{u}: kampen er ens med og uden pynt',a==b and a['trin']>500,f"{a['trin']} trin")
        elif slags=='billede':
            for n,d in r:(arena.ROOT/f'docs/fase4/{n}-i-spillet.png').write_bytes(base64.b64decode(d.split(',')[1]))
        else:
            for k in('kæledyr','spor'):
                for n,m in r[k]:ok(f'{k} {n}: ses',m>60,f'mindst {m} px')
            ok('alle stillinger har ankerpunkter',len(r['felter'])==23 and all(f[2] for f in r['felter']),len(r['felter']))
            for i,n,m in((1,'hjelm',900),(2,'vest',400),(3,'støvler',400),(4,'ærmer',300),(5,'hud',1500)):
                v=min(r['felter'],key=lambda f:f[1][i]);ok(f'feltet {n} findes i alle stillinger',v[1][i]>m,f'mindst {v[1][i]} px ({v[0]})')
            ok('gulveffekter findes i gemte data',r['gulv']==[True,0],r['gulv']);ok('tegnetid under 4 ms med alt på',r['ny']<4,f"{r['ny']:.2f} ms, reservefigur {r['gammel']:.2f} ms, første gang {r['farv']:.0f} ms")
    print(sum(res),'af',len(res),'PASS');return not all(res)
if __name__=='__main__':sys.exit(main(sys.argv[1:]))
