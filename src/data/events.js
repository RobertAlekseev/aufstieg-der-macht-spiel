// Decision events. Every option shows its effects before you choose.
// `routine`: a small everyday matter the autopilot may settle by your line.
// `risk`: with `chance` (less with Aktenstudium) the stated extra follows.
// Effects: einfluss, netzwerk, medien, glaub (Glaubwürdigkeit), kasse.
// All persons, parties and places are made up.
// `rivale`: changes the rival's backing (0–100, not scaled by rank).
// `wing` on an option: joins that wing. `wing` on an event: only for that
// wing; `needsWing`: only once a wing is chosen. `chained`: never drawn,
// only follows an option's `next: { key, weeks }`. `needsStaff` on an
// event: only with that job in the office; `leave` on an option or a risk:
// that job leaves the office. `partner` on an option: the coalition partner
// for the Kanzlerwahl; `needsPartner` on an event: only with a partner
// (true) or with that one. `law` on an option: in the Ministerium or the
// chancellery a law of that name is passed and goes into the record.
// `ressort` on an option: takes that department of the Ministerium ("*" =
// another one, drawn); `ressort` on an event: only in the Ministerium and
// only in that department; `needsRessort`: only once one is chosen.

export const EVENTS = [
  {
    key: "grillfest", min: 0, routine: true,
    title: "Sommerfest des Ortsvereins",
    text: "Der Grill ist kaputt, die Würstchen sind da. Jemand muss sich kümmern.",
    options: [
      { label: "Selbst grillen", effects: { netzwerk: 4, glaub: 3 }, text: "Du riechst nach Holzkohle und Bürgernähe." },
      { label: "Rede halten statt grillen", effects: { einfluss: 6, medien: 2, glaub: -1 }, text: "Die Rede war lang, die Würstchen kalt." },
    ],
  },
  {
    key: "plakate", min: 0, routine: true,
    title: "Plakate kleben",
    text: "Es regnet. Die Plakate müssen trotzdem an die Laternen.",
    options: [
      { label: "Mitkleben", effects: { netzwerk: 3, glaub: 2 }, text: "Nass, aber gesehen." },
      { label: "Ein Foto vom Kleben posten", effects: { medien: 4, glaub: -2 }, text: "Ein Plakat, zwölf Filter." },
    ],
  },
  {
    key: "kassenwart", min: 0,
    title: "Die Kasse stimmt nicht",
    text: "Beim Ortsverein fehlen 340 Euro. Die Spur führt zum Tombola-Topf.",
    options: [
      { label: "Lückenlos aufklären", effects: { glaub: 6, netzwerk: -3 }, text: "Der Kassenwart redet nicht mehr mit dir. Die Basis schon." },
      { label: "Aus eigener Tasche ausgleichen", favor: "der Kassenwart", effects: { kasse: -20, netzwerk: 5 }, text: "Ruhe im Verein. Man schuldet dir jetzt was." },
      { label: "Nicht darüber reden", effects: { einfluss: 4 }, risk: { chance: 0.35, effects: { glaub: -12, medien: 3 }, text: "Das Lokalblatt redet darüber." }, text: "Es bleibt still. Vorerst." },
    ],
  },
  {
    key: "leserbrief", min: 0, routine: true,
    title: "Leserbrief im Lokalblatt",
    text: "Ein Herr Kowalczyk findet, die Partei kümmere sich nicht um den Radweg.",
    options: [
      { label: "Herrn Kowalczyk besuchen", effects: { glaub: 4, netzwerk: 2 }, text: "Kaffee, Kuchen, ein Radweg-Antrag." },
      { label: "Leserbrief zurückschreiben", effects: { medien: 3, einfluss: 2 }, text: "Jetzt streiten zwei Leserbriefe." },
    ],
  },
  {
    key: "antrag", min: 1,
    title: "Antrag zum Kreisparteitag",
    text: "Dein Antrag „Mehr Bänke im Stadtpark“ liegt auf dem Tisch. Die Antragskommission empfiehlt Überweisung.",
    options: [
      { label: "Kampfabstimmung", effects: { einfluss: 10, netzwerk: -4 }, risk: { chance: 0.4, effects: { glaub: -6 }, text: "Verloren, und alle haben zugesehen." }, text: "Mut wird bemerkt." },
      { label: "Überweisung annehmen", effects: { netzwerk: 6 }, text: "Der Antrag ruht jetzt in einem Ausschuss. Für immer." },
    ],
  },
  {
    key: "fototermin", min: 1, routine: true,
    title: "Fototermin mit Spaten",
    text: "Ein Kindergarten bekommt einen Anbau. Es gibt einen symbolischen Spatenstich.",
    options: [
      { label: "Vorne mit Spaten", effects: { medien: 6, glaub: -1 }, text: "Du hältst den Spaten richtig herum." },
      { label: "Hinten, mit den Eltern reden", effects: { glaub: 3, netzwerk: 3 }, text: "Auf keinem Foto, in vielen Gesprächen." },
    ],
  },
  {
    key: "parteifreund", min: 1,
    title: "Ein Parteifreund bittet um Unterstützung",
    text: "Gerd will Kreisschatzmeister werden. Gerd ist nett. Gerd kann nicht rechnen.",
    options: [
      { label: "Gerd unterstützen", favor: "Gerd aus dem Ortsverein", effects: { netzwerk: 8, glaub: -3 }, text: "Gerd vergisst das nie. Die Kasse auch nicht." },
      { label: "Eine Gegenkandidatin aufbauen", effects: { einfluss: 8, netzwerk: -5 }, text: "Gerd ist jetzt Gegner. Die Kasse stimmt." },
      { label: "Sich enthalten", effects: {}, text: "Niemand merkt es. Das ist auch eine Aussage." },
    ],
  },
  {
    key: "podium", min: 2, routine: true,
    title: "Podiumsdiskussion in der Stadthalle",
    text: "Thema: „Wohin mit dem Verkehr?“ Auf dem Podium: du, zwei Gegner, ein Kreisel-Experte.",
    options: [
      { label: "Gut vorbereitet antreten", effects: { einfluss: 8, glaub: 2 }, text: "Du kennst die Zahlen. Das irritiert alle." },
      { label: "Mit einem Witz eröffnen", effects: { medien: 7 }, risk: { chance: 0.3, effects: { glaub: -5 }, text: "Der Witz zirkuliert ohne Zusammenhang." }, text: "Gelächter. Applaus. Kurz." },
    ],
  },
  {
    key: "bauprojekt", min: 2,
    title: "Ein Investor lädt zum Abendessen",
    text: "Es geht um ein Einkaufszentrum auf der Streuobstwiese. Der Wein ist sehr gut.",
    options: [
      { label: "Höflich absagen", effects: { glaub: 6 }, text: "Du isst zu Hause. Brot." },
      { label: "Hingehen, nur zuhören", effects: { netzwerk: 10, kasse: 15 }, risk: { chance: 0.3, effects: { glaub: -15, medien: 5 }, text: "Ein Foto vom Abend taucht auf." }, text: "Man versteht sich." },
      { label: "Öffentlich machen", effects: { medien: 8, netzwerk: -8, glaub: 4 }, text: "Die Streuobstwiese hat jetzt einen Fanclub." },
    ],
  },
  {
    key: "haushalt", min: 2,
    title: "Haushaltsberatung",
    text: "Es fehlen 2 Millionen. Wahlweise im Schwimmbad, in der Bücherei oder bei den Blumenkübeln.",
    options: [
      { label: "Schwimmbad schließen", effects: { einfluss: 6, glaub: -8 }, text: "Rechnerisch richtig, politisch nass." },
      { label: "Blumenkübel streichen", effects: { glaub: 2, medien: -2 }, text: "Grau, aber solide." },
      { label: "Neue Schulden, später Probleme", effects: { netzwerk: 6, kasse: 10 }, risk: { chance: 0.25, effects: { glaub: -10 }, text: "Später ist schneller da als gedacht." }, text: "Alle zufrieden. Heute." },
    ],
  },
  {
    key: "interview", min: 3, routine: true,
    title: "Interview im Landesradio",
    text: "Die Moderatorin fragt nach einer Zahl, die du nicht weißt.",
    options: [
      { label: "Zugeben, nachliefern", effects: { glaub: 5, medien: 1 }, text: "Ehrlichkeit, gesendet um 6:40 Uhr." },
      { label: "Souverän ausweichen", effects: { medien: 4, glaub: -2 }, text: "Du hast über etwas völlig anderes geredet. Sehr überzeugend." },
    ],
  },
  {
    key: "fraktionszwang", min: 3,
    title: "Abstimmung mit Fraktionsdisziplin",
    text: "Die Fraktion stimmt für das Kohleausstiegsausstiegsgesetz. Du hast im Wahlkampf das Gegenteil versprochen.",
    options: [
      { label: "Mit der Fraktion stimmen", effects: { netzwerk: 10, glaub: -7 }, text: "Die Fraktion merkt sich das. Dein Wahlkreis auch." },
      { label: "Dagegen stimmen", effects: { glaub: 8, netzwerk: -10, medien: 5 }, text: "Abweichlerin des Tages. Im Fraktionssaal ist es kalt." },
      { label: "Den Saal verlassen", effects: { glaub: -2 }, text: "Du warst angeblich auf der Toilette. 40 Minuten." },
    ],
  },
  {
    key: "lobby", min: 3,
    title: "Ein Gesetzentwurf kommt fertig an",
    text: "Ein Verband hat freundlicherweise schon einmal formuliert. Sogar mit Begründung.",
    options: [
      { label: "Abschreiben", effects: { einfluss: 12, kasse: 10 }, risk: { chance: 0.35, effects: { glaub: -14, medien: 6 }, text: "Die Metadaten der Datei verraten den Verband." }, text: "Fleißig wirkt es jedenfalls." },
      { label: "Selbst schreiben", effects: { einfluss: 6, glaub: 4 }, text: "Drei Wochen Arbeit, zwei Tippfehler, eigene Gedanken." },
    ],
  },
  {
    key: "shitstorm", min: 3,
    title: "Shitstorm",
    text: "Ein alter Post von dir über Kartoffelsalat wird missverstanden. Oder richtig verstanden.",
    options: [
      { label: "Entschuldigen", effects: { glaub: 2, medien: -3 }, text: "Die Hälfte findet es gut, die andere Hälfte schwach." },
      { label: "Nachlegen", effects: { medien: 10, glaub: -6 }, text: "Mayonnaise-Gate geht in die zweite Woche." },
      { label: "Abwarten", effects: { medien: -1 }, risk: { chance: 0.4, effects: { glaub: -5 }, text: "Schweigen wird als Zustimmung gelesen." }, text: "Nach vier Tagen ist das nächste Thema da." },
    ],
  },
  {
    key: "talkshow", min: 4, routine: true,
    title: "Einladung in die Talkshow",
    text: "Thema: „Ist Deutschland noch zu retten?“ Gäste: du, ein Philosoph, ein Koch.",
    options: [
      { label: "Zusagen", effects: { medien: 10, glaub: -2 }, text: "Der Koch war besser vorbereitet." },
      { label: "Absagen, Ausschuss geht vor", effects: { einfluss: 6, glaub: 2 }, text: "Niemand hat dich vermisst. Der Ausschuss schon." },
    ],
  },
  {
    key: "koalitionsangebot", min: 4,
    title: "Koalitionsangebot",
    text: "Die Partei der Gemütlichkeit bietet an: Ihr Programm, deine Dienstwagen.",
    options: [
      { label: "Annehmen", effects: { einfluss: 20, glaub: -10 }, text: "Ihr regiert. Was genau, ist unklar." },
      { label: "Hart verhandeln", effects: { einfluss: 10, netzwerk: 6 }, risk: { chance: 0.3, effects: { netzwerk: -12 }, text: "Die Verhandlungen platzen, die Schuld bleibt an dir hängen." }, text: "Ein Kompromiss mit deinem Namen drauf." },
      { label: "Opposition ist auch schön", effects: { glaub: 8, einfluss: -5 }, text: "Prinzipien. Und Zeit für Anfragen." },
    ],
  },
  {
    key: "plagiat", min: 4,
    title: "Fragen zur Doktorarbeit",
    text: "Ein Blog untersucht deine Dissertation über die Geschichte des Kreisverkehrs.",
    options: [
      { label: "Alles offenlegen", effects: { glaub: 4, medien: 2 }, risk: { chance: 0.25, effects: { glaub: -10 }, text: "Seite 112 ist wirklich ziemlich ähnlich." }, text: "Die Arbeit ist langweilig, aber deine." },
      { label: "Den Titel ruhen lassen", effects: { glaub: -4, medien: -2 }, text: "Ohne Titel fühlt sich das Namensschild leer an." },
    ],
  },
  {
    key: "dienstwagen", min: 5, routine: true,
    title: "Der Dienstwagen",
    text: "Für die Fahrt zum Klimagipfel steht eine Limousine bereit. Es gäbe auch einen Zug.",
    options: [
      { label: "Zug fahren", effects: { glaub: 5, einfluss: -2 }, text: "Verspätung 47 Minuten, Sympathie +100." },
      { label: "Limousine, Akten lesen", effects: { einfluss: 6, glaub: -3 }, text: "Effizient. Das Foto vom Aussteigen weniger." },
    ],
  },
  {
    key: "beraterin", min: 5,
    title: "Externe Beratung",
    text: "Eine Beratungsfirma bietet an, deine Reform für 4 Millionen zu „strukturieren“.",
    options: [
      { label: "Beauftragen", effects: { einfluss: 14, kasse: -25 }, risk: { chance: 0.35, effects: { glaub: -12 }, text: "Ein Untersuchungsausschuss interessiert sich für die Rechnungen." }, text: "Es gibt jetzt 300 Folien." },
      { label: "Das Ministerium machen lassen", effects: { einfluss: 6, netzwerk: 6 }, text: "Die Beamten sind überrascht, dass man sie fragt." },
    ],
  },
  {
    key: "reform", min: 5,
    title: "Die große Reform",
    text: "Die Reform ist fertig. Sie ist gut, kompliziert und niemand versteht sie.",
    options: [
      { label: "Erklären, erklären, erklären", effects: { glaub: 6, medien: 4, einfluss: 4 }, text: "Du erklärst sie 41-mal. Beim 40. Mal klickt es." },
      { label: "Einen griffigen Namen erfinden", effects: { medien: 10 }, text: "Das „Gute-Zukunft-Gesetz“. Inhalt egal, Name gut." },
      { label: "In der Schublade lassen", effects: { glaub: -6, netzwerk: 5 }, text: "Die Schublade ist jetzt sehr voll." },
    ],
  },
  {
    key: "krise", min: 6,
    title: "Eine Krise",
    text: "Eine Brücke ist gesperrt, das Internet langsam, die Bahn steht. Irgendwer muss vor die Kameras.",
    options: [
      { label: "Selbst hingehen", effects: { medien: 8, glaub: 4 }, risk: { chance: 0.3, effects: { glaub: -8 }, text: "Du stehst in Gummistiefeln an der falschen Brücke." }, text: "Du bist da. Das zählt." },
      { label: "Den Staatssekretär schicken", effects: { netzwerk: -4, einfluss: 6 }, text: "Er macht es gut. Zu gut." },
    ],
  },
  {
    key: "gipfel", min: 6, routine: true,
    title: "Gipfeltreffen",
    text: "48 Stunden, 27 Länder, ein Abschlussdokument mit dem Wort „Zuversicht“.",
    options: [
      { label: "Durchverhandeln", effects: { einfluss: 14, glaub: 2 }, text: "Um 4:30 Uhr steht ein Kompromiss. Und du kaum noch." },
      { label: "Fürs Familienfoto bleiben", effects: { medien: 8 }, text: "Zweite Reihe, dritter von links." },
    ],
  },
  {
    key: "misstrauen", min: 6,
    title: "Gerüchte um einen Putsch",
    text: "In der eigenen Partei wird ein Nachfolger gehandelt. Er dementiert so oft, dass es alle glauben.",
    options: [
      { label: "Ihn einbinden", favor: "dein Stellvertreter", effects: { netzwerk: 10, einfluss: -5 }, text: "Er ist jetzt dein Stellvertreter. Und dein Schatten." },
      { label: "Ihn kaltstellen", effects: { einfluss: 10, netzwerk: -10 }, risk: { chance: 0.3, effects: { glaub: -10 }, text: "Das Kaltstellen ist nicht unbemerkt geblieben." }, text: "Er leitet jetzt die Arbeitsgruppe Kantinenessen." },
      { label: "Nichts tun", effects: {}, risk: { chance: 0.4, effects: { netzwerk: -8 }, text: "Die Gerüchte haben eine eigene Pressestelle." }, text: "Abwarten ist eine Strategie. Angeblich." },
    ],
  },
  {
    key: "regierungserklaerung", min: 7, routine: true,
    title: "Regierungserklärung",
    text: "Eine Stunde Redezeit. Die Opposition hat Zwischenrufe vorbereitet.",
    options: [
      { label: "Frei sprechen", effects: { medien: 10, glaub: 3 }, risk: { chance: 0.25, effects: { glaub: -6 }, text: "Ein Versprecher wird zum Meme." }, text: "Kein Blatt Papier. Viele Schlagzeilen." },
      { label: "Ablesen", effects: { einfluss: 8 }, text: "Fehlerfrei und sehr, sehr ruhig." },
    ],
  },
  {
    key: "vertrauensfrage", min: 7,
    title: "Die Vertrauensfrage",
    text: "Die Koalition wackelt. Du könntest fragen, ob sie dir noch vertraut.",
    options: [
      { label: "Stellen", effects: { einfluss: 20 }, risk: { chance: 0.35, effects: { glaub: -15, netzwerk: -10 }, text: "Die Antwort war: eher nicht." }, text: "Die Reihen schließen sich. Knapp." },
      { label: "Weiter regieren", effects: { glaub: -3, netzwerk: 4 }, text: "Es wackelt weiter. Wackeln ist das neue Stehen." },
    ],
  },
  {
    key: "memoiren", min: 4, routine: true,
    title: "Ein Verlag fragt nach einem Buch",
    text: "Arbeitstitel: „Mein Weg“. Ein Ghostwriter steht bereit.",
    options: [
      { label: "Ablehnen, zu früh", effects: { glaub: 2 }, text: "Erst regieren, dann schreiben." },
      { label: "Zusagen", effects: { medien: 6, kasse: 15, glaub: -2 }, text: "Kapitel 3 handelt von Kartoffelsalat." },
    ],
  },
  // ---------- more matters of every rank ----------
  {
    key: "tombola", min: 0,
    title: "Die Tombola",
    text: "Der Hauptpreis ist ein Präsentkorb. Gewinnen soll, so flüstert man, die Frau des Vorsitzenden.",
    options: [
      { label: "Ehrlich losen", effects: { glaub: 4, netzwerk: -2 }, text: "Ein Kind gewinnt den Korb. Der Vorsitzende lächelt dünn." },
      { label: "Dem Glück nachhelfen", effects: { netzwerk: 5, einfluss: 3 }, risk: { chance: 0.3, effects: { glaub: -8 }, text: "Ein Foto vom präparierten Los macht die Runde." }, next: { key: "tombola_nachspiel", weeks: 10 }, text: "Der Vorsitzende ist dir verbunden." },
    ],
  },
  {
    key: "stammtisch", min: 1, routine: true,
    title: "Stammtisch im Ratskeller",
    text: "Jeden Donnerstag, Tisch neben der Garderobe. Hier wird die Kreispolitik gemacht.",
    options: [
      { label: "Hingehen und zuhören", effects: { netzwerk: 4, glaub: 1 }, text: "Du weißt jetzt, wer mit wem nicht kann." },
      { label: "Eine Runde ausgeben", favor: "der Stammtisch im Ratskeller", effects: { netzwerk: 6, kasse: -8 }, text: "Die Runde kostet, die Sympathie bleibt." },
    ],
  },
  {
    key: "satzung", min: 1,
    title: "Satzungsdebatte",
    text: "Drei Stunden über Paragraf 7, Absatz 2: Wer darf die Kaffeekasse prüfen?",
    options: [
      { label: "Bis zum Ende bleiben", effects: { einfluss: 6, glaub: 2 }, text: "Um 23:40 Uhr bist du die letzte Stimme im Saal. Sie entscheidet." },
      { label: "Früh gehen", effects: { medien: 2 }, risk: { chance: 0.4, effects: { rivale: 8 }, text: "In deiner Abwesenheit hat die Konkurrenz die Kaffeekasse übernommen." }, text: "Du bist um neun zu Hause." },
    ],
  },
  {
    key: "schulhof", min: 2, routine: true,
    title: "Der Schulhof wird saniert",
    text: "Die Grundschule bekommt neue Klettergerüste. Wer schneidet das Band durch?",
    options: [
      { label: "Band durchschneiden", effects: { medien: 5 }, text: "Die Schere klemmt. Das Foto ist trotzdem gut." },
      { label: "Den Kindern die Schere geben", effects: { glaub: 4, netzwerk: 2 }, text: "Die Eltern merken sich das." },
    ],
  },
  {
    key: "spende", min: 2,
    title: "Eine großzügige Spende",
    text: "Ein Bauunternehmer möchte den Wahlkampf unterstützen. Einfach so, sagt er.",
    options: [
      { label: "Dankend ablehnen", effects: { glaub: 5, kasse: -5 }, text: "Der Wahlkampf wird bescheidener. Das Gewissen bleibt sauber." },
      { label: "Annehmen", effects: { kasse: 40, einfluss: 8 }, next: { key: "ausschuss", weeks: 30 }, text: "Die Plakate werden größer. Niemand fragt, warum." },
    ],
  },
  {
    key: "radweg", min: 3,
    title: "Der Radweg",
    text: "Herr Kowalczyk ist wieder da. Inzwischen hat er eine Bürgerinitiative mit 2.000 Mitgliedern.",
    options: [
      { label: "Den Radweg zur Chefsache machen", effects: { glaub: 6, einfluss: 4, kasse: -10 }, text: "Der Radweg kommt. Herr Kowalczyk schickt eine Karte." },
      { label: "Auf den Haushalt verweisen", effects: { kasse: 5 }, risk: { chance: 0.35, effects: { glaub: -7, medien: 3 }, text: "Die Initiative demonstriert vor deinem Büro." }, text: "Der Radweg wird geprüft. Gründlich." },
    ],
  },
  {
    key: "nebeneinkunft", min: 4,
    title: "Nebeneinkünfte",
    text: "Ein Beratervertrag mit einer Firma für „strategische Kommunikation“. Viel Geld für wenig Arbeit.",
    options: [
      { label: "Ablehnen", effects: { glaub: 4 }, text: "Du bleibst bei einem Einkommen." },
      { label: "Unterschreiben und offenlegen", effects: { kasse: 25, glaub: -3 }, text: "Legal, korrekt, ein bisschen peinlich." },
      { label: "Unterschreiben und schweigen", effects: { kasse: 40 }, next: { key: "enthuellung", weeks: 20 }, text: "Das Geld ist da. Die Frage auch." },
    ],
  },
  {
    key: "sommerinterview", min: 5, routine: true,
    title: "Das Sommerinterview",
    text: "Ein Steg, ein See, eine Kamera. Die Mücken stechen live.",
    options: [
      { label: "Locker im Hemd", effects: { medien: 6, glaub: 1 }, text: "Du wirkst nahbar. Die Mücke auch." },
      { label: "Im Anzug, mit Botschaften", effects: { einfluss: 5, medien: 2 }, text: "Drei Botschaften, siebzehn Mal wiederholt." },
    ],
  },
  {
    key: "foederalismus", min: 5,
    title: "Ärger mit den Ländern",
    text: "Sechzehn Länder, sechzehn Meinungen zu einer Verordnung über Fahrradklingeln.",
    options: [
      { label: "Bis drei Uhr nachts verhandeln", favor: "eine Landesregierung", effects: { netzwerk: 8, glaub: 2 }, text: "Kompromiss: Die Klingel darf in jedem Land anders klingen." },
      { label: "Den Bund entscheiden lassen", effects: { einfluss: 8, netzwerk: -6 }, risk: { chance: 0.3, effects: { rivale: 10 }, text: "Die Länder beschweren sich bei der Konkurrenz." }, text: "Die Verordnung gilt. Die Länder grollen." },
    ],
  },
  {
    key: "auslandsreise", min: 6, routine: true,
    title: "Die Auslandsreise",
    text: "Fünf Länder in drei Tagen, mit Wirtschaftsdelegation.",
    options: [
      { label: "Mit Delegation", effects: { netzwerk: 7, kasse: 10 }, text: "Die Wirtschaft ist zufrieden. Der Jetlag nicht." },
      { label: "Mit Schulklasse statt Delegation", effects: { glaub: 5, medien: 4, netzwerk: -2 }, text: "Die Bilder gehen um die Welt." },
    ],
  },
  {
    key: "haushaltsloch", min: 6,
    title: "Das Haushaltsloch",
    text: "Es fehlen 17 Milliarden. Irgendwer muss sparen, nur wer?",
    options: [
      { label: "Bei sich selbst anfangen", effects: { glaub: 8, einfluss: -6 }, text: "Das Ministerium fliegt jetzt Linie. Die Beamten murren." },
      { label: "Ein Sondervermögen erfinden", effects: { einfluss: 8, kasse: 10 }, risk: { chance: 0.35, effects: { glaub: -9 }, text: "Das Verfassungsgericht hat Fragen." }, text: "Das Loch ist weg. Woanders ist eins dazugekommen." },
    ],
  },
  {
    key: "pressekonferenz", min: 7, routine: true,
    title: "Die Sommerpressekonferenz",
    text: "Neunzig Minuten, hundert Fragen. Eine davon wird zum Meme.",
    options: [
      { label: "Jede Frage beantworten", effects: { glaub: 4, medien: 4 }, text: "Gründlich, geduldig, etwas langweilig." },
      { label: "Mit einem Bonmot glänzen", effects: { medien: 8, glaub: -2 }, text: "Der Satz steht morgen auf T-Shirts." },
    ],
  },
  {
    key: "nachfolge", min: 7,
    title: "Die Nachfolgefrage",
    text: "Die Partei will wissen, wer nach dir kommt. Du willst eigentlich nicht gehen.",
    options: [
      { label: "Eine Nachfolgerin aufbauen", effects: { glaub: 6, netzwerk: 4, einfluss: -6 }, text: "Die Partei atmet auf. Du auch, ein bisschen." },
      { label: "Die Frage überhören", effects: { einfluss: 6 }, risk: { chance: 0.4, effects: { rivale: 12, glaub: -4 }, text: "Die Konkurrenz bringt sich in Stellung." }, text: "Die Frage bleibt im Raum stehen." },
    ],
  },
  {
    key: "digitalisierung", min: 7,
    title: "Die Digitalisierung",
    text: "Das Faxgerät im Kanzleramt ist kaputt. Ersatzteile gibt es nicht mehr.",
    options: [
      { label: "Eine Digitalstrategie ausrufen", effects: { medien: 6, einfluss: 4 }, text: "Die Strategie wird gefaxt. Vom Nachbarbüro aus." },
      { label: "Ein neues Faxgerät kaufen", effects: { kasse: -5, glaub: 2 }, text: "Es funktioniert. Das ist auch eine Strategie." },
    ],
  },
  {
    key: "ehrenamt", min: 3, routine: true,
    title: "Das Ehrenamt",
    text: "Der Kleingartenverein sucht eine Schirmherrschaft.",
    options: [
      { label: "Übernehmen", effects: { glaub: 3, netzwerk: 3 }, text: "Du bekommst ein Glas Quittengelee." },
      { label: "Ablehnen, zu viele Termine", effects: { einfluss: 3 }, text: "Die Kleingärtner merken sich das." },
    ],
  },
  {
    key: "parteitag_rede", min: 4,
    title: "Rede auf dem Bundesparteitag",
    text: "Sieben Minuten Redezeit, 600 Delegierte, die Hälfte am Handy.",
    options: [
      { label: "Leidenschaftlich", effects: { einfluss: 8, medien: 4 }, risk: { chance: 0.25, effects: { glaub: -5 }, text: "Ein Satz war zu leidenschaftlich." }, text: "Stehende Ovationen, zumindest in den ersten Reihen." },
      { label: "Sachlich", effects: { glaub: 4, netzwerk: 3 }, text: "Kein Applaus, aber viel Nicken." },
    ],
  },

  // ---------- the wing ----------
  {
    key: "koalition", min: 6, chained: true,
    title: "Koalitionsverhandlung",
    text: "Für die Kanzlerwahl reicht es allein nicht. Drei Partner stehen bereit, jeder mit eigenen Wünschen.",
    options: [
      { label: "Mit den Bewahrern: sicher +4 Punkte", partner: "bewahrer", effects: { glaub: -10 }, text: "Ein Vertrag ohne Überraschungen. Und ohne dich." },
      { label: "Mit den Erneuerern: bis +8 Punkte, je nach Medienpräsenz", partner: "erneuerer", effects: { netzwerk: -10 }, text: "Aufbruch! Die alten Verbündeten fühlen sich übergangen." },
      { label: "Mit den Kleinen: bis +8 Punkte, je nach Netzwerk", partner: "kleinen", effects: { kasse: -12 }, text: "Die Kleinen verhandeln wie die Großen. Und rechnen ab." },
    ],
  },
  {
    key: "fluegelwahl", min: 1, chained: true,
    title: "Welcher Flügel?",
    text: "Im Kreisvorstand fragt man nicht mehr, ob du dazugehörst, sondern zu wem. Drei Lager warten.",
    options: [
      { label: "Zu den Realos", wing: "realos", effects: { einfluss: 6 }, text: "Pragmatisch. Kompromissbereit. Ein bisschen langweilig." },
      { label: "Zum Basisflügel", wing: "basis", effects: { glaub: 5 }, text: "Die Mitglieder lieben dich. Der Vorstand weniger." },
      { label: "Zum Wirtschaftsflügel", wing: "wirtschaft", effects: { kasse: 15, netzwerk: 4 }, text: "Die Visitenkarten werden dicker." },
    ],
  },
  {
    key: "fluegelwechsel", min: 3, needsWing: true,
    title: "Ein anderer Flügel lockt",
    text: "Ein anderes Lager bietet dir einen besseren Listenplatz an. Wechseln heißt: alte Freunde verlieren.",
    options: [
      { label: "Bleiben, wo du bist", effects: { glaub: 3, netzwerk: 2 }, text: "Treue zahlt sich aus. Irgendwann." },
      { label: "Zu den Realos", wing: "realos", effects: { glaub: -10, einfluss: 6 }, text: "Der alte Flügel nennt dich jetzt „Wendehals“." },
      { label: "Zum Wirtschaftsflügel", wing: "wirtschaft", effects: { glaub: -10, kasse: 20 }, text: "Die neuen Freunde haben Segelboote." },
    ],
  },
  {
    key: "realos_kompromiss", min: 2, wing: "realos",
    title: "Ein Kompromiss für alle",
    text: "Die Realos brauchen eine Mehrheit. Der Preis: eine Forderung des Basisflügels fällt.",
    options: [
      { label: "Den Kompromiss schmieden", effects: { einfluss: 8, netzwerk: 3, glaub: -3 }, text: "Alle sind ein bisschen unzufrieden. Also: gelungen." },
      { label: "Hart bleiben", effects: { glaub: 4, einfluss: -2 }, text: "Die Mehrheit kommt nicht. Die Prinzipien bleiben." },
    ],
  },
  {
    key: "basis_urabstimmung", min: 2, wing: "basis",
    title: "Die Mitglieder wollen abstimmen",
    text: "Der Basisflügel fordert eine Urabstimmung über die Parteispitze. Du sollst sie anführen.",
    options: [
      { label: "Anführen", effects: { glaub: 6, medien: 4 }, risk: { chance: 0.3, effects: { netzwerk: -8 }, text: "Die Parteispitze nimmt es persönlich." }, text: "Die Basis jubelt." },
      { label: "Vermitteln", effects: { netzwerk: 5 }, text: "Es gibt eine Mitgliederbefragung. Unverbindlich." },
    ],
  },
  {
    key: "wirtschaft_empfang", min: 2, wing: "wirtschaft",
    title: "Empfang beim Unternehmerverband",
    text: "Fingerfood, Sekt und viele Wünsche zur Steuerpolitik.",
    options: [
      { label: "Zuhören und lächeln", effects: { kasse: 15, netzwerk: 5 }, text: "Die Spendenzusagen sind großzügig." },
      { label: "Eine Mindestlohn-Rede halten", effects: { glaub: 5, kasse: -5, medien: 3 }, text: "Der Sekt wird plötzlich warm." },
    ],
  },

  // ---------- the rival ----------
  {
    key: "geruecht", min: 1,
    title: "Ein Gerücht",
    text: "Jemand erzählt dir etwas über deine Konkurrenz. Es ist vermutlich nicht wahr.",
    options: [
      { label: "Weitererzählen", effects: { rivale: -15 }, risk: { chance: 0.35, effects: { glaub: -9 }, text: "Man weiß, woher das Gerücht kam." }, text: "Das Gerücht macht die Runde." },
      { label: "Für dich behalten", effects: { glaub: 2 }, text: "Du schläfst gut." },
    ],
  },
  {
    key: "rivale_fehler", min: 2,
    title: "Die Konkurrenz patzt",
    text: "Deine Konkurrenz hat im Ausschuss eine peinliche Rede gehalten. Die Aufzeichnung liegt dir vor.",
    options: [
      { label: "Den Medien zuspielen", effects: { rivale: -12, medien: 3 }, risk: { chance: 0.25, effects: { glaub: -6 }, text: "Die Quelle wird bekannt." }, text: "Das Video läuft in der Abendschau." },
      { label: "Kollegial schweigen", favor: "ein Kollege von der Konkurrenz", effects: { netzwerk: 4, glaub: 1 }, text: "Man schuldet dir einen Gefallen." },
    ],
  },
  {
    key: "rivale_buendnis", min: 3,
    title: "Ein Angebot der Konkurrenz",
    text: "Deine Konkurrenz schlägt ein Bündnis vor: Erst sie, dann du.",
    options: [
      { label: "Annehmen", effects: { rivale: -20, netzwerk: 6, einfluss: -5 }, text: "Ihr lächelt gemeinsam in die Kamera." },
      { label: "Ablehnen", effects: { rivale: 6, glaub: 2 }, text: "Jetzt ist es ein offenes Rennen." },
    ],
  },

  // ---------- 0.3: more everyday matters ----------
  {
    key: "flyer", min: 0, routine: true,
    title: "Flyer falten",
    text: "3.000 Flyer zum Thema Ortsumgehung. Der Drucker hat sie falsch herum gefalzt.",
    options: [
      { label: "Alle neu falten", effects: { netzwerk: 3, glaub: 2 }, text: "Drei Abende, ein Muskelkater, viele Gespräche." },
      { label: "So verteilen", effects: { einfluss: 3, glaub: -1 }, text: "Kopfüber liest sich die Umgehung auch." },
    ],
  },
  {
    key: "ehrennadel", min: 0,
    title: "Die Ehrennadel",
    text: "Frau Bendixen ist seit 50 Jahren im Ortsverein. Die Nadel ist bestellt, die Laudatio nicht.",
    options: [
      { label: "Selbst die Laudatio halten", effects: { netzwerk: 5, glaub: 3, einfluss: -2 }, text: "Frau Bendixen weint. Der halbe Ortsverein auch." },
      { label: "Die Laudatio aus dem Internet nehmen", effects: { einfluss: 2 }, risk: { chance: 0.3, effects: { glaub: -7, medien: 2 }, text: "Die Rede galt eigentlich einem Schützenkönig in Bayern." }, text: "Kurz, würdig, irgendwie bekannt." },
    ],
  },
  {
    key: "praktikum", min: 1, routine: true,
    title: "Die Praktikantin",
    text: "Eine Schülerin möchte zwei Wochen Politik von innen sehen.",
    options: [
      { label: "Mitnehmen zu allen Terminen", effects: { netzwerk: 3, glaub: 3, einfluss: -2 }, text: "Sie stellt die besseren Fragen als der Kreisvorstand." },
      { label: "Kopieren lassen", effects: { einfluss: 3, glaub: -2 }, text: "Politik von innen ist vor allem ein Kopierraum." },
    ],
  },
  {
    key: "kreisumlage", min: 1,
    title: "Die Kreisumlage",
    text: "Die Gemeinden sollen mehr an den Kreis zahlen. Drei Bürgermeister rufen dich gleichzeitig an.",
    options: [
      { label: "Für die Gemeinden kämpfen", favor: "eine Bürgermeisterin aus dem Kreis", effects: { netzwerk: 5, einfluss: -3, glaub: 3 }, text: "Die Bürgermeister vergessen das nicht. Der Landrat auch nicht." },
      { label: "Den Haushalt verteidigen", effects: { einfluss: 6, netzwerk: -2 }, text: "Solide Finanzen, schlechte Laune." },
      { label: "Einen Arbeitskreis gründen", effects: { einfluss: 2 }, next: { key: "arbeitskreis_ergebnis", weeks: 16 }, text: "Der Arbeitskreis tagt. Erst einmal über die Geschäftsordnung." },
    ],
  },
  {
    key: "parkplatz", min: 2, routine: true,
    title: "Der Dienstparkplatz",
    text: "Im Rathaus gibt es einen Parkplatz zu wenig. Es geht um deinen.",
    options: [
      { label: "Mit dem Rad kommen", effects: { glaub: 4, medien: 2 }, text: "Das Lokalblatt fotografiert dich im Regen. Vorteilhaft." },
      { label: "Auf dem Parkplatz bestehen", effects: { einfluss: 3, glaub: -2 }, text: "Du parkst. Man redet." },
    ],
  },
  {
    key: "partnerstadt", min: 2,
    title: "Die Partnerstadt",
    text: "Die Delegation aus der Partnerstadt kommt. Das Gastgeschenk ist ein Gemälde des dortigen Bürgermeisters.",
    options: [
      { label: "Das Gemälde im Ratssaal aufhängen", effects: { netzwerk: 4, glaub: 1 }, text: "Es hängt jetzt neben dem Feuerlöscher. Beide sind gleich beliebt." },
      { label: "Höflich ins Archiv geben", effects: { einfluss: 2 }, risk: { chance: 0.25, effects: { netzwerk: -6, medien: 3 }, text: "Die Delegation sucht es beim nächsten Besuch." }, text: "Aus den Augen, aus dem Protokoll." },
      { label: "Zur Gegenreise einladen", effects: { kasse: -12, netzwerk: 6, medien: 2 }, next: { key: "delegationsreise", weeks: 12 }, text: "Die Koffer sind schnell gepackt. Die Rechnung kommt später." },
    ],
  },
  {
    key: "plenarnacht", min: 3, routine: true,
    title: "Nachtsitzung",
    text: "Tagesordnungspunkt 47 von 52. Es ist halb zwei. Du sollst reden.",
    options: [
      { label: "Die Rede halten, wie geplant", effects: { einfluss: 4, glaub: 1 }, text: "Vor zwölf Abgeordneten und einem Saaldiener." },
      { label: "Zu Protokoll geben", favor: "die Fraktion", effects: { glaub: 2, netzwerk: 2 }, text: "Alle danken dir. Wirklich alle." },
    ],
  },
  {
    key: "gesetzentwurf", min: 3,
    title: "Der Gesetzentwurf",
    text: "Ein Verband schickt einen fertigen Gesetzentwurf. Mit Begründung, Fußnoten und deinem Briefkopf.",
    options: [
      { label: "Selbst schreiben lassen, im eigenen Haus", effects: { einfluss: 3, glaub: 3, kasse: -8 }, text: "Langsamer, aber eigener." },
      { label: "Übernehmen, nur das Logo tauschen", effects: { einfluss: 8, netzwerk: 4 }, risk: { chance: 0.3, effects: { glaub: -10, medien: 4 }, text: "Die Metadaten des Dokuments nennen den Verband als Autor." }, text: "Effizienz ist auch eine Tugend." },
    ],
  },
  {
    key: "bundesrat", min: 4,
    title: "Der Bundesrat",
    text: "Dein Gesetz liegt im Bundesrat. Ein Land will zustimmen, wenn seine Ortsumgehung kommt.",
    options: [
      { label: "Die Ortsumgehung zusagen", favor: "ein Ministerpräsident", effects: { einfluss: 6, kasse: -15, netzwerk: 3 }, text: "Das Gesetz kommt. Die Umgehung auch, in zwölf Jahren." },
      { label: "Hart bleiben", effects: { glaub: 4, einfluss: -3 }, text: "Das Gesetz geht in den Vermittlungsausschuss. Und bleibt dort." },
    ],
  },
  {
    key: "fraktionsklausur", min: 4, routine: true,
    title: "Fraktionsklausur",
    text: "Zwei Tage im Tagungshotel. Thema: Geschlossenheit. Es gibt drei Lager.",
    options: [
      { label: "Zwischen den Lagern vermitteln", effects: { netzwerk: 5, einfluss: 2 }, text: "Alle fühlen sich verstanden. Niemand ist zufrieden." },
      { label: "An der Bar bleiben", effects: { netzwerk: 3, glaub: -1, medien: 1 }, text: "Die wichtigen Absprachen fallen nach Mitternacht." },
    ],
  },
  {
    key: "lobbyfruehstueck", min: 5,
    title: "Das Frühstück",
    text: "Ein Verband lädt zum Parlamentarischen Frühstück. Der Kaffee ist gut, die Wünsche sind konkret.",
    options: [
      { label: "Nur zuhören", effects: { netzwerk: 3 }, text: "Croissant und Positionspapier, beides mitgenommen." },
      { label: "Etwas zusagen", effects: { einfluss: 8, kasse: 20 }, risk: { chance: 0.3, effects: { glaub: -9 }, text: "Die Zusage steht wörtlich im Verbandsnewsletter." }, text: "Man versteht sich." },
    ],
  },
  {
    key: "regierungsflieger", min: 6,
    title: "Der Regierungsflieger",
    text: "Der Regierungsflieger hat einen Defekt. Der Gipfel beginnt in sechs Stunden.",
    options: [
      { label: "Linienflug, Economy", effects: { glaub: 5, medien: 3 }, text: "Ein Foto mit Bordverpflegung geht um die Welt." },
      { label: "Einen Privatjet chartern", effects: { kasse: -30, einfluss: 4 }, risk: { chance: 0.4, effects: { glaub: -8 }, text: "Die Rechnung landet beim Haushaltsausschuss." }, text: "Pünktlich, bequem, teuer." },
    ],
  },
  {
    key: "neujahrsansprache", min: 7,
    title: "Neujahrsansprache",
    text: "Die Rede an die Nation, aufgezeichnet am 29. Dezember. Das Redenschreiberteam hat drei Fassungen, alle gleich lang.",
    options: [
      { label: "Frei sprechen", effects: { medien: 6, glaub: 3 }, risk: { chance: 0.25, effects: { glaub: -6 }, text: "Ein Versprecher wird zum Meme des Jahres." }, text: "Die Kommentatoren sprechen von Aufbruch." },
      { label: "Ablesen", effects: { einfluss: 5 }, text: "Niemand erinnert sich an einen Satz. Gut so." },
    ],
  },
  // ---------- office ----------
  {
    key: "abwerbung", min: 2, needsStaff: "presse",
    title: "Abgeworben",
    text: "Deine Pressesprecherin hat ein Angebot aus der Wirtschaft. Das Doppelte, mit Dienstwagen.",
    options: [
      { label: "Mehr Gehalt bieten", effects: { kasse: -25 }, text: "Sie bleibt. Für dieses Jahr." },
      { label: "Ziehen lassen", effects: { netzwerk: 3 }, leave: "presse", text: "Sie geht mit Dank und deinen Kontakten." },
    ],
  },
  {
    key: "referentenpapier", min: 1, needsStaff: "referent",
    title: "Das Papier des Referenten",
    text: "Dein Referent hat ein Grundsatzpapier geschrieben. Es ist gut. Zu gut für ihn allein.",
    options: [
      { label: "Unter seinem Namen veröffentlichen", effects: { glaub: 4, netzwerk: 2 }, text: "Er ist dir treu. Für immer, sagt er." },
      { label: "Unter deinem Namen veröffentlichen", effects: { einfluss: 7, medien: 3 }, risk: { chance: 0.35, effects: { glaub: -8 }, leave: "referent", text: "Er kündigt und erzählt es dem Lokalblatt." }, text: "Ein großer Wurf. Deiner, natürlich." },
    ],
  },
  {
    key: "buerobesuch", min: 0, needsStaff: "wahlkreis",
    title: "Sprechstunde im Wahlkreisbüro",
    text: "Im Wahlkreisbüro wartet eine Schlange. Ganz vorn Herr Kowalczyk mit einem Ordner.",
    options: [
      { label: "Alle anhören", effects: { glaub: 4, einfluss: -2 }, text: "Fünf Stunden. Drei echte Anliegen, zwei Kuchen." },
      { label: "Termine vergeben lassen", effects: { einfluss: 2, glaub: -1 }, text: "Der nächste freie Termin ist im März." },
    ],
  },
  // ---------- coalition (only with a partner) ----------
  {
    key: "koalitionsausschuss", min: 7, needsPartner: true,
    title: "Koalitionsausschuss",
    text: "Sonntagabend, Kanzleramt, Pizza aus Pappkartons. Der Partner will ein Lieblingsprojekt durchsetzen.",
    options: [
      { label: "Nachgeben", effects: { netzwerk: 6, glaub: -3 }, text: "Das Projekt kommt. Die eigene Fraktion murrt." },
      { label: "Hart bleiben", effects: { einfluss: 6 }, risk: { chance: 0.35, effects: { glaub: -8, medien: 4 }, text: "Der Partner droht öffentlich mit dem Bruch." }, text: "Es wird spät. Ergebnis: ein Prüfauftrag." },
    ],
  },
  {
    key: "bewahrer_besitzstand", min: 7, needsPartner: "bewahrer",
    title: "Die Bewahrer wollen nichts ändern",
    text: "Deine Reform liegt auf dem Tisch. Die Bewahrer finden, es sei doch alles gut, wie es ist.",
    options: [
      { label: "Die Reform verschieben", effects: { netzwerk: 5, glaub: -4 }, text: "Auf die nächste Legislatur. Wie die letzte Reform auch." },
      { label: "Durchziehen", effects: { einfluss: 8, netzwerk: -6 }, law: "Strukturreformgesetz", text: "Die Reform kommt. Die Bewahrer reden von Vertrauensbruch." },
    ],
  },
  {
    key: "erneuerer_vision", min: 7, needsPartner: "erneuerer",
    title: "Die Erneuerer haben eine Vision",
    text: "Die Erneuerer wollen alles digitalisieren, bis Weihnachten. Einschließlich der Faxgeräte.",
    options: [
      { label: "Mitmachen", effects: { medien: 8, kasse: -15 }, risk: { chance: 0.3, effects: { glaub: -7 }, text: "Das neue Portal ist am ersten Tag nicht erreichbar." }, text: "Eine Pressekonferenz mit sehr vielen Folien." },
      { label: "Bremsen", effects: { glaub: 3, medien: -3 }, text: "„Erst einmal ein Pilotprojekt in Wanne-Süd.“" },
    ],
  },
  {
    key: "kleine_forderung", min: 7, needsPartner: "kleinen",
    title: "Die Kleinen fordern",
    text: "Die Kleinen erinnern an den Koalitionsvertrag, Seite 143: eine Ortsumgehung in ihrem Stammland.",
    options: [
      { label: "Die Ortsumgehung bauen", effects: { kasse: -20, netzwerk: 6 }, law: "Ortsumgehungsbeschleunigungsgesetz", text: "Die Kleinen sind glücklich. Die Umgehung wird nie fertig." },
      { label: "Auf die Haushaltslage verweisen", effects: { kasse: 5 }, risk: { chance: 0.4, effects: { netzwerk: -10, glaub: -4 }, text: "Die Kleinen stimmen gegen deinen Haushalt." }, text: "Die Kleinen schmollen. Leise." },
    ],
  },
  // ---------- governing ----------
  {
    key: "gipfeltreffen", min: 7,
    title: "Gipfeltreffen",
    text: "Zwei Tage Gipfel in einem Schlosshotel. Das Abschlusskommuniqué steht seit drei Wochen fest, nur das Gruppenfoto nicht.",
    options: [
      { label: "Ganz außen aufs Foto", effects: { glaub: 3, einfluss: -2 }, text: "Bescheiden, schreibt die Presse. Unsichtbar, schreibt der Rest." },
      { label: "In die Mitte drängeln", effects: { medien: 8, einfluss: 4 }, risk: { chance: 0.3, effects: { glaub: -6 }, text: "Das Video vom Drängeln läuft in vier Sprachen." }, text: "Mitte, erste Reihe. Das Bild bleibt." },
    ],
  },
  {
    key: "haushaltswoche", min: 7,
    title: "Haushaltswoche",
    text: "Der Haushalt hat 4.000 Seiten. Die Opposition hat Seite 3.412 gefunden.",
    options: [
      { label: "Den Haushalt durchbringen", effects: { einfluss: 8, kasse: 10 }, law: "Haushaltsbegleitgesetz", text: "Beschlossen in dritter Lesung, um 1:40 Uhr. Gelesen hat ihn der Haushaltsausschuss." },
      { label: "Einen Nachtragshaushalt ankündigen", effects: { kasse: 20, glaub: -5 }, law: "Nachtragshaushaltsgesetz", text: "Nachträglich ist auch geplant." },
    ],
  },
  {
    key: "staatsbesuch", min: 7, routine: true,
    title: "Staatsbesuch",
    text: "Ein Präsident kommt zu Besuch. Das Protokoll hat 60 Seiten, davon zwölf über die Tischordnung.",
    options: [
      { label: "Nach Protokoll", effects: { einfluss: 4, netzwerk: 3 }, text: "Militärische Ehren, ein Bankett, kein Zwischenfall." },
      { label: "Spontan auf den Weihnachtsmarkt", effects: { medien: 6, glaub: 2 }, risk: { chance: 0.25, effects: { glaub: -5 }, text: "Der Glühwein ist auf dem Foto sehr gut zu erkennen." }, text: "Der Präsident isst eine Bratwurst. Das Bild geht um die Welt." },
    ],
  },
  {
    key: "kabinettsumbildung", min: 7,
    title: "Kabinettsumbildung",
    text: "Zwei Minister haben in einem Jahr nichts erreicht. Einer davon sehr laut.",
    options: [
      { label: "Beide auswechseln", effects: { einfluss: 10, netzwerk: -8 }, text: "Neue Gesichter. Die alten schreiben jetzt Gastbeiträge." },
      { label: "Nur die Zuständigkeiten tauschen", effects: { netzwerk: 4, glaub: -3 }, text: "Der Verkehrsminister ist jetzt auch für Digitales zuständig. Er war es vorher schon." },
    ],
  },
  {
    key: "zeitumstellung", min: 7,
    title: "Die Zeitumstellung",
    text: "Seit Jahren soll die Zeitumstellung abgeschafft werden. Heute Nacht wird trotzdem wieder umgestellt.",
    options: [
      { label: "Ein Gesetz vorlegen", effects: { medien: 6, einfluss: 3 }, law: "Zeitumstellungsabschaffungsgesetz", next: { key: "zeit_bruessel", weeks: 18 }, text: "Ab sofort bleibt die Uhr, wo sie ist. Welche Uhr, klärt eine Arbeitsgruppe." },
      { label: "Auf Europa warten", effects: { glaub: 2, netzwerk: 2 }, text: "Die Uhr springt. Die Kühe merken es zuerst." },
    ],
  },
  {
    key: "buergerdialog", min: 7, routine: true,
    title: "Bürgerdialog",
    text: "Bürgerdialog in einer Stadthalle. Ein Rentner hat eine Frage vorbereitet. Sie ist zwölf Minuten lang.",
    options: [
      { label: "Bis zum Ende zuhören", effects: { glaub: 5, einfluss: -2 }, text: "Die Frage war gut. Die Antwort passt auf einen Bierdeckel." },
      { label: "Nach drei Minuten unterbrechen", effects: { einfluss: 3 }, risk: { chance: 0.3, effects: { glaub: -6, medien: 3 }, text: "Der Rentner hat das Video selbst hochgeladen." }, text: "Die Antwort sitzt. Die Frage auch noch." },
    ],
  },
  {
    key: "generalstreik", min: 7,
    title: "Bahnstreik, unbefristet",
    text: "Die Lokführer streiken. Die Pendler auch, aber nicht freiwillig.",
    options: [
      { label: "Ein Schlichtungsgesetz einbringen", effects: { einfluss: 6, netzwerk: -5 }, law: "Gesetz zur Beschleunigung der Schlichtung", risk: { chance: 0.3, effects: { glaub: -7 }, text: "Die Gewerkschaft zieht nach Karlsruhe." }, text: "Die Schlichtung beginnt sofort. Sie dauert sieben Monate." },
      { label: "Abwarten und Fahrrad fahren", effects: { medien: 5, glaub: 2 }, text: "Ein Foto auf dem Dienstrad. Hinter dir fährt der Dienstwagen." },
    ],
  },
  {
    key: "rentenkommission", min: 7,
    title: "Die Rentenkommission",
    text: "Die Kommission hat 14 Mitglieder und eine Empfehlung: eine weitere Kommission.",
    options: [
      { label: "Ein Rentenpaket schnüren", effects: { glaub: 5, kasse: -20 }, law: "Rentenpaket IV", next: { key: "rentenpaket_nachbessern", weeks: 26 }, text: "Ein Paket, so groß, dass niemand es aufmacht." },
      { label: "Die Kommission verlängern", effects: { netzwerk: 3 }, text: "Bis nach der Wahl. Die Kommission bedankt sich." },
    ],
  },
  {
    key: "hitzesommer", min: 7,
    title: "Hitzesommer",
    text: "41 Grad in Brandenburg. Im Kanzleramt fällt die Klimaanlage aus.",
    options: [
      { label: "Ein Hitzeschutzgesetz vorlegen", effects: { glaub: 4, einfluss: 3 }, law: "Hitzeschutzgesetz", next: { key: "foederalismusreform", weeks: 16 }, text: "Es gilt ab Oktober." },
      { label: "Zur Mittagsruhe aufrufen", effects: { medien: 4, glaub: -2 }, text: "Die Opposition nennt es Siesta-Politik. Es ist trotzdem 41 Grad." },
    ],
  },
  {
    key: "verfassungsgericht", min: 7,
    title: "Post aus Karlsruhe",
    text: "Das Bundesverfassungsgericht hat ein Gesetz deiner Regierung zur Hälfte gekippt. Welche Hälfte, ist umstritten.",
    options: [
      { label: "Das Gesetz neu schreiben", effects: { glaub: 4, einfluss: -3 }, law: "Gesetz zur Reparatur des Gesetzes", text: "Diesmal mit Begründung." },
      { label: "Das Urteil begrüßen", effects: { medien: 3 }, risk: { chance: 0.3, effects: { glaub: -7 }, text: "Die Richter haben die Pressemitteilung gelesen." }, text: "Man habe es ja so gewollt, nur anders." },
    ],
  },
  {
    key: "digitalpakt", min: 7,
    title: "Die Verwaltung soll digital werden",
    text: "Ein Bürgeramt in Thüringen hat seinen letzten Faxantrag erhalten. Den Bescheid gibt es nur per Fax.",
    options: [
      { label: "Ein Onlinezugangsgesetz verabschieden", effects: { medien: 6, kasse: -15 }, law: "Onlinezugangsgesetz 3.0", text: "Online ist jetzt der Antrag auf einen Termin für den Antrag." },
      { label: "Ein Beschleunigungsgesetz verabschieden", effects: { einfluss: 6, glaub: -2 }, law: "Gesetz zur Beschleunigung der Beschleunigung", text: "Es tritt in Kraft, sobald die Durchführungsverordnung steht." },
    ],
  },
  {
    key: "minister_abschied", min: 7, routine: true,
    title: "Ein Minister geht",
    text: "Dein dienstältester Minister hört auf. Er hält eine Abschiedsrede, und sie ist besser als alle deine.",
    options: [
      { label: "Applaudieren", effects: { netzwerk: 5 }, text: "Stehend. Das Foto zeigt dich zweite Reihe." },
      { label: "Seine Rede zitieren", effects: { medien: 4, glaub: 2 }, text: "Du zitierst sie im Bundestag. Er sitzt auf der Tribüne und nickt." },
    ],
  },
  // ---------- chained follow-ups ----------
  {
    key: "arbeitskreis_ergebnis", min: 1, chained: true,
    title: "Der Arbeitskreis hat getagt",
    text: "Nach vier Monaten legt der Arbeitskreis Kreisumlage sein Ergebnis vor: einen weiteren Arbeitskreis.",
    options: [
      { label: "Dem Ergebnis zustimmen", effects: { netzwerk: 3, einfluss: 2 }, text: "Alle zufrieden. Die Umlage bleibt, wie sie war." },
      { label: "Den Arbeitskreis auflösen", effects: { einfluss: 5, netzwerk: -3 }, text: "Mut zur Entscheidung, sagt die Presse. Verrat, sagt der Arbeitskreis." },
    ],
  },
  {
    key: "delegationsreise", min: 2, chained: true,
    title: "Die Gegenreise",
    text: "Die Delegation ist zurück. Im Programm standen ein Werksbesuch und vier Weinproben.",
    options: [
      { label: "Den Reisebericht offenlegen", effects: { glaub: 3, netzwerk: -2 }, text: "Der Werksbesuch dauerte 40 Minuten. Das steht jetzt so drin." },
      { label: "Über die Weinproben schweigen", effects: { netzwerk: 3 }, risk: { chance: 0.4, effects: { glaub: -8, medien: 3 }, text: "Ein Ratskollege postet die Fotos." }, next: { key: "reisekosten", weeks: 14 }, text: "Was auf Reisen passiert, bleibt im Protokoll." },
    ],
  },
  {
    key: "reisekosten", min: 2, chained: true,
    title: "Die Reisekostenabrechnung",
    text: "Der Rechnungsprüfungsausschuss hat Fragen zu Position 14: „Kulturelles Rahmenprogramm“.",
    options: [
      { label: "Aus eigener Tasche zurückzahlen", effects: { kasse: -20, glaub: 3 }, text: "Die Weinproben waren teuer. Die Ruhe danach auch." },
      { label: "Auf die Kultur bestehen", effects: { einfluss: 2 }, risk: { chance: 0.5, effects: { glaub: -10 }, text: "Die Weinkarte liegt dem Ausschuss vor." }, text: "Wein ist auch Kultur. Fragen Sie in Franken nach." },
    ],
  },
  {
    key: "talkshow_einladung", min: 4,
    title: "Die Einladung",
    text: "Die große Talkshow am Sonntag. Thema: „Ist die Politik noch zu retten?“",
    options: [
      { label: "Hingehen und zuspitzen", effects: { medien: 8, glaub: -2 }, next: { key: "talkshow_folgen", weeks: 3 }, text: "Ein Satz wird zur Schlagzeile. Ob er so gemeint war, egal." },
      { label: "Hingehen und differenzieren", effects: { medien: 3, glaub: 3 }, text: "Kluge Beiträge. Die Quote schaltet um." },
      { label: "Absagen", effects: { einfluss: 2 }, text: "Dein Stuhl bleibt leer. Er wird trotzdem eingeblendet." },
    ],
  },
  {
    key: "talkshow_folgen", min: 4, chained: true,
    title: "Nach der Talkshow",
    text: "Dein zugespitzter Satz ist überall. Die eigene Fraktion ist nicht begeistert.",
    options: [
      { label: "Den Satz einordnen", effects: { glaub: 2, medien: -2 }, text: "„So war das nicht gemeint.“ Es war genau so gemeint." },
      { label: "Nachlegen", effects: { medien: 6, netzwerk: -4 }, risk: { chance: 0.35, effects: { glaub: -9 }, text: "Der Fraktionsvorsitz entzieht dir das Rederecht." }, text: "Wer A sagt, verkauft auch B." },
    ],
  },
  {
    key: "tombola_nachspiel", min: 0, chained: true,
    title: "Die Tombola, noch einmal",
    text: "Bei der nächsten Mitgliederversammlung fragt jemand nach dem Präsentkorb.",
    options: [
      { label: "Alles zugeben", effects: { glaub: 3, netzwerk: -4 }, text: "Peinlich, aber vorbei." },
      { label: "Von nichts wissen", effects: {}, risk: { chance: 0.5, effects: { glaub: -8 }, text: "Die Frau des Vorsitzenden weiß aber etwas." }, text: "Die Frage verhallt." },
    ],
  },
  {
    key: "ausschuss", min: 2, chained: true,
    title: "Untersuchungsausschuss",
    text: "Der Bauunternehmer von damals hat ein Grundstück sehr günstig bekommen. Ein Ausschuss lädt dich vor.",
    options: [
      { label: "Offen aussagen", effects: { glaub: -4, medien: 4 }, text: "Unangenehm, aber glaubwürdig." },
      { label: "Erinnerungslücken", effects: { glaub: -2 }, risk: { chance: 0.5, effects: { glaub: -12 }, text: "Eine E-Mail taucht auf. Du hast sie unterschrieben." }, next: { key: "ausschuss_bericht", weeks: 26 }, text: "„Daran habe ich keine Erinnerung.“" },
    ],
  },
  {
    key: "ausschuss_bericht", min: 2, chained: true,
    title: "Der Abschlussbericht",
    text: "Der Untersuchungsausschuss legt nach zwei Jahren seinen Bericht vor. 1.400 Seiten.",
    options: [
      { label: "Den Bericht begrüßen", effects: { glaub: 3 }, text: "Gelesen hat ihn niemand. Begrüßt haben ihn alle." },
      { label: "Den Ausschuss kritisieren", effects: { medien: 4, glaub: -3 }, text: "Ein Ausschuss mehr, der dich nicht mag." },
    ],
  },
  {
    key: "enthuellung", min: 4, chained: true,
    title: "Die Enthüllung",
    text: "Ein Magazin hat den Beratervertrag gefunden. Morgen erscheint die Geschichte.",
    options: [
      { label: "Heute noch offenlegen", effects: { glaub: -5, kasse: -20 }, text: "Du spendest das Honorar. Die Geschichte wird kleiner." },
      { label: "Anwälte schicken", effects: { kasse: -10 }, risk: { chance: 0.6, effects: { glaub: -14, medien: 5 }, text: "Die Geschichte wird größer. Viel größer." }, text: "Das Magazin druckt trotzdem, aber vorsichtiger." },
    ],
  },
  {
    key: "zeit_bruessel", min: 7, chained: true,
    title: "Brüssel antwortet",
    text: "Die Kommission schreibt: Ohne die anderen 26 gehe es nicht. Deutschland habe jetzt eine eigene Zeitzone.",
    options: [
      { label: "Nachbessern", effects: { glaub: 3, einfluss: -3 }, law: "Zeitzonenangleichungsgesetz", text: "Die Uhr springt wieder. Diesmal per Gesetz." },
      { label: "Die eigene Zeitzone feiern", effects: { medien: 6 }, risk: { chance: 0.4, effects: { glaub: -8 }, text: "Die Bahn fährt jetzt nach zwei Fahrplänen. Pünktlich ist keiner." }, text: "Deutschlandzeit. Eine Stunde voraus, gefühlt." },
    ],
  },
  {
    key: "rentenpaket_nachbessern", min: 7, chained: true,
    title: "Das Rentenpaket wird nachgerechnet",
    text: "Die Rentenversicherung hat das Paket durchgerechnet. Es fehlen vier Milliarden, ab dem Jahr 2041.",
    options: [
      { label: "Nachbessern", effects: { kasse: -15, glaub: 4 }, law: "Rentenpaket IV, Korrekturgesetz", text: "Das Korrekturgesetz ist länger als das Paket." },
      { label: "Auf 2041 verweisen", effects: { glaub: -4 }, text: "Bis dahin regiert jemand anderes. Hoffentlich." },
    ],
  },
  {
    key: "foederalismusreform", min: 7, chained: true,
    title: "Die Länder wollen mitreden",
    text: "Die Ministerpräsidenten haben das Hitzeschutzgesetz gelesen. Sie wollen eine eigene Hitze.",
    options: [
      { label: "Eine Föderalismusreform anstoßen", effects: { netzwerk: 8, einfluss: -4 }, law: "Föderalismusreform III", text: "Sechzehn Länder, sechzehn Meinungen, ein Gesetz." },
      { label: "Den Vermittlungsausschuss anrufen", effects: { einfluss: 4 }, text: "Er tagt bis in die Nacht. Es gibt Butterbrezeln." },
    ],
  },
  // ---------- 0.7: the departments of the Ministerium ----------
  {
    key: "mentor", min: 3, chained: true,
    title: "Auf Augenhöhe: {mentor}",
    text: "Du sitzt jetzt so hoch wie dein Mentor. {mentor} lädt zum Kaffee, und es fällt das Wort „Dankbarkeit“. Es klingt nach einer Rechnung.",
    options: [
      { label: "Danken und Ehrenrat anbieten", mentor: "danken", effects: { glaub: 8 }, text: "Ein Blumenstrauß, eine Rede, ein Ehrenplatz in der ersten Reihe. Ein Drittel der Hilfe bleibt." },
      { label: "Abservieren", mentor: "abservieren", effects: { glaub: -6 }, text: "Du nimmst die Posten und die Kontakte mit. Die Freundschaft nicht." },
    ],
  },
  // ---------- 0.13: the protégé wants more ----------
  {
    key: "nachwuchs", min: 5, chained: true,
    title: "Der Nachwuchs will mehr: {nachwuchs}",
    text: "{nachwuchs} steht in deiner Bürotür, mit einem Interview in der Hand, das schon freigegeben ist. Von wem, bleibt unklar. Es geht um „Verantwortung“ und um einen Listenplatz.",
    options: [
      { label: "Weiter fördern", protege: "foerdern", effects: { glaub: 3 }, text: "Du rückst einen Stuhl näher an den Tisch. Die Partei lobt deinen Sinn für Nachwuchs." },
      { label: "Bremsen", protege: "bremsen", effects: { netzwerk: -5 }, text: "Ein Gespräch unter vier Augen, danach ein Posten im Unterausschuss. Ein paar Freunde von früher grüßen nicht mehr." },
      { label: "Gegen dich antreten lassen", protege: "rivale", effects: {}, text: "Du sagst: „Dann zeig mal, was du kannst.“ Das Interview erscheint am nächsten Morgen." },
    ],
  },
  {
    key: "krisenstab", min: 0, chained: true,
    title: "Krisenstab",
    text: "Die Schlagzeile steht, das Telefon klingelt ohne Pause. Im Büro sitzen alle um den Tisch und schauen dich an.",
    options: [
      { label: "Aussitzen", crisis: "aussitzen", effects: {}, text: "Kein Kommentar. Du nimmst den Hinterausgang und wartest, bis eine andere Sau durchs Dorf getrieben wird." },
      { label: "Entschuldigen", crisis: "entschuldigen", effects: {}, text: "Eine Erklärung, ein betroffenes Gesicht, das Wort „bedauerlich“. Die Konkurrenz zitiert dich genüsslich." },
      { label: "Bauernopfer", crisis: "opfer", effects: {}, text: "Jemand aus deinem Büro übernimmt die volle Verantwortung. Du hattest von nichts gewusst. Natürlich." },
      { label: "Gegenangriff", crisis: "angriff", effects: {}, text: "Du sprichst von einer Kampagne und nennst Namen. Geht das schief, wird es schlimmer." },
      { label: "Gefallen einfordern", crisis: "gefallen", effects: {}, text: "Ein Anruf, ein Name, ein „Du weißt noch, damals“. Am nächsten Morgen steht eine andere Geschichte auf Seite eins." },
    ],
  },
  {
    key: "ressortwahl", min: 6, chained: true,
    title: "Welches Ressort?",
    text: "Im Kanzleramt liegen vier Türschilder bereit und eine Liste mit Bedingungen. Du darfst dir eins aussuchen, heißt es. Fast.",
    options: [
      { label: "Finanzen", ressort: "finanzen", effects: { kasse: 10 }, text: "Du bekommst den Schlüssel zum Tresor und einen Taschenrechner mit Gravur." },
      { label: "Inneres", ressort: "inneres", effects: { glaub: 4 }, text: "Das Haus ist groß, grau und hat einen eigenen Hubschrauber." },
      { label: "Äußeres", ressort: "aeusseres", effects: { medien: 6 }, text: "Der Koffer ist schon gepackt. Er bleibt es vier Jahre." },
      { label: "Verkehr und Digitales", ressort: "verkehr", effects: { einfluss: 8, glaub: -2 }, text: "Ein Haus, zuständig für Brücken, Funklöcher und alles dazwischen." },
    ],
  },
  {
    key: "ressorttausch", min: 6, needsRessort: true,
    title: "Das Kabinett wird umgebaut",
    text: "Im Kabinett wird umgebaut. Ein anderes Haus wird frei, und man denkt an dich.",
    options: [
      { label: "Im eigenen Haus bleiben", effects: { glaub: 3, netzwerk: 2 }, text: "Dein Haus dankt es dir mit einem Blumenstrauß und einem Stapel Akten." },
      { label: "Das andere Ressort übernehmen", ressort: "*", effects: { einfluss: 8, glaub: -4 }, text: "Neue Türschilder, neue Abteilungsleiter, alte Probleme." },
    ],
  },
  {
    key: "steuerschaetzung", min: 6, ressort: "finanzen",
    title: "Die Steuerschätzung",
    text: "Die Steuerschätzer haben elf Milliarden weniger gefunden als erhofft. Gesucht haben sie gründlich.",
    options: [
      { label: "Ein Sparpaket schnüren", effects: { kasse: 12, einfluss: 4, glaub: -4 }, law: "Haushaltsfinanzierungsgesetz", text: "Gespart wird überall, ein bisschen. Alle sind ein bisschen sauer." },
      { label: "Ein Sondervermögen gründen", effects: { einfluss: 8, glaub: -3 }, law: "Sondervermögensgesetz", risk: { chance: 0.3, effects: { glaub: -8 }, text: "Der Rechnungshof nennt es „Schulden mit anderem Namen“." }, text: "Kein Geld ist da. Jetzt ist es ein Vermögen." },
      { label: "Die Schätzung anzweifeln", effects: { medien: 3, glaub: -2 }, text: "Die Schätzer schätzen dich jetzt weniger." },
    ],
  },
  {
    key: "steuer_cd", min: 6, ressort: "finanzen",
    title: "Ein Datenträger aus der Schweiz",
    text: "Ein Informant bietet eine CD mit Kontodaten an. Er will Geld und eine neue Identität, am liebsten als Bademeister.",
    options: [
      { label: "Kaufen", effects: { kasse: 14, glaub: 3, netzwerk: -4 }, risk: { chance: 0.25, effects: { glaub: -7 }, text: "Die CD enthält auch das Konto eines Parteifreundes." }, text: "Hunderte zeigen sich selbst an. Das Finanzamt macht Überstunden." },
      { label: "Ablehnen", effects: { netzwerk: 4, glaub: -3 }, text: "Die Banken schicken eine Weihnachtskarte." },
    ],
  },
  {
    key: "bonpflicht", min: 6, ressort: "finanzen", routine: true,
    title: "Der Kassenbon",
    text: "Dein Haus will, dass jede Bäckerei zu jedem Brötchen einen Beleg druckt.",
    options: [
      { label: "Durchziehen", effects: { einfluss: 5, glaub: -3 }, law: "Belegausgabepflichtgesetz", text: "Deutschland druckt jetzt jeden Tag eine Papierschlange bis zum Mond." },
      { label: "Ausnahme für Bäcker", effects: { glaub: 3, netzwerk: 2 }, text: "Die Bäckerinnung schenkt dir ein Brot. Ohne Beleg." },
    ],
  },
  {
    key: "grenzkontrolle", min: 6, ressort: "inneres",
    title: "Die Grenzkontrollen",
    text: "Die vorübergehenden Grenzkontrollen laufen aus, zum neunten Mal. Die Nachbarländer rufen an.",
    options: [
      { label: "Wieder verlängern", effects: { einfluss: 5, medien: 3, netzwerk: -4 }, law: "Gesetz zur vorübergehenden Dauerkontrolle", text: "Vorübergehend heißt jetzt: bis auf Weiteres." },
      { label: "Auslaufen lassen", effects: { netzwerk: 4, glaub: 2, medien: -2 }, text: "Die Pendler sind pünktlich. Eine Talkshow ist empört." },
    ],
  },
  {
    key: "verfassungsschutzbericht", min: 6, ressort: "inneres", routine: true,
    title: "Der Bericht ist fertig",
    text: "Der Verfassungsschutzbericht hat 400 Seiten, davon 80 geschwärzt. Du sollst ihn vorstellen.",
    options: [
      { label: "Ernst vorstellen", effects: { medien: 5, glaub: 2 }, text: "Du sagst „besorgniserregend“ elfmal. Die Agenturen zählen mit." },
      { label: "Die Schwärzungen erklären", effects: { netzwerk: 4, glaub: -3 }, risk: { chance: 0.3, effects: { glaub: -6 }, text: "Ein Journalist hält eine geschwärzte Seite gegen das Licht." }, text: "Die Erklärung ist ebenfalls teilweise geschwärzt." },
    ],
  },
  {
    key: "hochrisikospiel", min: 6, ressort: "inneres",
    title: "Polizei im Stadion",
    text: "Jedes Wochenende stehen Hundertschaften am Stadion. Die Länder wollen, dass die Vereine dafür zahlen.",
    options: [
      { label: "Die Vereine zahlen lassen", effects: { kasse: 8, glaub: 2, netzwerk: -4 }, law: "Stadionsicherheitskostengesetz", text: "Der Liga-Präsident nennt dich „Feind des Fußballs“. Die Umfragen steigen." },
      { label: "Der Bund zahlt", effects: { netzwerk: 4, kasse: -6 }, text: "Du bekommst eine Dauerkarte. Du darfst sie nicht annehmen." },
    ],
  },
  {
    key: "botschafter", min: 6, ressort: "aeusseres", routine: true,
    title: "Ein Botschafter im falschen Ton",
    text: "Ein ausländischer Botschafter hat in einem Interview die deutsche Bürokratie beleidigt. Leider zutreffend.",
    options: [
      { label: "Einbestellen", effects: { medien: 5, glaub: 3, netzwerk: -2 }, text: "Das Gespräch dauert zwölf Minuten. Er kommt pünktlich. Das ist die Pointe." },
      { label: "Diplomatisch schweigen", effects: { netzwerk: 4, medien: -2 }, text: "Schweigen ist auch eine Note. Eine Verbalnote." },
    ],
  },
  {
    key: "familienfoto", min: 6, ressort: "aeusseres",
    title: "Das Familienfoto",
    text: "Beim Gipfel wird das Familienfoto gemacht. Dein Platz ist ganz außen, halb hinter einer Topfpflanze.",
    options: [
      { label: "Nach vorne drängeln", effects: { medien: 6, glaub: -3 }, risk: { chance: 0.3, effects: { glaub: -5, medien: 3 }, text: "Das Bild, wie du einen Premierminister zur Seite schiebst, geht um die Welt." }, text: "Du stehst neben dem Gastgeber. Er weiß nicht, wer du bist." },
      { label: "Bei der Pflanze bleiben", effects: { glaub: 2, netzwerk: 2 }, text: "Die Pflanze und du werden Freunde." },
    ],
  },
  {
    key: "abkommen", min: 6, ressort: "aeusseres",
    title: "Das Abkommen",
    text: "Ein Handelsabkommen ist seit neunzehn Jahren in Verhandlung. Jetzt liegt es unterschriftsreif auf deinem Tisch.",
    options: [
      { label: "Unterschreiben", effects: { einfluss: 8, netzwerk: 4, glaub: -4 }, law: "Vertragsgesetz zum Abkommen", risk: { chance: 0.3, effects: { glaub: -6 }, text: "Vor dem Amt demonstrieren Landwirte. Mit Traktoren. Auf der Treppe." }, text: "Die Tinte trocknet schneller als die Verhandlungen dauerten." },
      { label: "Nachverhandeln", effects: { glaub: 2, einfluss: -2 }, text: "Wir sehen uns in neunzehn Jahren." },
    ],
  },
  {
    key: "funkloch", min: 6, ressort: "verkehr",
    title: "Das Funkloch",
    text: "Zwischen zwei Autobahnausfahrten ist seit zwölf Jahren kein Netz. Dein Dienstwagen steckt gerade darin.",
    options: [
      { label: "Masten aufstellen lassen", effects: { einfluss: 6, glaub: 4, kasse: -6 }, law: "Mobilfunkausbaubeschleunigungsgesetz", text: "Drei Masten, sieben Genehmigungen, ein Balken Empfang." },
      { label: "Eine Studie beauftragen", effects: { medien: 2, glaub: -2 }, text: "Die Studie kommt per Post. Per Mail ging nicht, kein Netz." },
    ],
  },
  {
    key: "maut", min: 6, ressort: "verkehr",
    title: "Eine Maut, aber nur für die anderen",
    text: "Ein Parteifreund schlägt eine Maut vor, die nur Ausländer zahlen. Er hat schon Plakate drucken lassen.",
    options: [
      { label: "Durchziehen", effects: { einfluss: 10, medien: 4 }, law: "Infrastrukturabgabengesetz", risk: { chance: 0.6, effects: { glaub: -12, kasse: -20 }, text: "Ein europäisches Gericht kippt sie. Die Verträge mit den Betreibern laufen weiter." }, text: "Die Plakate hängen. Die Juristen schreiben schon." },
      { label: "Höflich ablehnen", effects: { glaub: 3, netzwerk: -2 }, text: "Der Parteifreund klebt die Plakate jetzt über deine." },
    ],
  },
  {
    key: "tiefbahnhof", min: 6, ressort: "verkehr",
    title: "Der Bahnhof soll unter die Erde",
    text: "Eine Stadt will ihren Bahnhof tieferlegen. Der Kostenrahmen wird nachgereicht.",
    options: [
      { label: "Bauen", effects: { einfluss: 8, netzwerk: 5 }, law: "Bahnhofstieferlegungsgesetz", risk: { chance: 0.5, effects: { kasse: -15, glaub: -8 }, text: "Die Kosten haben sich verdreifacht. Die Eröffnung erlebt vielleicht deine Nachfolge." }, text: "Erster Spatenstich, goldener Spaten, viele Kameras." },
      { label: "Lieber sanieren", effects: { glaub: 3, einfluss: -2 }, text: "Der Bahnhof bleibt, wo er ist. Die Tauben auch." },
    ],
  },
  {
    key: "kleine_anfragen", min: 5, routine: true,
    title: "212 Kleine Anfragen",
    text: "Die Opposition hat an einem Wochenende 212 Kleine Anfragen gestellt. Dein Haus soll alle beantworten.",
    options: [
      { label: "Gewissenhaft beantworten", effects: { glaub: 4, einfluss: -2 }, text: "Die Antwort auf Frage 117 lautet: „Dazu liegen keine Erkenntnisse vor.“ Gewissenhaft." },
      { label: "Mit Textbausteinen", effects: { einfluss: 3, glaub: -3 }, risk: { chance: 0.25, effects: { glaub: -5 }, text: "In einer Antwort steht noch „[HIER NAMEN EINFÜGEN]“." }, text: "Strg+C, Strg+V, Staatsräson." },
    ],
  },
  {
    key: "referentenentwurf", min: 5,
    title: "Der Entwurf ist in der Zeitung",
    text: "Ein Referentenentwurf aus deinem Haus steht in der Zeitung, bevor du ihn gelesen hast.",
    options: [
      { label: "Das Leck suchen", effects: { glaub: 2, netzwerk: -3 }, text: "Gefunden wird ein Drucker, der zu viele Kopien macht." },
      { label: "Als Testballon verkaufen", effects: { medien: 5, glaub: -2 }, text: "Der Ballon steigt. Wohin, weiß keiner." },
    ],
  },
  {
    key: "fachministerkonferenz", min: 6, routine: true,
    title: "Die Fachministerkonferenz",
    text: "Die sechzehn Landesminister deines Fachs tagen drei Tage in einem Kurhotel.",
    options: [
      { label: "Selbst hinfahren", effects: { netzwerk: 6, kasse: -4 }, text: "Es gibt Fango, Beschlüsse und einen Abend an der Hotelbar, der wichtiger ist als beides." },
      { label: "Die Staatssekretärin schicken", effects: { einfluss: 3, netzwerk: -2 }, text: "Sie kommt mit einem Beschluss zurück und einer Moorpackung." },
    ],
  },
  {
    key: "zustaendigkeit", min: 6,
    title: "Wer ist zuständig?",
    text: "Zwei Abteilungen deines Hauses streiten seit Monaten, wer für ein Formular zuständig ist. Das Formular regelt Zuständigkeiten.",
    options: [
      { label: "Eine neue Abteilung gründen", effects: { einfluss: 4, kasse: -5 }, text: "Jetzt streiten drei Abteilungen. Aber geordnet." },
      { label: "Selbst entscheiden", effects: { glaub: 3, netzwerk: -3 }, text: "Du entscheidest. Beide Abteilungen legen Widerspruch ein." },
    ],
  },
];
