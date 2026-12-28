"""Tester Del-knappen i den byggede kladde.

python tools/deltest.py          alle kontroller, billeder i docs/del/
python tools/deltest.py --vis    isoleret testversion i browseren: kun Del-knappen og valg af telefonens svar. Ctrl+C stopper

Siden vises kun på 127.0.0.1, gemte data ligger i hukommelsen, og intet bliver delt: telefonens delingsmenu er erstattet af en efterligning.
"""
import functools,http.server,sys,threading,webbrowser
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1];LINK='https://jespergaarn.github.io/qc-mod-verden/'
# Kører før spillets kode. "svar" bestemmer, hvad enheden svarer.
FØR="""(()=>{const Q=new URLSearchParams(location.search),D=window.DEL={svar:Q.get('svar')||'del',delt:[],kopi:[],aktiv:[],gammel:Q.get('gammel')!=='0'},m=new Map(Q.get('sprog')==='en'?[['qcLang','"en"']]:[['qcLang','"da"']]),def=(o,k,v)=>Object.defineProperty(o,k,{configurable:true,get:v});
 def(window,'localStorage',()=>({getItem:k=>m.has(k)?m.get(k):null,setItem:(k,v)=>{m.set(k,String(v))},removeItem:k=>{m.delete(k)},clear:()=>m.clear(),key:i=>[...m.keys()][i]??null,get length(){return m.size}}));
 const fejl=n=>Promise.reject(new DOMException('test',n));
 def(navigator,'share',()=>D.svar.startsWith('kopi')?undefined:d=>{D.aktiv.push(navigator.userActivation?navigator.userActivation.isActive:null);D.delt.push(d);if(D.svar==='kaster')throw new TypeError('test');return D.svar==='annuller'?fejl('AbortError'):D.svar==='afvist'||D.svar==='altafvist'?fejl('NotAllowedError'):Promise.resolve()});
 def(navigator,'clipboard',()=>D.svar==='kopi-mangler'?undefined:{writeText:t=>D.svar==='kopi-nej'||D.svar==='altafvist'?fejl('NotAllowedError'):(D.kopi.push(t),Promise.resolve())});
 const ex=document.execCommand.bind(document);document.execCommand=c=>{if(c!=='copy')return ex(c);if(!D.gammel)return false;D.kopi.push(String(document.activeElement.value||'').slice(document.activeElement.selectionStart,document.activeElement.selectionEnd));return true};
 history.replaceState(null,'',location.pathname+location.search+'#test')})();"""
KUN="""<script>addEventListener("load",()=>setTimeout(()=>{for(let i=0;i<4&&!DEL.frem&&!NT.S.home;i++){const b=[...document.querySelectorAll("#bt button")].at(-1);b?b.click():NT.menu()}},100))</script><style>#hs,#fs,#over.homeui{display:none!important}#stage canvas{opacity:.25}#delvalg{position:fixed;left:10px;bottom:10px;z-index:30;background:#14101fe6;color:#fff;padding:8px;border-radius:10px;font:14px system-ui}#delvalg select{font:14px system-ui;min-height:36px}</style>
<div id="delvalg">Test af Del-knappen. Enheden svarer: <select onchange="DEL.svar=this.value"><option value="del">delingsmenu virker</option><option value="annuller">spilleren lukker menuen</option><option value="afvist">deling afvist, kopiering virker</option><option value="kopi">ingen delingsmenu, kopiering virker</option><option value="altafvist">alt afvist</option></select><div id="dellog"></div></div>
<script>setInterval(()=>{dellog.textContent='Delt: '+JSON.stringify(DEL.delt.at(-1)||null)+' · Kopieret: '+(DEL.kopi.at(-1)||'-')},300)</script>"""
# Uden for spillets rigtige adresse vises først "Spillet er flyttet!" og måske "Nyt i spillet!"
FREM="()=>{DEL.frem=1;for(let i=0;i<4&&!NT.S.home;i++){const b=[...document.querySelectorAll('#bt button')].at(-1);b?b.click():NT.menu()}}"
def side(kun):
    s=(ROOT/'kladde/index.html').read_text(encoding='utf-8');i=s.index('<script>');s=s[:i]+'<script>'+FØR+'</script>'+s[i:];b=s.rindex('</body>');return s[:b]+(KUN if kun else '')+s[b:]
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
    def do_GET(self):
        p=self.path.split('?')[0]
        if p in('/kladde/del','/kladde/hel'):
            d=side(p.endswith('del')).encode();self.send_response(200);self.send_header('Content-Type','text/html; charset=utf-8');self.send_header('Content-Length',str(len(d)));self.send_header('Content-Security-Policy',"default-src 'self' 'unsafe-inline' 'unsafe-eval' data: blob:");self.end_headers();self.wfile.write(d);return
        if not p.startswith('/kladde/'):return self.send_error(404)
        super().do_GET()
