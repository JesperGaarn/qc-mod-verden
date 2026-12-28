# Samlegenstande og kosmetik – kildeark

5 originalark, 1774×887 RGBA. Alpha>128 viser 36 besatte celler i alt: 8 belønningsikoner, 6 butiksvåben, 15 hatte og 7 ansigtsting. Ingen engine-test. Læserækkefølge fra øverst venstre, 4x2. Kildeark skal pakkes med margener, alpha-rensning, fælles skala og målte greb/ansigts-/hjelmpunkter.

- pickups-rewards: TE-stjerne, mønt, fuldt hjerte, halvt hjerte / blå immun potion, gul turbo potion, lukket kuffert, åben kuffert. Bevar runtime tekster/animationer og butiksværdier. Tomt hjerte kan fortsat tegnes i kode.
- shop-vaben: GUNS indeks 0–5, vandpistol, kaffekande, banan, konfettikanon / brandslukker, guldpistol, tom, tom. Konfettikanon har løse konfettistykker i kilden; fjern eller hold dem separate ved pakning så effekter ikke dubleres. Bevar trigger/muzzle, skala og eksisterende scanner. Bevar gammel render fallback.
- shop-hatte-1: HATS indeks 1–8: festhat, propel, nisse, krone / cowboy, viking, doktor, vagt. shop-hatte-2 indeks 9–15: laurbær, glorie, gevir, nar / kanin, solhat, græskar, tom. Hatte har forskellige silhuetter: mål basens pivot individuelt; verificer ingen clipping, øjne ikke dækkes utilsigtet.
- shop-ansigt: FACS indeks 1–7: klovnenæse, solbriller, øjenklap, monokel / balaklava, pilotbriller, krigsmaling, tom. Linser/øjenhuller skal have passende alpha; behold øjne synlige. Balaklava og græskar er speciallag.

UDSTYR U1–U3 findes i art/phase4-udstyr-u1-u3. Senere grafik: seks værktøjspickups (UT-Pod, F90, F400, Lygte, Lup, Målebånd), frisurer, ansigtsdetaljer, dragter, kæledyr, vinger/aura og andre effekter. Imagegeneratorens brugsgrænse stoppede disse; ikke leveret. De eksisterende procedurale grafikversioner skal bevares indtil validerede erstatninger foreligger.

Test isoleret efter bossintegration: alle genstande og køb/valg, retur til menu, begge retninger, kombinationer med rustning, begge veste, mobil/desktop og regression – PASS/FAIL/NOT TESTED. Ingen ændring i mechanics eller offentlig release.