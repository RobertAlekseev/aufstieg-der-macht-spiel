// The Krisenstab: after a scandal the career decides what to do with the
// headline. `loss` is the credibility the scandal cost; returns are parts
// of it. All persons are made up.

// A risk that costs at least this much credibility is a scandal.
export const SCANDAL_GLAUB = 7;

export const CRISIS = {
  // No comment: media presence falls, and credibility does not recover for a while.
  aussitzen: { medien: 0.9, quiet: 4 },
  // A third comes back; the rival quotes the apology.
  entschuldigen: { back: 1 / 3, rival: 5 },
  // Someone from the office goes; half comes back.
  opfer: { back: 1 / 2 },
  // The rival loses backing; with `chance` it costs half the loss again.
  angriff: { rival: -6, chance: 0.35, again: 1 / 2 },
  // Somebody who owes you one buries the story; all of it comes back.
  gefallen: { back: 2 / 3 },
};

// Who takes the blame, by job in the office.
export const SCAPEGOAT = {
  wahlkreis: "Die Leitung des Wahlkreisbüros",
  referent: "Der Referent",
  buero: "Die Büroleiterin",
  presse: "Die Pressesprecherin",
};
