# 552 – Ideen für später

## Zurückgestellt

- **Szenario „Geburtstag“** (16.12.2026): Deko im Zimmer am Geburtstag einer Person (evtl. automatisch über ein Geburtsdatum je Person). Entwürfe in `design/geburtstag/`: A Wimpelkette + Ballontraube + Konfetti, B Torte mit flackernden Kerzen + Buchstaben-Banner „ALLES GUTE JULIA!“, C Tisch als Geschenk verpackt + Partyhut auf dem Stuhl + Geschenke mit Ballons.
- **Zeitraum in der Planung per Kalender wählen** (16.12.2026): statt zwei Eingabefeldern „von“/„bis“ einen Monatskalender zeigen; erster Klick = Beginn, zweiter Klick = Ende, Zeitraum dazwischen wird markiert.

## Erledigt (v12, 18.11.2026)

- Wochenkalender: Anfangsbuchstaben unter den Status-Punkten.
- Wochenkalender: Pfote an Tagen mit Hund im Körbchen.
- Zitate ohne Zensur: 125 statt 90 Zitate.
- Logbuch im Entwicklermenü (90 Tage, Filter nach Person und Art, Suche) – braucht `supabase/update-v6.sql`.

## Erledigt (v16, 19.11.2026)

- Geteilte Tage: vormittags/nachmittags im Status-Fenster („Nachmittags anders …“) und in der Planung (Tageszeit), Tisch quer geteilt, nach 13 Uhr wird der Vormittag blass – braucht `supabase/update-v7.sql`.

## Erledigt (v17, 22.11.2026)

- Push-Mitteilungen: Morgen-Erinnerung (Uhrzeit einstellbar), neue Notiz, Hund im Körbchen, manuell aus dem Entwicklermenü; abschaltbar für alle und pro Gerät – Einrichtung in `docs/PUSH-EINRICHTUNG.md`.

## Erledigt (v20, 27.11.2026)

- Status „Schulung“ für alle: Tisch wird zur klassischen Schultafel (Holzrahmen, Kreide, Schwamm) – braucht `supabase/update-v9.sql`.

## Erledigt (v21, 28.11.2026)

- Szenarien im Entwicklermenü (für alle): „Normal“ und „Lichterkette mit Tanne“ (Girlanden über dem Zimmer, funkelnde Lämpchen, kleine Tanne mit Kugeln und Stern). Neue Szenarien in `app/scenes.js` ergänzen.

## Ideen für weitere Szenarien

- Schnee (Winter), Osterhase/Ostereier, Sommer (Sonne, Eis), Halloween (Kürbisse, mehrere Geister), Geburtstag (Girlande, Konfetti) – optional mit automatischem Zeitraum.

## Erledigt (v22, 06.12.2026)

- Status „Urlaub“ (zusätzlich zu „Nicht da“) im Zimmer und in der Planung; Tisch zeigt ein Urlaubsmotiv: Standard, Strand, Ski, Wandern, Städtetrip – braucht `supabase/update-v10.sql`.

## Erledigt (v23, 15.12.2026)

- Spruch des Tages: 83 eigene, böse bis lustige Sprüche im Stil eines demotivierenden Tischkalenders ersetzen die Serien-Zitate.
- Spruch des Tages im Entwicklermenü per Schalter an/aus (gilt sofort für alle im Raum).
- Notizen aus der Planung lassen sich in der Tischansicht ändern; Rückfrage: nur dieser Tag oder der ganze Eintrag.

## Erledigt (v24, 15.12.2026)

- „Nerven“-Button ganz unten im Zimmer: schickt allen anderen „Du wurdest von … genervt.“; einmal pro Person alle 24 Stunden, Countdown klein am Button; im Entwicklermenü abschaltbar – braucht `supabase/update-v11.sql` und den neu eingespielten Push-Worker.
