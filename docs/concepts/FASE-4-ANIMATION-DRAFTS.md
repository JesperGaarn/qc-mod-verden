# Fase 4 – visuelle animationskladder

**IKKE produktionsassets.** Originale, genererede referenceark efter kontrakt v3 og Jespers godkendte design. Må ikke kables til spillet som endelige atlasser.

- QC: 18 visuelt adskilte poser, 2048×768 RGBA, 1.896.971 bytes. Alpha 0–254; tomme celler har alpha-støj op til 17, kantmargen har alpha op til 41. Fodbaselines og centreringsankre varierer. Størrelsesbudget ikke opfyldt.
- Tang: 26 visuelt adskilte poser, 1619×971 RGBA, 1.324.575 bytes, forkert format ift. 2560×1536. Nogle figurer krydser de tilsigtede cellegrænser; tomme celler har enkelte pixels fra naboposer, fodposition varierer. Mørkegrå skjorte og briller er tegnet. Størrelsesbudget og ankre ikke opfyldt.
- Scanner/VFX, JSON-ankre og produktionspakning er fortsat åbne. Ingen gættede ankre. Claude må gerne gennemgå referencearkene og beskrive en robust lokal atlas-pakkemetode (individuel frame-udskæring, ens pivot, alpha- og cellevalidering, budget og løbende visuel QA) før integration. Ved behov ønskes konkrete individuelle rettelsesbriefs til ChatGPT. Ingen påstand om animationskvalitet før faktisk test.
- Kontrakt v3 og P0-build/Studio-gates i issue #11 gælder. Byg evt. placeholder-prototype med eksisterende rendering uden ændret gameplay efter P0 er afklaret. Ingen live-ændringer eller release.
