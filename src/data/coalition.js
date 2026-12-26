// The partners for the chancellor vote: all made up. `bonus(state, y)` is
// what a partner adds to the chance of the Kanzlerwahl.

export const PARTNERS = {
  bewahrer: {
    name: "Die Bewahrer",
    text: "Eine sichere Mehrheit (+4 Punkte), aber dein Profil leidet.",
    bonus: () => 0.04,
  },
  erneuerer: {
    name: "Die Erneuerer",
    text: "Helfen umso mehr, je bekannter du bist (bis +8 Punkte).",
    bonus: (state, y) => 0.08 * state.res.medien / (state.res.medien + 30 * y),
  },
  kleinen: {
    name: "Die Kleinen",
    text: "Helfen umso mehr, je größer dein Netzwerk ist (bis +8 Punkte), und wollen Geld für ihre Projekte.",
    bonus: (state, y) => 0.08 * state.res.netzwerk / (state.res.netzwerk + 40 * y),
  },
};
