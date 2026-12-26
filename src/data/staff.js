// The office: people the party's money pays for. `wage` is the weekly cost
// in Parteikasse, times the rank's yield; hiring costs ten weeks of it.
// All jobs are made up; no real persons.

export const STAFF = [
  { key: "wahlkreis", name: "Wahlkreisbüro", min: 0, wage: 0.1, text: "Glaubwürdigkeit erholt sich schneller (+0,05 je Woche unter 70)." },
  { key: "referent", name: "Referent:in", min: 1, wage: 0.1, text: "Entscheidungen bringen mehr (+6 % auf Gewinne)." },
  { key: "buero", name: "Büroleitung", min: 1, wage: 0.15, text: "Mehr Einfluss je Sitzungswoche (+6 %)." },
  { key: "presse", name: "Pressesprecher:in", min: 2, wage: 0.15, text: "Mehr Medienpräsenz je Woche, Skandale seltener (−20 % Risiko)." },
];

// Ways to campaign for the breakthrough. `bonus` is added to the chance.
export const PLANS = [
  { key: "ohne", name: "Einfach antreten", text: "Kein Aufwand, keine Hilfe." },
  { key: "hausbesuche", name: "Hausbesuche", text: "Dein Netzwerk klingelt an jeder Tür. Hilft umso mehr, je größer es ist; dauert zwei Wochen." },
  { key: "plakate", name: "Plakate und Anzeigen", text: "Hilft immer gleich viel, kostet die Parteikasse." },
  { key: "talkshow", name: "Talkshow-Tour", text: "Hilft umso mehr, je bekannter du bist. Ein falscher Satz kostet Glaubwürdigkeit." },
  { key: "gefallen", name: "Gefallen einlösen", text: "Jemand, der dir etwas schuldet, sorgt für die nötigen Stimmen. Kostet einen Gefallen." },
];
