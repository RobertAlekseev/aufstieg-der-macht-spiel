// Whom you pull up: offered on reaching the Staatssekretariat, two drawn of
// five, or nobody. All made up. `help` and `price` are in the words of the
// mentors (src/data/mentors.js) and apply while you promote them, to the end
// of the career. After PROTEGE_ASK weeks they want more: promote further,
// slow them down (help and price end) or let them run against you (they
// become the rival, with PROTEGE_RIVAL backing; every rank you win after
// that is worth a legacy point).

// The rank whose arrival brings the offer: the Staatssekretariat.
export const PROTEGE_STAGE = 5;
// Choosing nobody.
export const NOBODY = "keiner";
// Weeks until the follow-up event.
export const PROTEGE_ASK = 40;
// Backing of the protégé as the rival.
export const PROTEGE_RIVAL = 25;
// Legacy points for a protégé still promoted when the career ends.
export const PROTEGE_POINTS = 4;

export const PROTEGES = {
  parteijugend: {
    name: "Die Vorsitzende der Parteijugend",
    text: "Hält auf jedem Parteitag die Rede, über die alle reden. Dass sie dabei dich zitiert, kostet dich nur die Busfahrten der Delegation.",
    help: { yield: { medien: 1.2 } }, price: { yield: { kasse: 0.85 } },
  },
  bueroleiter: {
    name: "Der Büroleiter mit Ambitionen",
    text: "Kennt jede Vorlage und jeden Termin. Und erzählt der Konkurrenz beim Mittagessen, was er kennt.",
    help: { chance: 0.02 }, price: { drift: 1.3 },
  },
  quereinsteigerin: {
    name: "Die Quereinsteigerin aus der Wirtschaft",
    text: "Bringt ein Adressbuch mit, das die Partei nicht hat. Und Sätze wie „Das würde man bei uns anders machen“.",
    help: { yield: { netzwerk: 1.2 } }, price: { perRank: { glaub: -1 } },
  },
  grundsatzreferent: {
    name: "Der Grundsatzreferent",
    text: "Schreibt dir Reden, die man in zehn Jahren noch zitiert. In der Gegenwart versteht sie leider keiner.",
    help: { chance: 0.01 }, price: { yield: { medien: 0.9 } },
  },
  wahlkreis: {
    name: "Die Wahlkreismitarbeiterin",
    text: "Kennt jeden Schützenverein und jede Lokalredaktion beim Vornamen. Die Kontakte nach Berlin pflegt sie lieber selbst.",
    help: { risk: 0.85 }, price: { yield: { netzwerk: 0.9 } },
  },
};
