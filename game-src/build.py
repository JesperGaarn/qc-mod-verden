"""Bygger spillet til én HTML-fil. Bruger kun filer i game-src/ og Pythons standardbibliotek.

python game-src/build.py            skriver game-src/index.html og version.json
python game-src/build.py kladde     skriver direkte til kladde/
python game-src/build.py --tjek     bygger i hukommelsen og sammenligner med kladde/ (ændrer intet)
"""
import base64,os,sys
os.chdir(os.path.dirname(os.path.abspath(__file__)))
from functools import partial
open=partial(open,encoding='utf-8')
CHECK='--tjek' in sys.argv;OUT='../kladde/' if 'kladde' in sys.argv else ''
f=lambda n,w:base64.b64encode(__import__('pathlib').Path(f'fonts/{n}-latin-{w}-normal.woff2').read_bytes()).decode()
old=open('old.html').read()
i=old.index('const rr=');j=old.index('function world(')
js=open('game.js').read().replace('//@@DRAW@@',old[i:j].replace('function back(','function backPark('))
# ---- fase 4: kobl den nye spriteanimation på spillerens, skuddenes og bossernes tegning.
# Samme fire steder som testarenaen (tools/arena.py), plus doven indlæsning af bossens ark ved banestart.
# F4 har indbygget fallback: mangler et ark eller kontrakten, tegnes spillets egen figur som før.
_F4CTX='{S,p,T,calm,ME,SHOP,LOOK,AL:aLook()'
_F4B='{tang,bo,jul,jari,palle,piet,luther,lasse,morten,jorgen,jhh,kasper,tl,gl,amr,tr}'
_F4HOOKS=[('ndt(p.x,p.y-(S.auto?9:0),1.05,p.f,{run:','F4.tegn(ndt,g,'+_F4CTX+'},p.x,p.y-(S.auto?9:0),1.05,p.f,{run:'),
 ('for(const s of S.shots)shotDraw(s)','for(const s of S.shots)F4.skud(shotDraw,g,'+_F4CTX+',qc:QC(),wm:WMODE(),fear:FEAR(S.pos)},s);F4.slut(g,S,T)'),
 ('('+_F4B+')[b.k](b.f,{lk:b.lk,st,sayT','F4.boss(('+_F4B+')[b.k],g,{S,T,calm,at,P:{book,ball,ftool,tag,paper,bottle,beer,capsule,junk}},b,b.f,{lk:b.lk,st,sayT'),
 ("if(b.k==='tang'&&b.tl>0){","if(b.k==='tang'&&b.tl>0&&!F4.arm(g,b,h)){"),
 ("portLoad('qc'),lvLoad(lv))","portLoad('qc'),lvLoad(lv),F4.need(d.kind))"),
 ("glow('me',HR.me);ndt(p[0],p[1]-bob('me')*-1,1.1,1,{qc:1,fear:0,still:calm})",
  "glow('me',HR.me);F4.tegn(ndt,g,{S,p:{on:1},T,calm,ME,SHOP,LOOK,AL:aLook()},p[0],p[1]-bob('me')*-1,1.1,1,{qc:1,fear:0,still:calm,wm:'pistol'})")]
for _a,_b in _F4HOOKS:
    if js.count(_a)!=1:sys.exit('STOP fase4: tegnekoden er ændret, ret hooks i build.py: '+_a)
    js=js.replace(_a,_b)
# ---- engelsk oversættelse: pak kendte tekster ind i tr('...')
import re as _re,json as _jj,runpy as _rp
EN={}
for _f in ['i18n/en1.py','i18n/en2.py','i18n/en3.py','i18n/en4.py','i18n/en5.py','i18n/en6.py','i18n/en7.py','i18n/en8.py','i18n/en9.py','i18n/en10.py','i18n/en11.py','i18n/notes_en.py']:EN.update(_rp.run_path(_f)['EN'])
_lit=_re.compile(r"'((?:[^'\\\n]|\\.)*)'|\"((?:[^\"\\\n]|\\.)*)\"")
def _w(m):
    v=m.group(1) if m.group(1) is not None else m.group(2)
    raw=v.replace("\\'","'").replace('\\"','"')
    if raw in EN:
        pre=js[max(0,m.start()-4):m.start()]
        if pre.endswith('_T(') :return m.group(0)
        return '_T('+m.group(0)+')'
    return m.group(0)
