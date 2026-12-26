// What a legacy can be put into: lasting help for every career that follows.
// All made up. `price` in legacy points; the effect is in the words of the
// origins: `start` resources at the start of a career, `yield` factors on the
// weekly yield, `risk` factor on the chance that a risk hits, `chance` added
// to every breakthrough. Points put in no longer count for the legacy factor;
// releasing one gives half of them back.

// At most this many at a time.
export const ENDOWMENT_MAX = 3;

export const ENDOWMENTS = {
  stiftung: {
    name: "Parteinahe Stiftung", price: 120,
    text: "Ein Haus mit Säulen, ein Stipendium mit deinem Namen und ein Spendenkonto, das niemand prüft.",
    yield: { kasse: 1.25 },
  },
  stammtisch: {
    name: "Altkanzler-Stammtisch", price: 150,
    text: "Jeden ersten Donnerstag im Monat, Hinterzimmer, Eisbein. Wer neu ist, wird vorgestellt.",
    start: { netzwerk: 8 },
  },
  verlag: {
    name: "Eigener Verlag", price: 100,
    text: "Druckt deine Reden als Buch, und die Lokalpresse bespricht es pflichtschuldig.",
    yield: { medien: 1.15 },
  },
  ehrenvorsitz: {
    name: "Ehrenvorsitz im Ortsverein", price: 80,
    text: "Ein Bild an der Wand der Vereinskneipe. Wer darunter sitzt, wird ernst genommen.",
    start: { glaub: 5 },
  },
  archiv: {
    name: "Archiv im Keller", price: 130,
    text: "Hundert Ordner, sauber beschriftet. Über jeden, der dir einmal schaden könnte.",
    risk: 0.85,
  },
  freundeskreis: {
    name: "Freundeskreis im Kanzleramt", price: 200,
    text: "Ein paar Leute, die immer noch dort sitzen und sich erinnern, wem sie es verdanken.",
    chance: 0.01,
  },
};
