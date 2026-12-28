"""Kører alle test af kladden, nogle ad gangen, og skriver en samlet oversigt.

python tools/alletest.py [mappe til rapporter]     standard: en midlertidig mappe
Kræver Playwright og Microsoft Edge eller Chromium.
"""
import re,subprocess,sys,tempfile,time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
T=Path(__file__).resolve().parent
BOSSER='tang bo jul jari palle luther lasse morten jorgen jhh piet kasper tl gl amr tr'.split()
SÆT=[('kampen er uændret',['kamptest.py']),('kampen er ens med ny tegning',['kamptest.py','--ny']),('bosser 1-8',['bosstest.py',*BOSSER[:8]]),('bosser 9-16',['bosstest.py',*BOSSER[8:]]),('Banditten',['bandittest.py']),('spilleren',['spillertest.py']),
 ('pynt',['udstyrstest.py','pynt','andet']),('rustning og våben',['udstyrstest.py','rust','kamp','billede']),('Del-knappen',['deltest.py']),
 ('alkymisten',['alkymitest.py']),('fase 5',['fase5test.py']),('fase 6',['fase6test.py']),('fase 6 balance',['balance6.py']),('sprog og Luthers flasker',['sprogtest.py']),('hjem og kort',['korttest.py']),('fund fra gennemgangen',['fundtest.py']),('hele spillet samlet',['samlettest.py']),('alle skærme',['qa.py','kladde','{ud}/qa'])]
def kør(a):
    navn,c=a;t=time.time()
    try:
        r=subprocess.run([sys.executable,'-X','utf8',str(T/c[0]),*[x.replace('{ud}',str(UD)) for x in c[1:]]],capture_output=True,encoding='utf-8',errors='replace',timeout=400,cwd=T.parent);ud,kode=r.stdout+r.stderr,r.returncode
    except subprocess.TimeoutExpired as e:ud,kode=f'FAIL tidsgrænsen på 400 sekunder blev overskredet\n{e.stdout or ""}',1
    (UD/(re.sub(r'\W+','-',navn)+'.txt')).write_text(ud,encoding='utf-8');return navn,kode,ud,time.time()-t
if __name__=='__main__':
    UD=Path(sys.argv[1] if len(sys.argv)>1 else tempfile.mkdtemp(prefix='qc-test-'));UD.mkdir(parents=True,exist_ok=True);bad=0
    with ThreadPoolExecutor(3) as e:
        for navn,kode,ud,t in e.map(kør,[x for x in SÆT if (T/x[1][0]).is_file()]):
            p,f=len(re.findall(r'^PASS',ud,re.M)),re.findall(r'^FAIL.*',ud,re.M);bad+=bool(kode or f);print('FAIL' if kode or f else 'PASS',f'{navn}: {p} PASS, {len(f)} FAIL ({t:.0f} s)',flush=True)
            for x in f[:8]:print('   ',x[:220])
            if kode and not f:print('   ',ud.strip()[-500:])
    print('Rapporter:',UD);sys.exit(bool(bad))
