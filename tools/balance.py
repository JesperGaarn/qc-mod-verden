"""Regner fase 5's balance ud: hvad alt koster, hvad en runde giver, og hvor lang tid det hele tager. Før og efter.

python tools/balance.py        skriver docs/fase5/BALANCE.md. Samme tal hver gang (faste frø).
Priser, banernes indhold og erfaringskurven læses direkte af spillet. Resten er en model, og dens antagelser står i ANTAG.
Det er en beregning og ikke en måling af rigtige spillere.
"""
import json,random,statistics as st,subprocess,sys,threading
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent));import spil
from playwright.sync_api import sync_playwright
R=Path(__file__).resolve().parents[1];FØR='b9d6db9'
ANTAG=dict(minutter_pr_bane=1.9,indsamlet=.75,te_til_butik=.55,urørt=.15,missioner_pr_time=2,timer_pr_uge=7,diplomer_færdige_efter_timer=60)
UDTRÆK="""()=>{const N=NT,o={baner:[],pris:{},del:{},diplom:0};N.LV.forEach((d,i)=>{if(i===12)return;N.run={order:[i,9,10],rate:[],lv:0,score:0,st:0,st0:0,w:1,up:{}};N.fresh(0,false,i);const S=N.S;o.baner.push([d.kind,S.gear.length,d.kind==='surf'||d.kind==='skate'?0:1])});
 for(const k in N.CAT)for(const x of N.CAT[k][2])if(x[1]>0&&!x[2])o.pris[x[0]]=x[1];for(const k in N.AIT)if(k!=='pen')o.del[k]=[N.AIT[k][2],N.AIT[k][4].reduce((a,b)=>a+b,0),N.AIT[k][6]||0,N.AIT[k][5]];
 o.xp=[];for(let l=1;l<20;l++)o.xp.push(N.f5Skal?N.f5Skal(l):40+20*l);o.tal=N.F5TAL||null;return o}"""
def læs():
    s=spil.server(0);gl=subprocess.run(['git','show',FØR+':kladde/index.html'],capture_output=True,cwd=R,check=True).stdout.decode('utf-8');threading.Thread(target=s.serve_forever,daemon=True).start();ud=[]
    with sync_playwright() as p:
        b=p.chromium.launch(channel='msedge')
        for gammel in(1,0):
            g=b.new_page()
            if gammel:g.route('**/index.html*',lambda r:r.fulfill(body=gl,content_type='text/html; charset=utf-8'))
            g.goto(f'http://127.0.0.1:{s.server_port}/index.html#test');g.wait_for_function('!!window.NT');ud.append(g.evaluate(UDTRÆK));g.close()
        b.close()
    s.shutdown();ud[0]['tal']=None;return ud
