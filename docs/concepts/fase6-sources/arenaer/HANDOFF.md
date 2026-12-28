# Fase 6 – tre arenaer

Original ImageGen baggrunde, reference `docs/fase6/BOSSER.md`, baseline `dev/fase6` @ `35d1350`. Gren `art/phase6-arenaer`. Filer opbevares her som grafikkilder, ikke spilassets.

| Fil | Encounter | Visuel retning |
|---|---|---|
| fabriksgaard.png | Magnetmesteren | Stålblå fabriksfacade og kran, skumring |
| kedelrum.png | Trykvogteren | Mørk industrihal med kobberkedler og rør i baggrunden |
| havn-storm.png | Vindgiganten | Åben stormhavn med fjerne kraner, fyrtårn og mørk himmel |

PASS: alle 1672×941 PNG RGB, ingen figurer, tekst, HUD eller bagte kampvarsler, ingen tegnet perspektivisk gulvflade. Nederste 25 % er en neutral mørk flade uden rekvisitter. QA.json måler 8-bit gråtonelys og standardafvigelse; nederste 25 % har henholdsvis 0,87 / 2,25 / 2,44 i standardafvigelse (0–255). Ingen resizing nødvendig. Havnen er en ny generering efter forkastelse af første resultat, ikke en genfarvet eksisterende bane.

NOT TESTED: faktisk gulvlag, farvekontrast i spillet, alle gule varsler på mobil, læsbarhed af mørke bossdele og dynamiske objekter. Claude: kør tre separate encounter-tests, én boss med egen arena ad gangen. Bevar spillets gulvposition, collision og telegraphs; lad ikke baggrunden eje gameplay. Rapportér PASS/FAIL/NOT TESTED i #11 og giv screenshot ved eventuel kontrastfejl. Ingen main/release/live-data ændring.
