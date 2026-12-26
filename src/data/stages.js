// The ranks of a career, from the local branch to the chancellery. Each has
// three steps; after the third comes the breakthrough into the next rank.

export const STAGES = [
  { key: "ortsverein", name: "Ortsverein", step: ["Neumitglied", "Beisitzer", "Kassenprüfer"], trial: "Jahreshauptversammlung", yield: 1 },
  { key: "kreis", name: "Kreisvorstand", step: ["Schriftführer", "Stellvertreter", "Kreisvorsitz"], trial: "Kreisparteitag", yield: 2.2 },
  { key: "stadtrat", name: "Stadtrat", step: ["Hinterbank", "Ausschuss", "Fraktionsvorsitz"], trial: "Kommunalwahl", yield: 4.5 },
  { key: "landtag", name: "Landtag", step: ["Abgeordnete:r", "Sprecher:in", "Parlamentarische Geschäftsführung"], trial: "Landtagswahl", yield: 9 },
  { key: "bundestag", name: "Bundestag", step: ["Hinterbank", "Obmann/Obfrau", "Fraktionsvize"], trial: "Bundestagswahl", yield: 18 },
  { key: "staatssekretariat", name: "Staatssekretariat", step: ["Parlamentarisch", "Beamtet", "Koordination"], trial: "Kabinettsumbildung", yield: 34 },
  { key: "ministerium", name: "Ministerium", step: ["Ressort", "Schlüsselressort", "Vizekanzlerschaft"], trial: "Kanzlerwahl", yield: 60 },
  { key: "kanzleramt", name: "Kanzleramt", step: ["Erste 100 Tage", "Halbzeit", "Wahljahr"], trial: "Bundestagswahl", yield: 100 },
];

// Influence a step costs: grows with rank and step.
export function stepCost(stage, step) {
  return Math.round(30 * Math.pow(2.55, stage) * (1 + step * 0.6));
}

export const TECHNIQUES = [
  { key: "rhetorik", name: "Rhetorik", text: "Mehr Einfluss je Sitzungswoche (+12 % je Stufe).", base: 40 },
  { key: "akten", name: "Aktenstudium", text: "Skandale treffen dich seltener, Ereignisse bringen mehr (+8 % je Stufe).", base: 50 },
  { key: "hinterzimmer", name: "Hinterzimmer", text: "Mehr Netzwerk je Woche; Durchbrüche +2 Punkte je Stufe.", base: 60 },
  { key: "talkshow", name: "Talkshow", text: "Mehr Medienpräsenz je Woche, aber Glaubwürdigkeit erholt sich langsamer.", base: 45 },
  { key: "basis", name: "Basisarbeit", text: "Glaubwürdigkeit erholt sich schneller, die Parteikasse füllt sich.", base: 35 },
];

export const MAX_TECHNIQUE = 8;

export function techniqueCost(technique, level, stage) {
  return Math.round(technique.base * Math.pow(1.85, level) * (1 + stage * 0.9));
}
