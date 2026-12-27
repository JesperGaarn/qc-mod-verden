# U1–U3 — kildeark til UDSTYR.md
Jesper gav generel godkendelse af grafisk udvikling. Valg A (omfarvning + løse dele + nye stillinger) vælges som anbefalet, ikke særskilt valg fra Jesper. Bevar orange NDT-vest bane 1–10, gul QC-vest fra bane 11. Ingen ændring af regler, priser, timing eller gemt data.

Alle 5 ark 1774×887 RGBA. Alpha>128 bekræfter 7/3/7/6/5 besatte celler i forventet rækkefølge fra UDSTYR.md. 23 genstande + fem spillerposer. Ikke pakket, ikke engine-testet. Originale ark, ikke runtime atlas.

- vaaben: w1,w2,w3,pen / t1,t2,t3,tom. Størrelser skal kalibreres (1h 1,5x hjelmbredde, stav 2,5x). Kostens børste er nederst i kilden; orientér skaftet så grip er fri. Vingespidsstav har stiliseret 3-bladet rotor i stedet for enkelt vingespids; behold kun som kladde, ret ved behov. Mærk håndanker; proben er lidt bred. Rens diffuse kanter og alpha nær cellegrænser.
- skjold: d1,d2,d3,tom / fire tomme. Rens lav-alpha-støj særligt omkring vingeskjold. Skala 1,3x hjelmbredde.
- skuldre-knae: s1,s2,s3,mod / l1,l2,l3,tom. Enkeltdele; spejl ved behov, undgå dobbelt skulder i frontperspektiv.
- detaljer: lamp, visor, zci badge, rotor emblem / spring, boot attachment, tom,tom. Visir er illustreret med blålig flade, ikke bekræftet gennemsigtigt: isoler korrekt alpha eller brug proceduralt visir til valideret løsning. Hjelmen i grundfiguren har allerede lampe: undgå dublet.
- qc-udstyr: slag0,slag1,slag2,tom / stav0,stav1,tom,tom. Samme spillerprofil som eksisterende; tomme åbne hænder, mål nye greb og fingerlag. Tjek fodpivot og hovedskala. Ingen våben indtegnet.

Claude: integrér via isoleret arena, mål greb/fod/lag og brug eksisterende farvemapping; test alle item IDs og kombinationer, to retninger, både orange/gul, med bevægelse og skade; behold gamle rendermetode som fallback. Kør udstyrstest, kamptest, build/QA og dokumentér PASS/FAIL/NOT TESTED. Ingen merge/release.
