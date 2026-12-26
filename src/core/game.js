// The rules of "Aufstieg der Macht". Pure functions on a plain state
// object: no DOM, no clock, every random number from the seeded state.

import { nextRandom } from "./rng.js";
import { STAGES, TECHNIQUES, MAX_TECHNIQUE, stepCost, techniqueCost } from "../data/stages.js";
import { EVENTS } from "../data/events.js";
import { RIVAL_NAMES, rivalStart, WINGS } from "../data/rivals.js";
import { RESSORTS } from "../data/ressorts.js";
import { PAPERS, HEADLINES } from "../data/press.js";
import { ACHIEVEMENTS } from "../data/achievements.js";
import { STAFF, PLANS } from "../data/staff.js";
import { PARTNERS } from "../data/coalition.js";
import { AFTER } from "../data/aftermath.js";
import { ORIGINS } from "../data/origins.js";
import { MENTORS, MENTOR_STAGE, ALONE, ALONE_GLAUB, DUMP_RIVAL } from "../data/mentors.js";
import { ENDOWMENTS, ENDOWMENT_MAX } from "../data/endowments.js";
import { PROTEGES, PROTEGE_STAGE, NOBODY, PROTEGE_ASK, PROTEGE_RIVAL, PROTEGE_POINTS } from "../data/protege.js";
import { FAVOR_MAX, FAVOR_BONUS } from "../data/favors.js";
import { CRISIS, SCANDAL_GLAUB, SCAPEGOAT } from "../data/crisis.js";

export const SAVE_VERSION = 1;
// Thirty years of sessions, then retirement.
export const MAX_WEEKS = 30 * 52;
export const RESOURCES = ["einfluss", "netzwerk", "medien", "glaub", "kasse"];
export const RESOURCE_NAMES = {
  einfluss: "Einfluss", netzwerk: "Netzwerk", medien: "Medienpräsenz", glaub: "Glaubwürdigkeit", kasse: "Parteikasse",
  rivale: "Rückhalt der Konkurrenz",
};
// What each resource is for, shown on a tap.
export const RESOURCE_HELP = {
  einfluss: "Damit steigst du auf und lernst Techniken. Wächst jede Woche, schneller mit Rhetorik und hoher Glaubwürdigkeit.",
  netzwerk: "Hebt die Chance beim Durchbruch am stärksten. Hinterzimmer lässt es wachsen; ein verlorener Durchbruch kostet ein Viertel.",
  medien: "Hebt die Chance beim Durchbruch. Talkshow lässt sie wachsen; ohne Pflege verblasst sie langsam.",
  glaub: "Bei 0 ist die Karriere vorbei. Sie nutzt sich im Amt ab und erholt sich unter 70 von selbst, schneller mit Basisarbeit.",
  kasse: "Geld der Partei. Manche Entscheidungen kosten etwas; Basisarbeit und der Wirtschaftsflügel füllen sie.",
};
export const LINES = {
  vorsichtig: "vorsichtig (Glaubwürdigkeit zuerst)",
  ehrgeizig: "ehrgeizig (Einfluss zuerst)",
  beliebt: "beliebt (Medien zuerst)",
};

function emptyLegacy() {
  return { points: 0, runs: 0, best: 0, achievements: [], fastest: 0, chancellors: 0, archive: [], spent: 0, endowments: [] };
}

function newStats() {
  return { scandals: 0, failures: 0, wingChanges: 0, history: [{ stage: 0, week: 0 }], rivalsBeaten: [], worst: null, plans: [], quits: 0, laws: [], ressorts: [], sacrifices: 0, favorsGot: 0, favorsUsed: 0, protegeWins: 0 };
}

export function newGame(seed, legacy = emptyLegacy()) {
  const state = {
    version: SAVE_VERSION,
    seed: seed >>> 0,
    rng: seed >>> 0,
    week: 0,
    stage: 0,
    step: 0,
    ready: false,
    res: { einfluss: 0, netzwerk: 5, medien: 5, glaub: 60, kasse: 10 },
    tech: Object.fromEntries(TECHNIQUES.map((t) => [t.key, 0])),
    pending: null,
    recent: [],
    log: [{ week: 0, text: "Du trittst in den Ortsverein ein. Es gibt Filterkaffee." }],
    ended: null,
    settings: { auto: false, line: "vorsichtig" },
    legacy: { ...emptyLegacy(), ...legacy, achievements: [...(legacy.achievements || [])], archive: [...(legacy.archive || [])], endowments: [...(legacy.endowments || [])] },
    rival: null,
    wing: null,
    ressort: null,
    chain: null,
    press: [],
    staff: [],
    partner: null,
    terms: 0,
    termStart: 0,
    // Where the career comes from: offered at its start, then taken.
    originOffer: null,
    origin: null,
    // Who pulls the career up: offered in the Stadtrat, then taken.
    mentorOffer: null,
    mentor: null,
    // Whom the career pulls up: offered in the Staatssekretariat, then taken.
    protegeOffer: null,
    protege: null,
    // An open Krisenstab after a scandal ({ loss }), and the week until
    // which credibility does not recover (after sitting one out).
    crisis: null,
    quiet: 0,
    // Who owes you one, oldest first (at most FAVOR_MAX).
    favors: [],
    // What comes after politics: offered once the career ends, then taken.
    afterOffer: null,
    after: null,
    stats: newStats(),
    // What the legacy is put into, as it was when this career began.
    endowed: [],
  };
  state.rival = newRival(state);
  endowStart(state);
  return state;
}

// Fills in what saves from older versions lack.
export function upgrade(state) {
  if (!state || typeof state !== "object") return state;
  state.legacy = { ...emptyLegacy(), ...(state.legacy || {}) };
  if (!Array.isArray(state.legacy.achievements)) state.legacy.achievements = [];
  if (!Array.isArray(state.legacy.archive)) state.legacy.archive = [];
  // Before 0.14 nothing was put into the legacy.
  if (!Array.isArray(state.legacy.endowments)) state.legacy.endowments = [];
  if (!Number.isInteger(state.legacy.spent)) state.legacy.spent = 0;
  if (!Array.isArray(state.endowed)) state.endowed = [];
  if (!("wing" in state)) state.wing = null;
  if (!("ressort" in state)) state.ressort = null;
  if (!("chain" in state)) state.chain = null;
  if (!Array.isArray(state.press)) state.press = [];
  if (!Array.isArray(state.staff)) state.staff = [];
  if (!("partner" in state)) state.partner = null;
  // Before 0.8 nothing came after; an ended career is not asked again.
  if (!Array.isArray(state.afterOffer)) state.afterOffer = null;
  // Before 0.9 nobody came from anywhere; an old career is not asked.
  if (!Array.isArray(state.originOffer)) state.originOffer = null;
  if (!("origin" in state)) state.origin = null;
  // Before 0.10 nobody had a mentor; an old career is not asked.
  if (!Array.isArray(state.mentorOffer)) state.mentorOffer = null;
  if (!("mentor" in state)) state.mentor = null;
  // Before 0.13 nobody pulled anybody up; an old career is not asked.
  if (!Array.isArray(state.protegeOffer)) state.protegeOffer = null;
  if (!("protege" in state)) state.protege = null;
  // Before 0.11 a scandal just happened; no crisis is open.
  if (!("crisis" in state)) state.crisis = null;
  if (!Number.isInteger(state.quiet)) state.quiet = 0;
  // Before 0.12 nobody owed anybody anything.
  if (!Array.isArray(state.favors)) state.favors = [];
  if (!("after" in state)) state.after = null;
  // Before 0.5 the chancellery ended the career after one term.
  if (!Number.isInteger(state.terms)) state.terms = state.stage === OFFICE ? 1 : 0;
  if (!Number.isInteger(state.termStart)) state.termStart = state.week;
  state.stats = { ...newStats(), ...(state.stats || {}) };
  if (!state.rival && Number.isInteger(state.stage)) state.rival = newRival(state);
  // Before 0.7 a minister had no department: the choice comes now.
  if (state.stage === MINISTRY && !state.ressort && !state.pending && !state.ended) state.pending = "ressortwahl";
  return state;
}

