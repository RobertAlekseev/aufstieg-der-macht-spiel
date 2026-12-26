// What comes after politics: offered once when a career ends. All firms,
// countries and posts are made up; the habit is not. `points`: legacy points
// on top of the career's; `karenz`: credibility the next career starts
// without; `from`: the lowest rank it is offered at.

export const AFTER = {
  aufsichtsrat: {
    name: "Aufsichtsrat", label: "In den Aufsichtsrat", from: 4, points: 12,
    text: "Viermal im Jahr eine Sitzung, dazwischen ein Dienstwagen. Die Nordwind Energie AG schätzt deine Kontakte.",
    line: "Aufsichtsrat bei der Nordwind Energie AG",
    headline: "Neuer Job: Ehemalige Spitzenkraft zieht in Aufsichtsrat ein",
  },
  lobby: {
    name: "Lobbyjob", label: "Cheflobbyist werden", from: 4, points: 15, karenz: 5,
    text: "Der Verband der Deutschen Formularwirtschaft zahlt gut und will vor allem deine Telefonnummern. Anfangen sollst du nächste Woche.",
    line: "Cheflobbyist beim Verband der Deutschen Formularwirtschaft. Karenzzeit? Nie gehört.",
    headline: "Drehtür: Von der Regierungsbank direkt in den Verband",
  },
  memoiren: {
    name: "Memoiren", label: "Memoiren schreiben", from: 2, points: 8,
    text: "Ein Verlag zahlt einen Vorschuss für 400 Seiten. Ein Ghostwriter schreibt sie, du liest sie zum ersten Mal bei der Buchpremiere.",
    line: "Memoiren: „Ich habe nur meine Pflicht getan“, 400 Seiten",
    headline: "Abrechnung in Buchform: „Es war nicht alles schlecht, vor allem nicht ich“",
  },
  talkshow: {
    name: "Talkshow-Dauergast", label: "In die Talkshows", from: 0, points: 6,
    text: "Jeden Abend ein anderer Sessel, immer dieselbe Meinung. Die Redaktionen lieben jemanden, der nichts mehr zu verlieren hat.",
    line: "Dauergast in den Talkshows, Spezialgebiet: alles",
    headline: "„Wie ich das sehe“: Ex-Politiker jetzt öfter im Fernsehen als im Amt",
  },
  ehrenamt: {
    name: "Ehrenamt", label: "Ins Ehrenamt", from: 0, points: 4,
    text: "Die Tafel im Ort sucht jemanden, der Kisten trägt. Es gibt kein Geld, keine Kamera und guten Kaffee.",
    line: "Ehrenamtlich bei der Tafel, ohne Pressemitteilung",
    headline: "Ganz leise: Ehemalige Spitzenkraft hilft bei der Tafel",
  },
  botschafter: {
    name: "Botschafter", label: "Botschafter werden", from: 6, points: 10,
    text: "Ein kleiner, ruhiger Posten in Ostravien. Die Residenz hat einen Pool, das Land hat keine Krisen. Noch nicht.",
    line: "Botschafter in Ostravien, mit Pool",
    headline: "Abgeschoben nach Ostravien? „Eine Ehre“, sagt die Ex-Spitzenkraft",
  },
};