class Srv(http.server.ThreadingHTTPServer):
    def handle_error(self,*a):
        if not isinstance(sys.exc_info()[1],ConnectionError):super().handle_error(*a)
def serve():
    s=Srv(('127.0.0.1',0),functools.partial(H,directory=str(ROOT)));threading.Thread(target=s.serve_forever,daemon=True).start();return s
STR=[('telefon',844,390,True),('lille-telefon',667,375,True),('pc',1440,860,False)]
def test(str_):
    from playwright.sync_api import sync_playwright
    s=serve();u=f'http://127.0.0.1:{s.server_port}/kladde/';res=[];ud=ROOT/'docs/del';ud.mkdir(parents=True,exist_ok=True)
    ok=lambda n,v,x='':res.append(('PASS' if v else 'FAIL',n,'' if v else str(x)))
    with sync_playwright() as p:
        try:b=p.chromium.launch(channel='msedge')
        except Exception:b=p.chromium.launch()
        for navn,w,h,touch in[str_]:
            c=b.new_context(viewport={'width':w,'height':h},has_touch=touch,is_mobile=touch,device_scale_factor=2 if touch else 1);fejl=[]
            c.set_default_timeout(6000)
            def ny(q,kun=True):
                g=c.new_page();g.on('pageerror',lambda e:fejl.append(str(e)));g.goto(u+('del' if kun else 'hel')+'?'+q);g.wait_for_function('window.NT&&!!NT.S',timeout=8000);g.evaluate(FREM);g.wait_for_function('NT.S.home&&!document.getElementById("del").hidden',timeout=4000);return g
            klik=lambda g:(g.tap if touch else g.click)('#del')
            toast=lambda g:g.evaluate("()=>{const e=document.getElementById('toast');return e.hidden?'':e.textContent}")
            stil=lambda g:g.evaluate("({delt:DEL.delt,kopi:DEL.kopi,aktiv:DEL.aktiv,titel:document.getElementById('ot').textContent,felt:document.getElementById('dellink')?.value,valgt:(()=>{const e=document.getElementById('dellink');return e?e.selectionEnd-e.selectionStart:0})()})")
            def prøv(q):
                g=ny(q);klik(g);g.wait_for_timeout(250);r=stil(g);r['toast']=toast(g);r['g']=g;return r
            r=prøv('svar=del');ok(navn+': intet deles før klik',ny('svar=del').evaluate('DEL.delt.length+DEL.kopi.length')==0)
            ok(navn+': delingsmenuen får præcis titel, tekst og det faste link',r['delt']==[{'title':'QC mod Verden','text':'Prøv QC mod Verden!','url':LINK}],r['delt']);ok(navn+': menuen åbnes direkte i klikket',r['aktiv']==[True],r['aktiv']);ok(navn+': ingen besked ved deling',not r['toast'] and not r['kopi'])
            r['g'].evaluate("DEL.delt=[]");klik(r['g']);ok(navn+': knappen kan bruges igen',len(stil(r['g'])['delt'])==1)
            r=prøv('svar=annuller');ok(navn+': annulleret deling er tavs',not r['toast'] and not r['kopi'] and not r['felt'],r['toast'])
            for q,n in(('svar=afvist','afvist deling'),('svar=kaster','fejl i delingsmenuen'),('svar=kopi','ingen delingsmenu')):
                r=prøv(q);ok(f'{navn}: {n} kopierer linket',r['kopi']==[LINK] and 'kopieret' in r['toast'],r)
            for q,n in(('svar=kopi-nej','udklipsholder afvist'),('svar=kopi-mangler','udklipsholder mangler')):
                r=prøv(q);ok(f'{navn}: {n} bruger den gamle kopiering',r['kopi']==[LINK] and r['felt']==LINK,r)
            r=prøv('svar=altafvist&gammel=0');ok(navn+': alt afvist viser linket, markeret til manuel kopi',r['felt']==LINK and r['valgt']==len(LINK) and not r['kopi'],r);r['g'].screenshot(path=str(ud/f'{navn}-manuel.png'))
            r['g'].click('#bt button');ok(navn+': tilbage til forsiden',r['g'].evaluate("NT.S.home&&!document.getElementById('del').hidden"))
            r=prøv('svar=del&sprog=en');ok(navn+': engelsk',r['delt'][0]['text']=='Try QC mod Verden!' and r['delt'][0]['url']==LINK and r['g'].inner_text('#del').strip()=='Share' and r['g'].get_attribute('#del','aria-label')=='Share the game',r['delt'])
            g=ny('svar=kopi',False);g.wait_for_timeout(700);q=g.evaluate("""()=>{const r=e=>e.getBoundingClientRect(),d=r(document.getElementById('del')),hit=[...document.querySelectorAll('#hs button,#over button,#fs,#back')].filter(e=>e.getClientRects().length&&getComputedStyle(e).visibility!=='hidden').filter(e=>{const q=r(e);return q.width>1&&q.left<d.right&&q.right>d.left&&q.top<d.bottom&&q.bottom>d.top}).map(e=>e.id||e.textContent);return{w:d.width,h:d.height,inde:d.left>=0&&d.top>=0&&d.right<=innerWidth&&d.bottom<=innerHeight,hit,top:document.elementFromPoint(d.left+d.width/2,d.top+d.height/2)?.closest('#del')!==null}}""")
            ok(navn+': mindst 44 x 44 px, inden for skærmen',q['w']>=44 and q['h']>=44 and q['inde'],q);ok(navn+': dækker ingen andre knapper og er ikke dækket',not q['hit'] and q['top'],q['hit']);g.screenshot(path=str(ud/f'{navn}-forside.png'))
            klik(g);g.wait_for_timeout(200);g.screenshot(path=str(ud/f'{navn}-kopieret.png'))
            skjult=lambda js:g.evaluate('()=>{'+js+";const d=document.getElementById('del');return d.hidden||d.offsetParent===null}");ok(navn+': kun på forsiden',skjult('NT.run.lv=3;NT.map()') and skjult('NT.fresh(0,false,0)') and skjult('guide()') and not skjult('NT.menu()'))
            g.focus('#del');g.keyboard.press('Enter');g.wait_for_timeout(150);ok(navn+': virker med tastatur',len(g.evaluate('DEL.kopi'))==2);ok(navn+': ingen fejl på siden',not fejl,fejl[:2]);c.close()
        b.close()
    s.shutdown();return res
def main():
    html=(ROOT/'kladde/index.html').read_text(encoding='utf-8');res=[('PASS' if f"SHARE_URL='{LINK}'" in html and html.count('navigator.share(')==1 else 'FAIL','linket står fast i koden og bygges ikke af adressen','')]
    with ProcessPoolExecutor(3) as e:
        for r in e.map(test,STR):res+=r
    for r in res:print(*r)
    print(sum(r[0]=='PASS' for r in res),'af',len(res),'PASS');return any(r[0]=='FAIL' for r in res)
if __name__=='__main__':
    if '--vis' in sys.argv:
        s=serve();u=f'http://127.0.0.1:{s.server_port}/kladde/del';print('Test af Del-knappen:',u,'(Ctrl+C stopper)');webbrowser.open(u)
        try:threading.Event().wait()
        except KeyboardInterrupt:sys.exit()
    sys.exit(main())
