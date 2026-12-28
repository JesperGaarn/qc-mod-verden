"""Isoleret testarena: kun QC-spilleren og Tang, med den rigtige kode og de rigtige billeder fra kladde/.

python tools/arena.py [port]      åbner arenaen i browseren. Stop med Ctrl+C.

Siden findes kun på 127.0.0.1, mens programmet kører. Kladden og det udgivne spil ændres ikke, gemte
data ligger kun i browserens hukommelse, og al trafik ud af pc'en er spærret (CSP).
"""
import functools,http.server,json,re,sys,threading,webbrowser
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1];JS=ROOT/'tools/arena/arena.js'
# De eneste steder, hvor arenaen kobler den nye spillertegning på. Det sker i den side, der vises, aldrig i kladden.
CTX='{S,p,T,calm,ME,SHOP,LOOK,AL:aLook()'
BOSSER='{tang,bo,jul,jari,palle,piet,luther,lasse,morten,jorgen,jhh,kasper,tl,gl,amr,tr}'
HOOKS=[('ndt(p.x,p.y-(S.auto?9:0),1.05,p.f,{run:','F4.tegn(ndt,g,'+CTX+'},p.x,p.y-(S.auto?9:0),1.05,p.f,{run:'),
 ('for(const s of S.shots)shotDraw(s)','for(const s of S.shots)F4.skud(shotDraw,g,'+CTX+',qc:QC(),wm:WMODE(),fear:FEAR(S.pos)},s);F4.slut(g,S,T)'),
 ('('+BOSSER+')[b.k](b.f,{lk:b.lk,st,sayT','F4.boss(('+BOSSER+')[b.k],g,{S,T,calm,at,P:{book,ball,ftool,tag,paper,bottle,beer,capsule,junk}},b,b.f,{lk:b.lk,st,sayT'),
 ("if(b.k==='tang'&&b.tl>0){","if(b.k==='tang'&&b.tl>0&&!F4.arm(g,b,h)){")]
# Banditten er ikke i kladdens egen udgave endnu, så han kobles altid på her: miniboss og jagt.
BANDIT=[('()=>bandit(m.f,{st:m.st,','()=>F4.bandit(bandit,g,{S,T,calm},m,m.f,{st:m.st,'),
 ("()=>bandit(1,{st:B.t<1.5?'yell':B.stun>0?'swingT':'run',run:B.run})","()=>F4.bandit(bandit,g,{S,T,calm},B,1,{st:B.t<1.5?'yell':B.stun>0?'swingT':'run',run:B.run},1)")]
ARK0="window.ARK=['qc','ndt','scanner'];"
def page():
    s=(ROOT/'kladde/index.html').read_text(encoding='utf-8')
    ark=json.dumps(sorted(f.stem for f in (JS.parent/'sprites').glob('*.webp')));inde='F4.tegn(ndt' in s # kladden har selv de nye figurer
    if inde:
        if any(s.count(b)!=1 for _,b in HOOKS) or s.count(ARK0)!=1:sys.exit('STOP: de nye figurer i kladden er koblet anderledes på end i tools/arena.py')
        s=s.replace(ARK0,'window.ARK='+ark+';').replace("F4.base='img/sprites/'","F4.base='arena-sprites/'") # arenaens egne ark, også dem kladden ikke har
    for a,b in ([] if inde else HOOKS)+BANDIT:
        if s.count(a)!=1:sys.exit('STOP: spillets tegnekode er ændret, ret HOOKS i tools/arena.py: '+a)
        s=s.replace(a,b)
    tag='<script src="arena.js"></script>';a=s.index('<script>');b=s.rindex('</body>')
    egne='' if inde else '<script src="spiller.js"></script><script src="boss.js"></script><script src="udstyr.js"></script>'
    return s[:a]+'<script>window.ARK='+ark+'</script>'+egne+tag+s[a:b]+'<script src="bandit.js"></script>'+tag+s[b:]
class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
    def do_GET(self):
        path=self.path.split('?')[0]
        if path=='/':self.send_response(302);self.send_header('Location','/kladde/arena');self.end_headers();return
        if path=='/kladde/arena':return self.text(page(),'text/html')
        if path=='/kladde/arena.js':return self.text(JS.read_text(encoding='utf-8'),'text/javascript')
        if path in('/kladde/spiller.js','/kladde/boss.js','/kladde/udstyr.js','/kladde/bandit.js'):return self.text((JS.parent/path.rsplit('/',1)[1]).read_text(encoding='utf-8'),'text/javascript')
        if path=='/kladde/kontrakt.json':return self.text((ROOT/'docs/fase4/kontrakt.json').read_text(encoding='utf-8'),'application/json')
        if re.fullmatch(r'/kladde/arena-sprites/[a-z]+\.webp',path):
            f=JS.parent/'sprites'/path.rsplit('/',1)[1]
            return self.data(f.read_bytes(),'image/webp') if f.exists() else self.send_error(404)
        if not path.startswith('/kladde/'):return self.send_error(404)
        super().do_GET()
    def text(self,s,kind):
        self.data(s.encode(),kind+'; charset=utf-8')
    def data(self,d,kind):
        self.send_response(200);self.send_header('Content-Type',kind);self.send_header('Content-Length',str(len(d)));self.send_header('Cache-Control','no-store')
        self.send_header('Content-Security-Policy',"default-src 'self' 'unsafe-inline' 'unsafe-eval' data: blob:");self.end_headers();self.wfile.write(d)
class Server(http.server.ThreadingHTTPServer):
    def handle_error(self,*a):
        if not isinstance(sys.exc_info()[1],ConnectionError):super().handle_error(*a) # browseren lukkede bare siden
def serve(port=0):
    page() # stopper straks, hvis spillets tegnekode er ændret
    s=Server(('127.0.0.1',port),functools.partial(Handler,directory=str(ROOT)));threading.Thread(target=s.serve_forever,daemon=True).start();return s
if __name__=='__main__':
    s=serve(int(sys.argv[1]) if len(sys.argv)>1 else 0);url=f'http://127.0.0.1:{s.server_port}/kladde/arena';print('Testarena:',url,'(Ctrl+C stopper)');webbrowser.open(url)
    try:threading.Event().wait()
    except KeyboardInterrupt:pass
