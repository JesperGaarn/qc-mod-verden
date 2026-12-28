"""Tester sproget ved første besøg og alkymistens flasker på Luthers bane. python tools/sprogtest.py"""
import sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent));import kamptest,fase5test,dansk
from alkymitest import server
from playwright.sync_api import sync_playwright
L="""()=>{NULSTIL();const ini=lv=>{const S=BANE(lv,{},0);return S},lu=NT.LV.findIndex(d=>d.kind==='luther'),and=NT.LV.findIndex(d=>d.kind==='tang');
 let S=ini(lu);ok('Luthers bane har kun alkymistens flasker',S.pots.length>1&&S.pots.every(o=>['skjold','skade'].includes(o.k)),S.pots.map(o=>o.k));S=ini(and);ok('andre baner har stadig blå og gul',S.pots.length>1&&S.pots.every(o=>['im','am'].includes(o.k)),S.pots.map(o=>o.k));
 S=BANE(lu);const s=new Set;for(let i=0;i<120*150;i++){S.p.inv=1;S.life=S.max;S.left=99;S.cw=S.tw=99;S.boss.hp=S.boss.max;S.p.x=S.L.A0+60;for(const o of S.pots)s.add(o.k);if(i%1500===0)S.pots=[];NT.step(D)}ok('under kampen falder der også kun de to flasker',s.size===2&&s.has('skjold')&&s.has('skade'),[...s]);
 for(const spx of[undefined,'daily']){const n=(spx||'normal');S=BANE(lu,spx?{spx}:{},0);const lager=JSON.stringify(NT.ALK.n),tag=k=>{S.pots=[{x:S.p.x,y:S.p.y-22,k}];S.p.inv=1;NT.step(D)};tag('skjold');ok(n+': skjoldet er aktivt, og man er ikke immun',S.brew.skjold>14&&!(S.imm>0)&&!S.pots.length);const l=S.life;S.p.inv=0;S.life=l;const z=S.bugs;S.bugs=[{x:S.p.x,y:S.p.y,vy:0,v:0,x0:S.p.x}];S.p.vy=0;NT.step(D);ok(n+': skjoldet tager ét slag',S.life===l&&S.brew.skjold===0,[S.life,l,S.brew.skjold]);S.bugs=[];tag('skade');ok(n+': slagkraft er aktiv uden turbo',S.brew.skade>7&&!(S.amm>0));ok(n+': lageret er urørt',JSON.stringify(NT.ALK.n)===lager);NT.draw();if(spx)ok(n+': de to eliksirknapper vises ikke',document.getElementById('brew').hidden)}
 return R}"""
def main():
    dansk.til=False;s=server();ud=[];U=f'http://127.0.0.1:{s.server_port}/kladde/index.html#test'
    with sync_playwright() as p:
        b=kamptest.browser(p)
        def bes(gemt,navn,lang,w=844,h=390):
            c=b.new_context(viewport={'width':w,'height':h},locale='da-DK');g=c.new_page();g.route('**/tom.html',lambda r:r.fulfill(body='x',content_type='text/html'));g.goto(U.split('kladde')[0]+'tom.html');g.evaluate("q=>{localStorage.clear();for(const k in q)localStorage.setItem(k,q[k])}",gemt)
            g.goto(U);g.wait_for_function('!!window.NT');f=lambda:g.evaluate("[NT.LANG,JSON.parse(localStorage.getItem('qcLang')),document.documentElement.lang]");a=f();ud.append((navn,a==[lang]*3,a));g.reload();g.wait_for_function('!!window.NT');a=f();ud.append((navn+', også efter genindlæsning',a==[lang]*3,a));return g
        g=bes({},'nyt besøg er på engelsk','en');t=g.inner_text('#over');ud.append(('forsiden har ingen danske bogstaver undtagen navne',not any(c in t for c in 'æøåÆØÅ'),t[:200]))
        g.evaluate("()=>{const b=[...document.querySelectorAll('#over button')].find(b=>b.textContent==='Dansk');window.fundet=!!b;NT.menu()}");k=g.locator('#over button',has_text='Dansk')
        if not k.count():g.locator('#over button',has_text='Menu').first.click()
        g.locator('#over button',has_text='Dansk').first.click();g.wait_for_function("window.NT&&NT.LANG==='da'");ud.append(('dansk kan vælges og bliver gemt',g.evaluate("localStorage.getItem('qcLang')")=='"da"',''))
        bes({'qcEpoch':'2','qcShop':'{"bank":7}'},'en gammel spiller uden sprogvalg beholder dansk','da');bes({'qcEpoch':'2','qcLang':'"en"'},'gemt engelsk respekteres','en');bes({'qcLang':'"da"'},'gemt dansk respekteres','da');bes({'qcLang':'{x'},'ødelagt sprogvalg giver engelsk','en')
        dansk.til=True
        g=fase5test.side(b,s);ud+=g.evaluate(L);ud.append(('ingen fejl i siden',not g.fejl,'; '.join(g.fejl)[:200]))
        g=fase5test.side(b,s,tæt=2);g.evaluate("()=>{NULSTIL();window.S0=BANE(NT.LV.findIndex(d=>d.kind==='luther'),{},0);S0.mode='play'}");g.evaluate("()=>{const S=NT.S;S.bugs=[];S.pots=[{x:S.p.x+90,y:-22,k:'skjold'},{x:S.p.x+190,y:-22,k:'skade'}];S.p.inv=9;NT.step(D);S.cd3=0;S.tip=0}");g.wait_for_timeout(900);(kamptest.Path(__file__).resolve().parents[1]/'docs/fase6').mkdir(exist_ok=True);g.screenshot(path=str(Path(__file__).resolve().parents[1]/'docs/fase6/luther-flasker.png'))
        b.close()
    s.shutdown();bad=0
    for n,o,x in ud:bad+=not o;print('PASS' if o else 'FAIL',n,'' if o else x)
    return bad
if __name__=='__main__':sys.exit(bool(main()))