js=_lit.sub(_w,js)
js="const LANG=(()=>{try{return JSON.parse(localStorage.getItem('qcLang'))||'da'}catch(e){return 'da'}})(),EN="+_jj.dumps(EN,ensure_ascii=False)+",_T=s=>LANG==='en'&&EN[s]!=null?EN[s]:s;\n"+js
# ---- fase 4: F4-koden (spriteanimation) + kontrakt lægges FØR spillet, så F4 findes ved kørsel.
# Spiller-arkene (qc/ndt/scanner) hentes med det samme; bossernes ark hentes dovent per bane via F4.need.
_f4c=open('../docs/fase4/kontrakt.json').read().strip()
_f4=''.join(open('f4/'+n+'.js').read() for n in('spiller','boss','udstyr'))
_f4init=("F4.base='img/sprites/';F4.gear=false;"
 "F4.has=new Set(['tang','bo','jul','jari','palle','luther','lasse','morten','jorgen','jhh','piet','kasper']);"
 "F4.need=function(n){if(!this.on||!n||this.ark[n]||!this.has.has(n)||!this.K[n])return;"
 "const im=new Image();im.src=this.base+n+'.webp';im.decode().then(()=>{this.ark[n]=im}).catch(()=>{})};"
 "try{F4.load(F4C.player,F4C)}catch(e){F4.on=false}")
