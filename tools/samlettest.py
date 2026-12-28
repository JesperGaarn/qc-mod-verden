"""Samlet test: startsiden, hele spillet gennem alle baner med udstyr, eliksirer, kort, kister og Banditten, samt de gemte data bagefter.

python tools/samlettest.py      Bruger samme server og startside som tools/spil.py. Kræver Playwright og Microsoft Edge eller Chromium.
"""
import functools,http.server,json,sys,threading
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent));import arena,kamptest,spil
from playwright.sync_api import sync_playwright
import dansk
TUR="""async niv=>{const r=[],ok=(n,v,x)=>r.push([n,!!v,x===undefined?'':JSON.stringify(x)]),D=1/120,vent=()=>new Promise(f=>setTimeout(f,0)),knap=re=>[...document.querySelectorAll('#bt button')].find(b=>re.test(b.textContent)&&!b.disabled),N=NT.SHOP,A=NT.ALK,arm=Object.keys(NT.AIT),slot={};arm.forEach(k=>(slot[NT.AIT[k][0]]??=[]).push(k));window.QCAMB=0;window.QCHID=niv===4?0:.6;
 NT.menu();knap;document.getElementById('hs_door').click();const kort=[...document.querySelectorAll('.niv .buy')];kort[niv-1].click();ok('niveau '+niv+' starter på kortet',NT.S.mode==='map'&&NT.run.w===niv);
 const n=NT.run.order.length,set=[],alk=Object.keys(NT.ALKO);let mini=0,bandit=0,kister=0,brugt=0,baner=0,sæt=new Set(),mode=new Set(),tegn=0;
 for(let trin=0;trin<90;trin++){
  if(NT.S.mode!=='map'){if(localStorage.getItem('qcRun')==='null')break;const k=knap(/Til kortet|Åbn døren/);if(!k){ok('sejrsskærmen har en vej videre',0,document.getElementById('over').innerText.slice(0,120));break}k.click();await vent();continue}
  for(let i=0;i<160;i++)NT.step(D);NT.draw();
  const å=knap(/^Åbn kisten/),sp=knap(/^Spring over/);if(å||sp){(å||sp).click();kister++;await vent();continue}
  // nyt udstyr, ny pynt og to nye eliksirer før hver bane
  for(const k in NT.CAT){const L=NT.CAT[k][2];N[NT.CAT[k][1]]=(baner*3+k.charCodeAt(0))%L.length}N.eq={};if(baner%4)for(const s in slot)N.eq[s]=slot[s][baner%slot[s].length];NT.saveShop();sæt.add(JSON.stringify([N.eq,N.out,N.hat]));
  A.v=[];NT.alkVælg(alk[baner%5]);NT.alkVælg(alk[(baner+2)%5]);
  const p=knap(/^(Spil bane|Løb fra)/);if(!p){ok('kortet har en vej videre',0,document.getElementById('bt').textContent);break}if(/Løb/.test(p.textContent))bandit++;const før=NT.run.lv;p.click();const S=NT.S,b0=JSON.stringify(A.n);if(S.mode!=='play'){ok('banen starter',0,S.mode);break}baner++;mode.add(S.surf?'surf':S.skate?'skate':S.three?'3d':S.auto?'auto':'bane');
  let i=0;for(;i<120*150&&NT.S===S&&S.mode!=='end';i++){if(S.p){S.p.inv=1;S.imm=1}S.life=S.max-1;S.left=99;S.cw=S.tw=99;NT.keys.r=1;if(i%90===0||Math.random()<.02)NT.jump();
    if(i%240===120&&S.brew)for(const q of[0,1])if(NT.alkBrug(q))brugt++;
    if(!S.boss&&i===360&&S.L&&S.L.A0&&!S.auto&&!S.chase&&S.mode==='play')S.p.x=S.L.A0+60;
    if(S.mini&&i%60===0){S.mini.hp=Math.min(S.mini.hp,.01);S.shots.push({x:S.mini.x,y:S.mini.y-30,v:0,u:0,t:0,m:1});mini++}
    if(S.boss&&S.mode==='play'&&!S.vs&&i>900){S.boss.hp=Math.min(S.boss.hp,.01);S.boss.y=0;S.boss.shield=0;S.shots=[{x:S.boss.x,y:-30,v:0,u:0,t:0,m:1}]}
    NT.step(D);if(i%60===0){NT.draw();tegn++}if(i%1200===0)await vent();if(document.getElementById('over').className&&S.mode==='end')break;if(!Number.isFinite(S.life)||S.p&&!Number.isFinite(S.p.x)){ok('ingen ugyldige tal',0,før);break}}
  NT.keys.r=0;if(i>=120*150){ok('bane '+(før+1)+' bliver færdig',0,[NT.LV[S.lv].kind,S.mode,S.p&&[S.p.x|0,S.p.y|0,S.p.vx|0],S.L&&[S.L.A0,S.L.A1],S.boss&&[S.boss.k,S.boss.st,S.boss.hp,S.boss.x|0,S.boss.shield,S.boss.stun],!!S.vs,S.auto,S.chase,NT.S===S,S.cd3,S.mini,N.eq]);break}if(S.brew&&S.brew.s.filter(x=>x.u).length>2)ok('højst to eliksirer',0);await vent();
  }
 ok('niveau '+niv+': alle '+n+' baner er spillet i træk',baner-bandit===n,{baner,bandit,mini,kister,brugt,sæt:sæt.size,mode:[...mode],tegn,slut:document.getElementById('ot').textContent});ok('niveau '+niv+': eliksirer er brugt undervejs',brugt>=n/2,brugt);ok('niveau '+niv+': kister er mødt på kortet',kister>0,kister);ok('niveau '+niv+': turen er afsluttet og gemt',localStorage.getItem('qcRun')==='null'||localStorage.getItem('qcRun')===null,(localStorage.getItem('qcRun')||'').slice(0,80));return r}"""
