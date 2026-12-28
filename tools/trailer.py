"""Optager traileren billede for billede fra den byggede kladde og sætter den sammen med ffmpeg.

python tools/trailer.py <ffmpeg> <mappe med title-card.png og tema.mp3> <arbejdsmappe> [klip ...]
Skriver docs/fase4/trailer/trailer-fase4-16x9.mp4 og trailer-fase4-9x16.mp4. Nævnes klip ved navn, optages kun de klip igen.

Alt er spillets egen tegning og egne lyde. Siden får sin egen klokke (30 billeder i sekundet), så intet billede springes over.
Spilleren styres af et program, og hans liv fyldes op undervejs. Det siger altså intet om sværhedsgraden.
"""
import base64,json,subprocess,sys,threading,time
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent));import arena,kamptest,spil
from playwright.sync_api import sync_playwright
FPS=30;UD=arena.ROOT/'docs/fase4/trailer'
# Klokken: spillet ser kl. 12, kører kun frem, når vi beder om det, og lydene lægges i en lydfil i stedet for højttaleren.
START="""(()=>{let q=[],id=0,vt=0;window.requestAnimationFrame=f=>{q.push(f);return++id};window.FREM=()=>{vt+=1000/30;const l=q;q=[];for(const f of l)f(vt)};
 const D=Date,m=new D();m.setHours(12,0,0,0);const o=m-D.now();window.Date=class extends D{constructor(...a){a.length?super(...a):super(D.now()+o)}static now(){return D.now()+o}};
 window.LYDSTART=0;const O=window.OfflineAudioContext;window.AudioContext=window.webkitAudioContext=class{constructor(){const c=new O(2,48000*70,48000);Object.defineProperty(c,'currentTime',{get:()=>vt/1000});Object.defineProperty(c,'state',{get:()=>'running'});const co=c.createOscillator.bind(c);c.createOscillator=()=>{const o=co(),st=o.start.bind(o);o.start=t=>st(t??vt/1000);return o};window.LYD=c;return c}};
 addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent='#over,#over *,#stage *{animation:none!important;transition:none!important}#ldscr{display:none!important}#tekst{position:fixed;left:50%;transform:translateX(-50%);z-index:9000;padding:7px 20px 6px;border-radius:14px;background:#2a1230e8;color:#fff6ea;border:3px solid #ffd83d;font:400 25px/1.15 "Lilita One",sans-serif;white-space:nowrap;pointer-events:none}';document.head.append(s)})})()"""
