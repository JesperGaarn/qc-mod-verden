# Fase 6: inventory & feature icons / ikoner
Baseline dev/fase6 @ 35d1350, BOSSER.md §Ikoner. Original 2D ImageGen, seks PNG RGBA 512×512, ét motiv pr. fil, ingen ord. 28 px minimum luft. QA.json indeholder alpha, bbox, margener, SHA-256 og nedskaleret 18px bbox. 18px-preview.png viser faktisk 18px øverst og 4× nearest-neighbor nedenfor (kun QA). De seks motiver er visuelt skelnelige på mørk baggrund i preview; fysisk telefon, lys UI og integration NOT TESTED.

| Fil-ID (BOSSER.md) | DA | EN | Eksisterende data |
|---|---|---|---|
| magnetkerne | Magnetkerne | Magnet core | F6B.magnet.fr; F6.fr.magnet |
| trykventil | Trykventil | Pressure valve | F6B.tryk.fr; F6.fr.tryk |
| stormfjer | Stormfjer | Storm feather | F6B.vind.fr; F6.fr.vind |
| genbrug | Genbrug | Salvage | f6Slot==='dup', f6Genbrug |
| dybet | Dybet | The Deep | fane:'dyb', F6.dyb |
| trofae-jagt | Trofæjagt | Trophy Hunt | F5 trofæ-fane 'tro' / bossjagt; kontraktens asset-ID, ikke nyt system-ID |

De første tre fragmentlabels og 'The Deep' er eksakt en14.py. Salvage matcher eksisterende oversættelser; Trophy Hunt er foreslået EN label for kontraktens art-ID (eksisterende trofæ-fane 'Trofæer' skal ikke omdøbes automatisk). De normale seks værktøjsmaterialer er fortsat SHOP.mat[0..5] (UT-Pod, F90, F400, Lygte, Lup, Målebånd); ingen ny valuta eller ændring af inventory. Claude mapper asset-ID til eksisterende UI, verificerer begge sprog, 18 px og kontrast uden at ændre save-ID'er. Ingen kode, main, release eller live-data.
