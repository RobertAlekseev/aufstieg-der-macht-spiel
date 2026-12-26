// Made-up papers and headline patterns for the press review. {rank} is the
// new or wanted rank, {trial} the breakthrough, {rival} the rival's name.

export const PAPERS = ["Lokalblatt", "Kreisanzeiger", "Stadtkurier", "Landeszeitung", "Hauptstadt-Echo", "Regierungsviertel-Post", "Kabinettsbote", "Bundesblatt"];

export const HEADLINES = {
  won: [
    "Überraschung bei der {trial}: Neuling setzt sich gegen {rival} durch",
    "{rank}: „Ich habe nie nach Ämtern gestrebt“",
    "Nach der {trial}: {rival} spricht von „Hinterzimmer-Mauschelei“",
    "Aufsteiger des Jahres? Das Netzwerk zahlt sich aus",
  ],
  lost: [
    "{trial}: {rival} gewinnt, Herausforderung gescheitert",
    "Nach Niederlage bei der {trial}: „Wir haben ein Vermittlungsproblem“",
    "Parteifreunde gehen auf Abstand",
  ],
  scandal: [
    "Exklusiv: Was wusste die Fraktion?",
    "Opposition fordert Aufklärung",
    "„Ich kann mich an nichts erinnern“",
  ],
  wing: [
    "Kurswechsel: Ab jetzt beim {wing}",
    "Flügelkampf: Neue Heimat beim {wing}",
  ],
  mentor: [
    "{mentor} kaltgestellt: „Ich wünsche alles Gute“",
    "Vatermord im Landesverband? {mentor} geht leer aus",
    "Vom Ziehkind abserviert: {mentor}",
  ],
  opfer: [
    "Personelle Konsequenzen: {staff} muss gehen",
    "„Volle Verantwortung“: {staff} räumt den Schreibtisch",
    "Bauernopfer? {staff} tritt zurück, der Chef bleibt",
  ],
  entschuldigung: [
    "„Ich bedaure, falls Gefühle verletzt wurden“",
    "Entschuldigung angenommen? Die Opposition zweifelt",
    "Reue vor der Kamera: „Das war ein Fehler“",
  ],
  konter: [
    "„Eine Schmutzkampagne“: Gegenangriff auf {rival}",
    "Wer hat geplaudert? Die Spur führt zu {rival}",
  ],
  // A favour buried the story; the paper writes about something else.
  nachwuchs: [
    "Kampfansage aus den eigenen Reihen: {who} will nach oben",
    "„Ich habe viel gelernt“: {who} tritt gegen die eigene Förderung an",
    "Generationswechsel im {rank}? {who} macht ernst",
  ],
  gefallen: [
    "Exklusiv: Der große Kürbis-Report aus dem Umland",
    "Neue Zahlen: Deutsche lieben ihren Gartenzaun",
    "Kein Thema mehr: Die Affäre aus dem {rank} ist „ausermittelt“",
  ],
};
