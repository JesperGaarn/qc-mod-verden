"""Testene er skrevet på dansk, men nye spillere får engelsk. Importeres modulet, starter hver testside på dansk, hvis testen ikke selv vælger sprog (dansk.til=False slår det fra)."""
from playwright.sync_api import Browser
JS="try{if(!localStorage.getItem('qcLang'))localStorage.setItem('qcLang','\"da\"')}catch(e){}"
til=True
def _pak(navn):
    f=getattr(Browser,navn)
    def g(self,*a,**k):r=f(self,*a,**k);til and r.add_init_script(JS);return r
    setattr(Browser,navn,g)
_pak('new_page');_pak('new_context')
