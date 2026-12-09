# Wünsche und Fehler

Ein Block = eine Sitzung. Neue Wünsche unten als neuer Block anhängen. Erledigtes abhaken, nicht löschen.
Schwere: **kritisch** (Datenverlust, App unbenutzbar), **wichtig** (stört im Alltag), **klein** (Aussehen, Text).

## Block A: Konzept und Gestaltung

- [x] A1 Grundentscheidungen geklärt (du, freie Reihenfolge, QR plus Aufgabe vor Ort, keine Daten raus, Inhalte in Datei)
- [x] A2 Drei Gestaltungsentwürfe als klickbare Skizzen (`entwuerfe/`)
- [x] A3 Eric wählt Entwurf: A Stempelpass
- [ ] A4 Von Eric: Datum, Stationsliste (Raum und was dort passiert), Gebäudeplan (Foto vom Fluchtwegeplan reicht)

## Block B: App bauen (nach Wahl des Entwurfs)

- [x] B1 Grundgerüst aus Vorlage, PWA mit Offline-Cache (offline getestet: Server aus, App und Stations-Link öffnen sich)
- [x] B2 QR-Scanner in der App (Kamera, lokale Bibliothek) und Stations-Links für die normale Handykamera, dazu Code eintippen
- [x] B3 Aufgabentypen: Auswahlfrage, Lösungswort, Foto
- [x] B4 Abschluss-Bildschirm für den Infostand
- [x] B5 Druckseite für die QR-Plakate der Stationen und den Start-Code am Eingang (alle Codes mit jsQR gegengelesen)
- [x] B6 Papierversion für Besucher ohne Handy

## Block C: Echte Inhalte und Test auf echten Geräten

- [ ] C1 (wichtig) Echte Stationsliste, Räume und Aufgaben in `stationen.js`, neue `id` (z. B. `tdot-2027`)
- [ ] C2 (wichtig) Kamera-Scanner auf echtem iPhone und Android testen. Geht nur über HTTPS, also erst nach dem Hochladen (GitHub Pages) oder mit lokalem HTTPS
- [x] C3a Online gestellt (GitHub Pages), Probestation Lehrerzimmer für die Dienstberatung
- [ ] C3b (wichtig) Plakate erst drucken, wenn die echten Stationen drin sind und die Adresse feststeht (Repo-Name entscheidet über die Adresse)
- [ ] C4 (klein) Idee: Stempel beim „Foto behalten“ ins Foto einbrennen, als Andenken
- [ ] C5 (klein) Idee: Gebäudeplan aus Entwurf C als zweite Ansicht „Wo ist was?“

## Block D: Stationen von den Lehrkräften

- [x] D1 Einreich-Seite mit Vorschau, Hinweisen und Mail-Knopf (`einreichen.html`)
- [x] D2 Einlese-Programm für eingegangene Mails (`scripts/einlesen.js`)
- [ ] D3 (wichtig) Nachricht an das Kollegium mit Link und Abgabetermin (Termin fehlt noch)
- [ ] D4 (wichtig) Eingegangene Stationen einlesen (bisher: Kinderschminken, Französisch, Musik angepasst), prüfen (doppelte Räume, Aufgaben), Probestation entfernen, neue `id`
- [x] D5 Kinderschminken: Emojis entfernt, Text „Dann mach ein Foto vom Ergebnis.“
- [x] D6 Französisch: Raum 1/107. „Paris“ bleibt (Entscheidung der Lehrkraft)
- [x] D7 Schulrundgang (Frau Kießling) und Schulsozialarbeit (Frau Winkler) eingetragen
- [x] D8 Schulrundgang: „HG“ = Hauptgebäude, Code am Haupteingang (Ort „Haupteingang“ statt Raumnummer)
- [ ] D9 (wichtig) Schulsozialarbeit: Lösungswort „Stressabbau“ muss genau so getippt werden („gegen Stress“ zählt nicht). Frau Winkler sagt es vor Ort, sonst scheitern Kinder. Raum 1/216 im 1. OG prüfen. Bemerkung: Material wird noch gebraucht
- [x] D10 (kritisch) Zwei Tabs konnten sich Stempel überschreiben. Behoben, getestet mit zwei echten Tabs
- [x] D11 Die 7 Beispielstationen vom Anfang entfernt (Stempel darauf fallen auf den Handys still weg)
- [x] D12 Kaffee und Süßes (Frau Scheller, 3/Mensa) und Werkenraum (Herr Minke, 1/109) eingetragen
- [x] D13 Station von Herrn Schumacher (1/203, Englisch) eingetragen. Abgleich mit Erics Postfach (8.12.): alle 7 Einreichungen sind drin
- [x] D14 Schumacher heißt im Pass „Englisch“ (Name war zu lang). Offen bei Herrn Schumacher: „Xmas“ ist auch richtig, zählt aber als falsch; Stempelwort jetzt auch „Englisch“

## Block E: Eigene Adresse

- [x] E1 Umzug nach https://offenetuermoeser.github.io/ (Organisation offenetuermoeser), alte Adresse leitet weiter (auch Einreich-Link und Stationslinks), geprüft in Chromium und iPhone-Safari
- [x] E2 Neuer QR-Code zur Einreich-Seite (`qr/QR-Station-einreichen.png`), gegengelesen
- [x] E3 Plakattitel wurden mitten im Wort getrennt (Kinderschminken, Schulsozialarbeit). Jetzt automatisch eingepasst
- [x] E4 Musikraum: Aufgabe jetzt „Probier die Instrumente aus. Wie viele Saiten hat die Bassgitarre?“ (6 / 4 / 8, richtig 4)
- [x] E5 Musikraum: Bassgitarre kaputt, Frage jetzt „Wie viele Saiten hat die Gitarre?“ (4 / 6 / 8, richtig 6), 9.12.2026
- [x] E5 (wichtig) Namen wurden mitten im Wort getrennt (App auf schmalen Handys, Safari ohne Trennstrich, Plakate). Jetzt überall eingepasst, siehe Regel 32. Dabei gefunden und behoben: Spalten im Pass wuchsen mit langen Wörtern über den Bildschirmrand
- [x] E6 Test prüft die Skripte in index, einreichen und druck auf Syntaxfehler und dass alle App-Dateien im Offline-Speicher liegen
- [x] E7 Probestation Lehrerzimmer entfernt, 8 Stationen
- [x] E8 (wichtig) Uhr auf dem Ziel-Bildschirm lag auf kleinen Handys unter der unteren Leiste. Jetzt oben unter dem Hinweis
- [x] E9 Nachzügler am 9.12. früh: Wochenplanarbeit (Frau Bens, 1/202, Name gekürzt von „Arbeit im Englisch- und Ethikunterricht“) und Karaoke Theater (Frau Nobbe, Frau Wolff, 3/107, nur 15 bis 18 Uhr) als Station 9 und 10 hinten angehängt, Codes 1 bis 8 unverändert
- [x] E10 Druckseite: `?nur=CODE,CODE` druckt nur einzelne Stationsplakate, `?adresse=` setzt die Adresse der QR-Codes. PDF der zwei Nachzügler in `druck-pdf/`
- [x] E11 Stempel von Station 9: „Wochenplan“ statt „Arbeit“
- [x] E12 Station 9 heißt nach Absprache mit Frau Bens „Englisch & Ethik“ (Plakat neu als PDF)