HJ="""()=>{window.QCAMB=0;window.QCMINI=[0,0,0,0,0,0];window.QCHID=0;window.D=1/120;const cl=(v,a,b)=>Math.max(a,Math.min(b,v));
 window.TEKST=(t,sted)=>{let e=document.getElementById('tekst');if(!e){e=document.createElement('div');e.id='tekst';document.body.append(e)}e.hidden=!t;e.textContent=t||'';e.style.top=sted==='op'?'66px':'auto';e.style.bottom=sted==='op'?'auto':'16px'};
 window.KNAP=re=>[...document.querySelectorAll('#over button')].find(b=>re.test(b.textContent)&&!b.disabled);
 window.UDS=(eq,o={})=>{const S=NT.SHOP;S.arm=Object.keys(NT.AIT);S.gear=[...NT.GK];S.eq=eq;for(const k in NT.CAT)S[NT.CAT[k][1]]=0;S.tag=2;Object.assign(S,o);NT.saveShop()};
 window.LAGER=v=>{for(const k in NT.ALKO)NT.ALK.n[k]=3;NT.ALK.v=v};
 window.BANE=(lv,pos=0,frem=0)=>{const r=[0,1,2,3,4,5,6,7,8,11,13,14,15,16,17,18].filter(x=>x!==lv);r.splice(pos,0,lv);NT.run={order:[...r,9,10],rate:r.map(()=>5).slice(0,pos),lv:pos,score:0,st:9,st0:9,w:1,ch:[],hid:0,up:{tryk:0,fart:1,sko:0,liv:0}};NT.map();KNAP(/^Spil bane/).click();const S=NT.S;S.cd3=0;S.tip=0;if(frem){S.p.x=S.L.A0+70;for(let i=0;i<frem;i++){S.p.inv=0;S.life=S.max;NT.step(D)}S.vs=null;S.life=S.max}for(let i=0;i<60;i++)NT.draw();return S};
 window.JAGT=()=>{const o=[0,1,2,3,4,5,6,7,8,11,13,14,15,16,17,18,9,10];NT.run={order:o,rate:[5,5,5],lv:3,score:0,st:9,st0:9,w:1,ch:[],hid:1,hidSeen:1,hidPos:3,up:{tryk:0,fart:0,sko:0,liv:0}};NT.map();KNAP(/^Løb fra/).click();const S=NT.S;S.cd3=0;S.tip=0;return S};
 // Styrer spilleren som et menneske ville: hold afstand, vend mod bossen, skyd og hop over det, der kommer.
 window.STYR=(o={})=>{const S=NT.S,k=NT.keys,p=S.p,b=S.boss;if(S.mode!=='play')return;S.life=S.max;S.left=Math.max(S.left,60);k.t=o.skyd!==0;k.l=k.r=0;k.j=1;if(b&&b.st!=='dead'){const d=b.x-p.x,a=Math.abs(d),mål=o.afstand||150,w=S.L.A0+45,e=S.L.A1-45;if(a>mål+30)k[d>0?'r':'l']=1;else if(a<mål-45&&p.x>w&&p.x<e)k[d>0?'l':'r']=1;else if(Math.sign(d)!==p.f)k[d>0?'r':'l']=1;const fare=[...S.globs,...S.waves].some(q=>Math.abs(q.x-p.x)<85&&(q.y??0)>-60);if((fare||a<70)&&p.y>=0)NT.jump();b.hp=Math.max(b.hp,b.max*.25||3)}
  else{k.r=1;const hul=!S.L.ground.some(s=>p.x+46>s[0]&&p.x+46<s[1]),ting=S.bugs.some(q=>!q.dead&&q.x-p.x>0&&q.x-p.x<62)||[...(S.L.s||[]),...(S.L.b||[])].some(q=>{const x=Array.isArray(q)?q[0]:q&&q.x;return x-p.x>0&&x-p.x<58});if((hul||ting)&&p.y>=0)NT.jump()}}}"""
FULD="{hjelm:'h3',skul:'s3',bryst:'b3',ben:'l3',stov:'f3',%s}"
# navn, sekunder, opsætning, hvert billede (i = nummer), tekst
KLIP=[('hjem',5,"()=>{UDS({});NT.menu();TEKST('Velkommen til Aalborg')}",""),
 ('kort',3,"()=>{UDS({});const o=[0,1,2,3,4,5,6,7,8,11,13,14,15,16,17,18,9,10];NT.run={order:o,rate:[5,4,5,5],lv:4,score:0,st:14,st0:14,w:1,hid:0,ch:[{p:1,z:0,o:1,r:[2,0,3]},{p:6,z:2,o:0},{p:9,z:1,o:0},{p:12,z:0,o:0}],up:{tryk:0,fart:0,sko:0,liv:0}};NT.map(3);TEKST('')}",""),
 ('ndt',5,"()=>{UDS({});const S=BANE(0);S.p.x=S.L.ground[0][0]+60;TEKST('NDT på vej ind i den første bane')}","STYR()"),
 ('qc',5,"()=>{UDS({});BANE(5,11);TEKST('Senere bliver du visuel QC')}","STYR()"),
 ('tang',5,"()=>{UDS({});BANE(0,0,200);TEKST('16 bosser venter')}","STYR()"),
 ('bo',3,"()=>{UDS({});BANE(1,1,200);TEKST('Hver boss har sine egne angreb')}","STYR()"),
 ('gl',3,"()=>{UDS({});BANE(14,3,200);TEKST('')}","STYR()"),
 ('lasse',3,"()=>{UDS({});BANE(6,4,200);TEKST('')}","STYR({afstand:180})"),
 ('bandit',3,"()=>{UDS({});const S=JAGT();S.p.x=700;S.bandit.x=560;for(let i=0;i<60;i++)NT.draw();TEKST('Løb fra Banditten!')}","STYR({skyd:0});NT.S.bandit.x=Math.max(NT.S.bandit.x,NT.S.p.x-175)"),
 ('rustning',4,"()=>{UDS("+FULD%"stav:'t3'"+");BANE(2,5,200);TEKST('Byg rustning og våben')}","STYR({afstand:190})"),
 ('bryg',3,"()=>{UDS({});LAGER([]);for(const k in NT.ALKO)NT.ALK.n[k]=1;NT.SHOP.mat=[9,8,7,4,3,5];NT.alkymist('bryg')}","i===30&&document.querySelectorAll('.alk .card .buy')[0].click();i===55&&document.querySelectorAll('.alk .card .buy')[1].click();i===78&&KNAP(/^Medbring/).click()"),
 ('medbring',2.5,"()=>{UDS({});LAGER([]);NT.alkymist('med')}","i===22&&document.querySelectorAll('.alk .card .buy')[0].click();i===46&&document.querySelectorAll('.alk .card .buy')[1].click()"),
 ('eliksirer',4.5,"()=>{UDS("+FULD%"vaab:'w3',skjo:'d3'"+");LAGER(['stun','skade']);BANE(3,6,200);TEKST('To eliksirer med. Én brug af hver.')}","STYR({afstand:i<70?170:62});if(i===24)NT.alkBrug(0);if(i===72)NT.alkBrug(1)"),
 ('pynt1',2,"()=>{UDS({},{wng:1,aur:1,gul:1,pet:3,hat:4,out:0});BANE(4,2);TEKST('Vinger, auraer, kæledyr og gulveffekter')}","STYR()"),
 ('pynt2',2,"()=>{UDS({},{wng:4,aur:4,gul:3,pet:5,hat:6,out:7});BANE(8,3);TEKST('Vinger, auraer, kæledyr og gulveffekter')}","STYR()"),
 ('pynt3',2,"()=>{UDS({},{wng:3,aur:2,gul:4,pet:2,hat:12,out:9});BANE(17,4);TEKST('Vinger, auraer, kæledyr og gulveffekter')}","STYR()")]
