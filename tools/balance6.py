"""Regner fase 6's økonomi ud pr. time og sammenligner med banerne i fase 5.

python tools/balance6.py       skriver docs/fase6/BALANCE.md. Bruger kamptiderne i docs/fase6/maalinger.json (tools/fase6bot.py) og tallene i spillet.
Det er en beregning og ikke en måling af rigtige spillere.
"""
import json,random,statistics as st,sys
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent));import kamptest,fase5test
from alkymitest import server
from playwright.sync_api import sync_playwright
R=Path(__file__).resolve().parents[1];PAUSE=25;BANE=dict(xp=3350,værktøj=765,del_=30) # banerne pr. time, udledt af docs/fase5/BALANCE.md
def main():
    s=server()
    with sync_playwright() as p:
        b=kamptest.browser(p);g=fase5test.side(b,s);T,A,B,XP,hp=g.evaluate("()=>[NT.F6TAL,Object.fromEntries(Object.keys(NT.AIT).filter(k=>k!=='pen').map(k=>[k,{r:NT.AIT[k][2],v:NT.f6Værdi(k),p:NT.f6BygPris(k)}])),NT.F6B,Array.from({length:19},(_,i)=>NT.f5Skal(i+1)),NT.F6N]");b.close()
    s.shutdown();M=json.loads((R/'docs/fase6/maalinger.json').read_text(encoding='utf-8'));N=[h['n'] for h in hp];ud=['# Fase 6: balance','','Lavet af `tools/balance6.py`. Kamptid og chance for sejr er målt med en automatisk spiller (`tools/fase6bot.py`), **ikke med mennesker**. Mellem to kampe er der regnet med '+str(PAUSE)+' sekunder.','','## Kampene','| Boss | Trin | Udstyr | Øvet: vundet / sek. | Ny: vundet / sek. |','|---|---|---|---|---|']
    par={}
    for m in M:
        if m['boss']!='vind':par.setdefault((m['boss'],m['n'],m['udstyr']),{})[m['spiller']]=m
    for(k,n,u),v in par.items():ud.append(f"| {B[k]['boss']} | {N[n]} | {u} | {v['øvet']['vundet']:.0%} / {v['øvet']['tid']:.0f} | {v['ny']['vundet']:.0%} / {v['ny']['tid']:.0f} |")
    ud+=['','## Udbytte pr. time for en øvet spiller','| | Erfaring | Værktøj | Kerner/ventiler | Bossdele | Niveau 20 alene herfra | Alle 16 jagtdele alene herfra |','|---|---|---|---|---|---|---|',f"| Banerne i fase 5 | {BANE['xp']} | {BANE['værktøj']} | 0 | {BANE['del_']} | 28 timer | |"]
    r=random.Random(6);alt=[]
    for n in range(4):
        v=[m for m in M if m['n']==n and m['boss']!='vind' and m['spiller']=='øvet'];tid=st.mean(m['tid']+PAUSE for m in v);sejr=st.mean(m['vundet'] for m in v);ph=3600/tid*sejr;L=[]
        for _ in range(300):
            ej=set();tør={'magnet':0,'tryk':0};w=0.;fr={'magnet':0,'tryk':0};i=0
            alle=[k for b in tør for k in B[b]['loot']]
            while len(ej)<16 and i<9000:
                b=min(tør,key=lambda q:(sum(k in ej for k in B[q]['loot']),i%2));i+=1;fr[b]+=T['frag'][n];w+=T['værk'][n];l=[k for k in B[b]['loot'] if A[k]['r']<2 or T['episk'][n]>0];fri=[k for k in l if k not in ej];sik=tør[b]>=T['sikker']-1;tør[b]+=1
                if sik or r.random()<T['drop'][n]:
                    q=2 if r.random()<T['episk'][n] else 1;h=fri if sik and fri else l;c=[k for k in h if A[k]['r']==q] or h;k=r.choice(c)
                    if k in ej:w+=sum(A[k]['v'])
                    else:ej.add(k)
                    if k not in ej or not fri or sik:tør[b]=0
                for k in alle:
                    p=A[k]['p']
                    if k not in ej and fr[p['b']]>=p['fr'] and w>=sum(p['m']):ej.add(k);fr[p['b']]-=p['fr'];w-=sum(p['m'])
            L.append(i/ph)
        xp=ph*(T['xp'][n]+3);alt.append((xp,st.median(L),ph*T['værk'][n]));ud.append(f"| Bossjagt, {N[n]} | {xp:.0f} | {ph*T['værk'][n]:.0f} | {ph*T['frag'][n]:.0f} | {ph*T['bossdel'][n]:.0f} | {sum(XP)/xp:.0f} timer | {st.median(L):.1f} timer |")
    et=3600/70;ud.append(f"| Dybet, 10 etager ad gangen (70 sek. pr. etage, skøn) | {et*T['dyb']['xp']:.0f} | {et*1.7:.0f} | {et*.9:.0f} | {et*.4:.0f} | {sum(XP)/(et*T['dyb']['xp']):.0f} timer | |")
    v=[m for m in M if m['boss']=='vind'];ud+=['','## World Boss 2.0','| Spiller | Typisk skade | Mindst / mest |','|---|---|---|']+[f"| {m['spiller']} | {m['skade']} | {m['skader'][0]} / {m['skader'][-1]} |" for m in v]
    ud+=['',f"Fælles liv er {T['wb']['hpBase']} + {T['wb']['hpPr']} pr. aktiv spiller. Med tre almindelige forsøg falder bossen som regel, men ikke uden spillerens hjælp (prøvet på 80 uger i `fase6test.py`).",'','## Genbrug',f"Genbrug giver {T['genbrug']:.0%} af prisen, rundet ned. At bygge koster halv pris og kerner. Derfor kan man ikke bygge og genbruge med overskud, og en bygget del er aldrig en dublet.",'','## Regler, tallene skal holde','- Ingen form for jagt må give mere erfaring i timen end banerne.','- Jagtens værktøj skal være under halvdelen af banernes.','- Normal giver aldrig episk udrustning.']
    ok=all(x[0]<BANE['xp'] and x[2]<BANE['værktøj']/2 for x in alt) and T['episk'][0]==0;(R/'docs/fase6/BALANCE.md').write_text('\n'.join(ud)+'\n',encoding='utf-8',newline='\n');print('\n'.join(ud));print('PASS' if ok else 'FAIL','de tre regler holder');return ok
if __name__=='__main__':sys.exit(not main())
