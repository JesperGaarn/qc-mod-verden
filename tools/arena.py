"""Isoleret testarena: kun QC-spilleren og Tang, med den rigtige kode og de rigtige billeder fra kladde/.

python tools/arena.py [port]      åbner arenaen i browseren. Stop med Ctrl+C.

Siden findes kun på 127.0.0.1, mens programmet kører. Kladden og det udgivne spil ændres ikke, gemte
data ligger kun i browserens hukommelse, og al trafik ud af pc'en er spærret (CSP).
"""
import functools,http.server,json,sys,threading,webbrowser
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1];JS=ROOT/'tools/arena/arena.js'
# Arenaen viser kladdens egen side og egne billeder. Den eneste forskel er, at alle ark hentes med det samme, og at arena.js lægges oveni.
ARK0="window.ARK=['qc','ndt','scanner','dele'];";SPRITES=ROOT/'kladde/img/sprites'
def page():
    s=(ROOT/'kladde/index.html').read_text(encoding='utf-8')
    if s.count(ARK0)!=1:sys.exit('STOP: fase 4 er koblet anderledes på i kladden end i tools/arena.py')
    s=s.replace(ARK0,'window.ARK='+json.dumps(sorted(f.stem for f in SPRITES.glob('*.webp')))+';');tag='<script src="arena.js"></script>';a=s.index('<script>');b=s.rindex('</body>')
    return s[:a]+tag+s[a:b]+tag+s[b:]
class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
    def do_GET(self):
        path=self.path.split('?')[0]
        if path=='/':self.send_response(302);self.send_header('Location','/kladde/arena');self.end_headers();return
        if path=='/kladde/arena':return self.text(page(),'text/html')
        if path=='/kladde/arena.js':return self.text(JS.read_text(encoding='utf-8'),'text/javascript')
        if path=='/kladde/kontrakt.json':return self.text((ROOT/'docs/fase4/kontrakt.json').read_text(encoding='utf-8'),'application/json')
        if not path.startswith('/kladde/'):return self.send_error(404)
        super().do_GET()
    def text(self,s,kind):
        self.data(s.encode(),kind+'; charset=utf-8')
    def data(self,d,kind):
        self.send_response(200);self.send_header('Content-Type',kind);self.send_header('Content-Length',str(len(d)));self.send_header('Cache-Control','no-store')
        self.send_header('Content-Security-Policy',"default-src 'self' 'unsafe-inline' 'unsafe-eval' data: blob:");self.end_headers();self.wfile.write(d)
class Server(http.server.ThreadingHTTPServer):
    request_queue_size=128 # standarden på 5 taber forbindelser, når mange billeder hentes på én gang
    def handle_error(self,*a):
        if not isinstance(sys.exc_info()[1],ConnectionError):super().handle_error(*a) # browseren lukkede bare siden
def serve(port=0):
    page() # stopper straks, hvis spillets tegnekode er ændret
    s=Server(('127.0.0.1',port),functools.partial(Handler,directory=str(ROOT)));threading.Thread(target=s.serve_forever,daemon=True).start();return s
def klar(g):
    """Venter på, at arenaen er indlæst. Hænger siden, skrives det ned, hvad den mangler."""
    try:g.wait_for_function('window.ARENA&&ARENA.klar&&!!NT.S',polling=100,timeout=20000)
    except Exception as e:raise RuntimeError('Arenaen blev ikke klar: '+json.dumps(g.evaluate("({klar:!!window.ARENA?.klar,ark:Object.keys(window.F4?.ark||{}),mangler:(window.ARK||[]).filter(n=>!window.F4?.ark[n]),NT:typeof NT,stadie:document.readyState,synlig:document.visibilityState})")))from e
if __name__=='__main__':
    s=serve(int(sys.argv[1]) if len(sys.argv)>1 else 0);url=f'http://127.0.0.1:{s.server_port}/kladde/arena';print('Testarena:',url,'(Ctrl+C stopper)');webbrowser.open(url)
    try:threading.Event().wait()
    except KeyboardInterrupt:pass
