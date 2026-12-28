# Fase 5: balance

Lavet af `tools/balance.py`. Før er `b9d6db9`, efter er den nuværende kladde. Priser og baner er læst af spillet. Tiderne er en beregning med 200 tænkte spillere, **ikke målt på mennesker**.

## Hvad det koster
| | Før | Efter |
|---|---|---|
| Almindelig udrustning, 8 dele | 86 værktøj | 344 værktøj |
| Sjælden udrustning, 8 dele | 178 værktøj | 1424 værktøj og 80 bossdele |
| Episk udrustning, 8 dele | 390 værktøj | 5460 værktøj og 240 bossdele |
| Unik udrustning, 3 dele | 210 værktøj | 2100 værktøj og 75 bossdele |
| Al pynt, der købes for TE (37 ting) | 911 TE | 4150 TE |
| Erfaring til niveau 20 | 4560 | 93990 |
| Udrustning fra en ny bossejr | 18 % | 9 % |
| Udrustning, når en bane spilles igen | 8 % | 2,5 % |
| Sikker del senest | 5. kuffert | 12. kuffert |
| Værktøj, når en bane spilles igen | alt | halvdelen |
| Heldig hånd | +4 % pr. trin | +2 % pr. trin |

## Forventet tid i timer
Midterste spiller, og i parentes det spænd, som 90 % ligger i. En runde er alle baner én gang, ca. 35 minutter. Runde 1 spilles på niveau 1, runde 2 på niveau 2 og fra runde 4 på niveau 4.
| Mål | Før | Efter |
|---|---|---|
| Første del | 0.1 (0.0–0.1) | 0.2 (0.0–0.2) |
| Alle almindelige | 0.3 (0.2–0.3) | 0.9 (0.7–1.0) |
| Halvdelen af udrustningen | 0.6 (0.5–0.7) | 2.1 (1.6–2.4) |
| Al udrustning | 2.3 (2.1–2.5) | 12.2 (10.4–14.1) |
| Karakterniveau 10 | 0.7 (0.7–0.7) | 5.1 (5.1–5.2) |
| Karakterniveau 20 | 2.4 (2.3–2.4) | 28.1 (28.1–28.2) |
| Al pynt i butikken | 13.0 (13.0–13.0) | 57.3 (57.3–57.3) |

### Den samme bane om og om igen
Her er der ingen missioner og diplomer med. Det skal ikke kunne betale sig frem for at spille varieret.
| Mål | Før | Efter |
|---|---|---|
| Første del | 0.1 (0.1–0.1) | 0.3 (0.1–0.3) |
| Al udrustning | 3.2 (3.0–3.4) | 49.5 (40.3–57.0) |
| Karakterniveau 20 | 4.7 (4.7–4.7) | 55.8 (55.7–56.0) |

## Antagelser
| Antagelse | Værdi |
|---|---|
| minutter pr bane | 1.9 |
| indsamlet | 0.75 |
| te til butik | 0.55 |
| urørt | 0.15 |
| missioner pr time | 2 |
| timer pr uge | 7 |
| diplomer færdige efter timer | 60 |
| TE fra diplomer i alt | 1699 |

Banens tid, hvor meget man samler, og hvor mange TE der bliver tilbage til butikken, er skøn. Kun rigtige spillere kan afgøre, om det føles rigtigt.

## Gemte spil
Intet ejerskab ændres. Værktøj, TE, udrustning og pynt er de samme. Erfaring fra den gamle kurve regnes om, så niveau, talentpoint og andelen mod næste niveau bevares.
