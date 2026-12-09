/*
  Inhalt der Rallye. Nur diese Datei ändern, wenn sich Stationen ändern.

  id      neue id = neuer, leerer Stempelpass auf allen Handys (z. B. jedes Jahr neu)
  code    4 Zeichen, steht im QR-Code und groß auf dem Plakat zum Eintippen.
          Nur Großbuchstaben und Ziffern ohne 0, O, 1, I, L (verwechselbar). Nach dem Drucken nicht mehr ändern.
  typ     'frage' (antworten + richtig = Nummer der richtigen Antwort, ab 0),
          'wort'  (loesung = Lösungswort, Groß/klein und Leerzeichen egal),
          'foto'  (jedes Foto zählt, es bleibt auf dem Handy)
  etage   'EG', '1. OG', '2. OG' oder 'Halle'

  Nach jeder Änderung: npm run check (prüft alles) und npm run bump (neue Version).
  Räume wie an der Tür: Hausnummer / Raumnummer, z. B. '3/105' (die Schule hat Haus 1, 2 und 3).
  Ohne Raum einen Ort ausschreiben, z. B. 'Haupteingang' (dann ohne „Raum“ davor).
  Nur echte Stationen. Die Beispielstationen vom Anfang sind seit 2.12.2026 raus.
*/
window.RALLYE = {
  id: 'tdot-beispiel',
  titel: 'Schulhaus-Rallye',
  schule: 'Sekundarschule Möser',
  stempelRing: 'SEK MÖSER',   // unterer Text im Stempelring, kurz halten
  stationen: [
    // Echt (Eric Winderlich). Offene Ausprobier-Station (Keyboards, Glockenspiele, Bongos, Bass, E-Gitarre, Gitarre),
    // darum eine Frage, die ohne Anleitung geht und an ein Instrument heranführt.
    { id: 'musik', code: 'M4TK', name: 'Musikraum', kurz: 'Musik', etage: '1. OG', raum: '3/105', typ: 'frage',
      // 9.12.2026: Bassgitarre kaputt, darum Gitarre (Eric, Vorschlag A). Gitarre und E-Gitarre haben beide 6.
      text: 'Probier die Instrumente aus. Wie viele Saiten hat die Gitarre?',
      antworten: ['4', '6', '8'], richtig: 1 },
    // Eingereicht 30.11.2026 (Frau Schwaß, besetzt)
    // Emojis entfernt, „zeig uns“ zu „mach ein Foto“ (das Foto sieht niemand), 1.12.2026
    { id: 'kinderschminken', code: 'U93F', name: 'Kinderschminken', kurz: 'Schminken', etage: '1. OG', raum: '3/103', typ: 'foto',
      text: 'Du warst beim Kinderschminken? Dann mach ein Foto vom Ergebnis.' },
    // Eingereicht 30.11.2026 (Frau Spieß, besetzt). „Paris“ bleibt: Entscheidung der Lehrkraft.
    { id: 'franzoesisch', code: '75AY', name: 'Französisch', kurz: 'Französisch', etage: '1. OG', raum: '1/107', typ: 'wort', loesung: 'Paris',
      text: 'Wie heißt die Hauptstadt von Frankreich?' },
    // Eingereicht 1.12.2026 (Frau Kießling, besetzt). „HG“ = Hauptgebäude, Code hängt am Haupteingang (Eingang des Hauptgebäudes).
    { id: 'schulrundgang', code: 'W9SE', name: 'Schulrundgang', kurz: 'Schule', etage: 'EG', raum: 'Haupteingang', typ: 'wort', loesung: 'drei',
      text: 'Wie viele Ein-/ Ausgänge hat die Mensa?' },
    // Eingereicht 1.12.2026 (Frau Winkler, besetzt). Bemerkung: Material wird noch gebraucht.
    { id: 'schulsozialarbeit', code: '6DQ8', name: 'Schulsozialarbeit', kurz: 'Schulsozi', etage: '1. OG', raum: '1/216', typ: 'wort', loesung: 'Stressabbau',
      text: 'Für was ist der gebastelte Gegenstand gut?' },
    // Eingereicht (Frau Scheller, besetzt)
    { id: 'kaffee-und-suesses', code: 'F83X', name: 'Kaffee und Süßes', kurz: 'Süßes', etage: 'EG', raum: '3/Mensa', typ: 'foto',
      text: 'Mach hier ein süßes Foto.' },
    // Eingereicht (Herr Minke, besetzt)
    { id: 'werkenraum', code: 'KG5Q', name: 'Werkenraum', kurz: 'Werkenraum', etage: 'EG', raum: '1/109', typ: 'frage',
      text: 'Wie viele Schraubstöcke befinden sich im Raum?',
      antworten: ['10', '12', '14'], richtig: 2 },
    // Eingereicht (Herr Schumacher, besetzt). Name „Room of Mr. Schumacher, Klasse 9c“ war zu lang für den Pass, Eric: „Englisch“ (auch im Stempel)
    { id: 'schumacher-9c', code: '6M55', name: 'Englisch', kurz: 'Englisch', etage: '1. OG', raum: '1/203', typ: 'frage',
      text: 'What is "Weihnachten" in English?',
      antworten: ['Christmas', 'Chisnight', 'Xmas'], richtig: 0 },
    // Eingereicht 9.12.2026 früh (Frau Bens, nicht besetzt). Name „Arbeit im Englisch- und Ethikunterricht“ zu lang für Pass und Plakat, mit Frau Bens abgesprochen: „Englisch & Ethik“. Stempel „Wochenplan“ statt „Arbeit“ (Eric).
    { id: 'wochenplan', code: '8XN9', name: 'Englisch & Ethik', kurz: 'Wochenplan', etage: '1. OG', raum: '1/202', typ: 'frage',
      text: 'Welchen Vorteil bietet die Arbeit mit Wochenplänen?',
      antworten: ['Gegenseitige Hilfe nicht möglich', 'Ohne Lehrerunterstützung', 'Förderung der Selbstständigkeit'], richtig: 2 },
    // Eingereicht 9.12.2026 früh (Frau Nobbe, Frau Wolff, besetzt). Bemerkung: von 15 bis 18 Uhr.
    { id: 'karaoke', code: 'MH5P', name: 'Karaoke Theater', kurz: 'Karaoke', etage: '1. OG', raum: '3/107', typ: 'frage',
      text: 'Was macht man bei Karaoke?',
      antworten: ['Bei Liedtexten mit singen.', 'Sich am Kopf kratzen.', 'Ein asiatisches Gericht essen.'], richtig: 0 },
    // Eingereicht 9.12.2026 (Frau Bußmann, Frau Harms, besetzt). Smiley „:)“ am Ende entfernt (Regel 25).
    { id: 'kreativecke', code: '3D8R', name: 'Kreativecke', kurz: 'Kreativecke', etage: '1. OG', raum: '3/101', typ: 'frage',
      text: 'Du hast ein kreatives Schmuckstück gestaltet. Wie heißt diese Kunsttechnik?',
      antworten: ['Makronen', 'Macrame', 'Mascarpone'], richtig: 1 },
    // 9.12.2026 (Eric, eilig). Etage nicht genannt: 1. OG geschätzt (Räume x/2xx liegen sonst im 1. OG). Foto statt Frage (Eric).
    { id: 'knete-herstellen', code: '7VUH', name: 'Knete herstellen', kurz: 'Knete', etage: '1. OG', raum: '2/208', typ: 'foto',
      text: 'Du hast Knete hergestellt? Dann mach ein Foto davon.' },
  ],
};
