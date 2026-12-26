// Rivals and party wings. All names are made up.

// One rival per rank, drawn with the seed. Last names only: the rival is a
// type, not a person.
export const RIVAL_NAMES = [
  "Brösel", "Kaltenbach", "Wendehals", "Pfriem", "Sauerbier", "Ziegenhain", "Lorenzen", "Mückenhaupt",
  "Dreesbach", "Hollerbusch", "Quast", "Ribbeck-Moll", "Tannhäuser", "Ulbrich", "Vossberg", "Wiesel",
];

// Rückhalt of the rival when a rank begins: higher ranks, tougher rivals.
export const rivalStart = (stage) => 35 + 4 * stage;

// The wings chosen in the Kreisvorstand. `yield`: factors on the weekly
// yield; `regen`: extra credibility a week while it is below 70.
export const WINGS = {
  realos: { name: "Realos", text: "Pragmatisch, mehrheitsfähig. Mehr Einfluss je Woche.", yield: { einfluss: 1.12 }, regen: 0 },
  basis: { name: "Basisflügel", text: "Nah an den Mitgliedern. Glaubwürdigkeit erholt sich schneller.", yield: { kasse: 1.2 }, regen: 0.25 },
  wirtschaft: { name: "Wirtschaftsflügel", text: "Gute Kontakte, volle Kasse, mehr Netzwerk.", yield: { netzwerk: 1.25, kasse: 1.6 }, regen: -0.05 },
};
