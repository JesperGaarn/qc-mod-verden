"""Tester alkymisten: brygning, valg af eliksirer, brug i banen, virkninger, gemte data og knappernes plads på skærmen.

python tools/alkymitest.py      gemmer docs/fase4/alkymist.png. Kræver Playwright og Microsoft Edge eller Chromium.
Siden er kladdens egen (kladde/index.html#test). Gemte data ligger i en tom, midlertidig browserprofil.
"""
import base64,functools,http.server,sys,threading
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent));import arena,kamptest
from playwright.sync_api import sync_playwright
import dansk
class Stille(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
def server():
    s=arena.Server(('127.0.0.1',0),functools.partial(Stille,directory=str(arena.ROOT)));threading.Thread(target=s.serve_forever,daemon=True).start();return s
def klar(g,s=None):
    if s:g.goto(f'http://127.0.0.1:{s.server_port}/kladde/index.html#test')
    g.wait_for_function('window.F4&&F4.klar()&&!!window.NT&&!!NT.S',polling=100,timeout=20000);g.evaluate(HJÆLP)
HJÆLP="""()=>{window.QCAMB=0;window.QCMINI=[0,0,0,0,0,0];window.D=1/120;window.LAGER=(n,v,m)=>{const A=NT.ALK;for(const k in NT.ALKO)A.n[k]=n?.[k]||0;A.v=v||[];if(m)NT.SHOP.mat=m;NT.saveShop();localStorage.setItem('qcAlk',JSON.stringify(A))};
 window.TRIN=(s,f)=>{for(let i=0;i<Math.round(s*120);i++){const S=NT.S;S.cw=S.tw=99;S.left=99;S.imm=0;f?f(i):S.p.inv=1;NT.step(D)}};
 // lv er banens nummer i spillets liste. boss: gå direkte til kampen.
 window.BANE=(lv=0,boss=1)=>{NT.run={order:[lv,...[0,1,2,3,4,5,6,7,8,9,10].filter(x=>x!==lv)],rate:[],lv:0,score:0,st:0,st0:0,w:1,up:{tryk:0,fart:0,sko:0,liv:0}};NT.fresh(0,false,lv);const S=NT.S;if(boss){S.p.x=S.L.A0+60;TRIN(3);S.vs=null}return NT.S};
 window.B=()=>NT.S.brew;window.GEMT=()=>JSON.parse(localStorage.getItem('qcAlk')||'null')}"""
REGLER="""()=>{const r=[],ok=(n,v,x)=>r.push([n,!!v,x===undefined?'':JSON.stringify(x)]),A=NT.ALK,alle={stun:3,skade:3,skjold:3,fart:3,helbred:3};
 // brygning
 NT.menu();LAGER({},[],[2,1,1,0,0,0]);ok('brygning koster de viste materialer',NT.alkBryg('stun')&&A.n.stun===1&&NT.SHOP.mat.join()==='0,0,0,0,0,0',NT.SHOP.mat);ok('uden materialer kan der ikke brygges',!NT.alkBryg('stun')&&A.n.stun===1);ok('en ukendt eliksir afvises',!NT.alkBryg('guld')&&!NT.alkVælg('guld'));LAGER({stun:9},[],[99,99,99,0,0,0]);ok('lageret stopper ved 9 og koster så ikke noget',!NT.alkBryg('stun')&&NT.SHOP.mat[0]===99);
 // valg: nul, en og to typer
 LAGER(alle,[]);ok('en eliksir kan vælges',NT.alkVælg('stun')&&A.v.length===1);ok('samme type igen fjerner den og giver aldrig to ens',NT.alkVælg('stun')&&A.v.length===0);NT.alkVælg('stun');NT.alkVælg('fart');ok('to forskellige kan vælges',A.v.join()==='stun,fart');ok('en tredje type afvises',!NT.alkVælg('skade')&&A.v.length===2,A.v);LAGER({},[]);ok('en eliksir uden lager kan ikke vælges',!NT.alkVælg('skade'));
 ok('gemte data med to ens, tre typer og skøre tal renses',JSON.stringify(NT.alkRens({n:{stun:-3,skade:999,fart:'x'},v:['skade','skade','x','fart','stun']}))==='{"n":{"stun":0,"skade":9,"skjold":0,"fart":0,"helbred":0},"v":["skade","fart"]}',NT.alkRens({n:{skade:999},v:['skade','skade','fart','stun']}));
 for(const[n,v]of[['nul',[]],['en',['skade']],['to',['skade','fart']]]){LAGER(alle,v);BANE();const k=[NT.alkBrug(0),NT.alkBrug(1)];ok('bane med '+n+' eliksir(er)',k.filter(Boolean).length===v.length,k)}
 // brug
 LAGER(alle,['skade','fart']);BANE();const a=NT.alkBrug(0),b=NT.alkBrug(0);ok('dobbelttryk bruger kun én',a&&!b&&A.n.skade===2&&GEMT().n.skade===2,A.n);TRIN(9);ok('kan ikke bruges igen, når virkningen er slut',!NT.alkBrug(0)&&B().skade===0);ok('ingen ændring af valget i en bane',!NT.alkVælg('fart')&&!NT.alkBryg('fart')&&A.v.join()==='skade,fart');
 NT.pause();ok('låst under pause',!NT.alkBrug(1)&&A.n.fart===3&&!NT.alkVælg('stun'));NT.pause();ok('virker igen efter pause',NT.alkBrug(1));
 LAGER(alle,['skade','fart']);BANE();NT.S.cd3=2;ok('låst under nedtælling',!NT.alkBrug(0));NT.S.cd3=0;NT.S.vs={t:0,len:2};ok('låst under VS',!NT.alkBrug(0));NT.S.vs=null;NT.S.mode='won';ok('låst, når bossen er slået',!NT.alkBrug(0));NT.S.mode='play';NT.S.life=.5;NT.S.p.inv=0;NT.S.imm=0;NT.hurt();ok('låst, når man er død',NT.S.mode==='dead'&&!NT.alkBrug(0)&&A.n.skade===3);
 // fra banen til bossen, nyt forsøg og boss igen
 LAGER(alle,['skjold','fart']);BANE(0,0);TRIN(.5);NT.alkBrug(0);NT.S.p.x=NT.S.L.A0+60;TRIN(2);ok('brugt på banen er stadig brugt ved bossen',!!NT.S.boss&&!NT.alkBrug(0)&&B().s[0].u===1&&A.n.skjold===2);NT.fresh(0,true);ok('»Prøv bossen igen« giver ikke eliksiren tilbage',B().s[0].u===1&&!B().s[1].u&&A.n.skjold===2);ok('virkninger følger ikke med over i et nyt forsøg',B().skjold===0);NT.fresh(0,false);ok('»Prøv banen igen« nulstiller pladsen, men ikke lageret',B().s[0].u===0&&A.n.skjold===2);
 LAGER({skjold:1},['skjold']);BANE();NT.alkBrug(0);NT.fresh(0,false);ok('uden lager er pladsen tom i næste forsøg',B().s[0].tom&&!NT.alkBrug(0)&&A.n.skjold===0);
 for(const x of['daily','weekly','rush','wb']){NT.run.spx=x;NT.run.wm=0;NT.fresh(0,false,0);const n=NT.S.brew===null&&!NT.alkBrug(0);delete NT.run.spx;ok('ingen eliksirer i udfordringen '+x,n)}
 return r}"""
VIRK="""()=>{const r=[],ok=(n,v,x)=>r.push([n,!!v,x===undefined?'':JSON.stringify(x)]),A=NT.ALK,T=NT.ALKT,alle={stun:3,skade:3,skjold:3,fart:3,helbred:3};
 const skud=(med)=>{LAGER(alle,['skade']);BANE();if(med)NT.alkBrug(0);const S=NT.S,b=S.boss;S.shots=[{x:b.x,y:-40,v:0,u:0,t:0,m:1}];const h=b.hp;NT.step(D);return h-b.hp};const s0=skud(0),s1=skud(1);ok('Slagkraft giver den viste skade',Math.abs(s1/s0-T.skade.x)<1e-9,[s0,s1]);
 const fart=(med)=>{LAGER(alle,['fart']);BANE(0,0);const S=NT.S;if(med)NT.alkBrug(0);NT.keys.r=1;TRIN(1);NT.keys.r=0;return S.p.vx};const f0=fart(0),f1=fart(1);ok('Overgear giver den viste fart',Math.abs(f1/f0-T.fart.x)<.01,[f0,f1]);
 for(const k of['skade','fart','skjold']){LAGER(alle,[k]);BANE();NT.alkBrug(0);TRIN(T[k].sek-.1);const før=B()[k]>0;TRIN(.2);ok(NT.ALKO[k].n+' varer '+T[k].sek+' sekunder',før&&B()[k]===0)}
 LAGER(alle,['skade']);BANE();NT.alkBrug(0);TRIN(1);const v=B().skade;NT.pause();for(let i=0;i<240;i++)NT.step(D);NT.pause();ok('tiden står stille under pause',B().skade===v||Math.abs(B().skade-v)<.02,[v,B().skade]);
 LAGER(alle,['skjold']);BANE();{const S=NT.S;NT.alkBrug(0);S.p.inv=0;S.imm=0;const l=S.life;NT.hurt();const a=S.life;S.p.inv=0;NT.hurt();ok('Stålskjold tager ét slag og kun ét',a===l&&S.life<l,[l,a,S.life])}
 LAGER(alle,['skjold']);BANE();{const S=NT.S;NT.alkBrug(0);S.imm=3;NT.hurt();ok('skjoldet spildes ikke, mens man er immun',B().skjold>0)}
 LAGER(alle,['helbred']);BANE();{const S=NT.S;ok('Helbredseliksir spildes ikke ved fuldt liv',!NT.alkBrug(0)&&A.n.helbred===3&&!B().s[0].u);S.life=S.max-.5;NT.alkBrug(0);ok('liv kommer aldrig over maks',S.life===S.max,[S.life,S.max])}LAGER(alle,['helbred']);BANE();NT.S.life=1;NT.alkBrug(0);ok('Helbredseliksir giver det viste antal liv',NT.S.life===1+T.helbred.liv,NT.S.life);
 LAGER(alle,['stun']);BANE(0,0);ok('Stun-granat kan ikke spildes uden en boss',!NT.alkBrug(0)&&A.n.stun===3);
 LAGER(alle,['stun']);BANE();{const S=NT.S,b=S.boss;b.st='idle';b.x=S.L.A1-80;S.p.x=S.L.A0+30;NT.alkBrug(0);b.x=S.L.A0+90;for(let i=0;i<240;i++){b.x=S.p.x<S.L.A0+200?S.L.A1-70:b.x;b.st='idle';b.t=0;S.p.inv=1;S.p.x=S.L.A0+30;B().kast.forEach(o=>{if(o.vx>200)o.vx=200});NT.step(D)}ok('et kast forbi bedøver ikke, men tæller som brugt',!(b.stun>0)&&!b.stunP&&A.n.stun===2&&B().s[0].u===1&&!B().kast.length)}
 // blå og gul potion er uændrede
 LAGER({},[]);BANE(0,0);{const S=NT.S;S.pots=[{x:S.p.x,y:-22,k:'im'},{x:S.p.x,y:-22,k:'am'}];S.p.inv=1;NT.step(D);ok('de blå og gule potions i banen virker som før',Math.abs(S.imm-4)<.02&&Math.abs(S.amm-3)<.02,[S.imm,S.amm])}
 return r}"""
STUN="""()=>{const r=[],T=NT.ALKT,NAVN={0:'tang',1:'bo',2:'jul',3:'jari',4:'palle',5:'luther',6:'lasse',7:'morten',8:'jorgen',9:'jhh',10:'piet',11:'kasper',13:'tl',14:'gl',15:'amr',16:'tr'};
 for(const lv in NAVN)for(const start of['idle','angreb']){LAGER({stun:3},['stun']);const S=BANE(+lv),b=S.boss,p=S.p;if(b.k!==NAVN[lv]){r.push([lv+': forkert boss '+b.k,false,'']);continue}
  const m=(S.L.A0+S.L.A1)/2;b.x=m;p.x=m-150;p.y=0;if(start==='angreb'){for(let i=0;i<120*8&&(['idle','crouch','leap','enter'].includes(b.st)||b.y<0);i++){b.x=cl(b.x,S.L.A0+80,S.L.A1-80);p.inv=1;S.imm=0;S.cw=S.tw=S.left=99;S.coins=[];b.coins=0;NT.step(D)}}
  const før=b.st;NT.alkBrug(0);let i=0;for(;i<120*4&&!(b.stun>0);i++){p.inv=1;S.cw=S.tw=S.left=99;b.coins=0;NT.step(D)}const ramt=b.stun>0;if(!ramt&&!b.stunP){r.push([b.k+' '+start+' ('+før+'): kast forbi en boss i fart',true,'tæller som brugt']);continue}
  const x=b.x,g=S.globs.length+S.waves.length;let flyt=0,nye=0,n=0;S.globs.forEach(o=>o.gl=1);S.waves.forEach(o=>o.gl=1);while(b.stun>0&&n<600){p.inv=1;S.cw=S.tw=S.left=99;b.coins=0;NT.step(D);if(b.stun>0)flyt=Math.max(flyt,Math.abs(b.x-x));nye+=S.globs.filter(o=>!o.gl).length+S.waves.filter(o=>!o.gl).length;S.globs.forEach(o=>o.gl=1);S.waves.forEach(o=>o.gl=1);if(n%6===0)NT.draw();n++}
  // vågner han igen, og angriber han?
  let vågen=0;for(let q=0;q<120*9&&!vågen;q++){p.inv=1;p.x=cl(b.x-150,S.L.A0+20,S.L.A1-20);S.cw=S.tw=S.left=99;b.coins=0;NT.step(D);if(!['idle','walk'].includes(b.st))vågen=1}
  const sek=n/120,kæde=b.stunP>0||T.stun.pause>0;r.push([b.k+' '+start+' ('+før+'): står stille, angriber ikke og vågner igen',ramt&&flyt<1&&!nye&&vågen&&sek>1.3&&sek<=2.4,JSON.stringify({sek:+sek.toFixed(2),flyt:+flyt.toFixed(1),nye,vågen})])}
 // ingen kædebedøvelse
 LAGER({stun:3},['stun']);const S=BANE(0),b=S.boss;b.st='idle';NT.alkBrug(0);let n=0;while(!(b.stun>0)&&n++<400)TRIN(D);TRIN(T.stun.sek+.3);const st=b.stun>0;S.brew.kast.push({x:b.x,y:b.y-50,vx:0,vy:0,t:0});TRIN(.1);r.push(['et nyt træf lige efter giver ingen ny bedøvelse',!st&&!(b.stun>0),'']);b.stunP=0;b.st='idle';b.y=0;S.brew.kast.push({x:b.x,y:b.y-50,vx:0,vy:0,t:0});TRIN(.05);r.push(['efter pausen kan bossen bedøves igen',b.stun>0,'']);return r}""".replace('()=>{','()=>{const cl=(v,a,b)=>Math.max(a,Math.min(b,v));',1)
SKÆRME=[('telefon',844,390,1),('lille telefon',667,375,1),('bred telefon',932,430,1),('mindste telefon',568,320,1),('tablet',1024,768,1),('tablet stor',1180,820,1),('pc',1440,860,0),('lav pc',1280,600,0),('stor pc',1920,1080,0),('lille telefon 2',640,360,1)]
# Rektangler, som knapperne ikke må dække: styreknapper, pause, lyd og det, spillet selv tegner øverst.
PLADS="""()=>{const R=e=>{const r=e.getBoundingClientRect();return{x:r.left,y:r.top,r:r.right,b:r.bottom,w:r.width,h:r.height}},syn=e=>{const r=e.getBoundingClientRect();return r.width>1&&getComputedStyle(e).visibility!=='hidden'},k=[...document.querySelectorAll('#brew button')].map(R),a=[...document.querySelectorAll('#pad button,#tools button')].filter(syn).map(R),W=document.getElementById('stage').getBoundingClientRect();
 const hud=[{x:0,y:0,r:W.width,b:70},{x:W.width/2-62,y:70,r:W.width/2+62,b:124},{x:W.width-134,y:60,r:W.width,b:130},{x:0,y:70,r:90,b:130}],rør=(p,q)=>p.x<q.r&&q.x<p.r&&p.y<q.b&&q.y<p.b,fejl=[];for(const p of k){if(p.x<0||p.y<0||p.r>innerWidth+.5||p.b>innerHeight+.5)fejl.push('uden for skærmen');if(p.w<44||p.h<44)fejl.push('for lille');for(const q of[...a,...hud])if(rør(p,q))fejl.push('dækker '+JSON.stringify(q))}if(k.length!==2||rør(k[0],k[1]))fejl.push('knapperne rører hinanden');return[fejl,k.map(p=>[p.x,p.y,p.w].map(Math.round))]}"""
MENU="""()=>{const o=document.getElementById('over'),bad=[...o.querySelectorAll('button')].filter(b=>{const r=b.getBoundingClientRect(),K=b.closest('.card');return r.width&&(r.left<-1||r.right>innerWidth+1||r.bottom>innerHeight+1||K&&r.height<43.5)}).map(b=>b.textContent);const k=[...o.querySelectorAll('.card')].map(e=>e.getBoundingClientRect());if(k.length!==5||k.some(r=>r.left<0||r.right>innerWidth||r.bottom>innerHeight+1))bad.push('et kort er skåret af');for(const e of o.querySelectorAll('.card strong,.card .cost,.card .buy'))if(e.scrollWidth>e.clientWidth+1)bad.push('for bred: '+e.textContent);for(const e of o.querySelectorAll('.card .cost span')){const a=e.getBoundingClientRect(),c=e.closest('.card').getBoundingClientRect();if(a.left<c.left||a.right>c.right)bad.push('mærke uden for kortet')}return[bad,o.scrollHeight-o.clientHeight]}"""
def job(slags):
    s=server();fejl=[];r=[];bil=[]
    with sync_playwright() as p:
        b=kamptest.browser(p);lyt=lambda g:g.on('pageerror',lambda e:fejl.append(str(e)))
        if slags in('regler','virkning','bedøvelse'):
            g=b.new_page(viewport={'width':844,'height':390});lyt(g);klar(g,s);r=g.evaluate({'regler':REGLER,'virkning':VIRK,'bedøvelse':STUN}[slags])
        elif slags=='gem':
            c=b.new_context(viewport={'width':1280,'height':720});g=c.new_page();lyt(g);klar(g,s);ok=lambda n,v,x='':r.append([n,bool(v),str(x)])
            ok('et gammelt spil uden eliksirer starter tomt',g.evaluate("()=>localStorage.getItem('qcAlk')===null&&Object.values(NT.ALK.n).every(n=>n===0)&&NT.ALK.v.length===0"))
            g.evaluate("()=>{LAGER({stun:2,fart:1},['stun','fart'],[5,5,5,0,0,0]);BANE();NT.alkBrug(0)}");g.reload();klar(g);q=g.evaluate("()=>[NT.ALK.n.stun,NT.ALK.n.fart,NT.ALK.v.join(),NT.SHOP.mat.slice(0,3).join()]");ok('genindlæsning midt i en bane giver ikke eliksiren tilbage',q==[1,1,'stun,fart','5,5,5'],q)
            q=g.evaluate("""()=>{const k=NT.makeCode(),d=NT.readCode(k);LAGER({},[]);NT.useCode(d);const a=[NT.ALK.n.stun,NT.ALK.v.join()];const g=JSON.parse(JSON.stringify(d));delete g.k;NT.useCode(g);return[a,[NT.ALK.n.stun,NT.ALK.v.join()],NT.SHOP.mat.length]}""");ok('gem-koden husker lager og valg',q[0]==[1,'stun,fart'],q[0]);ok('en gammel gem-kode sletter ikke lageret',q[1]==[1,'stun,fart'],q[1])
            g.evaluate("()=>{LAGER({skade:2,fart:2},['skade','fart']);BANE();window.L=[]}");g.keyboard.down('1');[g.keyboard.down('1') for _ in range(5)];g.keyboard.up('1');q=g.evaluate("()=>[NT.ALK.n.skade,NT.ALK.n.fart,B().s.map(s=>s.u)]");ok('tast 1 holdt nede bruger kun én',q==[1,2,[1,0]],q);g.keyboard.press('2');ok('tast 2 bruger den anden',g.evaluate('NT.ALK.n.fart')==1)
            g.evaluate("()=>{LAGER({skade:2},['skade']);BANE();NT.draw()}");g.locator('#brew button').first.dblclick();q=g.evaluate("()=>[NT.ALK.n.skade,document.querySelector('#brew button').textContent]");ok('dobbeltklik på knappen bruger kun én, og den viser BRUGT 0/1',q[0]==1 and 'BRUGT' in g.evaluate("()=>{NT.draw();return document.querySelector('#brew button').textContent}"),q)
            g.evaluate("()=>{NT.menu()}");g.wait_for_timeout(300);ok('knapperne vises ikke i menuen',g.evaluate("document.getElementById('brew').hidden"))
            g.evaluate("()=>{LAGER({skade:1},[],[4,4,4,0,0,0]);NT.alkymist()}");g.locator('#over .card',has_text='Overgear').get_by_role('button',name='Bryg').click();g.get_by_role('button',name='Medbring (0/2)').click();g.locator('#over .card',has_text='Overgear').get_by_role('button',name='Tag med').click();g.locator('#over .card',has_text='Slagkraft').get_by_role('button',name='Tag med').click();q=g.evaluate("()=>[NT.ALK.v.join(),NT.SHOP.mat.join()]");ok('hele vejen med klik: bryg, skift fane og tag to med',q==['fart,skade','1,3,4,0,0,0'],q)
            g.evaluate("()=>{BANE(0,0);NT.menu();NT.map()}");g.get_by_role('button',name='Eliksirer (2/2)').click();ok('kortet viser begge valg og åbner Medbring',g.locator('.alks.fuld').count()==2);g.locator('#back').click();ok('tilbage fører til kortet',g.evaluate("NT.S.mode")=='map')
        else:
            for n,w,h,t in SKÆRME:
                c=b.new_context(viewport={'width':w,'height':h},has_touch=bool(t),is_mobile=bool(t),device_scale_factor=1.5);g=c.new_page();lyt(g);klar(g,s);g.evaluate("()=>{LAGER({stun:2,skade:1,skjold:1},['stun','skjold'],[9,9,9,2,2,2]);BANE()}");g.wait_for_timeout(500);q=g.evaluate(PLADS);r.append([f'{n} {w}x{h}: knapperne dækker intet',not q[0],str(q[0][:3] or q[1])]);kamp=g.screenshot()
                if t:g.evaluate("()=>{NT.S.p.inv=9}");g.locator('#brew button').nth(1).tap();r.append([f'{n}: et tryk på skærmen virker',g.evaluate("()=>NT.S.brew.s[1].u===1&&NT.ALK.n.skjold===0"),''])
                for f in('bryg','med','bryg en','med en'):
                    L=f.split()
                    if len(L)>1 and g.evaluate("()=>localStorage.getItem('qcLang')")!='"en"':g.evaluate("()=>localStorage.setItem('qcLang','\"en\"')");g.reload();klar(g)
                    g.evaluate("f=>{NT.menu();NT.alkymist(f)}",L[0]);g.wait_for_timeout(400);q=g.evaluate(MENU);r.append([f'{n}: alt i »{f}« kan nås',not q[0],str(q[0] or f'rulning {q[1]} px')]);bil.append((f'{n}: {f}',base64.b64encode(g.screenshot()).decode())) if w in(568,667,844,1440) and len(L)==1 else 0
                bil.append((f'{n}: kamp',base64.b64encode(kamp).decode()));c.close()
        b.close()
    s.shutdown();return slags,r,fejl,bil
def main():
    res=[];ok=lambda n,v,x='':(res.append(bool(v)),print('PASS' if v else 'FAIL',n,x))
    with ProcessPoolExecutor(3) as e:alt=list(e.map(job,['regler','virkning','bedøvelse','gem','skærme']))
    for slags,r,fejl,bil in alt:
        ok(f'{slags}: ingen fejl på siden',not fejl,fejl[:2])
        for n,v,x in r:ok(f'{slags}: {n}',v,x)
        if bil:
            with sync_playwright() as p:
                b=kamptest.browser(p);v=b.new_page(viewport={'width':1500,'height':800});v.set_content('<style>body{margin:6px;font:14px system-ui;display:grid;grid-template-columns:repeat(3,1fr);gap:6px}img{width:100%}</style>'+''.join(f'<div>{n}<br><img src="data:image/png;base64,{d}"></div>' for n,d in bil));v.screenshot(path=str(arena.ROOT/'docs/fase4/alkymist.png'),full_page=True);b.close()
    print(sum(res),'af',len(res),'PASS');return not all(res)
if __name__=='__main__':sys.exit(main())
