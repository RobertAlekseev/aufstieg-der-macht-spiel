// Where a career comes from: chosen once at its start, from three drawn of
// those the legacy has opened. `start`: resources on top of the usual;
// `yield`: factors on the weekly yield; `learn`: factors on technique costs;
// `risk`: factor on the chance that a risk hits; `chance`: added to every
// breakthrough; `rival`: added to every rival's backing. `open` looks at the
// legacy; without it the origin is there from the start.

export const ORIGINS = {
  gewerkschaft: {
    name: "Gewerkschaftshaus", label: "Aus dem Gewerkschaftshaus",
    text: "Aufgewachsen zwischen Streikwesten und Kantinenkaffee. Du kennst jeden Betriebsrat im Kreis.",
    start: { netzwerk: 8 }, learn: { basis: 0.7 },
  },
  pfarrhaus: {
    name: "Pfarrhaus", label: "Aus dem Pfarrhaus",
    text: "Sonntags Kirche, montags Ehrenamt. Man glaubt dir fast alles, aber Kameras machen dich nervös.",
    start: { glaub: 10 }, yield: { medien: 0.85 },
  },
  familie: {
    name: "Familienunternehmen", label: "Aus dem Familienunternehmen",
    text: "Der Betrieb heißt wie du, die Kasse stimmt. Nur fragen alle, ob du das nicht vom Papa hast.",
    start: { kasse: 20, glaub: -5 },
    open: (legacy) => legacy.runs >= 1, hint: "nach der ersten Laufbahn",
  },
  talkshow: {
    name: "Talkshow-Kind", label: "Als Talkshow-Kind",
    text: "Mit zwölf zum ersten Mal im Nachmittagsfernsehen. Du weißt, wo die Kamera steht, und sie weiß, wo du stehst.",
    start: { medien: 10 }, learn: { talkshow: 0.7 }, risk: 1.1,
    open: (legacy) => legacy.runs >= 2, hint: "nach zwei Laufbahnen",
  },
  jugend: {
    name: "Jugendorganisation", label: "Aus der Jugendorganisation",
    text: "Mit sechzehn eingetreten, mit zwanzig Landesvorsitz. Du kannst Anträge schreiben, bevor du Kaffee kochen kannst; die Alten trauen dir nicht.",
    start: { einfluss: 30 }, rival: 5,
    open: (legacy) => legacy.best >= 3, hint: "wenn eine Laufbahn den Landtag erreicht hat",
  },
  quereinsteiger: {
    name: "Quereinsteiger", label: "Als Quereinsteiger",
    text: "Vorher Ärztin, Unternehmer oder Fernsehkoch. Die Leute mögen frische Gesichter, die Partei kennt dich nicht.",
    chance: 0.02, yield: { netzwerk: 0.85 },
    open: (legacy) => (legacy.archive || []).some((a) => a.stage >= 4), hint: "wenn eine Laufbahn im Bundestag oder höher geendet hat",
  },
};
