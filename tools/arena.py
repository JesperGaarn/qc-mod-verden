"""Isoleret testarena: kun QC-spilleren og Tang, med den rigtige kode og de rigtige billeder fra kladde/.

python tools/arena.py [port]      åbner arenaen i browseren. Stop med Ctrl+C.

Siden findes kun på 127.0.0.1, mens programmet kører. Kladden og det udgivne spil ændres ikke, gemte
data ligger kun i browserens hukommelse, og al trafik ud af pc'en er spærret (CSP).
"""
import functools,http.server,sys,threading,webbrowser
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1];JS=ROOT/'tools/arena/arena.js'
def page():
    s=(ROOT/'kladde/index.html').read_text(encoding='utf-8');tag='<script src="arena.js"></script>';a=s.index('<script>');b=s.rindex('</body>')
    return s[:a]+tag+s[a:b]+tag+s[b:]
class Handler(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a):pass
    def do_GET(self):
        path=self.path.split('?')[0]
        if path=='/':self.send_response(302);self.send_header('Location','/kladde/arena');self.end_headers();return
        if path=='/kladde/arena':return self.text(page(),'text/html')
        if path=='/kladde/arena.js':return self.text(JS.read_text(encoding='utf-8'),'text/javascript')
        if not path.startswith('/kladde/'):return self.send_error(404)
        super().do_GET()
    def text(self,s,kind):
        d=s.encode();self.send_response(200);self.send_header('Content-Type',kind+'; charset=utf-8');self.send_header('Content-Length',str(len(d)));self.send_header('Cache-Control','no-store')
        self.send_header('Content-Security-Policy',"default-src 'self' 'unsafe-inline' 'unsafe-eval' data: blob:");self.end_headers();self.wfile.write(d)
def serve(port=0):
    s=http.server.ThreadingHTTPServer(('127.0.0.1',port),functools.partial(Handler,directory=str(ROOT)));threading.Thread(target=s.serve_forever,daemon=True).start();return s
if __name__=='__main__':
    s=serve(int(sys.argv[1]) if len(sys.argv)>1 else 0);url=f'http://127.0.0.1:{s.server_port}/kladde/arena';print('Testarena:',url,'(Ctrl+C stopper)');webbrowser.open(url)
    try:threading.Event().wait()
    except KeyboardInterrupt:pass
