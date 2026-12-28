"""Starter testversionen af spillet på denne computer. Intet sendes ud, og det rigtige spils gemte data røres ikke.

python tools/spil.py      (eller dobbeltklik på »Spil testversionen.bat«). Luk vinduet for at stoppe.
"""
import functools,http.server,sys,threading,webbrowser
from pathlib import Path
K=Path(__file__).resolve().parents[1]/'kladde';PORT=8794
START="""<!doctype html><html lang="da"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>QC mod Verden: testversion</title>
<style>body{margin:0;min-height:100vh;display:grid;place-content:center;gap:14px;padding:24px;box-sizing:border-box;background:#14262a;color:#fff8e6;font:18px/1.5 system-ui;text-align:center}h1{margin:0}p{margin:0;max-width:34em}button{font:700 20px system-ui;padding:14px 22px;border:0;border-radius:14px;background:#ffd23d;color:#2a1230;cursor:pointer}button.b{background:#fff8e6}iframe{position:absolute;width:844px;height:390px;left:-9999px}</style>
<h1>QC mod Verden: testversion af fase 6</h1><p>Rekordliste og login er slået fra. Dit rigtige spil bliver ikke ændret.</p>
<button id="f">Fortsæt, eller start forfra første gang</button><button id="a" class="b">Lås alt op: udstyr, pynt, eliksirer og alle niveauer</button><button id="n" class="b">Slet testdata, og start helt forfra</button><p id="m"></p>
<script>const $=i=>document.getElementById(i),gå=()=>location.href='/index.html';$('f').onclick=gå;$('n').onclick=()=>{if(confirm('Slet alt i testversionen? Dit rigtige spil bliver ikke ændret.')){localStorage.clear();gå()}};
$('a').onclick=()=>{$('m').textContent='Låser op …';const f=document.createElement('iframe');f.src='/index.html#test';f.onload=()=>{const N=f.contentWindow.NT,S=N.SHOP;for(const k in N.CAT)S[k]=N.CAT[k][2].map((_,i)=>i);S.bank=9999;S.mat=[50,50,50,50,50,50];S.gear=[...N.GK];S.arm=Object.keys(N.AIT);N.saveShop();for(const k in N.ALKO)N.ALK.n[k]=9;localStorage.setItem('qcAlk',JSON.stringify(N.ALK));localStorage.setItem('qcNiv','5');for(const k of N.F5B)N.F5.b[k]=1;N.F5.del=99;N.F5.xp=Math.max(N.F5.xp,5000);Object.assign(N.F6.fr,{magnet:60,tryk:60,vind:6});N.F6.sejr={magnet:[1,1,1,0],tryk:[1,1,1,0]};N.F6.dup={h1:2,s1:1};N.f6Fjer('magnet');N.f5Xp(99999);f.remove();gå()};document.body.append(f)}</script></html>"""
class H(http.server.SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path.split('?')[0]!='/':return super().do_GET()
        b=START.encode();self.send_response(200);self.send_header('Content-Type','text/html; charset=utf-8');self.send_header('Content-Length',str(len(b)));self.end_headers();self.wfile.write(b)
    def end_headers(self):self.send_header('Cache-Control','no-store');super().end_headers()
    def log_message(self,*a):pass
class S(http.server.ThreadingHTTPServer):request_queue_size=128;allow_reuse_address=False
def server(port=PORT):return S(('127.0.0.1',port),functools.partial(H,directory=str(K)))
if __name__=='__main__':
    url=f'http://127.0.0.1:{PORT}/'
    try:s=server()
    except OSError:print('Testversionen kører allerede. Jeg åbner den i browseren.');webbrowser.open(url);sys.exit()
    print('Testversionen kører på',url,'\nLuk dette vindue for at stoppe den.');threading.Timer(.5,webbrowser.open,[url]).start()
    try:s.serve_forever()
    except KeyboardInterrupt:pass