js="window.F4C="+_f4c+";window.ARK=['qc','ndt','scanner'];\n"+_f4+"\n"+_f4init+"\n"+js
css=old[old.index('<style>')+7:old.index('</style>')]
ff=''.join(f"@font-face{{font-family:'{n}';font-weight:{w};src:url(data:font/woff2;base64,{f(p,w)}) format('woff2')}}\n" for n,p,w in(('Lilita One','lilita-one',400),('Nunito','nunito',700)))
css=css.replace('#over[hidden]{display:none}','#over{overflow-y:auto;touch-action:pan-y;overscroll-behavior:contain}#over>*{flex:none}#over[hidden],#op[hidden]{display:none}')
css+='''
#over button.xhat{position:relative;overflow:visible}#over button.xhat::before{content:'';position:absolute;left:-14px;top:-22px;width:42px;height:36px;background:url("data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 34'><path d='M5 27 C8 12 18 3 30 6 C35 8 36 14 35 19 C31 14 26 13 22 15 C18 17 16 22 15 27Z' fill='%23d8282f' stroke='%23101820' stroke-width='2'/><rect x='2' y='24' width='19' height='7' rx='3.5' fill='%23fff' stroke='%23101820' stroke-width='2'/><circle cx='35' cy='21' r='4.5' fill='%23fff' stroke='%23101820' stroke-width='2'/></svg>") no-repeat center/contain;transform:rotate(-24deg);pointer-events:none}@keyframes ovIn{from{opacity:0;transform:translateY(12px) scale(.96)}to{opacity:1;transform:none}}#over:not([hidden]) #ot{animation:ovIn .32s cubic-bezier(.2,1.4,.4,1) both}#over:not([hidden]) #op,#over:not([hidden]) #ex{animation:ovIn .32s .05s cubic-bezier(.2,1.3,.4,1) both}#over:not([hidden]) #bt>button{animation:ovIn .3s cubic-bezier(.2,1.5,.4,1) both}#over:not([hidden]) #bt>button:nth-child(2){animation-delay:.04s}#over:not([hidden]) #bt>button:nth-child(3){animation-delay:.08s}#over:not([hidden]) #bt>button:nth-child(4){animation-delay:.12s}#over:not([hidden]) #bt>button:nth-child(n+5){animation-delay:.16s}#over button{transition:transform .09s,filter .09s}#over button:active{transform:scale(.93);filter:brightness(1.08)}@media (prefers-reduced-motion:reduce){#over *{animation:none!important}}.kbt{display:grid;gap:5px;margin:0 auto;max-width:440px}.kbt .st{margin:6px 0 0}.kbr{display:grid;grid-template-columns:1fr 120px 120px;gap:6px;align-items:center}.kbn{text-align:left;font-weight:800}#over button.kbk{margin:0;padding:6px;font-size:14px;box-shadow:0 2px 0 #0004;border:2px solid #1d1a26;min-width:0;animation:none!important}#over button.kbk.cap{background:var(--sun);animation:none}.trl{position:fixed;inset:0;z-index:99;background:#0c0a14ee;display:grid;place-items:center;animation:ovIn .25s both}.trl video{max-width:96vw;max-height:88vh;border-radius:14px;box-shadow:0 10px 40px #000a;border:3px solid #1d1a26;background:#000}.trx{position:fixed;top:12px;right:12px;width:46px;height:46px;border-radius:14px;border:3px solid #1d1a26;background:#fff6ea;font:400 22px 'Lilita One',sans-serif;cursor:pointer}.hs i.onl{position:absolute;left:50%;top:-8px;transform:translateX(-50%);background:#1f9d55;color:#fff;font:800 11px/1 system-ui,sans-serif;font-style:normal;padding:4px 8px;border-radius:10px;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,.35);pointer-events:none}.hs i.onl::before{content:'';display:inline-block;width:7px;height:7px;border-radius:50%;background:#9dffb8;margin-right:5px;vertical-align:1px;animation:onp 1.6s ease-in-out infinite}@keyframes onp{50%{opacity:.35}}p.onlst{color:#1f7a45;font-weight:700}body.menu #pad{display:none}@media(orientation:landscape) and (max-height:520px){#over #ot{font-size:28px;margin-top:-4px}#over.homeui #ot{font-size:21px;opacity:.92}}#ldscr{position:fixed;inset:0;z-index:9999;background:#141a33 url(loading.jpg) center 30%/cover no-repeat;display:flex;align-items:flex-end;justify-content:center;animation:ovIn .25s ease;transition:opacity .35s}#ldscr.out{opacity:0}#ldscr .ldbot{display:flex;flex-direction:column;align-items:center;gap:6px;padding:0 20px max(22px,env(safe-area-inset-bottom));width:100%;background:linear-gradient(transparent,rgba(12,16,36,.9) 45%)}.ldsp{width:38px;height:38px;border-radius:50%;border:5px solid rgba(255,255,255,.18);border-top-color:#ffd34d;animation:ldr .8s linear infinite;margin-top:30px}@keyframes ldr{to{transform:rotate(360deg)}}#ldscr .ldt{margin:4px 0 0;color:#fff;font-weight:800;font-size:20px;text-shadow:0 2px 6px rgba(0,0,0,.5)}#ldscr .ldh{margin:0;max-width:560px;text-align:center;color:#ffe9a8;font-size:15px;font-weight:700}.ldsp{width:46px;height:46px;border-radius:50%;border:5px solid rgba(255,255,255,.18);border-top-color:#ffd34d;animation:ldr .8s linear infinite}@keyframes ldr{to{transform:rotate(360deg)}}.ldh{max-width:420px;text-align:center;font-size:15px;opacity:.92;margin:0}.card .abuy{margin:4px auto 6px;order:0}@media(max-height:520px){.bench .card canvas{width:46px;height:32px}.asum{font-size:11px!important;margin-bottom:2px!important}.bench.asel .asum{display:none}.bench.asel .card{padding-top:6px}.bench.asel .card .abuy{padding:6px 10px;margin:2px auto 3px}.bench.asel .cost{margin:2px 0}.bench.asel .cost span{font-size:11px;padding:0 4px}.bench.asel .card strong{font-size:17px}}.asum{margin:0 auto 6px;max-width:640px;font-size:13px;font-weight:800;color:#3a1638}#over .go{font-size:21px;padding:14px 22px;max-width:100%}#over .sm{font-size:16px;padding:13px 13px}.row{max-width:520px}
body.dizzy #bL,body.dizzy #bR{background:#8a4fe0}body.dizzy #bL svg,body.dizzy #bR svg{animation:dz .5s linear infinite}@keyframes dz{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){body.dizzy #pad svg{animation:none!important}}
html{-webkit-text-size-adjust:100%}body,button,canvas{-webkit-touch-callout:none}#turn small{font:700 16px/1.4 Nunito,sans-serif;max-width:17em}
#fg{display:flex;gap:14px;align-items:center;background:var(--paper);border-radius:16px;padding:8px 12px}#fg canvas{width:130px;height:150px;flex:none;background:#cfe3df;border-radius:12px}#fo{flex:1;display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:4px 12px}
#fo div{display:flex;align-items:center;gap:4px}#fo span{flex:1;text-align:center;font-size:15px;line-height:1.15}#fo button{width:44px;height:40px;border-radius:10px;background:var(--sun);font-size:26px;padding:0 0 4px}
.two{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:10px;text-align:left}.pnl{background:var(--paper);border-radius:16px;padding:10px 14px;display:flex;flex-direction:column;gap:6px}.pnl strong{font:400 19px/1.1 "Lilita One",Nunito,sans-serif}
.pnl ul{margin:0;padding-left:18px;font-size:15px;line-height:1.3}.pnl li{margin:3px 0}#over .pnl p{background:none;padding:0;margin:0;font-size:14px;line-height:1.25;max-width:none}.pnl textarea{width:100%;resize:none;font:700 16px/1.25 ui-monospace,Menlo,monospace;color:var(--ink);background:#fff;border:3px solid var(--ink);border-radius:10px;padding:6px 8px;overflow-y:auto;touch-action:pan-y;user-select:text;-webkit-user-select:text;-webkit-touch-callout:default}.pnl .go{margin-top:auto;margin-bottom:5px}.pnl .alt{background:#f0d9c4}
#over .dis{text-align:center;padding:16px 20px;gap:10px}#over .dis p{font-size:17px;line-height:1.4}#over .dis .big{font:400 22px/1.2 "Lilita One",Nunito,sans-serif}
#fs{position:absolute;left:10px;top:10px;z-index:3;width:44px;height:44px;border-radius:12px;background:#fff6eae0;display:none;place-items:center}body.menu #fs{display:grid}body.menu #fs[hidden]{display:none}#fs svg{width:22px;height:22px;fill:none;stroke:var(--ink);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
#del{position:absolute;left:62px;top:10px;z-index:3;height:44px;min-width:44px;padding:0 13px 0 10px;border-radius:12px;background:#fff6eae0;color:var(--ink);font:400 18px/1 "Lilita One",Nunito,sans-serif;display:flex;align-items:center;gap:7px}#del[hidden]{display:none}#fs[hidden]~#del{left:10px}#del svg{width:22px;height:22px;fill:none;stroke:var(--ink);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}#dellink{width:100%;font-size:16px}#toast{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:12;width:max-content;max-width:min(560px,calc(100vw - 32px));background:var(--ink);color:var(--paper);border:3px solid var(--sun);border-radius:14px;padding:10px 16px;font-size:16px;line-height:1.35;text-align:center}#toast[hidden],#turnfs[hidden]{display:none}html:fullscreen{background:var(--ink)}
#over.mapui{justify-content:space-between;padding-top:8px;padding-bottom:12px}#over.mapui h1{font-size:30px}
.cards{display:grid;grid-template-columns:repeat(auto-fit,minmax(128px,1fr));gap:8px}.cards.wide{display:flex;overflow-x:auto;touch-action:pan-x;padding-bottom:4px}.cards.wide .card{flex:0 0 132px}
.card{background:var(--paper);border-radius:14px;padding:7px 8px 8px;display:flex;flex-direction:column;align-items:center;gap:2px}.card.sel{box-shadow:inset 0 0 0 4px var(--sun)}.card strong{font:400 17px/1.1 "Lilita One",Nunito,sans-serif}.card span{font-size:13px;line-height:1.2}
.cards.wide canvas{background:#b9d6d2;border-radius:10px;margin-bottom:3px}.cards.niv .card{flex:0 0 152px;gap:3px;text-align:center}.card em{font:400 22px/30px "Lilita One",Nunito,sans-serif;width:30px;height:30px;border-radius:50%;background:var(--coral);color:#fff}.card.lock em{background:#a08a98}.card.lock strong{color:#7a5a70}.card .nt{font-weight:700;color:#7a3a5a}.buy.lk{font-size:13px}
.card i{display:flex;gap:4px;margin:3px 0}.card i b{width:16px;height:7px;border-radius:4px;background:#dcc9bb}.card i b.on{background:var(--coral)}
#ty li.rate{display:block;text-align:center;border-bottom:2px solid #e8d9c4;padding-bottom:8px;margin-bottom:4px}.stars{display:flex;justify-content:center;gap:4px}.stars i{font-style:normal;font-size:28px;line-height:1;color:#d8cfc2;-webkit-text-stroke:1.5px var(--ink)}.stars i.on{color:var(--sun)}.card .stars i{font-size:20px}.crit{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 10px;margin-top:6px;font-size:13px;color:#a0405a}.crit .ok{color:#2a7a3a}#over.mapui{pointer-events:none}#over.mapui button,#over.mapui .row{pointer-events:auto}body.buzz #pad button{visibility:hidden}
h3.dh{margin:14px 4px 6px;font:20px 'Lilita One',sans-serif;color:var(--paper);text-align:left}.pb{height:7px;border-radius:4px;background:#e4d6c4;overflow:hidden;margin:4px 8px 0}.pb i{display:block;height:100%;background:#2fa866}
.nivrow{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin:6px 0 10px}.nivrow .niv{font:15px 'Lilita One',sans-serif;padding:6px 12px;border-radius:10px;border:2px solid var(--ink,#1d1b2e);background:#efe3c6;color:#1d1b2e;cursor:pointer}.nivrow .niv.on{background:#ffd23d}
.login{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:8px 0}.login input{font:600 17px/1.2 Nunito,system-ui,sans-serif;padding:10px 14px;border-radius:12px;border:2.5px solid #1d1b2e;background:#fff;color:#1d1b2e;width:min(230px,42vw);box-sizing:border-box}.login input:focus{outline:3px solid #ffd23d}
#over.loginui{align-items:flex-end;padding-right:max(14px,3vw);text-align:center}#over.loginui>*{width:min(330px,38vw);max-width:none}#over.loginui h1{font-size:clamp(18px,2.6vw,26px);margin-top:max(44px,9vh)}#over.loginui .card,#over.loginui .panel{padding:10px 12px}#over.loginui .login input{width:100%}#over.loginui #bt{justify-content:center}
@media (max-height:460px){#over.loginui h1{margin-top:38px;margin-bottom:4px}#over.loginui .lgw{display:none}#over.loginui .login{margin:4px 0;gap:6px}#over.loginui .login input{padding:7px 12px;font-size:15px}#over.loginui .st{font-size:13px;margin:2px 0}#over.loginui #bt{gap:6px;margin-top:6px}#over.loginui #bt button{padding:6px 14px;font-size:16px}}
ul.notes{text-align:left;margin:6px 0 2px;padding-left:20px;font-size:15px;line-height:1.35}ul.notes li{margin:5px 0}
#ach{position:fixed;left:50%;top:12px;transform:translateX(-50%);z-index:13;background:var(--ink);color:var(--paper);border:3px solid var(--sun);border-radius:14px;padding:8px 16px;font:400 18px/1.2 "Lilita One",Nunito,sans-serif;white-space:nowrap;box-shadow:0 4px 0 #0006}#ach[hidden]{display:none}#ach span{color:var(--sun)}#ach.in{animation:achin .35s ease-out}@keyframes achin{from{transform:translate(-50%,-80px)}to{transform:translate(-50%,0)}}#back{position:absolute;left:62px;top:10px;z-index:4;height:44px;padding:0 14px;border-radius:12px;background:#fff6eae0;color:var(--ink);font:400 18px/1 "Lilita One",Nunito,sans-serif;box-shadow:0 3px 0 #0005}#back[hidden]{display:none}a.go{display:inline-block;background:var(--sun);color:var(--ink);font:400 22px/1 "Lilita One",Nunito,sans-serif;padding:14px 22px;border-radius:14px;box-shadow:0 4px 0 #0006;text-decoration:none;margin:4px 0 6px}#hs{position:absolute;inset:0;z-index:1}#hs[hidden]{display:none}.hs{position:absolute;background:none;border:0;padding:0;margin:0;cursor:pointer;border-radius:14px;-webkit-tap-highlight-color:transparent}.hs:focus-visible{outline:3px solid var(--sun);outline-offset:2px}.hs span{position:absolute;left:50%;bottom:-9px;transform:translateX(-50%);white-space:nowrap;background:#0b1416b8;color:#fff6ea;font:400 11px/1 "Lilita One",Nunito,sans-serif;padding:3px 7px;border-radius:7px;letter-spacing:.3px;transition:transform .12s}.hs.main span{display:none}#over.homeui .mbtn{position:fixed;top:16px;right:64px;margin:0;font-size:16px;padding:10px 14px}#over.hmenu #bt{display:grid;grid-template-columns:repeat(2,minmax(150px,230px));justify-content:center;gap:10px;max-width:none}#over.hmenu #bt button{margin:0;width:100%;font-size:17px;padding:11px 12px}#over.hmenu #bt button:last-child{grid-column:1/-1;justify-self:center;width:auto;min-width:160px}.hs:hover span,.hs:focus-visible span{transform:translateX(-50%) scale(1.08)}.hs:active span{transform:translateX(-50%) scale(.95)}#over.homeui{pointer-events:none;z-index:2}#over.homeui .row,#over.homeui button{pointer-events:auto}
.card .tb{font-size:12.5px;line-height:1.2;color:#7a3a5a;min-height:30px;margin:2px 0 4px}.bench .inv{display:flex;flex-wrap:wrap;justify-content:center;gap:5px;margin-bottom:8px}.bench .inv span{display:flex;align-items:center;gap:2px;background:var(--paper);border-radius:10px;padding:2px 7px 2px 3px;font-size:15px}.bench .inv canvas{background:none}.card .cost{display:flex;flex-wrap:wrap;justify-content:center;gap:3px;margin:4px 0}.card .cost span{font-size:12px;background:#f1dfd0;border-radius:6px;padding:1px 5px;color:#7a3a5a}.card .cost span.ok{background:#c9efc4;color:#2a5a2a}
.buy{width:100%;min-height:40px;border-radius:10px;background:var(--sun);font-size:16px;margin-top:auto}.buy:disabled{background:#e6d8ca;color:#7a5a70;cursor:default}#pad #bT{font-size:18px}
#ex:empty{display:none}#ex{width:min(420px,100%)}#ex p{margin:auto}
#lb,#ty{list-style:none;margin:0;padding:6px 14px;background:var(--paper);border-radius:14px;text-align:left;font-size:17px}
#lb{max-height:46vh;overflow-y:auto;touch-action:pan-y}
#lb .wv{font-size:14px}#lb li{display:grid;grid-template-columns:26px minmax(0,1fr) auto auto 62px;gap:8px;align-items:center;min-height:42px;border-bottom:2px solid #f0dfcf}
#lb li:last-child,#ty li:last-child{border:0}#lb .rk,#lb .sc,#ty b{font-family:"Lilita One",Nunito,sans-serif;font-weight:400}#lb .sc{text-align:right;font-size:19px}#lb .lv{font-size:14px}#lb .nm{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#bt button.on{background:var(--sun)}
#lb .me{background:var(--sun);margin:0 -14px;padding:0 14px;border-radius:10px}
#ty li{display:flex;justify-content:space-between;padding:5px 0;border-bottom:2px solid #f0dfcf}#ty li:last-child{font-size:22px}
#nf{background:var(--paper);border-radius:14px;padding:12px 14px;text-align:left}#nf div{display:flex;gap:10px;margin-top:8px}
#nf input{flex:1;font:700 20px Nunito,sans-serif;color:var(--ink);background:#fff;border:3px solid var(--ink);border-radius:12px;padding:8px 12px;user-select:text;-webkit-user-select:text;touch-action:auto}
#nf input:focus{outline:3px solid var(--coral)}
@media(orientation:landscape) and (max-height:520px){#over .go{font-size:18px;padding:11px 18px}#ty,#lb{font-size:15px}#ty li{padding:2px 0}#ty li:last-child{font-size:20px}#over p{max-width:none}
#ty{display:grid;grid-template-columns:1fr 1fr;column-gap:28px}#ex{width:min(560px,86vw)}#ex:has(.two),#ex:has(.cards),#ex:has(#fg){width:min(700px,92vw)}#lb{max-height:calc(100vh - 130px)}#lb li{min-height:36px}#over.typing h1,#over.typing #op{display:none}
#over h1{font-size:34px}#over .sm{font-size:16px;padding:12px 11px}#over .row{max-width:none;flex-wrap:wrap}body.menu #over{padding-top:12px}}
#turn{display:none}@media(orientation:portrait) and (pointer:coarse){#turn{position:fixed;inset:0;z-index:9;display:grid;place-content:center;justify-items:center;gap:20px;background:var(--ink);color:var(--paper);font:400 26px/1.2 "Lilita One",Nunito,sans-serif;text-align:center;padding:24px}#turn svg{width:130px;fill:none;stroke:var(--sun);stroke-width:4;stroke-linecap:round;stroke-linejoin:round}}
'''
html=f'''<!DOCTYPE html>
<html lang="da"><head><meta charset="utf-8">
<title>QC mod Verden</title>
<link rel="manifest" href="manifest.webmanifest"><link rel="apple-touch-icon" href="apple-touch-icon.png"><link rel="icon" href="icon-192.png"><meta name="theme-color" content="#1a2440"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="apple-mobile-web-app-title" content="QC mod Verden">
<meta name="claude:search" content="A side-scrolling platform game in Danish with a horror-office title screen full of failed certificates. The player designs a small inspector, man or woman, and walks a map through five randomly drawn themed levels, sometimes a hidden chase level where a man in a suit chases new inspectors shouting FRESH MEAT,, such as a library, a mansion, a nightmare and a junkyard, each with its own boss, before the furious Jan in his meeting room. Five lives and two minutes per level, five mockingly named difficulty levels, a water pistol with endless ammo, upgrades and cosmetics bought with collected stars, potions, a status bar and a leaderboard of names saved on the device. Played with the phone held sideways, by touch or keyboard.">
<meta name="viewport" content="width=device-width,initial-scale=1,user-scalable=no">
<style>{ff}{css}</style></head><body class="menu">
<div id="turn"><svg viewBox="0 0 100 80"><rect x="8" y="30" width="62" height="36" rx="6"/><path d="M62 48h.1M50 10q32-4 38 26M80 29l8 8 6-10"/></svg>Vend telefonen på siden<small>Sker der ikke noget, så slå telefonens rotationslås fra.</small><button class="go" id="turnfs" hidden>Fuldskærm</button></div>
<div id="toast" role="status" hidden></div>
<div id="stage"><canvas id="c" aria-label="Spillebane"></canvas>
<button id="fs" aria-label="Fuldskærm"></button><div id="ach" role="status" hidden></div><button id="del" hidden aria-label="Del spillet"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3M7.5 7 12 2.5 16.5 7M6 11H4.5v9.5h15V11H18"/></svg><span>Del</span></button><button id="back" hidden aria-label="Tilbage til menuen">‹ Menu</button><div id="hs" hidden></div><div id="over"><h1 id="ot">QC mod Verden</h1><p id="op"></p><div id="ex"></div><div class="row" id="bt"></div></div>
'''+old[old.index('<div id="tools">'):old.index('<script>')].replace('aria-label="Kast TE-stjerne">TE<','aria-label="Skyd">Skyd<')+'<script>'+js+'</script></body></html>'
import time
BUILDV=_jj.load(open('../kladde/version.json'))['v'] if CHECK else time.strftime('%Y%m%d%H%M%S')
html=html.replace('__BUILD__',BUILDV)
import json as _j
NOTES=_j.load(open('notes.json'))
html=html.replace('__NOTES__',_j.dumps(NOTES,ensure_ascii=False))
ver=_j.dumps({'v':BUILDV,'n':NOTES},ensure_ascii=False)
if CHECK:
    bad=[n for n,t in(('index.html',html),('version.json',ver)) if open('../kladde/'+n).read()!=t]
    print('AFVIGER: '+', '.join(bad) if bad else 'ENS: kladden svarer præcis til kilden',BUILDV);sys.exit(bool(bad))
for n,t in(('index.html',html),('version.json',ver)):
    with open(OUT+n,'w',newline='\n') as o:o.write(t)
print(len(html),BUILDV)
