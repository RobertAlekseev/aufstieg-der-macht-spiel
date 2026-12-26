// Who pulls a career up: offered on reaching the Stadtrat, two drawn of
// five, or nobody. All made up. A mentor sits in rank `seat`; below it
// `help` and `price` apply, in the words of the origins: `yield` factors on
// the weekly yield, `learn` factors on technique costs, `risk` factor on the
// chance that a risk hits, `chance` added to every breakthrough, `drift`
// factor on how fast the rival gains backing, `perRank` resources on every
// rank won. Once you sit as high, you thank or dump them.

// The rank whose arrival brings the offer: the Stadtrat.
export const MENTOR_STAGE = 2;
// Choosing nobody: credibility for the independent profile.
export const ALONE = "allein";
export const ALONE_GLAUB = 5;
// Thanking keeps a third of the help without the price (+8 credibility in
// the event). Dumping brings one step of influence (−10 credibility in the
// event), and the mentor comes back as the rival with this much more backing.
export const DUMP_RIVAL = 12;

export const MENTORS = {
  altbuergermeister: {
    name: "Der Altbürgermeister", seat: 3,
    text: "Dreißig Jahre Rathaus, jedes Schützenfest eröffnet. Er kennt die Delegierten beim Vornamen und lässt dich das spüren.",
    help: { chance: 0.02 }, price: { yield: { netzwerk: 0.85 } },
  },
  fraktion: {
    name: "Die Fraktionsgeschäftsführerin", seat: 4,
    text: "Sie weiß, wer wem was schuldet. Für jede Tür, die sie öffnet, will sie eine Gegenleistung, und zwar öffentlich.",
    help: { learn: { hinterzimmer: 0.7 } }, price: { perRank: { glaub: -2 } },
  },
  gewerkschaftsboss: {
    name: "Der Gewerkschaftsboss", seat: 4,
    text: "Ein Anruf, und der Saal ist voll. Die Saalmiete zahlst allerdings du.",
    help: { yield: { netzwerk: 1.25 } }, price: { yield: { kasse: 0.7 } },
  },
  verbandsfrau: {
    name: "Die Verbandsfrau", seat: 5,
    text: "Spricht für eine Branche, die lieber nicht genannt werden will. Die Spenden kommen pünktlich, die Fragen der Presse auch.",
    help: { yield: { kasse: 1.4 } }, price: { risk: 1.1 },
  },
  ministerin: {
    name: "Die Ministerin a. D.", seat: 6,
    text: "Hat alles schon gesehen und hält deine Konkurrenz für Anfänger. Vor Kameras steht sie lieber selbst.",
    help: { drift: 0.5 }, price: { yield: { medien: 0.85 } },
  },
};
