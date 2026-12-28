"""Røgtest af QC mod Verden før release.

Brug:  python3 tools/qa.py [kladde|live] [mappe-til-billeder]
Starter en lokal server på repoet, åbner spillet i testtilstand (#test) på
telefon, lille telefon og PC, klikker sig gennem de vigtigste skærme og
gemmer et skærmbillede af hver. Skriver en rapport (report.json) med alle
JavaScript-fejl og elementer, der ligger uden for skærmen.
Kræver: pip install playwright && playwright install chromium
"""
import json, os, sys, threading, http.server, socketserver, functools
from playwright.sync_api import sync_playwright
import dansk

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
WHICH = (sys.argv[1] if len(sys.argv) > 1 else 'kladde').strip('/')
PAGE = 'kladde/index.html' if WHICH == 'kladde' else 'index.html'
OUT = sys.argv[2] if len(sys.argv) > 2 else '/tmp/qa'
os.makedirs(OUT, exist_ok=True)

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass

srv = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=ROOT))
PORT = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = f'http://127.0.0.1:{PORT}/{PAGE}#test'

SIZES = [('telefon', 844, 390, True), ('lille-telefon', 667, 375, True), ('pc', 1440, 860, False)]

# Skærme der testes. Hver er JS der åbner skærmen.
SCREENS = [
    ('hjem', "()=>{NT.menu()}"),
    ('kort', "()=>{NT.run.w=2;NT.run.lv=3;NT.map()}"),
    ('bane', "()=>{NT.fresh(0,false,0)}"),
    ('boss-jan', "()=>{NT.fresh(0,false,9);const S=NT.S;S.p.x=S.L.A0+60;for(let i=0;i<500;i++){S.p.inv=1;NT.step(1/120)}S.vs=null}"),
    ('boss-lasse', "()=>{NT.fresh(0,false,6);const S=NT.S;S.p.x=S.L.A0+60;for(let i=0;i<500;i++){S.p.inv=1;NT.step(1/120)}S.vs=null}"),
    ('udrustning', "()=>{NT.SHOP.mat=[50,60,50,10,10,10];armory()}"),
    ('udrustning-stav', "()=>{NT.SHOP.mat=[50,60,50,1,7,6];armory('stav')}"),
    ('butik', "()=>{shop()}"),
    ('dagens', "()=>{dailyMenu()}"),
    ('worldboss', "()=>{wbMenu()}"),
    ('menu', "()=>{NT.menu();document.querySelector('.mbtn')&&document.querySelector('.mbtn').click()}"),
]

# Finder knapper og tekst, der ligger helt eller delvist uden for skærmen.
OFFSCREEN = """()=>{const W=innerWidth,H=innerHeight,bad=[];
 for(const e of document.querySelectorAll('#over button, #over .card, #bt button, .hs')){
  if(e.offsetParent===null)continue;const r=e.getBoundingClientRect();if(r.width<2||r.height<2)continue;
  const sc=e.closest('#over');const scrollable=sc&&sc.scrollHeight>sc.clientHeight+4;let hs=false;for(let q=e.parentElement;q;q=q.parentElement)if(q.scrollWidth>q.clientWidth+4&&getComputedStyle(q).overflowX!='visible'&&getComputedStyle(q).overflowX!='hidden'){hs=true;break}
  if((!hs&&(r.right>W+2||r.left<-2))||(!scrollable&&(r.bottom>H+2||r.top<-2)))bad.push((e.textContent||e.className).trim().slice(0,30)+' @'+Math.round(r.left)+','+Math.round(r.top))}
 const o=document.getElementById('over');return {bad,scroll:o?o.scrollHeight-o.clientHeight:0}}"""

report = {'url': URL, 'errors': [], 'screens': []}
with sync_playwright() as p:
    try: b = p.chromium.launch(channel='msedge')
    except Exception: b = p.chromium.launch()
    for name, w, h, touch in SIZES:
        c = b.new_context(viewport={'width': w, 'height': h}, has_touch=touch, is_mobile=touch)
        g = c.new_page()
        errs = []
        g.on('pageerror', lambda e, n=name: errs.append(f'{n}: {e}'))
        g.on('console', lambda m, n=name: errs.append(f'{n} console: {m.text}') if m.type == 'error' and 'supabase' not in m.text and 'Failed to load resource' not in m.text else None)
        g.goto(URL)
        g.wait_for_timeout(1200)
        g.evaluate("window.QCAMB=0")
        for sname, js in SCREENS:
            try:
                g.evaluate(js)
                g.wait_for_timeout(700)
                g.evaluate("()=>{const b=[...document.querySelectorAll('#bt button')].find(x=>/alligevel/.test(x.textContent));b&&b.click()}")
                g.wait_for_timeout(300)
                info = g.evaluate(OFFSCREEN)
                f = os.path.join(OUT, f'{name}_{sname}.png')
                g.screenshot(path=f)
                report['screens'].append({'size': name, 'screen': sname, 'file': f, 'offscreen': info['bad'], 'scroll_px': info['scroll']})
            except Exception as e:
                errs.append(f'{name} {sname}: {str(e)[:200]}')
        report['errors'] += errs
        c.close()
    b.close()
srv.shutdown()

json.dump(report, open(os.path.join(OUT, 'report.json'), 'w'), ensure_ascii=False, indent=1)
probs = [s for s in report['screens'] if s['offscreen']]
print(f"Fejl: {len(report['errors'])}  Skærme med noget uden for skærmen: {len(probs)}  Billeder: {len(report['screens'])} i {OUT}")
for e in report['errors'][:20]: print('FEJL', e)
for s in probs: print('UDENFOR', s['size'], s['screen'], s['offscreen'][:4])
sys.exit(bool(report['errors']))
