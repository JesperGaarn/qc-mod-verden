# Fase 7 – gearset inventory-ikoner, 29-12-2026
**12 originale ImageGen-illustrationer**, tre 2×2 kildeark (samme faste rækkefølge: helmet/shoulders/vest/legguards), pakket til 12 separate PNG RGBA. Grafik-only, ingen spilkode, overlays, DNA/minion, main, release eller live-data. Følger de eksplicitte ID'er i bestillingen og det [offentlige gearset-designbrief](https://github.com/JesperGaarn/qc-mod-verden/blob/0d775ccd40bfed657945ddd0fe3f755be116c58a/docs/fase7/GEARSET-BRIEF.md).
 
| Familie | Filer i slot-rækkefølge (h/s/b/l) | Visuel identitet |
|---|---|---|
| Magnetforankring / Magnetic Anchor | set_mag_h.png, set_mag_s.png, set_mag_b.png, set_mag_l.png | tykke vinkelformede stålplader, røde magnetbøjler, sølvpoler |
| Trykrespons / Pressure Response | set_prs_h.png, set_prs_s.png, set_prs_b.png, set_prs_l.png | runde kobber-/messingventiler, komprimerede kamre og korte slanger |
| Feltinspektion / Field Recon | set_rec_h.png, set_rec_s.png, set_rec_b.png, set_rec_l.png | lav vægt, smalle remme, modulære lommer, lampe/sensor |
 
**QA:** Se [QA.json](QA.json) for EN/DA labels, kildeark-hash, oprindeligt crop, PNG mode, alphabounds, content-size og margin pr. fil, SHA-256, Git blob SHA-1 og bytes. Alle 12 teknisk PASS: 512×512 RGBA, content længste dimension 410 px (=80.08% af 512), minimum 51 px helt gennemsigtig margin. Wide shoulders har naturligt lavere højde; ingen strækning. 12 unikke SHA-256. Kildesplit målt i transparente gutters (x604, y620; 1254×1254). Faint alpha <=20 fjernet i kilden, <=5 efter Lanczos skalering; ingen motiver tegnet programmatisk. Originalerne er bevaret i produktionens arbejdsmappe. Ingen indbrændt tekst/logo, rarity frame, baggrund eller wearable figur.
 
[CONTACT-SHEET.png](CONTACT-SHEET.png): 128 px oversigt + ægte 58×42 px tiles på mørk/lys baggrund og gråtone. Visuel gennemgang PASS for familie/slot-identitet og læsbar silhuet ved preview; fin pynt er ikke beregnet til at kunne læses i mini-størrelse.
 
**Claude:** Integrér kun de 12 PNG'er med eksakt ID-binding i inventory/udstyrskort. Bevar størrelsesforhold, centrér i 58×42 px felt, lad runtime eje rarity frame og labels. Test actual UI lys/mørk, begge sprog, alle slots, fallback og clipping. Kør relevant isoleret inventory/gear-test + regression. **Runtime NOT TESTED** i denne grafikhandoff. Ingen nye wearable character overlays før målt kontrakt.json; ingen DNA/minion-grafik før stabil kontrakt. Ingen merge/release.
