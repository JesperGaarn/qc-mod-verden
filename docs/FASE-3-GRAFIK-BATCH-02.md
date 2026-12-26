# Fase 3 – grafikserie 02 (afventer pilot)

Grafik leveret af ChatGPT. Ingen spil- eller kodeændringer i denne gren. Afvent færdig dokumenteret pilot-test med Tang, Lasse Bo og Julian, før integration påbegyndes; konflikt med Claudes igangværende arbejde må ikke opstå.

| kind | Bane | Fil | Dimension |
|---|---|---|---|
| jari | Jaris Nathold | kladde/img/levels/jari.png | 1672 × 941 |
| palle | Palles Værksted | kladde/img/levels/palle.png | 1672 × 941 |
| luther | Luthers Mansion | kladde/img/levels/luther.png | 1672 × 941 |
| palle | Nyt VS-portræt | kladde/img/bosses/palle.png | 1024 × 1024, alpha |

## Palle: ændret af Jesper
Palle skal fremstå som almindelig, kortere kollega, med kort gråt hår, mørke rektangulære briller, lette skægstubbe og normalt arbejdstøj; ikke en nisse, ingen nissehue eller spidse ører. Værkstedet er et almindeligt vedligeholdelsesværksted med lidt diskret julepynt, ikke et legetøjsværksted. Det gamle nisseportræt og nissebaggrund er erstattet af disse filer. Ved senere integration: justér lokaliseret banenavn til Palles Værksted / Palle's Workshop efter behov; bevar kind-ID palle, boss-ID og spilmekanik. Planlæg ændring af eventuel eksisterende kode-tegnet bossfigur til almindelig kort kollega uden at ændre hitbox, bevægelseshastighed, mekanik eller balance. Ingen fotografiske referencefiler er uploadet.

## Integrationskrav
- Afvent pilotresultat og anvend den validerede baggrundsstandard. Baggrundens gulvgrænse ca. 75 % af højden, ikke kollisionsgeometri.
- Jari: neutral dagslysversion med turbineblad, kode tilføjer eksisterende nattema. Bevar nødvendige dynamiske effekter, men undgå dobbeltgengivelser.
- Palle: almindeligt varmt værksted med diskret julepynt; ingen nissefigur. Bevar eksisterende gameplay.
- Luther: burgunder-guld salon med vinreoler, dagslys. Bevar gameplay, undgå dobbeltgengivelse af ornamenter.
- Bevar eksisterende world(gy), huller, platforms, hitboxes, kamera og HUD. Test gulvmaskering, kontrast, parallax/gentagelsessømme, PC/mobil landscape, bosszoom og fallback. Kantgentagelse er ikke pixelverificeret.
- Tre baggrundsfiler er verificeret 1672 × 941 og opaque. Portrættet er transparent og teknisk reskalet til 1024 × 1024. Runtime-test: NOT TESTED.
- Dokumentér i FASE-3-TEST.md med dato, commit, screenshots og PASS / FAIL / NOT TESTED. Ingen release uden Jespers udtrykkelige `release`.