KORT=['hjem','tang','bandit','rustning','eliksirer','pynt2'] # den korte, høje udgave
def optag(a):
    navn,sek,op,hver,arb=a;m=Path(arb)/navn;m.mkdir(parents=True,exist_ok=True);[f.unlink() for f in m.glob('*.jpg')];s=spil.server(0);threading.Thread(target=s.serve_forever,daemon=True).start();fejl=[]
    with sync_playwright() as p:
        b=kamptest.browser(p);c=b.new_context(viewport={'width':1024,'height':576},device_scale_factor=1.875);g=c.new_page();g.on('pageerror',lambda e:fejl.append(str(e)[:300]));g.add_init_script(START);g.goto(f'http://127.0.0.1:{s.server_port}/index.html?sea=ingen#test')
        for _ in range(200):
            g.evaluate('()=>FREM()')
            if g.evaluate('()=>!!window.F4&&F4.klar()&&!!window.NT&&NT.billeder()'):break
            time.sleep(.05)
        g.evaluate(HJ);g.evaluate("()=>{NT.menu();document.getElementById('hs_shop').click()}");g.evaluate(op);time.sleep(1.2)
        # bossens og banens billeder hentes efter opsætningen
        for _ in range(100):
            if g.evaluate('()=>F4.klar()&&[...document.images].every(i=>i.complete)'):break
            time.sleep(.05)
        g.evaluate('()=>{NT.draw();LYDSTART=LYD.currentTime}');n=round(sek*FPS)
        for i in range(n):
            g.evaluate('()=>{const i=%d;%s;FREM()}'%(i,hver));g.screenshot(path=str(m/f'{i:04}.jpg'),type='jpeg',quality=93)
        w=g.evaluate("""async sek=>{const b=await LYD.startRendering(),a=Math.round(LYDSTART*48000),n=Math.round(sek*48000),d=b.getChannelData(0),o=new Int16Array(n);for(let i=0;i<n;i++)o[i]=Math.max(-1,Math.min(1,d[a+i]||0))*32767;let s='';const u=new Uint8Array(o.buffer);for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));window.TOP=o.reduce((a,v)=>Math.max(a,Math.abs(v)),0)/32767;return btoa(s)}""",sek);(m/'lyd.raw').write_bytes(base64.b64decode(w));top=g.evaluate("TOP");fejl+=[f"lyden er for høj: {top}"] if top>.9 else [];slut=g.evaluate("()=>[Math.round(TOP*100)/100,NT.S.mode,NT.S.boss&&NT.S.boss.k,NT.ALK.n]");b.close()
    s.shutdown();return navn,n,fejl,slut