// ---------- rival ----------

function newRival(state) {
  // Never somebody already left behind in this career.
  const beaten = state.stats?.rivalsBeaten || [];
  const free = RIVAL_NAMES.filter((n) => !beaten.includes(n) && n !== state.rival?.name);
  const pool = free.length ? free : RIVAL_NAMES;
  const name = pool[Math.floor(nextRandom(state) * pool.length)];
  return { name, backing: Math.min(100, rivalStart(state.stage) + (originOf(state).rival || 0)) };
}

// The rival gains backing by itself, a little faster in higher ranks.
function rivalWeek(state) {
  if (!state.rival) return;
  const drift = (0.05 + 0.01 * state.stage + (nextRandom(state) - 0.5) * 0.2) * (pullOf(state).drift || 1);
  state.rival.backing = Math.min(100, Math.max(0, state.rival.backing + drift));
}

// ---------- press ----------

function headline(state, kind, extra = {}) {
  const list = HEADLINES[kind];
  const pattern = list[Math.floor(nextRandom(state) * list.length)];
  const text = pattern
    .replace("{rank}", STAGES[state.stage].name)
    .replace("{trial}", extra.trial || "")
    .replace("{rival}", extra.rival || state.rival?.name || "die Konkurrenz")
    .replace("{wing}", extra.wing || "")
    .replace("{mentor}", extra.mentor || "")
    .replace("{staff}", extra.staff || "")
    .replace("{who}", extra.who || "");
  const paper = PAPERS[Math.min(PAPERS.length - 1, state.stage)];
  state.press.unshift({ week: state.week, paper, text });
  if (state.press.length > 30) state.press.length = 30;
}

// ---------- achievements ----------

// Marks every achievement reached now; returns the new ones.
export function checkAchievements(state) {
  const fresh = [];
  for (const a of ACHIEVEMENTS) {
    if (state.legacy.achievements.includes(a.key)) continue;
    let reached = false;
    try { reached = !!a.check(state); } catch { reached = false; }
    if (reached) {
      state.legacy.achievements.push(a.key);
      fresh.push(a);
      note(state, `Erfolg: ${a.name}.`);
    }
  }
  return fresh;
}

// Only the points not put into anything count.
export function legacyFactor(state) {
  return Math.min(2, 1 + Math.max(0, state.legacy.points - state.legacy.spent) * 0.004);
}

function stageYield(state) {
  return STAGES[state.stage].yield;
}

function note(state, text) {
  state.log.unshift({ week: state.week, text });
  if (state.log.length > 60) state.log.length = 60;
}

function clampResources(state) {
  for (const key of RESOURCES) state.res[key] = Math.max(0, state.res[key]);
  state.res.glaub = Math.min(100, state.res.glaub);
}

// What one session week brings, before events.
export function weeklyYield(state) {
  const y = stageYield(state);
  const t = state.tech;
  const trust = 0.6 + state.res.glaub / 100;
  const wing = WINGS[state.wing] || { yield: {}, regen: 0 };
  const ressort = (state.stage === MINISTRY && RESSORTS[state.ressort]) || { yield: {}, regen: 0 };
  const origin = originOf(state).yield || {};
  const mentor = pullOf(state).yield || {};
  const f = (key) => (wing.yield[key] || 1) * (ressort.yield[key] || 1) * (origin[key] || 1) * (mentor[key] || 1);
  const has = (key) => hasStaff(state, key);
  return {
    einfluss: y * 3 * (1 + 0.12 * t.rhetorik) * trust * legacyFactor(state) * f("einfluss") * (has("buero") ? 1.06 : 1),
    netzwerk: y * 0.4 * (1 + 0.25 * t.hinterzimmer) * f("netzwerk"),
    medien: y * 0.3 * (1 + 0.3 * t.talkshow + (has("presse") ? 0.3 : 0)) * f("medien") - state.res.medien * 0.01,
    // The office is paid from it.
    kasse: y * 0.3 * (1 + 0.3 * t.basis) * f("kasse") - wages(state),
    // Office wears: the higher the rank, the faster credibility goes.
    glaub: (state.res.glaub < 70 && state.week >= state.quiet ? 0.4 * Math.max(0.2, 1 + 0.25 * t.basis - 0.1 * t.talkshow) + wing.regen + ressort.regen + (has("wahlkreis") ? 0.05 : 0) : 0) - 0.08 * state.stage,
  };
}

// The effects of an option as they apply now: gains grow with rank and
// with Aktenstudium; Glaubwürdigkeit stays on its 0–100 scale.
export function scaled(state, effects) {
  const y = stageYield(state);
  const files = 1 + 0.08 * state.tech.akten + (hasStaff(state, "referent") ? 0.06 : 0);
  const out = {};
  for (const [key, value] of Object.entries(effects || {})) {
    if (key === "glaub" || key === "rivale") out[key] = value;
    else out[key] = Math.round(value * y * (value > 0 ? files : 1));
  }
  return out;
}

export function riskChance(state, option) {
  if (!option.risk) return 0;
  return Math.max(0.05, option.risk.chance * (1 - 0.06 * state.tech.akten) * (hasStaff(state, "presse") ? 0.8 : 1) * (originOf(state).risk || 1) * (pullOf(state).risk || 1));
}

function apply(state, effects) {
  for (const [key, value] of Object.entries(effects)) {
    if (key === "rivale") {
      if (state.rival) state.rival.backing = Math.min(100, Math.max(0, state.rival.backing + value));
    } else state.res[key] += value;
  }
  clampResources(state);
}

export function stepName(state) {
  const stage = STAGES[state.stage];
  const ressort = state.stage === MINISTRY && RESSORTS[state.ressort];
  return ressort ? `${ressort.title} · ${stage.step[state.step]}` : `${stage.name} · ${stage.step[state.step]}`;
}

export function nextCost(state) {
  return stepCost(state.stage, state.step);
}

// One session week. Returns why the game should stop, or null.
export function advanceWeek(state) {
  if (state.ended || state.pending) return state.ended ? "ended" : "decision";
  if (originOpen(state) || mentorOpen(state) || protegeOpen(state)) return "decision";
  // Sitting as high as the mentor: thank or dump.
  if (mentorDue(state)) {
    state.pending = "mentor";
    return "decision";
  }
  // The protégé wants more.
  if (protegeDue(state)) {
    state.pending = "nachwuchs";
    return "decision";
  }
  state.week++;
  const gain = weeklyYield(state);
  for (const key of RESOURCES) state.res[key] += gain[key];
  payStaff(state);
  clampResources(state);
  rivalWeek(state);
  // In the chancellery the steps come by themselves, the election by the
  // calendar: every four years, at the latest a quarter later.
  if (state.stage === OFFICE) {
    if (!state.ready && state.step < 2 && state.res.einfluss >= nextCost(state)) {
      state.res.einfluss -= nextCost(state);
      state.step++;
      note(state, `Im Amt: ${stepName(state)}.`);
    }
    if (!state.ready && state.week >= state.termStart + TERM_WEEKS) {
      state.ready = true;
      note(state, `Die Amtszeit läuft ab. ${STAGES[OFFICE].trial} in spätestens ${CAMPAIGN_WEEKS} Wochen.`);
    }
    if (state.ready && !state.pending && state.week >= state.termStart + TERM_WEEKS + CAMPAIGN_WEEKS) {
      note(state, "Der Wahltermin ist da. Gewählt wird, ob du bereit bist oder nicht.");
      attemptBreakthrough(state, "ohne", true);
      if (state.ended) return "ended";
    }
  // Steps come by themselves; the breakthrough to the next rank does not.
  } else if (!state.ready && state.res.einfluss >= nextCost(state)) {
    state.res.einfluss -= nextCost(state);
    if (state.step < 2) {
      state.step++;
      note(state, `Aufgestiegen: ${stepName(state)}.`);
    } else if (STAGES[state.stage].trial) {
      state.ready = true;
      note(state, `Bereit für den Durchbruch: ${STAGES[state.stage].trial}.`);
      // The chancellor vote needs a coalition first.
      if (state.stage === COALITION_STAGE && !state.partner) {
        state.pending = "koalition";
        return "decision";
      }
    }
  }
  if (state.week >= MAX_WEEKS) return end(state, "ruhestand");
  // A follow-up that is due comes before anything else.
  if (state.chain && state.week >= state.chain.week) {
    state.pending = state.chain.key;
    state.chain = null;
    return "decision";
  }
  if (nextRandom(state) < 0.14) {
    const event = drawEvent(state);
    if (event) {
      state.pending = event.key;
      if (state.settings.auto && event.routine) {
        choose(state, autoChoice(state, event));
        return state.ended ? "ended" : null;
      }
      return "decision";
    }
  }
  return state.ready ? "breakthrough" : null;
}