def aaben(p,s,fejl,ude,w=844,h=390):
    b=kamptest.browser(p);c=b.new_context(viewport={'width':w,'height':h});g=c.new_page();g.on('pageerror',lambda e:fejl.append(str(e)[:300]));g.on('request',lambda q:None if q.url.startswith((f'http://127.0.0.1:{s.server_port}/','data:','blob:')) else ude.append(q.url[:80]));return b,g
def job(x):
    s=spil.server(0);threading.Thread(target=s.serve_forever,daemon=True).start();fejl=[];ude=[];r=[];ok=lambda n,v,x='':r.append((n,bool(v),str(x)));U=f'http://127.0.0.1:{s.server_port}/'
    with sync_playwright() as p:
        b,g=aaben(p,s,fejl,ude);g.goto(U);g.click('#a');g.wait_for_url('**/index.html',timeout=20000);nyt=g.inner_text('#over')
        for _ in range(4):
            if g.locator('#hs_alk').is_visible():break
            g.locator('#bt button').first.click(timeout=5000);g.wait_for_timeout(300)
        if x:
            g.goto(U+'index.html?t=1#test');g.wait_for_function('window.F4&&F4.klar()&&!!window.NT',polling=100,timeout=20000);r+=[tuple(q) for q in g.evaluate(TUR,x)]
        else:
            ok('»Lås alt op« fører til hjemmebanen',g.locator('#hs_alk').is_visible(),g.evaluate("document.getElementById('ot').textContent"));ok('»Spillet er flyttet« vises ikke i testversionen','flyttet' not in g.inner_text('body'))
            ok('en ny spiller får velkomsten først','Før du går i gang' in nyt)
            q=json.loads(g.evaluate("localStorage.getItem('qcShop')"));ok('alt udstyr og al pynt er låst op',len(q['arm'])>=24 and len(q['f'])==5 and len(q['h'])>=15,[len(q['arm']),len(q['f'])])
            g.goto(U+'index.html?t=1#test');g.wait_for_function('window.F4&&F4.klar()&&!!window.NT',polling=100,timeout=20000)
            k=g.evaluate("()=>{const S=NT.SHOP;S.gul=2;S.hat=3;S.eq={hoved:null};NT.saveShop();NT.ALK.v=['stun','fart'];localStorage.setItem('qcAlk',JSON.stringify(NT.ALK));const c=NT.makeCode(),d=NT.readCode(c);return[c,d&&d.k?1:0,d&&d.s?d.s.length:0]}");ok('gem-koden rummer eliksirer og gulveffekter',k[1]==1 and k[2]==10,k[1:])
            g.reload();g.wait_for_function('!!window.NT');ok('valg huskes efter genindlæsning',g.evaluate("NT.SHOP.gul===2&&NT.SHOP.hat===3&&NT.ALK.v.join()==='stun,fart'"))
            for sprog in('en','da'):
                g.evaluate("l=>localStorage.setItem('qcLang',JSON.stringify(l))",sprog);g.reload();g.wait_for_function('!!window.NT');t=g.evaluate("""()=>{const T=[],P=CanvasRenderingContext2D.prototype,f=P.fillText;P.fillText=function(t,...a){T.push(t);return f.call(this,t,...a)};NT.menu();NT.draw();NT.draw();const ud=[[...T].join('|')];NT.alkymist('bryg');ud.push(document.getElementById('over').innerText);NT.alkymist('med');ud.push(document.getElementById('over').innerText);NT.shop('f');ud.push(document.getElementById('over').innerText);P.fillText=f;return ud.join('|')}""")
                da=('ALKYMIST','VÆRKSTED','Slagkraft','Stålskjold','Elektrisk ring','Bryg','Medbring','Tag op til','sekunder');mg=[d for d in da if d in t.replace('ALCHEMIST','')]
                ok('engelsk: ingen danske tekster i de nye menuer' if sprog=='en' else 'dansk: de nye tekster vises',not mg if sprog=='en' else len(mg)>=7,mg)
            # et gemt spil fra den nuværende udgave skal kunne åbnes i den nye, og omvendt
            # siden gemmer selv, når den lukkes, så de ældre data lægges ind fra startsiden
            g.goto(U);g.evaluate("""()=>{localStorage.clear();localStorage.setItem('qcEpoch','2');localStorage.setItem('ndtName','"Test"');localStorage.setItem('qcShop',JSON.stringify({bank:321,g:[0,2],gun:2,h:[0,3],hat:3,o:[0],out:0,a:[0],fac:0,p:[0,1],pet:1,s:[0],tra:0,t:[0,2],tag:2,w:[0],wng:0,u:[0],aur:0,ach:['boss1'],mat:[4,3,2,1,0,1],gear:['zci'],wear:'zci'}));localStorage.setItem('qcNiv','2');localStorage.setItem('qcRun',JSON.stringify({order:[0,1,2,3,4,5,6,7,8,9,10],lv:4,score:900,st:7,st0:7,rate:[5,4,3,5],w:1,up:{tryk:1,fart:0,sko:0,liv:1}}))}""");g.goto(U+'index.html?t=2#test');g.wait_for_function('!!window.NT')
            ok('et ældre gemt spil bevares',g.evaluate("NT.SHOP.bank>=321&&NT.SHOP.gun===2&&NT.SHOP.hat===3&&NT.SHOP.pet===1&&NT.SHOP.mat.join()==='4,3,2,1,0,1'&&NT.SHOP.gul===0"),g.evaluate("[NT.SHOP.bank,NT.SHOP.gun,NT.SHOP.mat]"));N0=g.evaluate("/Alkymisten/.test(document.getElementById('over').innerText)");g.evaluate("()=>{NT.menu();document.getElementById('hs_door').click();for(let i=0;i<200;i++)NT.step(1/120);NT.draw()}");ok('en tidligere spiller får nyhederne at se',N0);ok('et ældre spil fortsætter på den rigtige bane',g.evaluate("NT.run.lv===4&&NT.run.order.length>=11&&NT.S.mode==='map'"),g.evaluate("[NT.run.lv,NT.S.mode]"))
        b.close()
        if not x:
            # den nuværende udgivne side med gemte data fra testversionen
            s2=arena.Server(('127.0.0.1',0),functools.partial(type('Q',(http.server.SimpleHTTPRequestHandler,),{'log_message':lambda *a:None}),directory=str(arena.ROOT)));threading.Thread(target=s2.serve_forever,daemon=True).start();f2=[];b,g=aaben(p,s2,f2,[]);V=f'http://127.0.0.1:{s2.server_port}/'
            g.goto(V+'kladde/index.html#test');g.wait_for_function('!!window.NT');g.evaluate("()=>{const S=NT.SHOP;S.bank=77;S.f=[0,1,2];S.gul=2;S.g=[0,1,2];S.gun=2;localStorage.setItem('qcShop',JSON.stringify(S));localStorage.setItem('qcAlk',JSON.stringify({n:{stun:4},v:['stun']}))}");g.goto(V+'index.html#test');g.wait_for_function('!!window.NT');ok('den udgivne side kan læse data fra den nye',g.evaluate("NT.SHOP.bank===77&&NT.SHOP.gun===2") and not f2,f2);g.evaluate("localStorage.setItem('qcShop',JSON.stringify(NT.SHOP))");g.goto(V+'kladde/index.html#test');g.wait_for_function('!!window.NT');ok('eliksirer overlever et besøg på den udgivne side',g.evaluate("NT.ALK.n.stun===4"));b.close();s2.shutdown()
    s.shutdown();navn=f'niveau {x}' if x else 'start og gemte data';ok(f'{navn}: ingen fejl på siden',not fejl,fejl[:3]);ok(f'{navn}: intet sendes ud af computeren',not ude,ude[:3]);return r
def sikker(x):
    try:return job(x)
    except Exception as e:return[(f'del {x} stoppede',False,str(e)[:500].replace('\n',' '))]
def main():
    res=[]
    with ProcessPoolExecutor(3) as e:
        for r in e.map(sikker,[0,1,3,4]):
            for n,v,x in r:res.append(v);print('PASS' if v else 'FAIL',n,x[:600])
    print(sum(res),'af',len(res),'PASS');return not all(res)
if __name__=='__main__':sys.exit(main())
