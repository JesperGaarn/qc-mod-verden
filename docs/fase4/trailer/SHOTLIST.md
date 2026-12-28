# Trailer – QC mod Verden, fase 4 (optaget og monteret)

Kladde. Ingen merge/main/release. Kildecommit: `dev/fase4-finish` `6c39545`.
Alle klip er faktisk gameplay optaget fra den byggede kladde (build `20261228171307`) via Playwright/Chromium i #test-profil, 1280×720 opskaleret til 1920×1080. Ingen spoofet gameplay, ingen tekster der lover ikke-testede funktioner.

## Filer
- `trailer-16x9-1080p.mp4` – 1920×1080, 30 fps, H.264/AAC, 45.000000s.
- `trailer-9x16.mp4` – 1080×1920, 30 fps, H.264/AAC, 23.000000s (16:9-gameplay centreret med letterbox, så HUD aldrig beskæres).

## 16:9 shotlist
| Tid | Scene | Optagelse / fixture |
|---|---|---|
| 0–5 s | Hjemmebane (menu) | Havnebyen med den nye sprite-figur i idle |
| 5–9 s | Verdenskort | Bane-noder; låste bosser vist som silhuetter (ingen spoiler) |
| 9–16 s | Spiller NDT | Bane 1 (Tang-bibliotek), ny figur løber/hopper/scanner-skud |
| 16–20 s | Spiller QC | Produktionshallen, ny figur i gul QC-dragt |
| 20–25 s | Boss: Tang | Ny Tang-sprite; advarselsskilt skjult i kamp (fund 1-fix) |
| 25–39 s | Bosser | Lasse Bo, Julian, Piet, Kasper, Jørgen – alle nye sprites |
| 39–45 s | Titelkort | Originalt key art (title-card.png), contain + letterbox, fade ud |

## Produktionsnoter
- Spilleren er programstyret og usårlig i bosskampene (for stabil optagelse); det afspejler ikke sværhedsgrad.
- Kun de 12 bosser med nye sprites vises. De 4 ledelses-bosser og den skjulte boss er udeladt (mangler grafik / skjult indhold).
- Udstyr/kosmetik og alchemist/potions vises ikke: udstyr/kosmetik ville falde tilbage til den gamle figur, og alchemist-feature findes ikke i koden endnu (fase 5).
- Musik: `QC-Trailer-Theme.mp3` (original). Teknisk verificeret: peak −4,0 dB (ingen clipping), 48 kHz stereo; fade ind 0,8 s, fade ud sidste 2 s. Aural kontrol for uønsket vokal var ikke mulig i denne session – bør aflyttes før evt. offentlig brug (jf. LYD.md).
- Titelkort er illustrativt key art, ikke gameplay; bruges kun som slutkort, uden release-dato eller udgivelsesløfte.

## Visuel QA
Læsbarhed OK, ingen HUD-overlap, stabil 30 fps, korrekt slutkort med fade. Verificeret på stikprøve-frames (2/11/18/22/30/44 s).
