// Achievements kept across careers. `check` looks at the running career.

import { STAGES } from "./stages.js";

export const ACHIEVEMENTS = [
  { key: "sauber", name: "Weiße Weste", text: "Ohne einen einzigen Skandal ins Kanzleramt.", check: (s) => s.stage === STAGES.length - 1 && s.stats.scandals === 0 },
  { key: "stehauf", name: "Stehaufmännchen", text: "Dreimal bei einem Durchbruch gescheitert und trotzdem ins Ministerium.", check: (s) => s.stats.failures >= 3 && s.stage >= 6 },
  { key: "basis", name: "Nur Basisarbeit", text: "Den Bundestag erreicht und dabei nur Basisarbeit gelernt.", check: (s) => s.stage >= 4 && s.tech.basis > 0 && Object.entries(s.tech).every(([k, v]) => k === "basis" || v === 0) },
  { key: "schnell", name: "Senkrechtstarter", text: "Im Landtag, bevor fünf Jahre um sind.", check: (s) => s.stage >= 3 && s.week < 5 * 52 },
  { key: "hinterbank", name: "Ewige Hinterbank", text: "In den Ruhestand gegangen, ohne je über den Landtag hinauszukommen.", check: (s) => s.ended === "ruhestand" && s.stage <= 3 },
  { key: "dompteur", name: "Rivalen-Dompteur", text: "Den Rückhalt eines Rivalen auf null gebracht.", check: (s) => s.rival && s.rival.backing <= 0 },
  { key: "fluegel", name: "Flügelschlag", text: "Einmal den Parteiflügel gewechselt.", check: (s) => s.stats.wingChanges >= 1 },
  { key: "ziel", name: "Am Ziel", text: "Das Kanzleramt erreicht.", check: (s) => s.stage === STAGES.length - 1 },
  { key: "buero", name: "Volles Büro", text: "Alle vier Stellen im Büro zugleich besetzt.", check: (s) => (s.staff || []).length >= 4 },
  { key: "plakate", name: "Gesicht auf jeder Laterne", text: "Jeden Durchbruch mit Plakaten bestritten und das Kanzleramt erreicht.", check: (s) => s.stage === STAGES.length - 1 && s.stats.plans.length > 0 && s.stats.plans.every((p) => p === "plakate") },
  { key: "klinken", name: "Klinkenputzer", text: "Fünfmal mit Hausbesuchen in einen Durchbruch gegangen.", check: (s) => s.stats.plans.filter((p) => p === "hausbesuche").length >= 5 },
  { key: "sparen", name: "Sparkommissar", text: "Zwei Leute aus dem Büro haben gekündigt, weil die Kasse leer war.", check: (s) => s.stats.quits >= 2 },
  { key: "amtszeiten", name: "Dauerregierung", text: "Dreimal ins Kanzleramt gewählt.", check: (s) => (s.terms || 0) >= 3 },
  { key: "ressortwechsel", name: "Ressortwechsel", text: "In zwei verschiedenen Ressorts Minister gewesen.", check: (s) => (s.stats?.ressorts?.length || 0) >= 2 },
  { key: "gesetze", name: "Gesetzgebungsmaschine", text: "Zehn Gesetze als Minister oder im Kanzleramt beschlossen.", check: (s) => (s.stats?.laws?.length || 0) >= 10 },
  { key: "drehtuer", name: "Drehtür", text: "Aus dem Kanzleramt direkt in einen Lobbyjob.", check: (s) => s.after === "lobby" && s.stage === STAGES.length - 1 },
  { key: "wuerdevoll", name: "Würdevoll", text: "Nach dem Kanzleramt ins Ehrenamt, ohne Pressemitteilung.", check: (s) => s.after === "ehrenamt" && s.stage === STAGES.length - 1 },
  { key: "vonunten", name: "Von ganz unten", text: "Als Quereinsteiger ins Kanzleramt.", check: (s) => s.origin === "quereinsteiger" && s.stage === STAGES.length - 1 },
  { key: "koenigsmord", name: "Königsmord", text: "Den eigenen Mentor abserviert und ins Kanzleramt.", check: (s) => s.mentor?.state === "abserviert" && s.stage === STAGES.length - 1 },
  { key: "ziehkind", name: "Ziehkind", text: "Dem Mentor gedankt und ins Kanzleramt.", check: (s) => s.mentor?.state === "ehrenrat" && s.stage === STAGES.length - 1 },
  { key: "teflon", name: "Teflon", text: "Fünf Skandale und trotzdem ins Kanzleramt.", check: (s) => s.stats.scandals >= 5 && s.stage === STAGES.length - 1 },
  { key: "bauernopfer", name: "Bauernopfer", text: "Drei Leute aus dem Büro für eigene Skandale geopfert.", check: (s) => (s.stats.sacrifices || 0) >= 3 },
  { key: "handwaescht", name: "Eine Hand wäscht die andere", text: "Zehn Gefallen eingelöst.", check: (s) => (s.stats.favorsUsed || 0) >= 10 },
  { key: "ziehvater", name: "Ziehvater, Ziehmutter", text: "Den eigenen Nachwuchs bis zum Ende gefördert und ins Kanzleramt.", check: (s) => ["aktiv", "gefoerdert"].includes(s.protege?.state) && s.stage === STAGES.length - 1 },
  { key: "geister", name: "Die Geister, die ich rief", text: "Gegen den eigenen Nachwuchs einen Durchbruch verloren.", check: (s) => (s.stats.protegeWins || 0) >= 1 },
  { key: "stiftungsrat", name: "Stiftungsrat", text: "Drei Anlagen des Vermächtnisses zugleich.", check: (s) => (s.legacy?.endowments?.length || 0) >= 3 },
  { key: "wuerde", name: "Abgewählt mit Würde", text: "Im Kanzleramt abgewählt, nicht zurückgetreten.", check: (s) => s.ended === "abgewaehlt" },
];
