# Fase 6: balance

Lavet af `tools/balance6.py`. Kamptid og chance for sejr er målt med en automatisk spiller (`tools/fase6bot.py`), **ikke med mennesker**. Mellem to kampe er der regnet med 25 sekunder.

## Kampene
| Boss | Trin | Udstyr | Øvet: vundet / sek. | Ny: vundet / sek. |
|---|---|---|---|---|
| Magnetmesteren | Normal | intet | 100% / 104 | 94% / 102 |
| Magnetmesteren | Normal | almindelig | 100% / 47 | 100% / 47 |
| Magnetmesteren | Heroisk | almindelig | 100% / 75 | 100% / 74 |
| Magnetmesteren | Heroisk | sjælden | 100% / 72 | 100% / 72 |
| Magnetmesteren | Mytisk | sjælden | 94% / 110 | 56% / 105 |
| Magnetmesteren | Mytisk | episk | 100% / 103 | 94% / 105 |
| Magnetmesteren | Mareridt | sjælden | 88% / 132 | 12% / 92 |
| Magnetmesteren | Mareridt | episk | 100% / 126 | 50% / 126 |
| Trykvogteren | Normal | intet | 100% / 71 | 100% / 69 |
| Trykvogteren | Normal | almindelig | 100% / 32 | 100% / 31 |
| Trykvogteren | Heroisk | almindelig | 100% / 67 | 94% / 66 |
| Trykvogteren | Heroisk | sjælden | 100% / 63 | 94% / 64 |
| Trykvogteren | Mytisk | sjælden | 94% / 89 | 81% / 89 |
| Trykvogteren | Mytisk | episk | 94% / 88 | 94% / 88 |
| Trykvogteren | Mareridt | sjælden | 81% / 122 | 12% / 104 |
| Trykvogteren | Mareridt | episk | 88% / 123 | 62% / 116 |

## Udbytte pr. time for en øvet spiller
| | Erfaring | Værktøj | Kerner/ventiler | Bossdele | Niveau 20 alene herfra | Alle 16 jagtdele alene herfra |
|---|---|---|---|---|---|---|
| Banerne i fase 5 | 3350 | 765 | 0 | 30 | 28 timer | |
| Bossjagt, Normal | 1749 | 163 | 122 | 41 | 54 timer | 12.0 timer |
| Bossjagt, Heroisk | 2400 | 229 | 190 | 38 | 39 timer | 4.7 timer |
| Bossjagt, Mytisk | 2743 | 252 | 224 | 56 | 34 timer | 4.3 timer |
| Bossjagt, Mareridt | 3043 | 255 | 255 | 64 | 31 timer | 4.0 timer |
| Dybet, 10 etager ad gangen (70 sek. pr. etage, skøn) | 926 | 87 | 46 | 21 | 102 timer | |

## World Boss 2.0
| Spiller | Typisk skade | Mindst / mest |
|---|---|---|
| øvet | 115 | 106 / 116 |
| ny | 110 | 58 / 117 |

Fælles liv er 20 + 205 pr. aktiv spiller. Med tre almindelige forsøg falder bossen som regel, men ikke uden spillerens hjælp (prøvet på 80 uger i `fase6test.py`).

## Genbrug
Genbrug giver 30% af prisen, rundet ned. At bygge koster halv pris og kerner. Derfor kan man ikke bygge og genbruge med overskud, og en bygget del er aldrig en dublet.

## Regler, tallene skal holde
- Ingen form for jagt må give mere erfaring i timen end banerne.
- Jagtens værktøj skal være under halvdelen af banernes.
- Normal giver aldrig episk udrustning.
