# Fase 4 – tegninger til de øvrige bosser

Til ChatGPT. Tangs ark (`art/phase4-tang-scanner`) er pakket og testet, og **samme opskrift skal bruges igen**. Alt her passer til `docs/fase4/kontrakt.json`, som programmet læser.
Billederne nedenfor viser bossen, som spillet tegner den i dag. Den stiplede ramme er feltet, hvor bossen kan rammes, og stregen er gulvet. **Felter, timing og angreb ændres ikke.**

## Regler for alle ark
1. PNG, RGBA, 1774 x 887, 4 x 2 lige store felter (443 x 443). Én pose pr. felt, i præcis den rækkefølge tabellen viser. Tomme felter er helt tomme.
2. Bossen vender mod **højre** (undtagen hvor der står andet). Ingen skygge, tekst, logo eller fartstreger.
3. **Samme målestok i alle bossens ark.** Hovedet skal være lige stort overalt. Programmet bruger én fælles skala.
4. Mindst 10 px luft til feltets kant. Ingen pose må røre nabofeltet.
5. Kroppen (uden arme) skal være cirka lige så bred som feltet. Tang i `a8772dc` er et godt eksempel.
6. Fødderne står på samme linje i idle, walk og alle poser på gulvet.
7. **Varsler skal kunne kendes på omridset alene**, også første billede. Spilleren skal nå at reagere.
8. Baggrunden skal være helt gennemsigtig. Den svage støj i `tang-reach-crouch-leap` kunne renses, men helst ikke igen.
9. Stil: som Tang og QC-spilleren, stilguiden i `AI-GUIDE.md` afsnit 2.
10. `walk`: seks billeder i en hel gangcyklus: højre fod frem, passerer, løft, venstre fod frem, passerer, løft. Fødderne skal skifte side. Tang har tre næsten ens passager i walk1, walk3 og walk5; gør dem gerne mere forskellige.
11. `idle`: samme stilling med små ændringer (åndedræt, blink, blik). `crouch`: samler kraft til hop. `hurt`: ramt. `dead`: slået ud, men venligt.

Levér på en gren `art/phase4-<boss>` i `docs/concepts/fase4-sprite-sources/<boss>/` med filnavnene fra tabellen.
Kontrol: `python tools/pak.py kilder <boss> <mappe> ud.png` stopper, hvis en pose mangler eller ligger forkert.