function drawEvent(state) {
  // Not one of the last few, but never so many left out that none is left.
  // Matters of the own rank and the three below; the local branch's grill
  // is not a minister's problem.
  const eligible = EVENTS.filter((e) => e.min <= state.stage && state.stage - e.min <= 3 && !e.chained
    && (!e.wing || e.wing === state.wing) && (!e.needsWing || state.wing)
    && (!e.ressort || (e.ressort === state.ressort && state.stage === MINISTRY))
    && (!e.needsRessort || (state.ressort && state.stage === MINISTRY))
    && (!e.needsStaff || hasStaff(state, e.needsStaff))
    && (!e.needsPartner || (e.needsPartner === true ? !!state.partner : e.needsPartner === state.partner)));
  const skip = state.recent.slice(0, Math.floor(eligible.length / 2));
  const open = eligible.filter((e) => !skip.includes(e.key));
  if (!open.length) return null;
  const event = open[Math.floor(nextRandom(state) * open.length)];
  state.recent.unshift(event.key);
  if (state.recent.length > 6) state.recent.length = 6;
  return event;
}

export function pendingEvent(state) {
  return state.pending ? EVENTS.find((e) => e.key === state.pending) || null : null;
}

// The option the autopilot takes for a routine matter, by the chosen line.
export function autoChoice(state, event) {
  // The ambitious line dumps the mentor; the others thank them.
  if (event.key === "mentor") return state.settings.line === "ehrgeizig" ? 1 : 0;
  // The careful line promotes the protégé, the ambitious one slows them
  // down, the popular one lets them run.
  if (event.key === "nachwuchs") return { vorsichtig: 0, ehrgeizig: 1, beliebt: 2 }[state.settings.line] ?? 0;
  // The careful line apologises, the ambitious one hits back, the popular one
  // lets someone from the office go if there is someone.
  if (event.key === "krisenstab") {
    const line = state.settings.line;
    if (line === "ehrgeizig") return 3;
    // The others call in a favour when someone owes them one.
    if (crisisOpen(state, "gefallen")) return 4;
    if (line === "beliebt" && crisisOpen(state, "opfer")) return 2;
    return 1;
  }
  const weight = {
    vorsichtig: { glaub: 1, einfluss: 0.2, netzwerk: 0.2, medien: 0.2, kasse: 0.1 },
    ehrgeizig: { glaub: 2.4, einfluss: 1, netzwerk: 0.6, medien: 0.3, kasse: 0.2 },
    beliebt: { glaub: 0.9, einfluss: 0.3, netzwerk: 0.3, medien: 1, kasse: 0.1 },
  }[state.settings.line] || {};
  // Gains grow with rank, credibility does not: compared per rank's yield.
  const y = stageYield(state);
  const per = (key, v) => (key === "glaub" || key === "rivale" ? v : v / y);
  const value = (option) => {
    const effects = scaled(state, option.effects);
    let sum = 0;
    for (const [key, v] of Object.entries(effects)) sum += (weight[key] || 0) * per(key, v);
    if (option.risk) {
      const risk = scaled(state, option.risk.effects);
      for (const [key, v] of Object.entries(risk)) sum += (weight[key] || 0) * per(key, v) * riskChance(state, option);
    }
    // A favour owed is worth a little, while there is room for it.
    return sum;
  };
  let best = 0;
  event.options.forEach((option, index) => { if (value(option) > value(event.options[best])) best = index; });
  return best;
}

export function choose(state, index) {
  const event = pendingEvent(state);
  if (!event) return null;
  const option = event.options[index];
  if (!option) return null;
  if (option.crisis && !crisisOpen(state, option.crisis)) return null;
  state.pending = null;
  let scandal = 0;
  apply(state, scaled(state, option.effects));
  let text = fillMentor(state, `${event.title}: ${option.text}`);
  if (option.mentor) text += leaveMentor(state, option.mentor);
  if (option.protege) text += answerProtege(state, option.protege);
  if (option.crisis) text += resolveCrisis(state, option.crisis);
  if (option.leave) leave(state, option.leave);
  if (option.favor) text += owe(state, option.favor);
  if (option.partner) state.partner = option.partner;
  // Only ministers and chancellors pass laws; the same one twice is an amendment.
  if (passesLaws(state) && option.law && !state.stats.laws.includes(option.law)) {
    state.stats.laws.push(option.law);
    text += ` Beschlossen: ${option.law}.`;
  }
  if (option.risk && nextRandom(state) < riskChance(state, option)) {
    apply(state, scaled(state, option.risk.effects));
    text += ` ${option.risk.text}`;
    if (option.risk.leave) leave(state, option.risk.leave);
    // Only what costs real credibility makes the papers.
    if ((option.risk.effects.glaub || 0) <= -SCANDAL_GLAUB) {
      scandal = -option.risk.effects.glaub;
      state.stats.scandals++;
      if (!state.stats.worst || option.risk.effects.glaub < state.stats.worst.glaub) {
        state.stats.worst = { title: event.title, glaub: option.risk.effects.glaub };
      }
      headline(state, "scandal");
    }
  }
  if (option.wing && option.wing !== state.wing) {
    if (state.wing) state.stats.wingChanges++;
    state.wing = option.wing;
    if (state.stats.wingChanges) headline(state, "wing", { wing: WINGS[option.wing].name });
  }
  if (option.ressort) text += takeRessort(state, option.ressort);
  if (option.next && !state.chain) state.chain = { key: option.next.key, week: state.week + option.next.weeks };
  note(state, text);
  if (state.res.glaub <= 0) end(state, "ruecktritt");
  // A scandal calls the Krisenstab, unless the career is over.
  if (scandal && !state.ended && !state.pending) {
    state.crisis = { loss: scandal };
    state.pending = "krisenstab";
  }
  checkAchievements(state);
  return text;
}

// ---------- Krisenstab ----------

// Whether a Krisenstab option can be taken: the scapegoat needs someone in the office.
export function crisisOpen(state, kind) {
  if (!state.crisis || !CRISIS[kind]) return false;
  if (kind === "opfer") return state.staff.length > 0;
  if (kind === "gefallen") return state.favors.length > 0;
  return true;
}

// Somebody owes you one; past FAVOR_MAX the oldest is forgotten. Returns the text.
function owe(state, who) {
  state.favors.push(who);
  state.stats.favorsGot++;
  if (state.favors.length <= FAVOR_MAX) return ` ${capital(who)} schuldet dir einen Gefallen.`;
  const lost = state.favors.shift();
  return ` ${capital(who)} schuldet dir einen Gefallen; was ${lost} dir schuldete, ist vergessen.`;
}

// Cashes in the oldest favour; returns who paid it back.
function cashFavor(state) {
  state.stats.favorsUsed++;
  return state.favors.shift();
}