def main(ff,kilde,arb,*kun):
    arb=Path(arb);arb.mkdir(parents=True,exist_ok=True);UD.mkdir(parents=True,exist_ok=True);bad=0
    with ProcessPoolExecutor(4) as e:
        for navn,n,fejl,slut in e.map(optag,[(k[0],k[1],k[2],k[3],str(arb)) for k in KLIP if not kun or k[0] in kun]):print('FAIL' if fejl else 'PASS',navn,n,'billeder',fejl[:1] or slut,flush=True);bad+=bool(fejl)
    if bad:return 1
    def kør(*a):
        r=subprocess.run([ff,'-hide_banner','-loglevel','error','-y',*map(str,a)],capture_output=True,text=True)
        if r.returncode:sys.exit('FAIL ffmpeg: '+r.stderr[-900:])
    enc=['-c:v','libx264','-preset','medium','-crf','21','-pix_fmt','yuv420p','-r',FPS]
    def saml(navne,slutkort,ud,høj):
        ind=[];F=[];L=[];n=len(navne);sek={k[0]:k[1] for k in KLIP};t=0
        for i,k in enumerate(navne):
            ind+=['-framerate',FPS,'-i',arb/k/'%04d.jpg','-f','s16le','-ar',48000,'-ac',1,'-i',arb/k/'lyd.raw']
            f=f'[{2*i}:v]'+('split[a%d][b%d];[a%d]scale=1920:1080,crop=608:1080,scale=1080:1920,boxblur=24:2,eq=brightness=-0.18[c%d];[b%d]scale=1080:-2[d%d];[c%d][d%d]overlay=0:(H-h)/2'%((i,)*8) if høj else 'scale=1920:1080')+f',setsar=1,format=yuv420p[v{i}]';F.append(f);L.append(f'[v{i}][{2*i+1}:a]');t+=sek[k]
        ind+=['-loop',1,'-framerate',FPS,'-t',slutkort,'-i',Path(kilde)/'title-card.png','-f','s16le','-ar',48000,'-ac',1,'-t',slutkort,'-i','NULL.raw'] if 0 else ['-loop',1,'-framerate',FPS,'-t',slutkort,'-i',Path(kilde)/'title-card.png','-i',Path(kilde)/'tema.mp3']
        k=f'[{2*n}:v]';F.append((k+f'split[ka][kb];[ka]scale=-2:1920,crop=1080:1920,boxblur=24:2,eq=brightness=-0.1[kc];[kb]scale=1080:-2[kd];[kc][kd]overlay=0:(H-h)/2' if høj else k+'scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2')+f',setsar=1,format=yuv420p,fade=t=in:d=0.4,fade=t=out:st={slutkort-.8}:d=0.8[v{n}]')
        F.append(f'aevalsrc=0:s=48000:d={slutkort}[z]');F.append(''.join(L)+f'[v{n}][z]concat=n={n+1}:v=1:a=1[v][s]');T=t+slutkort
        F.append(f'[s]volume=1.1,aformat=channel_layouts=stereo[s2];[{2*n+1}:a]atrim=0:{T},afade=t=in:d=0.5,afade=t=out:st={T-2}:d=2,volume=0.95[mu];[mu][s2]amix=inputs=2:duration=first:dropout_transition=1000,volume=1.5[a]')
        kør(*ind,'-filter_complex',';'.join(F),'-map','[v]','-map','[a]',*enc,'-c:a','aac','-b:a','192k','-t',T,'-movflags','+faststart',ud)
        r=subprocess.run([ff,'-hide_banner','-i',str(ud),'-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr;print('PASS',ud.name,f'{T} s',ud.stat().st_size//1024,'KB',' '.join(x.strip().split('] ')[-1] for x in r.splitlines() if 'Duration' in x or 'max_volume' in x or 'Video:' in x and 'h264' in x)[:400])
    from concurrent.futures import ThreadPoolExecutor
    with ThreadPoolExecutor(2) as e:list(e.map(lambda a:saml(*a),[([k[0] for k in KLIP],5,UD/'trailer-fase4-16x9.mp4',False),(KORT,3,UD/'trailer-fase4-9x16.mp4',True)]))
if __name__=='__main__':sys.exit(main(*sys.argv[1:]) if len(sys.argv)>=4 else __doc__)