def spiller(a):
    d,frø,igen=a;r=random.Random(frø);A=ANTAG;T=d['tal'];ny=T is not None;t=værk=te=del_=xp=tør=0;ejer=[];kos=sorted(d['pris'].values());alle=d['del'];m={};lv=1;sæt=sorted(alle,key=lambda k:(alle[k][0],alle[k][1]));runde=0;sidst=0;uger=0;nTE=0;købt=0
    drop,dropi,pity=(T['drop'],T['dropIgen'],T['sikker']) if ny else(.18,.08,5)
    while t<600 and len(m)<7:
        runde+=1;w=min(4,runde)
        for k,antal,boss in(d['baner'] if not igen else d['baner'][:1]*18):
            t+=A['minutter_pr_bane']/60;n=round(antal*A['indsamlet']);rent=r.random()<A['urørt'];værk+=(-(-n//2) if ny else n) if igen else n;x=(60 if boss else 40)+(10 if rent else 0);x=x*(1+.25*(w-1)) if ny else x;xp+=x/2 if igen else x;te+=2*A['te_til_butik']
            if boss:
                værk+=1 if igen else 1+w
                if ny and(not igen or r.random()<T['bossdelIgen']):del_+=1
                sikker=not igen and tør>=pity-1;tør+=not igen
                if sikker or r.random()<(dropi if igen else drop):
                    c=r.random();q=0 if c<.7 else 1 if c<.94 else 2;fri=[k for z in range(q,-1,-1) for k in alle if alle[k][0]==z and alle[k][3]<=w and k not in ejer]
                    if fri:
                        ejer.append(r.choice([k for k in fri if alle[k][0]==alle[fri[0]][0]]));tør=0 if not igen else tør
                    elif ny:del_+=T['ejet']
                    else:værk+=3;tør=0
            while sidst+1<=t and not igen:
                sidst+=1;te+=3*A['missioner_pr_time'];værk+=3*A['missioner_pr_time'];xp+=40*A['missioner_pr_time']
                if sidst%A['timer_pr_uge']==0:te+=24;værk+=18;xp+=300
            if not igen:
                g=d['diplom']*min(1,t/A['diplomer_færdige_efter_timer']);te+=g-nTE;nTE=g
            for k in sæt:
                if k in ejer:continue
                if værk>=alle[k][1] and del_>=alle[k][2] and w>=min(3,alle[k][3]):værk-=alle[k][1];del_-=alle[k][2];ejer.append(k)
                else:break
            while købt<len(kos) and te>=kos[købt]:te-=kos[købt];købt+=1
            s=xp;l=1
            for c in d['xp']:
                if s<c:break
                s-=c;l+=1
            for navn,ok in(('første del',ejer),('alle almindelige',sum(alle[k][0]==0 for k in ejer)==8),('halvdelen af udrustningen',len(ejer)>=14),('al udrustning',len(ejer)==len(alle)),('karakterniveau 10',l>=10),('karakterniveau 20',l>=20),('al pynt i butikken',købt==len(kos))):
                if ok and navn not in m:m[navn]=t
    return m
MÅL=['første del','alle almindelige','halvdelen af udrustningen','al udrustning','karakterniveau 10','karakterniveau 20','al pynt i butikken']
def main():
    data=læs();kilde=(R/'game-src/game.js').read_text(encoding='utf-8');linjer=[];N=200
    for d in data:d['diplom']=DIPLOM
    with ProcessPoolExecutor(4) as e:res=[[list(e.map(spiller,[(d,i,ig) for i in range(N)],chunksize=25)) for ig in(0,1)] for d in data]
    def tid(l,k,ig):
        v=sorted(x.get(k,600) for x in l);return 'over 600' if v[len(v)//2]>=600 else f'{st.median(v):.1f} ({v[N//20]:.1f}–{v[-N//20]:.1f})'
    før,ny=data;s=lambda d,r:sum(x[1] for x in d['del'].values() if x[0]==r);b=lambda d,r:sum(x[2] for x in d['del'].values() if x[0]==r)
    ud=['# Fase 5: balance','','Lavet af `tools/balance.py`. Før er `'+FØR+'`, efter er den nuværende kladde. Priser og baner er læst af spillet. Tiderne er en beregning med 200 tænkte spillere, **ikke målt på mennesker**.','','## Hvad det koster','| | Før | Efter |','|---|---|---|']
    for r,n in enumerate(('Almindelig udrustning, 8 dele','Sjælden udrustning, 8 dele','Episk udrustning, 8 dele','Unik udrustning, 3 dele')):ud.append(f'| {n} | {s(før,r)} værktøj | {s(ny,r)} værktøj'+(f' og {b(ny,r)} bossdele' if b(ny,r) else '')+' |')
    ud+=[f'| Al pynt, der købes for TE ({len(ny["pris"])} ting) | {sum(før["pris"].values())} TE | {sum(ny["pris"].values())} TE |',f'| Erfaring til niveau 20 | {sum(før["xp"])} | {sum(ny["xp"])} |','| Udrustning fra en ny bossejr | 18 % | 9 % |','| Udrustning, når en bane spilles igen | 8 % | 2,5 % |','| Sikker del senest | 5. kuffert | 12. kuffert |','| Værktøj, når en bane spilles igen | alt | halvdelen |','| Heldig hånd | +4 % pr. trin | +2 % pr. trin |','','## Forventet tid i timer','Midterste spiller, og i parentes det spænd, som 90 % ligger i. En runde er alle baner én gang, ca. 35 minutter. Runde 1 spilles på niveau 1, runde 2 på niveau 2 og fra runde 4 på niveau 4.','| Mål | Før | Efter |','|---|---|---|']
    for k in MÅL:ud.append(f'| {k[0].upper()+k[1:]} | {tid(res[0][0],k,0)} | {tid(res[1][0],k,0)} |')
    ud+=['','### Den samme bane om og om igen','Her er der ingen missioner og diplomer med. Det skal ikke kunne betale sig frem for at spille varieret.','| Mål | Før | Efter |','|---|---|---|']
    for k in('første del','al udrustning','karakterniveau 20'):ud.append(f'| {k[0].upper()+k[1:]} | {tid(res[0][1],k,1)} | {tid(res[1][1],k,1)} |')
    ud+=['','## Antagelser','| Antagelse | Værdi |','|---|---|',*[f'| {k.replace("_"," ")} | {v} |' for k,v in ANTAG.items()],f'| TE fra diplomer i alt | {DIPLOM} |','','Banens tid, hvor meget man samler, og hvor mange TE der bliver tilbage til butikken, er skøn. Kun rigtige spillere kan afgøre, om det føles rigtigt.','','## Gemte spil','Intet ejerskab ændres. Værktøj, TE, udrustning og pynt er de samme. Erfaring fra den gamle kurve regnes om, så niveau, talentpoint og andelen mod næste niveau bevares.']
    (R/'docs/fase5/BALANCE.md').write_text('\n'.join(ud)+'\n',encoding='utf-8',newline='\n');print('\n'.join(ud))
def diplom():
    s=spil.server(0);threading.Thread(target=s.serve_forever,daemon=True).start()
    with sync_playwright() as p:
        b=p.chromium.launch(channel='msedge');g=b.new_page();g.goto(f'http://127.0.0.1:{s.server_port}/index.html#test');g.wait_for_function('!!window.NT');v=g.evaluate("NT.DIPLOMTE");b.close()
    s.shutdown();return v
if __name__=='__main__':
    DIPLOM=diplom();main()
