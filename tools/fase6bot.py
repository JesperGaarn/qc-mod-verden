"""En automatisk spiller til fase 6. Den ser kun det, en spiller kan se, og reagerer med forsinkelse. Målingerne er beregninger, ikke rigtige spillere.

python tools/fase6bot.py       skriver tabellen til skærmen og docs/fase6/maalinger.json (ca. 1 minut)
"""
import json,sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent));import arena,kamptest,fase5test
from alkymitest import server
from playwright.sync_api import sync_playwright
BOT="""()=>{window.UDSTYR={intet:{},sjælden:{hjelm:'h2',våben:0},alt:0};
 window.SÆT=(r)=>{const Q=NT.SHOP,A=NT.AIT;Q.eq={};Q.arm=[];for(const k in A)if(k!=='pen'&&A[k][2]===r&&!Q.eq[A[k][0]]){Q.eq[A[k][0]]=k;Q.arm.push(k)}NT.saveShop()};
 // re: reaktionstid i sekunder. svip: andel af farer, den overser.
 window.SPIL=(x,re,svip,maks=240)=>{NT.f6Start(x);let S=NT.S;S.cd3=0;const K=NT.keys,set=new Map();K.l=K.r=K.t=K.j=0;let skudt=0,lt=S.max,ramt=0,i=0,mål=null,frem=0;const L=S.L,F=S.f6;S.p.vx=0;
  for(;i<maks*120&&NT.S===S&&S.mode==='play';i++){const p=S.p,b=S.boss;S.cw=S.tw=99;if(!b){NT.step(D);continue}
   if(i%6===0){const ser=h=>{if(!set.has(h))set.set(h,Math.random()<svip);return !set.get(h)&&(h.t>=re||h.tell===0)};
    const fare=x=>{let c=0;for(const h of F.h){if(!ser(h))continue;const snart=h.tell-h.t<.75;if(h.k==='søjle'&&snart&&Math.abs(x-h.x)<h.w+14)c+=100;if(h.k==='skrot'&&snart&&Math.abs(x-h.x)<(h.w||17)+17)c+=80;if(h.k==='zone'&&x>h.x0-14&&x<h.x1+14&&!(h.s==='kværn'&&F.pl.some(q=>!q.væk&&x>q.x&&x<q.x+q.w)))c+=100;if(h.k==='alt'&&!h.fri.some(q=>Math.abs(x-q)<30))c+=100;if((h.k==='hvirvel')&&!F.pl.some(q=>x>q.x+4&&x<q.x+q.w-4))c+=60}
     if(Math.abs(x-b.x)<b.w/2+40)c+=50;return c};
    const kraft=/^(træk|skub|blæs)/.test(b.st)&&(b.t>re||F.kraft),gulv=F.h.some(h=>h.k==='gulv'&&ser(h)&&!h.takt),pl=F.pl.filter(q=>!q.væk);let bedst=1e9;const vent=F.v.find(v=>v.s===F.mål?.[0]),op=vent&&!(b.åben>0)&&b.st!=='overT';mål=p.x;
    for(let x=L.A0+18;x<=L.A1-18;x+=9){let c=fare(x)+Math.abs(x-p.x)*.05+Math.abs(Math.abs(x-b.x)-170)*.03;if((kraft||gulv)&&pl.length&&!pl.some(q=>x>q.x+5&&x<q.x+q.w-5))c+=70;if(op)c+=Math.min(40,Math.abs(x-vent.x)*.4);if(c<bedst){bedst=c;mål=x}}
    if(op&&fare(vent.x)<50&&Math.abs(mål-vent.x)<12)mål=vent.x;const dx=mål-p.x;K.l=dx<-7?1:0;K.r=dx>7?1:0;if(!K.l&&!K.r&&Math.sign(b.x-p.x)!==p.f)K[b.x<p.x?'l':'r']=1;
    if(op&&vent.y<0&&Math.abs(p.x-vent.x)<34&&p.on&&p.y>-10&&fare(vent.x)<50)NT.jump();K.t=1;K.j=1}
   for(const h of F.h){if(!set.has(h)||set.get(h)||!S.p.on)continue;if((h.k==='bølge'||h.k==='kugle')&&h.t>=h.tell&&Math.abs(h.x-p.x)<62&&Math.sign(h.v)===Math.sign(p.x-h.x))NT.jump();if(h.k==='gulv'&&(h.takt||!F.pl.some(q=>!q.væk&&p.x>q.x-3&&p.x<q.x+q.w+3))&&h.tell-h.t<.12&&h.tell>h.t)NT.jump()}
   if(!F.def)for(const s of S.bsh||[])if(p.on&&Math.abs(s.x-p.x)<60&&s.y>p.y-60)NT.jump();
   const f=S.life;NT.step(D);if(S.life<f-.01)ramt++}
  K.l=K.r=K.t=K.j=0;const b=S.boss;return{vandt:S.mode==='won',tid:+(i/120).toFixed(1),ramt,liv:+Math.max(0,S.life).toFixed(1),skade:b?Math.round(b.max-Math.max(0,b.hp)):0,rest:b?+(Math.max(0,b.hp)/b.max).toFixed(2):1,mek:{...F.mek},why:S.why}}}"""
def side(b,s):
    g=fase5test.side(b,s,844,390);g.evaluate(BOT);g.evaluate("()=>{NULSTIL();NT.F5.xp=0;window.requestAnimationFrame=()=>0}");return g
def job(j):
    boss,n,ud,re,svip,antal=j;s=server()
    with sync_playwright() as p:
        b=kamptest.browser(p);g=side(b,s);g.evaluate("r=>{if(r>=0)SÆT(r)}",ud)
        wb=boss=='vind';r=g.evaluate("([k,n,re,sv,a,wb])=>{const r=[];for(let i=0;i<a;i++)r.push(SPIL({type:wb?'wb':'jagt',boss:k,n,øv:1},re,sv,wb?155:240));return r}",[boss,n,re,svip,antal,wb])
        b.close()
    s.shutdown();m=lambda k:sorted(x[k] for x in r)[len(r)//2]
    return dict(boss=boss,n=n,udstyr={-1:'intet',0:'almindelig',1:'sjælden',2:'episk'}[ud],spiller='øvet' if re<.3 else 'ny',vundet=sum(x['vandt'] for x in r)/len(r),tid=m('tid'),ramt=m('ramt'),skade=m('skade'),skader=sorted(x['skade'] for x in r),rest=m('rest'),mek=[x['mek'] for x in r][:1])
J=[(k,n,ud,re,sv,16) for k in('magnet','tryk') for n,uds in((0,(-1,0)),(1,(0,1)),(2,(1,2)),(3,(1,2))) for ud in uds for re,sv in((.2,.05),(.4,.25))]+[('vind',0,-1,re,sv,16) for re,sv in((.2,.05),(.4,.25))]
if __name__=='__main__':
    with ProcessPoolExecutor(6) as e:R=list(e.map(job,J))
    for r in R:print(f"{r['boss']:7}{r['n']} {r['udstyr']:11}{r['spiller']:6} vundet {r['vundet']:.0%} tid {r['tid']:>5} ramt {r['ramt']} skade {r['skade']} rest {r['rest']}",r['mek'] if r['boss']=='vind' else '',flush=True)
    d=arena.ROOT/'docs/fase6';d.mkdir(parents=True,exist_ok=True);(d/'maalinger.json').write_text(json.dumps(R,ensure_ascii=False,indent=1),encoding='utf-8')
