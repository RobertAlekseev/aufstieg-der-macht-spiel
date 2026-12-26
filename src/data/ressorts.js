// The departments chosen in the Ministerium. All made up. `yield`: factors
// on the weekly yield; `regen`: extra credibility a week while it is below
// 70. Both hold only while in the Ministerium.

export const RESSORTS = {
  finanzen: { name: "Finanzen", title: "Finanzministerium", text: "Die Kasse füllt sich, die Schlagzeilen handeln von Löchern.", yield: { kasse: 1.4, medien: 0.9 }, regen: 0 },
  inneres: { name: "Inneres", title: "Innenministerium", text: "Ruhig und ernst. Glaubwürdigkeit erholt sich schneller, Kameras kommen seltener.", yield: { medien: 0.8 }, regen: 0.05 },
  aeusseres: { name: "Äußeres", title: "Auswärtiges Amt", text: "Viel Bild, viel Reise. Mehr Medienpräsenz, zu Hause schrumpft das Netzwerk.", yield: { medien: 1.2, netzwerk: 0.85 }, regen: 0 },
  verkehr: { name: "Verkehr und Digitales", title: "Verkehrs- und Digitalministerium", text: "Großer Hebel, große Baustellen. Mehr Einfluss, Glaubwürdigkeit leidet.", yield: { einfluss: 1.1 }, regen: -0.15 },
};