function capital(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

// Who would take the blame: the last one hired.
export function scapegoat(state) {
  const key = state.staff[state.staff.length - 1];
  return key ? SCAPEGOAT[key] || STAFF.find((j) => j.key === key).name : null;
}

// The credibility a Krisenstab option gives back now, before any risk.
export function crisisReturn(state, kind) {
  const c = CRISIS[kind];
  return state.crisis && c?.back ? Math.round(state.crisis.loss * c.back) : 0;
}

// The chance that hitting back goes wrong: less with Aktenstudium, the press office
// and the origin's and mentor's risk, as for any risk.
export function crisisRisk(state) {
  return riskChance(state, { risk: { chance: CRISIS.angriff.chance } });
}

// Settles the Krisenstab; returns the text for the log.
function resolveCrisis(state, kind) {
  const c = CRISIS[kind];
  const loss = state.crisis.loss;
  state.crisis = null;
  if (kind === "aussitzen") {
    state.res.medien *= c.medien;
    state.quiet = state.week + c.quiet;
    return ` Glaubwürdigkeit erholt sich ${c.quiet} Wochen lang nicht.`;
  }
  if (kind === "entschuldigen") {
    const back = Math.round(loss * c.back);
    apply(state, { glaub: back, rivale: c.rival });
    headline(state, "entschuldigung");
    return ` Glaubwürdigkeit +${back}.`;
  }
  if (kind === "gefallen") {
    const who = cashFavor(state);
    const back = Math.round(loss * c.back);
    apply(state, { glaub: back });
    headline(state, "gefallen", { who });
    return ` ${capital(who)} revanchiert sich. Glaubwürdigkeit +${back}.`;
  }
  if (kind === "opfer") {
    const who = scapegoat(state);
    state.staff.pop();
    state.stats.sacrifices++;
    const back = Math.round(loss * c.back);
    apply(state, { glaub: back });
    headline(state, "opfer", { staff: who });
    return ` ${who} geht. Glaubwürdigkeit +${back}.`;
  }
  apply(state, { rivale: c.rival });
  if (nextRandom(state) < crisisRisk(state)) {
    const again = Math.round(loss * c.again);
    apply(state, { glaub: -again });
    headline(state, "scandal");
    return ` Der Gegenangriff geht nach hinten los: Glaubwürdigkeit −${again}.`;
  }
  headline(state, "konter");
  return ` ${state.rival?.name || "Die Konkurrenz"} verliert Rückhalt.`;
}

// Whether a law passed now goes into the record: in the Ministerium and the chancellery.
export function passesLaws(state) {
  return state.stage >= MINISTRY;
}

// Takes a department ("*" = another one, drawn); the text says which.
function takeRessort(state, key) {
  const others = Object.keys(RESSORTS).filter((k) => k !== state.ressort);
  const next = key === "*" ? others[Math.floor(nextRandom(state) * others.length)] : key;
  if (!RESSORTS[next] || next === state.ressort) return "";
  state.ressort = next;
  if (!state.stats.ressorts.includes(next)) state.stats.ressorts.push(next);
  return key === "*" ? ` Neu: ${RESSORTS[next].title}.` : "";
}

// ---------- office ----------

export function hasStaff(state, key) {
  return (state.staff || []).includes(key);
}

function wage(state, job) {
  return job.wage * stageYield(state);
}

// What the whole office costs per week.
export function wages(state) {
  return STAFF.filter((job) => hasStaff(state, job.key)).reduce((sum, job) => sum + wage(state, job), 0);
}

export function hireCost(state, key) {
  const job = STAFF.find((j) => j.key === key);
  if (!job || hasStaff(state, key) || job.min > state.stage) return null;
  return Math.round(wage(state, job) * 10);
}

export function hire(state, key) {
  const cost = hireCost(state, key);
  if (cost === null || state.ended || state.res.kasse < cost) return false;
  state.res.kasse -= cost;
  state.staff.push(key);
  note(state, `Eingestellt: ${STAFF.find((j) => j.key === key).name}.`);
  checkAchievements(state);
  return true;
}

// A job leaves because of an event, without the dismissal's note.
function leave(state, key) {
  state.staff = (state.staff || []).filter((k) => k !== key);
}

export function dismiss(state, key) {
  if (!hasStaff(state, key) || state.ended) return false;
  state.staff = state.staff.filter((k) => k !== key);
  note(state, `Entlassen: ${STAFF.find((j) => j.key === key).name}. Man bedankt sich für die gute Zusammenarbeit.`);
  return true;
}

// The wages are already off the weekly Kasse; an empty Kasse means the
// last one hired quits.
function payStaff(state) {
  while (state.res.kasse < 0 && state.staff.length) {
    const key = state.staff.pop();
    state.res.kasse += wage(state, STAFF.find((j) => j.key === key));
    state.stats.quits++;
    note(state, `${STAFF.find((j) => j.key === key).name} kündigt. Das Gehalt kam zweimal zu spät.`);
  }
}

export function learnCost(state, key) {
  const technique = TECHNIQUES.find((t) => t.key === key);
  if (!technique || state.tech[key] >= MAX_TECHNIQUE) return null;
  const cost = techniqueCost(technique, state.tech[key], state.stage);
  const factor = (originOf(state).learn?.[key] || 1) * (pullOf(state).learn?.[key] || 1);
  return factor !== 1 ? Math.round(cost * factor) : cost;
}

export function learn(state, key) {
  const cost = learnCost(state, key);
  if (cost === null || state.ended || state.res.einfluss < cost) return false;
  state.res.einfluss -= cost;
  state.tech[key]++;
  note(state, `Gelernt: ${TECHNIQUES.find((t) => t.key === key).name} ${state.tech[key]}.`);
  return true;
}

// ---------- coalition ----------

// The rank whose breakthrough, the Kanzlerwahl, needs a partner.
export const COALITION_STAGE = 6;

// What the partner adds to the chance of the Kanzlerwahl.
export function partnerBonus(state) {
  const partner = state.stage >= COALITION_STAGE && PARTNERS[state.partner];
  return partner ? partner.bonus(state, stageYield(state)) : 0;
}

// ---------- campaign ----------

// What a plan costs in Parteikasse, or null when it costs none.
export function planCost(state, key) {
  return key === "plakate" ? Math.round(8 * stageYield(state)) : null;
}

export function planOpen(state, key) {
  if (!PLANS.some((p) => p.key === key)) return false;
  if (key === "gefallen") return state.favors.length > 0;
  const cost = planCost(state, key);
  return cost === null || state.res.kasse >= cost;
}

// What a plan adds to the chance now.
export function planBonus(state, key) {
  const y = stageYield(state);
  const r = state.res;
  if (key === "hausbesuche") return 0.06 * r.netzwerk / (r.netzwerk + 40 * y);
  if (key === "plakate") return 0.04;
  if (key === "gefallen") return FAVOR_BONUS;
  if (key === "talkshow") return 0.09 * r.medien / (r.medien + 30 * y);
  return 0;
}

// The plan the autopilot would pick: the best chance among the open ones;
// the careful line never risks a talk show, the others not with little
// credibility left. The ambitious line cashes in a favour whenever it has
// one; the others keep theirs for the Krisenstab.
export function autoPlan(state) {
  let best = "ohne";
  for (const plan of PLANS) {
    if (!planOpen(state, plan.key)) continue;
    if (plan.key === "gefallen" && state.settings.line !== "ehrgeizig") continue;
    if (plan.key === "talkshow" && (state.settings.line === "vorsichtig" || state.res.glaub < 45)) continue;
    if (planBonus(state, plan.key) > planBonus(state, best)) best = plan.key;
  }
  return best;
}

// The talk-show tour goes wrong this often, for this much credibility.
export const TALKSHOW_RISK = { chance: 0.3, glaub: -6 };

// Chance of the breakthrough into the next rank, 5 to 95 %.
// The chancellery: one term is four years; the election comes at the latest
// a quarter after its end.
export const OFFICE = STAGES.length - 1;
export const MINISTRY = OFFICE - 1;
export const TERM_WEEKS = 4 * 52;
export const CAMPAIGN_WEEKS = 13;

export function breakthroughChance(state, plan = "ohne") {
  const y = stageYield(state);
  const r = state.res;
  const chance = 0.4
    + 0.3 * r.netzwerk / (r.netzwerk + 40 * y)
    + 0.15 * r.medien / (r.medien + 30 * y)
    + (r.glaub - 50) / 250
    + 0.02 * state.tech.hinterzimmer
    + (legacyFactor(state) - 1) * 0.1
    + rivalTerm(state)
    + planBonus(state, plan)
    + partnerBonus(state)
    + (originOf(state).chance || 0)
    + (pullOf(state).chance || 0)
    // The re-election is as hard as the chancellor vote.
    - 0.12 * Math.min(state.stage, COALITION_STAGE);
  return Math.min(0.95, Math.max(0.05, chance));
}

// The rival's backing against yours: up to ±0.15 on the chance.
export function rivalTerm(state) {
  if (!state.rival) return 0;
  return (50 - state.rival.backing) / 330;
}

// Whether the breakthrough can be tried now.
export function breakthroughOpen(state) {
  return state.ready && !state.ended && !state.pending && state.res.einfluss >= breakthroughCost(state);
}

// Campaigning costs influence; with too little there is no attempt.
export function breakthroughCost(state) {
  return Math.round(stepCost(state.stage, 2) * 0.25);
}

// What a lost breakthrough costs in credibility: more the higher it goes.
export function failureLoss(state) {
  return 8 + 2 * state.stage;
}

export function attemptBreakthrough(state, plan = "ohne", forced = false) {
  if (!state.ready || state.ended || state.pending) return null;
  // A forced election takes what influence there is.
  const cost = forced ? Math.min(breakthroughCost(state), state.res.einfluss) : breakthroughCost(state);
  if (state.res.einfluss < cost || !planOpen(state, plan)) return null;
  const chance = breakthroughChance(state, plan);
  state.res.einfluss -= cost;
  const trial = STAGES[state.stage].trial;
  const rival = state.rival?.name;
  state.stats.plans.push(plan);
  if (plan === "plakate") state.res.kasse -= planCost(state, plan);
  if (plan === "gefallen") note(state, `${capital(cashFavor(state))} besorgt dir Stimmen.`);
  if (plan === "hausbesuche") {
    // Two weeks on the doorsteps, without the session's yield.
    state.week += 2;
    rivalWeek(state);
    rivalWeek(state);
  }
  if (plan === "talkshow" && nextRandom(state) < TALKSHOW_RISK.chance) {
    state.res.glaub += TALKSHOW_RISK.glaub;
    note(state, `In der Talkshow ein Satz zu viel. Glaubwürdigkeit ${TALKSHOW_RISK.glaub}.`);
  }
  clampResources(state);
  if (state.res.glaub <= 0) return end(state, "ruecktritt") && false;
  const won = nextRandom(state) < chance;
  if (won && state.stage === OFFICE) {
    state.terms++;
    state.step = 0;
    state.ready = false;
    state.termStart = state.week;
    state.stats.history.push({ stage: state.stage, week: state.week, term: state.terms });
    if (rival) state.stats.rivalsBeaten.push(rival);
    note(state, `Wiedergewählt: ${state.terms}. Amtszeit.`);
    headline(state, "won", { trial, rival });
    state.rival = newRival(state);
    checkAchievements(state);
    return true;
  }
  if (state.stage === OFFICE) {
    // Voted out: a loss in office is the end, with dignity.
    if (rival) state.stats.rivalsBeaten = state.stats.rivalsBeaten.filter((name) => name !== rival);
    headline(state, "lost", { trial, rival });
    end(state, "abgewaehlt");
    return false;
  }
  if (won) {
    // The mentor's price for every rank won below them, and the protégé's.
    apply(state, pullOf(state).perRank || {});
    state.stage++;
    state.step = 0;
    state.ready = false;
    state.stats.history.push({ stage: state.stage, week: state.week });
    if (rival) state.stats.rivalsBeaten.push(rival);
    note(state, `Durchbruch geschafft (${trial}): ${stepName(state)}.`);
    headline(state, "won", { trial, rival });
    state.rival = newRival(state);
    note(state, `Neue Konkurrenz: ${state.rival.name}.`);
    if (state.stage === OFFICE) {
      state.terms = 1;
      state.termStart = state.week;
      state.legacy.chancellors++;
      if (!state.legacy.fastest || state.week < state.legacy.fastest) state.legacy.fastest = state.week;
    }
    // In the Kreisvorstand the wings ask where you stand.
    if (state.stage === 1 && !state.wing) state.pending = "fluegelwahl";
    // In the Ministerium a department waits.
    if (state.stage === MINISTRY && !state.ressort) state.pending = "ressortwahl";
    // In the Stadtrat somebody offers to pull you up.
    if (state.stage === MENTOR_STAGE && !state.mentor && !state.mentorOffer) offerMentors(state);
    // In the Staatssekretariat somebody wants to be pulled up.
    if (state.stage === PROTEGE_STAGE && !state.protege && !state.protegeOffer) offerProteges(state);
    checkAchievements(state);
    return true;
  }
  const loss = failureLoss(state);
  state.res.glaub -= loss;
  state.res.netzwerk *= 0.75;
  state.stats.failures++;
  if (state.rival) state.rival.backing = Math.min(100, state.rival.backing + 3);
  if (state.protege?.state === "rivale" && rival === protegeName(state)) state.stats.protegeWins++;
  clampResources(state);
  note(state, `${trial} verloren. Glaubwürdigkeit −${loss}, Netzwerk −25 %.`);
  headline(state, "lost", { trial, rival });
  if (state.res.glaub <= 0) end(state, "ruecktritt");
  checkAchievements(state);
  return false;
}

export const ENDINGS = {
  ruecktritt: "Rücktritt. Die Glaubwürdigkeit ist aufgebraucht.",
  ruhestand: "Ruhestand nach dreißig Jahren. Es gibt einen Präsentkorb.",
  abgewaehlt: "Abgewählt. Es bleiben ein Büro für Altkanzler und drei Aufsichtsratsmandate.",
  // Only in saves from before 0.5.
  kanzleramt: "Ewige Amtszeit im Kanzleramt. Mehr geht nicht.",
};

export function runPoints(state) {
  const after = state.after ? AFTER[state.after]?.points || 0 : 0;
  return state.stage * 10 + state.step * 3 + (state.stage === OFFICE ? 50 + 20 * Math.max(0, state.terms - 1) : 0) + after + protegePoints(state);
}

// ---------- after politics ----------

// Three posts for after the career: the Ehrenamt always, two drawn from what
// the final rank opens; a big network gets the two best paid.
function afterOffers(state) {
  const open = Object.keys(AFTER).filter((key) => key !== "ehrenamt" && AFTER[key].from <= state.stage);
  let two;
  if (state.res.netzwerk >= 50) {
    two = [...open].sort((a, b) => AFTER[b].points - AFTER[a].points).slice(0, 2);
  } else {
    const pool = [...open];
    two = [];
    while (two.length < 2 && pool.length) two.push(pool.splice(Math.floor(nextRandom(state) * pool.length), 1)[0]);
  }
  return [...two, "ehrenamt"];
}

// ---------- origin ----------

// The origin of the running career, or nothing.
export function originOf(state) {
  return (state.origin && ORIGINS[state.origin]) || {};
}

// The origins the legacy has opened, in their order.
export function openOrigins(legacy) {
  return Object.keys(ORIGINS).filter((key) => !ORIGINS[key].open || ORIGINS[key].open(legacy));
}

// Offers three of the open origins (all, if fewer), drawn by the seed. The
// career waits for the choice.
export function offerOrigins(state) {
  const pool = openOrigins(state.legacy);
  const offer = [];
  while (offer.length < 3 && pool.length) offer.push(pool.splice(Math.floor(nextRandom(state) * pool.length), 1)[0]);
  state.originOffer = offer;
  return state;
}

export function originOpen(state) {
  return !state.ended && !state.origin && Array.isArray(state.originOffer) && state.originOffer.length > 0;
}

// Takes origin `key` from the offer: its start values apply now.
export function takeOrigin(state, key) {
  if (!originOpen(state) || !state.originOffer.includes(key) || !ORIGINS[key]) return null;
  const origin = ORIGINS[key];
  state.origin = key;
  state.originOffer = null;
  apply(state, origin.start || {});
  if (origin.rival && state.rival) state.rival.backing = Math.min(100, state.rival.backing + origin.rival);
  note(state, `Herkunft: ${origin.name}. ${origin.text}`);
  return origin;
}

// The autoplayer's pick, by its line.
const ORIGIN_TASTE = {
  vorsichtig: ["pfarrhaus", "gewerkschaft", "quereinsteiger", "jugend", "familie", "talkshow"],
  ehrgeizig: ["jugend", "quereinsteiger", "gewerkschaft", "familie", "talkshow", "pfarrhaus"],
  beliebt: ["talkshow", "quereinsteiger", "pfarrhaus", "gewerkschaft", "jugend", "familie"],
};
export function autoOrigin(state) {
  const offer = state.originOffer || [];
  const taste = ORIGIN_TASTE[state.settings.line] || ORIGIN_TASTE.vorsichtig;
  return taste.find((key) => offer.includes(key)) || offer[0];
}

// ---------- mentor ----------

// What the mentor does now: help and price below their seat, a third of the
// help as Ehrenrat, nothing once dumped or without one.
export function mentorOf(state) {
  const m = state.mentor && MENTORS[state.mentor.key];
  if (!m) return {};
  if (state.mentor.state === "aktiv") return state.stage < m.seat ? mergeEffects(m.help, m.price) : {};
  if (state.mentor.state === "ehrenrat") return thirdOf(m.help);
  return {};
}

function mergeEffects(a, b) {
  const factors = (x, y) => {
    const out = { ...(x || {}) };
    for (const [k, v] of Object.entries(y || {})) out[k] = (out[k] || 1) * v;
    return out;
  };
  return {
    yield: factors(a.yield, b.yield), learn: factors(a.learn, b.learn),
    risk: (a.risk || 1) * (b.risk || 1), drift: (a.drift || 1) * (b.drift || 1),
    chance: (a.chance || 0) + (b.chance || 0), perRank: sums(a.perRank, b.perRank),
  };
}

function sums(x, y) {
  const out = { ...(x || {}) };
  for (const [k, v] of Object.entries(y || {})) out[k] = (out[k] || 0) + v;
  return out;
}

function thirdOf(help) {
  const soft = (f) => 1 - (1 - f) / 3;
  const each = (o) => Object.fromEntries(Object.entries(o || {}).map(([k, v]) => [k, soft(v)]));
  return { yield: each(help.yield), learn: each(help.learn), risk: soft(help.risk || 1), drift: soft(help.drift || 1), chance: (help.chance || 0) / 3 };
}

export function mentorName(state) {
  return (state.mentor && MENTORS[state.mentor.key]?.name) || "";
}

// Puts the mentor's name into an event text.
export function fillMentor(state, text) {
  return text.replaceAll("{mentor}", mentorName(state) || "Dein Mentor").replaceAll("{nachwuchs}", protegeName(state) || "Dein Nachwuchs");
}

// Offers two of the five mentors, drawn by the seed, and going it alone.
export function offerMentors(state) {
  const pool = Object.keys(MENTORS);
  const offer = [];
  while (offer.length < 2 && pool.length) offer.push(pool.splice(Math.floor(nextRandom(state) * pool.length), 1)[0]);
  state.mentorOffer = [...offer, ALONE];
  return state;
}

export function mentorOpen(state) {
  return !state.ended && !state.mentor && Array.isArray(state.mentorOffer) && state.mentorOffer.length > 0;
}

// Whether the career has reached the mentor's seat and owes an answer.
export function mentorDue(state) {
  const m = state.mentor && MENTORS[state.mentor.key];
  return !!m && !state.ended && state.mentor.state === "aktiv" && state.stage >= m.seat;
}

// Takes mentor `key` from the offer, or nobody (ALONE).
export function takeMentor(state, key) {
  if (!mentorOpen(state) || !state.mentorOffer.includes(key) || (key !== ALONE && !MENTORS[key])) return null;
  state.mentorOffer = null;
  if (key === ALONE) {
    state.mentor = { key: ALONE, state: ALONE };
    apply(state, { glaub: ALONE_GLAUB });
    note(state, `Kein Mentor. Du schaffst das allein, sagst du. Glaubwürdigkeit +${ALONE_GLAUB}.`);
    return key;
  }
  state.mentor = { key, state: "aktiv" };
  note(state, `Mentor: ${MENTORS[key].name}. ${MENTORS[key].text}`);
  return key;
}

// Thanks ("danken") or dumps ("abservieren") the mentor; returns the text.
// The credibility comes with the event's options.
function leaveMentor(state, how) {
  const m = state.mentor && MENTORS[state.mentor.key];
  if (!m || state.mentor.state !== "aktiv") return "";
  if (how === "danken") {
    state.mentor.state = "ehrenrat";
    return ` ${m.name} bleibt als Ehrenrat.`;
  }
  state.mentor.state = "abserviert";
  apply(state, { einfluss: stepCost(state.stage, 0) });
  state.rival = { name: m.name, backing: Math.min(100, (state.rival?.backing || 0) + DUMP_RIVAL) };
  headline(state, "mentor", { mentor: m.name });
  return ` ${m.name} ist jetzt deine Konkurrenz.`;
}

// The autoplayer's pick, by its line.
const MENTOR_TASTE = {
  vorsichtig: ["altbuergermeister", "ministerin", "fraktion", "gewerkschaftsboss", "verbandsfrau", ALONE],
  ehrgeizig: ["fraktion", "altbuergermeister", "verbandsfrau", "gewerkschaftsboss", "ministerin", ALONE],
  beliebt: ["gewerkschaftsboss", "altbuergermeister", "ministerin", "fraktion", "verbandsfrau", ALONE],
};
export function autoMentor(state) {
  const offer = state.mentorOffer || [];
  const taste = MENTOR_TASTE[state.settings.line] || MENTOR_TASTE.vorsichtig;
  return taste.find((key) => offer.includes(key)) || offer[0];
}

// ---------- protégé ----------

// What mentor, protégé and the legacy put to work do now, together.
export function pullOf(state) {
  return mergeEffects(mergeEffects(mentorOf(state), protegeOf(state)), endowmentsOf(state));
}

// ---------- legacy put to work ----------

// What the endowments of this career do, together.
export function endowmentsOf(state) {
  return (state.endowed || []).reduce((sum, key) => (ENDOWMENTS[key] ? mergeEffects(sum, ENDOWMENTS[key]) : sum), {});
}

// Points free to put in: those not put in yet, and once a career has ended
// the points it brings.
export function freePoints(state) {
  return state.legacy.points + (state.ended ? runPoints(state) : 0) - state.legacy.spent;
}

// Endowments change between careers: once one has ended, or before its
// first week.
export function endowOpen(state) {
  return !!state.ended || (state.week === 0 && state.stage === 0 && state.step === 0);
}

function endowStart(state) {
  state.endowed = [...state.legacy.endowments];
  for (const key of state.endowed) if (ENDOWMENTS[key]?.start) apply(state, ENDOWMENTS[key].start);
  if (state.endowed.length) note(state, `Mit dem Erbe: ${state.endowed.map((key) => ENDOWMENTS[key]?.name).filter(Boolean).join(", ")}.`);
}

// Puts `key` into the legacy; returns it, or null.
export function endow(state, key) {
  const e = ENDOWMENTS[key];
  const L = state.legacy;
  if (!e || !endowOpen(state) || L.endowments.includes(key) || L.endowments.length >= ENDOWMENT_MAX || freePoints(state) < e.price) return null;
  L.endowments.push(key);
  L.spent += e.price;
  // A career not begun yet starts with it.
  if (!state.ended) {
    state.endowed.push(key);
    if (e.start) apply(state, e.start);
  }
  note(state, `Vermächtnis angelegt: ${e.name} (${e.price} Punkte).`);
  checkAchievements(state);
  return key;
}

// Takes `key` out of the legacy; half of its points come back.
export function release(state, key) {
  const e = ENDOWMENTS[key];
  const L = state.legacy;
  if (!e || !endowOpen(state) || !L.endowments.includes(key)) return null;
  L.endowments = L.endowments.filter((k) => k !== key);
  L.spent -= e.price;
  L.points -= Math.ceil(e.price / 2);
  if (!state.ended && state.endowed.includes(key)) {
    state.endowed = state.endowed.filter((k) => k !== key);
    if (e.start) apply(state, Object.fromEntries(Object.entries(e.start).map(([k, v]) => [k, -v])));
  }
  note(state, `Vermächtnis aufgelöst: ${e.name}. ${Math.floor(e.price / 2)} Punkte kommen zurück.`);
  return key;
}

// What the protégé does now: help and price while promoted, else nothing.
export function protegeOf(state) {
  const p = state.protege && PROTEGES[state.protege.key];
  if (!p || !["aktiv", "gefoerdert"].includes(state.protege.state)) return {};
  return mergeEffects(p.help, p.price);
}

export function protegeName(state) {
  return (state.protege && PROTEGES[state.protege.key]?.name) || "";
}

// Offers two of the five protégés, drawn by the seed, and nobody.
export function offerProteges(state) {
  const pool = Object.keys(PROTEGES);
  const offer = [];
  while (offer.length < 2 && pool.length) offer.push(pool.splice(Math.floor(nextRandom(state) * pool.length), 1)[0]);
  state.protegeOffer = [...offer, NOBODY];
  return state;
}

export function protegeOpen(state) {
  return !state.ended && !state.protege && Array.isArray(state.protegeOffer) && state.protegeOffer.length > 0;
}

// Whether the protégé has waited long enough to want more.
export function protegeDue(state) {
  return !state.ended && state.protege?.state === "aktiv" && PROTEGES[state.protege.key] && state.week >= state.protege.since + PROTEGE_ASK;
}

// Takes protégé `key` from the offer, or nobody (NOBODY).
export function takeProtege(state, key) {
  if (!protegeOpen(state) || !state.protegeOffer.includes(key) || (key !== NOBODY && !PROTEGES[key])) return null;
  state.protegeOffer = null;
  if (key === NOBODY) {
    state.protege = { key: NOBODY, state: NOBODY, since: state.week };
    note(state, "Kein Nachwuchs. Für so etwas ist jetzt keine Zeit.");
    return key;
  }
  state.protege = { key, state: "aktiv", since: state.week };
  note(state, `Nachwuchs: ${PROTEGES[key].name}. ${PROTEGES[key].text}`);
  return key;
}

// Answers the protégé who wants more; returns the text. The resources come
// with the event's options.
function answerProtege(state, how) {
  const p = state.protege && PROTEGES[state.protege.key];
  if (!p || state.protege.state !== "aktiv") return "";
  if (how === "foerdern") {
    state.protege.state = "gefoerdert";
    return "";
  }
  if (how === "bremsen") {
    state.protege.state = "gebremst";
    return ` ${p.name} hilft dir nicht mehr, kostet aber auch nichts mehr.`;
  }
  state.protege.state = "rivale";
  state.protege.from = state.stage;
  state.rival = { name: p.name, backing: PROTEGE_RIVAL };
  headline(state, "nachwuchs", { who: p.name });
  return ` ${p.name} ist jetzt deine Konkurrenz.`;
}

// Legacy points: for a protégé promoted to the end, or one per rank won
// after letting them run against you.
export function protegePoints(state) {
  const p = state.protege;
  if (!p || !PROTEGES[p.key]) return 0;
  if (p.state === "aktiv" || p.state === "gefoerdert") return PROTEGE_POINTS;
  if (p.state === "rivale") return Math.max(0, state.stage - (p.from ?? state.stage));
  return 0;
}

// The autoplayer's pick, by its line.
const PROTEGE_TASTE = {
  vorsichtig: ["wahlkreis", "grundsatzreferent", "bueroleiter", "quereinsteigerin", "parteijugend", NOBODY],
  ehrgeizig: ["bueroleiter", "quereinsteigerin", "grundsatzreferent", "wahlkreis", "parteijugend", NOBODY],
  beliebt: ["parteijugend", "wahlkreis", "quereinsteigerin", "grundsatzreferent", "bueroleiter", NOBODY],
};
export function autoProtege(state) {
  const offer = state.protegeOffer || [];
  const taste = PROTEGE_TASTE[state.settings.line] || PROTEGE_TASTE.vorsichtig;
  return taste.find((key) => offer.includes(key)) || offer[0];
}

// Whether the ended career still waits for what comes after.
export function afterOpen(state) {
  return !!state.ended && !state.after && Array.isArray(state.afterOffer) && state.afterOffer.length > 0;
}

// Takes post `key` from the offer: the CV, the papers and the archive say so.
export function takeAfter(state, key) {
  if (!afterOpen(state) || !state.afterOffer.includes(key) || !AFTER[key]) return null;
  const post = AFTER[key];
  state.after = key;
  state.afterOffer = null;
  const paper = PAPERS[Math.min(PAPERS.length - 1, state.stage)];
  state.press.unshift({ week: state.week, paper, text: post.headline });
  if (state.press.length > 30) state.press.length = 30;
  note(state, `Danach: ${post.line}.`);
  const entry = state.legacy.archive[0];
  if (entry && entry.ended === state.ended && entry.stage === state.stage) {
    entry.after = key;
    entry.cv = curriculum(state);
  }
  checkAchievements(state);
  return post;
}

// The autoplayer's pick: the cautious line keeps its credibility for the next
// career, the others take the most points.
export function autoAfter(state) {
  const offer = state.afterOffer || [];
  const fine = state.settings.line === "vorsichtig" ? offer.filter((key) => !AFTER[key].karenz) : offer;
  return [...fine].sort((a, b) => AFTER[b].points - AFTER[a].points)[0] || offer[0];
}

function end(state, why) {
  state.ended = why;
  state.pending = null;
  state.chain = null;
  state.afterOffer = afterOffers(state);
  note(state, ENDINGS[why]);
  checkAchievements(state);
  // The archive keeps the last ten careers, newest first.
  state.legacy.archive = [{
    stage: state.stage,
    years: Math.max(1, Math.round(state.week / 52)),
    ended: why,
    terms: state.terms,
    cv: curriculum(state),
  }, ...state.legacy.archive].slice(0, ARCHIVE_SIZE);
  return "ended";
}

export const ARCHIVE_SIZE = 10;

// A short satirical CV of the career so far, as lines of text.
export function curriculum(state) {
  const year = (week) => Math.floor(week / 52) + 1;
  const lines = state.stats.history.map((h) => `Jahr ${year(h.week)}: ${h.term ? `Wiedergewählt, ${h.term}. Amtszeit` : STAGES[h.stage].name}`);
  if (state.origin && ORIGINS[state.origin]) lines.unshift(`Herkunft: ${ORIGINS[state.origin].name}`);
  if (state.mentor) {
    const how = { aktiv: "", ehrenrat: " (Ehrenrat)", abserviert: " (abserviert)" }[state.mentor.state] || "";
    lines.push(state.mentor.key === ALONE ? "Mentor: keiner" : `Mentor: ${mentorName(state)}${how}`);
  }
  const endowed = (state.endowed || []).filter((key) => ENDOWMENTS[key]);
  if (endowed.length) lines.push(`Mit dem Erbe: ${endowed.map((key) => ENDOWMENTS[key].name).join(", ")}`);
  if (state.protege) {
    const how = { aktiv: " (gefördert)", gefoerdert: " (gefördert)", gebremst: " (gebremst)", rivale: " (gegen dich angetreten)" }[state.protege.state] || "";
    lines.push(state.protege.key === NOBODY ? "Nachwuchs: keiner" : `Nachwuchs: ${protegeName(state)}${how}`);
  }
  if (state.wing) lines.push(`Flügel: ${WINGS[state.wing].name}${state.stats.wingChanges ? ` (${state.stats.wingChanges}× gewechselt)` : ""}`);
  const ressorts = state.stats.ressorts || [];
  if (ressorts.length) lines.push(`Ressort: ${ressorts.map((k) => RESSORTS[k].name).join(", dann ")}`);
  if (state.partner) lines.push(`Koalition mit: ${PARTNERS[state.partner].name}`);
  if (state.stats.rivalsBeaten.length) lines.push(`Hinter sich gelassen: ${state.stats.rivalsBeaten.join(", ")}`);
  if (state.stats.scandals) {
    const sacrifices = state.stats.sacrifices || 0;
    lines.push(`Skandale: ${state.stats.scandals}${sacrifices ? `, davon ${sacrifices} mit Bauernopfer` : ""}`);
  }
  if (state.stats.worst) lines.push(`Größter Skandal: ${state.stats.worst.title}`);
  else if (!state.stats.scandals) lines.push("Skandale: keine bekannt");
  if (state.stats.favorsGot) lines.push(`Gefallen: ${state.stats.favorsGot} eingeholt, ${state.stats.favorsUsed || 0} eingelöst`);
  const laws = state.stats.laws || [];
  if (laws.length) {
    const more = laws.length > 3 ? ` und ${laws.length - 3} weitere` : "";
    lines.push(`Beschlossen: ${laws.slice(0, 3).join(", ")}${more}`);
  }
  lines.push(`Gescheiterte Durchbrüche: ${state.stats.failures}`);
  if (state.ended) lines.push(`Ende: ${ENDINGS[state.ended]}`);
  if (state.after && AFTER[state.after]) lines.push(`Danach: ${AFTER[state.after].line}`);
  return lines;
}

// A new career with the legacy of the old one; techniques start over.
export function newRun(state, seed) {
  const points = state.ended ? runPoints(state) : 0;
  const next = newGame(seed, {
    ...state.legacy,
    points: state.legacy.points + points,
    runs: state.legacy.runs + 1,
    best: Math.max(state.legacy.best, state.stage),
  });
  // A lobby job straight after office follows you into the next career.
  const karenz = state.ended && state.after ? AFTER[state.after]?.karenz || 0 : 0;
  if (karenz) {
    next.res.glaub -= karenz;
    next.log.unshift({ week: 0, text: `Man kennt dich noch aus dem Verband: −${karenz} Glaubwürdigkeit.` });
  }
  return offerOrigins(next);
}

// Weeks until something needs the player, at most `limit`.
export function runUntilStop(state, limit = 520) {
  for (let i = 0; i < limit; i++) {
    const stop = advanceWeek(state);
    if (stop) return stop;
  }
  return null;
}

// Checks a loaded state; returns it or throws with a German reason.
export function validate(state) {
  const bad = (why) => { throw new Error(`Spielstand ungültig: ${why}`); };
  if (!state || typeof state !== "object") bad("kein Objekt");
  upgrade(state);
  if (state.version !== SAVE_VERSION) bad(`Fassung ${state.version}`);
  if (!Number.isInteger(state.stage) || state.stage < 0 || state.stage >= STAGES.length) bad("Rang");
  if (!Number.isInteger(state.step) || state.step < 0 || state.step > 2) bad("Stufe");
  if (!Number.isInteger(state.week) || state.week < 0) bad("Woche");
  for (const key of RESOURCES) if (typeof state.res?.[key] !== "number" || !Number.isFinite(state.res[key])) bad(key);
  for (const t of TECHNIQUES) if (!Number.isInteger(state.tech?.[t.key])) bad(t.key);
  if (state.pending && !EVENTS.some((e) => e.key === state.pending)) bad("Ereignis");
  if (!Array.isArray(state.log) || !Array.isArray(state.recent)) bad("Liste");
  if (state.wing !== null && !WINGS[state.wing]) bad("Flügel");
  if (state.ressort != null && !RESSORTS[state.ressort]) bad("Ressort");
  if (state.stats && state.stats.ressorts !== undefined && !Array.isArray(state.stats.ressorts)) bad("Ressorts");
  if (state.stats && state.stats.laws !== undefined && !Array.isArray(state.stats.laws)) bad("Gesetze");
  if (state.chain && !EVENTS.some((e) => e.key === state.chain.key)) bad("Folgeereignis");
  if (!state.staff.every((key) => STAFF.some((j) => j.key === key))) bad("Büro");
  if (state.partner !== null && !PARTNERS[state.partner]) bad("Koalition");
  if (!Number.isInteger(state.terms) || state.terms < 0 || !Number.isInteger(state.termStart)) bad("Amtszeit");
  if (state.after !== null && !AFTER[state.after]) bad("Danach");
  if (state.origin !== null && !ORIGINS[state.origin]) bad("Herkunft");
  if (state.originOffer !== null && !state.originOffer.every((key) => ORIGINS[key])) bad("Herkunftsangebot");
  if (state.mentor !== null && !(state.mentor && (state.mentor.key === ALONE ? state.mentor.state === ALONE
    : MENTORS[state.mentor.key] && ["aktiv", "ehrenrat", "abserviert"].includes(state.mentor.state)))) bad("Mentor");
  if (state.mentorOffer !== null && !state.mentorOffer.every((key) => key === ALONE || MENTORS[key])) bad("Mentorangebot");
  if (state.protege !== null && !(state.protege && Number.isInteger(state.protege.since) && (state.protege.key === NOBODY ? state.protege.state === NOBODY
    : PROTEGES[state.protege.key] && ["aktiv", "gefoerdert", "gebremst", "rivale"].includes(state.protege.state)))) bad("Nachwuchs");
  if (state.protegeOffer !== null && !state.protegeOffer.every((key) => key === NOBODY || PROTEGES[key])) bad("Nachwuchsangebot");
  if (state.pending === "nachwuchs" && state.protege?.state !== "aktiv") bad("Nachwuchs");
  if (state.afterOffer !== null && !state.afterOffer.every((key) => AFTER[key])) bad("Angebot");
  if (state.crisis !== null && !(state.crisis && Number.isFinite(state.crisis.loss) && state.crisis.loss > 0)) bad("Krise");
  if (state.pending === "krisenstab" && !state.crisis) bad("Krise");
  if (state.favors.length > FAVOR_MAX || !state.favors.every((who) => typeof who === "string" && who)) bad("Gefallen");
  const L = state.legacy;
  if (!Array.isArray(L.endowments) || L.endowments.length > ENDOWMENT_MAX || new Set(L.endowments).size !== L.endowments.length
    || !L.endowments.every((key) => ENDOWMENTS[key]) || !Number.isInteger(L.spent) || L.spent < 0
    || L.spent !== L.endowments.reduce((sum, key) => sum + ENDOWMENTS[key].price, 0)) bad("Vermächtnis");
  if (!Array.isArray(state.endowed) || !state.endowed.every((key) => ENDOWMENTS[key])) bad("Vermächtnis");
  const archive = state.legacy.archive;
  if (archive.length > ARCHIVE_SIZE || !archive.every((a) => a && Number.isInteger(a.stage) && a.stage >= 0 && a.stage < STAGES.length
    && ENDINGS[a.ended] && (a.after === undefined || AFTER[a.after]) && Array.isArray(a.cv) && a.cv.every((line) => typeof line === "string"))) bad("Archiv");
  return state;
}