## Rækkefølge
| Pakke | Bosser | Hvorfor |
|---|---|---|
| 1 | Lasse Bo, Julian, Jari | Aftalt i #11 |
| 2 | Palle, Luther, Jørgen | Få angreb, ingen køretøjer |
| 3 | Stagis, Lasse, Kasper | Køretøjer og Glimt |
| 4 | Jan, Piet | Finalebosser |
| 5 | Team Lead, Group Lead, AMR, TR | **Frigivet til tegning efter pakke 4** (godkendt af Jesper, videregivet af ChatGPT i #11 den 27. december). Hver rolle får ét fast udseende |

## Bosserne

### Lasse Bo (`bo`)

![Lasse Bo i spillet i dag](forlaeg/bo.png)

- **Udseende:** glad mand med kort lysebrunt hår, **almindelig kraftig, ikke overdrevet** (rettelse fra Jesper via #11), orange-rød polo med hvid krave, blå bukser, sorte sko. Ansigt og tøj efter portrættet `kladde/img/bosses/bo.png`.
- **Særligt:** Feltet er 68 x 102. Få bredden fra stilling, arme og løs polo, ikke fra en stor mave.
- **Størrelse:** 133 enheder høj i idle. Tegn idle cirka **350 px høj** og brug samme målestok i alle ark.

| Ark | Øverste række | Nederste række |
|---|---|---|
| `bo-basis.png` | idle0, idle1, idle2, idle3 | hurt0, dead0, crouch0, crouch1 |
| `bo-gang.png` | walk0, walk1, walk2, walk3 | walk4, walk5, leap_up0, leap_down0 |
| `bo-angreb.png` | fart_tell0, fart_tell1, ball_tell0, ball_tell1 | ball_release0, mosle_tell0, mosle0, mosle1 |

- `fart_tell` (2) : vender RYGGEN mod højre, bøjer sig frem og skubber bagdelen ud mod højre, kigger drilsk tilbage, andet billede med lettet grin.
- `ball_tell` (2) + `ball_release` : løfter badebolden over hovedet; release: armen fremme efter kastet. Genstanden tegnes IKKE med, hånden er tom og åben om den; spillet lægger den i hånden.
- `mosle_tell` (1) : sænker skulderen, armene klar til brydekamp.
- `mosle` (2, gentages): stormløb foroverbøjet, to løbeskridt.

### Julian (`jul`)

![Julian i spillet i dag](forlaeg/jul.png)

- **Udseende:** slank ung mand, **skaldet uden hårtotter, rød kasket med skyggen FREMAD** (rettelse fra Jesper via #11), runde briller, blå hættetrøje, mørke bukser, hvide sko. Ansigt og tøj efter portrættet `kladde/img/bosses/jul.png`, men IKKE hår og kasket: portrættet er forkert dér og skal også rettes.
- **Særligt:** Smal krop, feltet er 52 x 112.
- **Størrelse:** 133 enheder høj i idle. Tegn idle cirka **380 px høj** og brug samme målestok i alle ark.

| Ark | Øverste række | Nederste række |
|---|---|---|
| `jul-basis.png` | idle0, idle1, idle2, idle3 | hurt0, dead0, crouch0, crouch1 |
| `jul-gang.png` | walk0, walk1, walk2, walk3 | walk4, walk5, leap_up0, leap_down0 |
| `jul-angreb.png` | flat_tell0, flat_tell1, flat_release0, lob_tell0 | lob_tell1, lob_release0, (tom), (tom) |

- `flat_tell` (2) + `flat_release` : holder en værktøjskuffert lavt BAG kroppen (venstre side), klar til at skubbe den langs gulvet; release: armen strakt lavt fremad. Genstanden tegnes IKKE med, hånden er tom og åben om den; spillet lægger den i hånden.
- `lob_tell` (2) + `lob_release` : løfter en værktøjskuffert over hovedet; release: armen fremme efter kastet. Genstanden tegnes IKKE med, hånden er tom og åben om den; spillet lægger den i hånden.

### Jari (`jari`)

![Jari i spillet i dag](forlaeg/jari.png)

- **Udseende:** skaldet mand, røde briller, pandelampe, mørkeblåt arbejdstøj, gul refleksvest med hvide striber. Ansigt og tøj efter portrættet `kladde/img/bosses/jari.png`.
- **Særligt:** Lygten i forreste hånd og tjeklisten ved hoften tegnes med (uden tekst). Lyskeglen tegner spillet. Feltet er 50 x 108, i spin er det 46 højt.
- **Størrelse:** 129 enheder høj i idle. Tegn idle cirka **330 px høj** og brug samme målestok i alle ark.

| Ark | Øverste række | Nederste række |
|---|---|---|
| `jari-basis.png` | idle0, idle1, idle2, idle3 | hurt0, dead0, crouch0, crouch1 |
| `jari-gang.png` | walk0, walk1, walk2, walk3 | walk4, walk5, leap_up0, leap_down0 |
| `jari-angreb.png` | spin_tell0, spin_tell1, tag_tell0, tag_tell1 | tag_release0, spin0, spin1, (tom) |

- `spin_tell` (2) : bukker sig og gør klar til at kaste sig på rullebrættet.
- `tag_tell` (2) + `tag_release` : løfter en mærkeseddel over hovedet; release: armen fremme. Genstanden tegnes IKKE med, hånden er tom og åben om den; spillet lægger den i hånden.
- `spin` (2, gentages): ligger fladt på maven på et rødt rullebræt med hjul, hovedet og lygten mod højre, højst 52 enheder høj og 143 bred.

### Palle (`palle`)

![Palle i spillet i dag](forlaeg/palle.png)

- **Udseende:** **kort, almindelig kollega** med normal kropsbygning (rettelse fra Jesper via #11), kort gråt hår, sorte briller, grå skægstubbe, mørkeblå skjorte, olivengrønne bukser, sorte sko. Ansigt og tøj efter portrættet `kladde/img/bosses/palle.png`.
- **Særligt:** MEGET LAV figur: 78 enheder, cirka halvt så høj som Tang. Ansigt og tøj som portrættet, men kort krop i almindelige proportioner, ikke en kugle. Feltet er 48 x 66.
- **Størrelse:** 78 enheder høj i idle. Tegn idle cirka **300 px høj** og brug samme målestok i alle ark.

| Ark | Øverste række | Nederste række |
|---|---|---|
| `palle-basis.png` | idle0, idle1, idle2, idle3 | hurt0, dead0, crouch0, crouch1 |
| `palle-gang.png` | walk0, walk1, walk2, walk3 | walk4, walk5, leap_up0, leap_down0 |
| `palle-angreb.png` | joke_tell0, joke_tell1, joke_release0, (tom) | (tom), (tom), (tom), (tom) |

- `joke_tell` (2) + `joke_release` : peger drillende fremad og griner; release: holder sig på maven af grin.

### Luther (`luther`)

![Luther i spillet i dag](forlaeg/luther.png)

- **Udseende:** høj herre, **meget tyndt mørkt hår og skægstubbe** (rettelse fra Jesper via #11), bordeaux smokingjakke med guldbånd i taljen, butterfly, sorte bukser og sko. Ansigt og tøj efter portrættet `kladde/img/bosses/luther.png`.
- **Særligt:** Vinglasset i forreste hånd er tegnet med i idle, walk, hurt, crouch og leap. Feltet er 56 x 120.
- **Størrelse:** 140 enheder høj i idle. Tegn idle cirka **380 px høj** og brug samme målestok i alle ark.

| Ark | Øverste række | Nederste række |
|---|---|---|
| `luther-basis.png` | idle0, idle1, idle2, idle3 | hurt0, dead0, crouch0, crouch1 |
| `luther-gang.png` | walk0, walk1, walk2, walk3 | walk4, walk5, leap_up0, leap_down0 |
| `luther-angreb.png` | wine_tell0, wine_tell1, wine_release0, champ_tell0 | champ_tell1, champ_release0, (tom), (tom) |

- `wine_tell` (2) + `wine_release` : løfter en flaske over hovedet; release: armen fremme efter kastet. Genstanden tegnes IKKE med, hånden er tom og åben om den; spillet lægger den i hånden.
- `champ_tell` (2) + `champ_release` : holder en champagneflaske vandret ved hoften med proppen mod højre; release: rekyl, proppen er fløjet. Genstanden tegnes IKKE med, hånden er tom og åben om den; spillet lægger den i hånden.

### Lasse (`lasse`)

![Lasse i spillet i dag](forlaeg/lasse.png)

- **Udseende:** træt mand med uglet mørkt hår, skægstubbe, bange øjne, plettet gråblå hættetrøje, krumbøjet. Ansigt og tøj efter portrættet `kladde/img/bosses/lasse.png`.
- **Særligt:** STÅR ALTID på et turkis løbehjul med to hjul, begge hænder på styret. Monika tegnes ikke med. Feltet er 68 x 82. walk er at skubbe sig frem på løbehjulet. leap er hop med løbehjulet.
- **Størrelse:** 110 enheder høj i idle. Tegn idle cirka **330 px høj** og brug samme målestok i alle ark.

| Ark | Øverste række | Nederste række |
|---|---|---|
| `lasse-basis.png` | idle0, idle1, idle2, idle3 | hurt0, dead0, crouch0, crouch1 |
| `lasse-gang.png` | walk0, walk1, walk2, walk3 | walk4, walk5, leap_up0, leap_down0 |
| `lasse-angreb.png` | sigh_tell0, sigh_tell1, sigh_release0, ride_tell0 | ride0, ride1, (tom), (tom) |

- `sigh_tell` (2) + `sigh_release` : trækker vejret tungt ind og synker sammen; release: et stort suk.
- `ride_tell` (1) : bukker sig over styret og tager tilløb.
- `ride` (2, gentages): fuld fart, helt foroverbøjet, 116 enheder bred.

### Stagis (`morten`)

![Stagis i spillet i dag](forlaeg/morten.png)

- **Udseende:** monstertræner med **langt brunt hår samlet i en knold, som ses bag kasketten** (rettelse fra Jesper via #11), skæg, turkis kasket med gul prik, blå jakke med hvid stribe, orange rygsæk, mørke bukser, røde sko. Ansigt og tøj efter portrættet `kladde/img/bosses/morten.png`.
- **Særligt:** Glimt er vores egen turkise, runde monsterven med to følehorn og lysende halekugle som på portrættet. Feltet er 52 x 112, i car er det 108 x 48.
- **Størrelse:** 130 enheder høj i idle. Tegn idle cirka **330 px høj** og brug samme målestok i alle ark.

| Ark | Øverste række | Nederste række |
|---|---|---|
| `morten-basis.png` | idle0, idle1, idle2, idle3 | hurt0, dead0, crouch0, crouch1 |
| `morten-gang.png` | walk0, walk1, walk2, walk3 | walk4, walk5, leap_up0, leap_down0 |
| `morten-angreb.png` | cash_tell0, cash_tell1, cash_release0, car_tell0 | car0, car1, (tom), (tom) |

- `cash_tell` (2) + `cash_release` : løfter en fangkugle over hovedet; release: armen fremme. Genstanden tegnes IKKE med, hånden er tom og åben om den; spillet lægger den i hånden.
- `car_tell` (1) : Stagis peger fremad, Glimt (54 enheder høj) står klar bag ham til venstre, i alt 117 bred.
- `car` (2, gentages): Glimt stor og rund i fuld fart, Stagis ridder på ryggen, i alt 127 høj og 149 bred.

### Jørgen (`jorgen`)

![Jørgen i spillet i dag](forlaeg/jorgen.png)

- **Udseende:** ældre mand med uglet hvidt hår, små briller, hvidt overskæg, olivengrøn cardigan, brune bukser. Ansigt og tøj efter portrættet `kladde/img/bosses/jorgen.png`.
- **Særligt:** Går ALTID med en rød rollator foran sig (højre side) med gammelt skrot i kurven. Hopper aldrig, så leap_up og crouch1 skal IKKE tegnes. Feltet er 72 x 94.
- **Størrelse:** 116 enheder høj i idle. Tegn idle cirka **360 px høj** og brug samme målestok i alle ark.

| Ark | Øverste række | Nederste række |
|---|---|---|
| `jorgen-basis.png` | idle0, idle1, idle2, idle3 | hurt0, dead0, crouch0, (tom) |
| `jorgen-gang.png` | walk0, walk1, walk2, walk3 | walk4, walk5, (tom), leap_down0 |
| `jorgen-angreb.png` | junk_tell0, junk_tell1, junk_release0, (tom) | (tom), (tom), (tom), (tom) |

- `junk_tell` (2) + `junk_release` : slipper rollatoren med én hånd og løfter noget skrot over hovedet; release: armen fremme. Genstanden tegnes IKKE med, hånden er tom og åben om den; spillet lægger den i hånden.

### Jan (`jhh`)

![Jan i spillet i dag](forlaeg/jhh.png)

- **Udseende:** stor vred mand, næsten skaldet med brunt hår i siden, rød næse, hvid skjorte, langt rødt slips, mørke bukser. Ansigt og tøj efter portrættet `kladde/img/bosses/jan.png`.
- **Særligt:** Bred mave. Ansigtet er rødt af vrede i alle varsler. Feltet er 72 x 112.
- **Størrelse:** 132 enheder høj i idle. Tegn idle cirka **360 px høj** og brug samme målestok i alle ark.

| Ark | Øverste række | Nederste række |
|---|---|---|
| `jhh-basis.png` | idle0, idle1, idle2, idle3 | hurt0, dead0, crouch0, crouch1 |
| `jhh-gang.png` | walk0, walk1, walk2, walk3 | walk4, walk5, leap_up0, leap_down0 |
| `jhh-angreb.png` | yell_tell0, yell_tell1, yell_release0, tag_tell0 | tag_tell1, tag_release0, (tom), (tom) |

- `yell_tell` (2) + `yell_release` : trækker vejret ind og peger fremad; release: råber med åben mund.
- `tag_tell` (2) + `tag_release` : begge arme i vejret; release: begge arme kastet fremad. Genstanden tegnes IKKE med, hånden er tom og åben om den; spillet lægger den i hånden.

### Piet (`piet`)

![Piet i spillet i dag](forlaeg/piet.png)

- **Udseende:** meget høj og slank, opsat rødt hår, runde briller, mørkeblåt jakkesæt, hvid skjorte, rødt slips. Ansigt og tøj efter portrættet `kladde/img/bosses/piet.png`.
- **Særligt:** FINALEBOSS og den højeste. Feltet er 52 x 136.
- **Størrelse:** 170 enheder høj i idle. Tegn idle cirka **404 px høj** og brug samme målestok i alle ark.

| Ark | Øverste række | Nederste række |
|---|---|---|
| `piet-basis.png` | idle0, idle1, idle2, idle3 | hurt0, dead0, crouch0, crouch1 |
| `piet-gang.png` | walk0, walk1, walk2, walk3 | walk4, walk5, leap_up0, leap_down0 |
| `piet-angreb.png` | sheet_tell0, sheet_tell1, sheet_release0, rain_tell0 | rain_tell1, rain_release0, (tom), (tom) |

- `sheet_tell` (2) + `sheet_release` : holder et ark lavt bag kroppen, klar til at skyde det langs gulvet; release: armen strakt lavt frem. Genstanden tegnes IKKE med, hånden er tom og åben om den; spillet lægger den i hånden.
- `rain_tell` (2) + `rain_release` : løfter et ark højt over hovedet; release: slipper en bunke papir i vejret. Genstanden tegnes IKKE med, hånden er tom og åben om den; spillet lægger den i hånden.

### Kasper (`kasper`)

![Kasper i spillet i dag](forlaeg/kasper.png)

- **Udseende:** kraftig rocker med langt brunt hår og langt skæg, rødt pandebånd, sort lædervest over lys trøje, blå jeans, sorte støvler, tatovering på armen. 
- **Særligt:** Intet portræt findes, så brug forlægget. Flasken i forreste hånd er tegnet med uden tekst i idle, walk, hurt, crouch og leap. Feltet er 60 x 110, i car er det 108 x 48.
- **Størrelse:** 133 enheder høj i idle. Tegn idle cirka **350 px høj** og brug samme målestok i alle ark.

| Ark | Øverste række | Nederste række |
|---|---|---|
| `kasper-basis.png` | idle0, idle1, idle2, idle3 | hurt0, dead0, crouch0, crouch1 |
| `kasper-gang.png` | walk0, walk1, walk2, walk3 | walk4, walk5, leap_up0, leap_down0 |
| `kasper-angreb.png` | beer_tell0, beer_tell1, beer_release0, yell_tell0 | car_tell0, car0, car1, (tom) |

- `beer_tell` (2) + `beer_release` : løfter flasken over hovedet; release: armen fremme. Genstanden tegnes IKKE med, hånden er tom og åben om den; spillet lægger den i hånden.
- `yell_tell` (1) : råber fremad med åben mund og knyttede næver.
- `car_tell` (1) : står ved en rød knallert, som er bag ham til venstre, i alt 114 bred.
- `car` (2, gentages): kører på knallerten med håret i vinden, i alt 80 høj og 118 bred.

### Pakke 5: fælles for de fire roller

- Hver rolle har **ét fast udseende** og skal kunne kendes på omridset alene. De må ikke ligne hinanden i frisure, tøjfarve eller holdning.
- Det gælder kun tegningen. Rollernes tre varianter med hver sit tredje angreb, replikker, timing, liv og rækkefølge er **uændrede**.
- Billederne nedenfor viser et tilfældigt af de seks nuværende udseender. Følg portrættet og teksten, ikke personen på billedet.
- `raise`: Team Leads papir lægger spillet i hånden, så den tegnes tom. De tre andres tavle, clipboard og bog tegnes med, fordi de er rollens faste kendetegn.
- Bogstaverne på maven (TL, GL, AMR, TR) tegnes ikke med. Spillet kan lægge dem på.
- Placeringen i det færdige ark står i `kontrakt.json` under rollens `frames`, og `pak.py` lægger selv billederne på plads.

### Team Lead (`tl`)

![Team Lead i spillet i dag](forlaeg/tl.png)

- **Fast udseende:** lyst, strittende hår og skægstubbe. Grå, kortærmet polo med hvid krave, blå nøglesnor med tomt kort, mørke bukser, mørke sko. Åbent og travlt ansigtsudtryk. Efter portrættet `kladde/img/bosses/tl.png`.
- **Silhuet:** høj frisure med spids top, bare underarme og nøglesnor, der svinger. Slank og fremadlænet.
- **Særligt:** Feltet er 52 x 136. Feltet er låst. Hovedet må gerne rage op over det som i dag, men kroppen skal fylde feltets bredde.
- **Størrelse:** 165 enheder høj i idle. Tegn idle cirka **404 px høj** og brug samme målestok i alle ark.

| Ark | Øverste række | Nederste række |
|---|---|---|
| `tl-basis.png` | idle0, idle1, idle2, idle3 | hurt0, dead0, crouch0, crouch1 |
| `tl-gang.png` | walk0, walk1, walk2, walk3 | walk4, walk5, leap_up0, leap_down0 |
| `tl-angreb.png` | raise_tell0, raise_tell1, raise_release0, rush_tell0 | rush0, rush1, (tom), (tom) |

- `raise_tell` (2) + `raise_release` : løfter et papir over hovedet; release: armen svinget fremad. Genstanden tegnes IKKE med, hånden er tom og åben om den; spillet lægger den i hånden.
- `rush_tell` (1) : peger fremad og læner sig ind i løbet.
- `rush` (2, gentages): løber foroverbøjet med armen fremme.

| Tilstand i spillet | Hvad sker der | Billeder |
|---|---|---|
| `idle` | står | `idle` gentages |
| `walk` | går | `walk` gentages |
| `taskT` | varsel og angreb | `raise_tell0` → `raise_tell1` → `raise_release0` |
| `meetT` | varsel og angreb | `raise_tell0` → `raise_tell1` → `raise_release0` |
| `coffeeT` | varsel og angreb | `raise_tell0` → `raise_tell1` → `raise_release0` |
| `mailT` | varsel og angreb | `raise_tell0` → `raise_tell1` → `raise_release0` |
| `rushT` | varsel og angreb | `rush_tell0` |
| `rush` | løber frem | `rush` gentages |
| `crouch` | samler kraft | `crouch0` → `crouch1` |
| `leap` | hop op og ned | `leap_up0` → `leap_down0` → `crouch0` |
| `enter` | kommer ind | `leap_up0` → `leap_down0` → `crouch0` |
| `dead` | slået ud | `dead0` |
| `hurt` | ramt | `hurt0` |

### Group Lead (`gl`)

![Group Lead i spillet i dag](forlaeg/gl.png)

- **Fast udseende:** sort hår med volumen, firkantede sorte briller, sort skjorte med krave, sorte bukser og sko. Strengt udtryk. Efter portrættet `kladde/img/bosses/gl.png`.
- **Silhuet:** rank og kantet, brede skuldre og stor mørk frisure. Skal kunne skelnes på mørk baggrund: brug tydelige lyse kanter i det sorte tøj.
- **Særligt:** Feltet er 52 x 136. Feltet er låst. Hovedet må gerne rage op over det som i dag, men kroppen skal fylde feltets bredde.
- **Størrelse:** 172 enheder høj i idle. Tegn idle cirka **404 px høj** og brug samme målestok i alle ark.

| Ark | Øverste række | Nederste række |
|---|---|---|
| `gl-basis.png` | idle0, idle1, idle2, idle3 | hurt0, dead0, crouch0, crouch1 |
| `gl-gang.png` | walk0, walk1, walk2, walk3 | walk4, walk5, leap_up0, leap_down0 |
| `gl-angreb.png` | raise_tell0, raise_tell1, raise_release0, rush_tell0 | rush0, rush1, (tom), (tom) |

- `raise_tell` (2) + `raise_release` : løfter en mørk tavle med en grøn graf over hovedet (tegnes med, uden tekst); release: armen svinget fremad.
- `rush_tell` (1) : peger fremad og læner sig ind i løbet.
- `rush` (2, gentages): løber foroverbøjet med armen fremme.

| Tilstand i spillet | Hvad sker der | Billeder |
|---|---|---|
| `idle` | står | `idle` gentages |
| `walk` | går | `walk` gentages |
| `kpiT` | varsel og angreb | `raise_tell0` → `raise_tell1` → `raise_release0` |
| `budgetT` | varsel og angreb | `raise_tell0` → `raise_tell1` → `raise_release0` |
| `shieldT` | varsel og angreb | `raise_tell0` → `raise_tell1` → `raise_release0` |
| `waveT` | varsel og angreb | `raise_tell0` → `raise_tell1` → `raise_release0` |
| `rushT` | varsel og angreb | `rush_tell0` |
| `rush` | løber frem | `rush` gentages |
| `crouch` | samler kraft | `crouch0` → `crouch1` |
| `leap` | hop op og ned | `leap_up0` → `leap_down0` → `crouch0` |
| `enter` | kommer ind | `leap_up0` → `leap_down0` → `crouch0` |
| `dead` | slået ud | `dead0` |
| `hurt` | ramt | `hurt0` |

### AMR (`amr`)

![AMR i spillet i dag](forlaeg/amr.png)

- **Fast udseende:** brunt hår, klare sikkerhedsbriller, grøn jakke med gule og grå refleksfelter, mørke bukser, sikkerhedssko. Venligt udtryk. Efter portrættet `kladde/img/bosses/amr.png`. Mærket på jakken tegnes uden tekst.
- **Silhuet:** bred, åben jakke med høj krave og kraftige sikkerhedssko. Eneste rolle med refleks.
- **Særligt:** Feltet er 52 x 140. Feltet er låst. Hovedet må gerne rage op over det som i dag, men kroppen skal fylde feltets bredde.
- **Størrelse:** 168 enheder høj i idle. Tegn idle cirka **404 px høj** og brug samme målestok i alle ark.

| Ark | Øverste række | Nederste række |
|---|---|---|
| `amr-basis.png` | idle0, idle1, idle2, idle3 | hurt0, dead0, crouch0, crouch1 |
| `amr-gang.png` | walk0, walk1, walk2, walk3 | walk4, walk5, leap_up0, leap_down0 |
| `amr-angreb.png` | raise_tell0, raise_tell1, raise_release0, (tom) | (tom), (tom), (tom), (tom) |

- `raise_tell` (2) + `raise_release` : løfter et clipboard med tjekliste over hovedet (tegnes med, uden tekst); release: armen svinget fremad.

| Tilstand i spillet | Hvad sker der | Billeder |
|---|---|---|
| `idle` | står | `idle` gentages |
| `walk` | går | `walk` gentages |
| `stopT` | varsel og angreb | `raise_tell0` → `raise_tell1` → `raise_release0` |
| `earT` | varsel og angreb | `raise_tell0` → `raise_tell1` → `raise_release0` |
| `glassT` | varsel og angreb | `raise_tell0` → `raise_tell1` → `raise_release0` |
| `checkT` | varsel og angreb | `raise_tell0` → `raise_tell1` → `raise_release0` |
| `whistleT` | varsel og angreb | `raise_tell0` → `raise_tell1` → `raise_release0` |
| `crouch` | samler kraft | `crouch0` → `crouch1` |
| `leap` | hop op og ned | `leap_up0` → `leap_down0` → `crouch0` |
| `enter` | kommer ind | `leap_up0` → `leap_down0` → `crouch0` |
| `dead` | slået ud | `dead0` |
| `hurt` | ramt | `hurt0` |

### TR (`tr`)

![TR i spillet i dag](forlaeg/tr.png)

- **Fast udseende:** rødblondt hår og fuldskæg, rød skjorte med opsmøgede ærmer, lyse seler, mørke bukser, brune sko. Jovialt udtryk. Efter portrættet `kladde/img/bosses/tr.png`.
- **Silhuet:** kraftigst af de fire: skæg, brede underarme og seler. Afslappet og bagudlænet.
- **Særligt:** Feltet er 52 x 136. Feltet er låst. Hovedet må gerne rage op over det som i dag, men kroppen skal fylde feltets bredde.
- **Størrelse:** 162 enheder høj i idle. Tegn idle cirka **404 px høj** og brug samme målestok i alle ark.

| Ark | Øverste række | Nederste række |
|---|---|---|
| `tr-basis.png` | idle0, idle1, idle2, idle3 | hurt0, dead0, crouch0, crouch1 |
| `tr-gang.png` | walk0, walk1, walk2, walk3 | walk4, walk5, leap_up0, leap_down0 |
| `tr-angreb.png` | raise_tell0, raise_tell1, raise_release0, rush_tell0 | rush0, rush1, pause0, pause1 |

- `raise_tell` (2) + `raise_release` : løfter en mørkeblå regelbog over hovedet (tegnes med, uden tekst); release: armen svinget fremad.
- `rush_tell` (1) : peger fremad og læner sig ind i løbet.
- `rush` (2, gentages): løber foroverbøjet med armen fremme.
- `pause` (2, gentages): holder pause: står afslappet med et krus kaffe.

| Tilstand i spillet | Hvad sker der | Billeder |
|---|---|---|
| `idle` | står | `idle` gentages |
| `walk` | går | `walk` gentages |
| `bookT` | varsel og angreb | `raise_tell0` → `raise_tell1` → `raise_release0` |
| `voteT` | varsel og angreb | `raise_tell0` → `raise_tell1` → `raise_release0` |
| `pauseT` | varsel og angreb | `raise_tell0` → `raise_tell1` → `raise_release0` |
| `strikeT` | varsel og angreb | `raise_tell0` → `raise_tell1` → `raise_release0` |
| `rushT` | varsel og angreb | `rush_tell0` |
| `rush` | løber frem | `rush` gentages |
| `pause` | holder pause | `pause` gentages |
| `crouch` | samler kraft | `crouch0` → `crouch1` |
| `leap` | hop op og ned | `leap_up0` → `leap_down0` → `crouch0` |
| `enter` | kommer ind | `leap_up0` → `leap_down0` → `crouch0` |
| `dead` | slået ud | `dead0` |
| `hurt` | ramt | `hurt0` |
