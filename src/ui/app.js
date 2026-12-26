// The page: shows the state, runs the clock at the chosen speed, and keeps
// the save where the player wants it.

import {
  newGame, advanceWeek, choose, pendingEvent, scaled, riskChance, learn, learnCost, weeklyYield,
  breakthroughChance, breakthroughCost, breakthroughOpen, attemptBreakthrough, failureLoss, newRun, nextCost, stepName,
  runPoints, legacyFactor, RESOURCES, RESOURCE_NAMES, RESOURCE_HELP, LINES, ENDINGS, MAX_WEEKS,
  rivalTerm, curriculum, partnerBonus, afterOpen, takeAfter, offerOrigins, originOpen, takeOrigin, openOrigins, mentorOpen, takeMentor, mentorOf, fillMentor, protegeOpen, takeProtege, protegeOf, protegeName, endow, release, endowOpen, freePoints, crisisOpen, crisisReturn, crisisRisk, scapegoat, COALITION_STAGE, OFFICE, MINISTRY, passesLaws, TERM_WEEKS, CAMPAIGN_WEEKS, hire, hireCost, dismiss, hasStaff, wages, planCost, planOpen, TALKSHOW_RISK,
} from "../core/game.js";
import { STAFF, PLANS } from "../data/staff.js";
import { PARTNERS } from "../data/coalition.js";
import { WINGS } from "../data/rivals.js";
import { RESSORTS } from "../data/ressorts.js";
import { AFTER } from "../data/aftermath.js";
import { ORIGINS } from "../data/origins.js";
import { MENTORS, ALONE_GLAUB, DUMP_RIVAL } from "../data/mentors.js";
import { PROTEGES, PROTEGE_ASK, PROTEGE_RIVAL, PROTEGE_POINTS } from "../data/protege.js";
import { ENDOWMENTS, ENDOWMENT_MAX } from "../data/endowments.js";
import { CRISIS } from "../data/crisis.js";
import { FAVOR_MAX, FAVOR_BONUS } from "../data/favors.js";
import { ACHIEVEMENTS } from "../data/achievements.js";
import { STAGES, TECHNIQUES, MAX_TECHNIQUE } from "../data/stages.js";
import { newSeed } from "../core/rng.js";
import { toSave, fromSave, newer } from "../save/format.js";
import { readLocal, writeLocal, setting } from "../save/local.js";
import { folderSupported, folderName, chooseFolder, writeFolder, readFolder, downloadSave, uploadSave } from "../save/folder.js";
import { githubToken, writeGithub, readGithub, forgetGithub } from "../save/github.js";
import { driveConfigured, driveConnected, connectDrive, writeDrive, readDrive, forgetDrive } from "../save/gdrive.js";

const VERSION = "0.14.0";
const $ = (id) => document.getElementById(id);
const number = (value) => Math.round(value).toLocaleString("de-DE");

let state = startState();
let speed = 0;
let carry = 0;
let wasReady = breakthroughOpen(state);
// The campaign plan picked for the next breakthrough.
let plan = "ohne";

function startState() {
  const local = readLocal();
  if (local) {
    try { return fromSave(local); } catch { /* broken: start over */ }
  }
  return offerOrigins(newGame(newSeed()));
}

// ---------- the clock ----------

function setSpeed(value) {
  speed = value;
  carry = 0;
  for (const button of document.querySelectorAll("[data-speed]")) {
    button.setAttribute("role", "radio");
    button.setAttribute("aria-checked", String(button.dataset.speed === String(value)));
  }
}

// Runs weeks; returns true when something stopped the clock.
function weeks(count) {
  for (let i = 0; i < count; i++) {
    const stop = advanceWeek(state);
    // The clock stops once when a breakthrough can be tried.
    const open = breakthroughOpen(state);
    if (open && !wasReady) { wasReady = true; return true; }
    wasReady = open;
    if (stop === "decision" || stop === "ended") return true;
  }
  return false;
}

function forward() {
  // Until the next decision, a breakthrough or the end: never longer than
  // the rest of a career.
  const stopped = weeks(MAX_WEEKS);
  if (stopped || state.ended) setSpeed(0);
  changed();
}

let last = performance.now();
setInterval(() => {
  const now = performance.now();
  const passed = (now - last) / 1000;
  last = now;
  if (!speed || speed === "next" || state.pending || state.ended) return;
  carry += passed * speed;
  const count = Math.floor(carry);
  if (count < 1) return;
  carry -= count;
  weeks(count);
  changed();
}, 100);

// ---------- saving ----------

let lastRemote = 0;
let remoteTimer = null;

function status(text) {
  $("save-status").textContent = text;
}

function changed() {
  writeLocal(toSave(state));
  render();
  // The chosen place gets the save at most every 30 seconds, and at once
  // when the career ends.
  const target = setting("target") || "local";
  if (target === "local") return;
  clearTimeout(remoteTimer);
  const wait = state.ended ? 0 : Math.max(0, 30000 - (Date.now() - lastRemote));
  remoteTimer = setTimeout(() => saveTo(target, true), wait);
}

const writers = { folder: writeFolder, github: writeGithub, drive: writeDrive };
const readers = { folder: readFolder, github: readGithub, drive: readDrive };
const placeNames = { folder: "im Ordner", github: "bei GitHub", drive: "in Google Drive" };

async function saveTo(target, quiet = false) {
  lastRemote = Date.now();
  try {
    await writers[target](toSave(state));
    status(`Gesichert ${placeNames[target]} um ${new Date().toLocaleTimeString("de-DE")}.`);
  } catch (error) {
    status(`${quiet ? "Automatisch sichern" : "Sichern"} ${placeNames[target]} ging nicht: ${error.message}`);
  }
}

async function loadFrom(target) {
  try {
    const remote = await readers[target]();
    if (!remote) return status(`${placeNames[target]} liegt noch kein Spielstand.`.replace(/^./, (c) => c.toUpperCase()));
    take(remote, placeNames[target]);
  } catch (error) {
    status(`Laden ${placeNames[target]} ging nicht: ${error.message}`);
  }
}

// Takes a loaded save if it is newer than the one in play (or if asked).
function take(save, where) {
  const current = toSave(state, readLocal()?.savedAt);
  const pick = newer(current, save);
  if (pick !== save && !confirm(`Der Stand ${where} ist älter als der aktuelle. Trotzdem laden?`)) return;
  state = fromSave(save);
  wasReady = breakthroughOpen(state);
  setSpeed(0);
  status(`Geladen ${where} (Stand vom ${new Date(save.savedAt).toLocaleString("de-DE")}).`);
  writeLocal(toSave(state));
  render();
}

// ---------- rendering ----------

function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (key === "class") node.className = value;
    else if (key.startsWith("on")) node[key] = value;
    else if (value !== undefined && value !== null) node.setAttribute(key, value);
  }
  for (const child of children.flat()) if (child !== null && child !== undefined && child !== false) node.append(child);
  return node;
}

function chips(effects, kind = "") {
  return Object.entries(effects)
    .filter(([, value]) => value)
    .map(([key, value]) => el("span", { class: `chip ${kind || ((key === "rivale" ? -value : value) > 0 ? "up" : "down")}` },
      `${value > 0 ? "+" : "−"}${number(Math.abs(value))} ${RESOURCE_NAMES[key]}`));
}

function render() {
  const stage = STAGES[state.stage];
  const year = Math.floor(state.week / 52) + 1;
  $("rank-name").textContent = stepName(state);
  const office = state.stage === OFFICE && !state.ended;
  const toVote = state.termStart + TERM_WEEKS - state.week;
  $("rank-time").textContent = `Sitzungswoche ${state.week} · Jahr ${year} von 30 · Laufbahn ${state.legacy.runs + 1}` +
    (office ? ` · ${state.terms}. Amtszeit, ${toVote > 0 ? `Wahl in ${toVote} Wochen` : `Wahl spätestens in ${Math.max(0, toVote + CAMPAIGN_WEEKS)} Wochen`}` : "") +
    (state.legacy.points ? ` · Vermächtnis +${Math.round((legacyFactor(state) - 1) * 100)} %` : "");
  const cost = state.ready ? breakthroughCost(state) : nextCost(state);
  const share = Math.min(1, state.res.einfluss / cost);
  $("bar-fill").style.width = `${share * 100}%`;
  $("bar-text").textContent = state.ready
    ? `${number(state.res.einfluss)} / ${number(cost)} Einfluss für den Durchbruch: ${stage.trial}`
    : office && state.step === 2
    ? `Wahljahr. Die ${stage.trial} kommt mit dem Kalender, nicht mit dem Einfluss.`
    : `${number(state.res.einfluss)} / ${number(cost)} Einfluss bis ${state.step < 2 ? stage.step[state.step + 1] : stage.trial}`;
  const ladder = $("ladder");
  ladder.replaceChildren(...STAGES.map((s, index) =>
    el("li", { class: index < state.stage ? "done" : index === state.stage ? "now" : "" }, s.name)));

  // Resources with what a week brings.
  const rate = weeklyYield(state);
  $("resources").replaceChildren(...RESOURCES.flatMap((key) => [
    el("dt", {}, RESOURCE_NAMES[key]),
    key === "glaub"
      ? el("dd", {}, el("div", { class: "meter", title: `${Math.round(state.res.glaub)} von 100` }, el("i", { style: `width:${state.res.glaub}%` })))
      : el("dd", {}, number(state.res[key])),
    el("dd", { class: "rate" }, key === "glaub" ? `${Math.round(state.res.glaub)} / 100` : `${rate[key] >= 0 ? "+" : "−"}${Math.abs(rate[key]).toFixed(1).replace(".", ",")} je Woche`),
  ]), el("dt", {}, "Gefallen"), el("dd", {}, String(state.favors.length)), el("dd", { class: "rate" }, `höchstens ${FAVOR_MAX}`));
  for (const dt of $("resources").querySelectorAll("dt")) dt.tabIndex = 0;

  // Rival and wing.
  const rival = state.rival;
  $("rival").replaceChildren(
    el("p", {}, rival ? `Konkurrenz um den nächsten Rang: ${rival.name}` : "Keine Konkurrenz."),
    rival ? el("div", { class: "meter rival", title: `Rückhalt ${Math.round(rival.backing)} von 100` }, el("i", { style: `width:${rival.backing}%` })) : "",
    rival ? el("p", { class: "muted small" }, `Rückhalt ${Math.round(rival.backing)} / 100 · beim Durchbruch ${rivalTerm(state) >= 0 ? "+" : "−"}${Math.abs(Math.round(rivalTerm(state) * 100))} Punkte`) : "",
    el("p", { class: "small" }, state.wing ? `Dein Flügel: ${WINGS[state.wing].name}. ${WINGS[state.wing].text}` : "Noch in keinem Flügel. Im Kreisvorstand wirst du gefragt."),
    state.stage === MINISTRY && RESSORTS[state.ressort] ? el("p", { class: "small" }, `Dein Haus: ${RESSORTS[state.ressort].title}. ${RESSORTS[state.ressort].text}`) : "",
    mentorLine(),
    protegeLine(),
  );

  // Press review.
  $("press").replaceChildren(...(state.press.length ? state.press.slice(0, 12).map((p) =>
    el("li", {}, el("b", {}, `${p.paper}, W ${p.week}`), p.text.startsWith("„") ? ` ${p.text}` : ` „${p.text}“`)) : [el("li", { class: "muted" }, "Noch schreibt niemand über dich.")]));

  // Achievements and statistics over all careers.
  const done = new Set(state.legacy.achievements);
  $("achievements").replaceChildren(...ACHIEVEMENTS.map((a) =>
    el("li", { class: done.has(a.key) ? "done" : "" }, el("b", {}, `${done.has(a.key) ? "🏅" : "▫️"} ${a.name}`), el("small", {}, a.text))));
  // Earlier careers, newest first; a tap shows the CV.
  $("archive-card").hidden = !state.legacy.archive.length;
  $("archive").replaceChildren(...state.legacy.archive.map((a) =>
    el("li", {}, el("details", {},
      el("summary", {}, `${STAGES[a.stage].name}${a.terms > 1 ? ` (${a.terms} Amtszeiten)` : ""}, ${a.years} Jahre: ${ENDINGS[a.ended].split(".")[0]}${a.after && AFTER[a.after] ? `, danach ${AFTER[a.after].name}` : ""}`),
      el("ul", { class: "cv" }, a.cv.map((line) => el("li", {}, line)))))));
  const L = state.legacy;
  $("stats").textContent = `Laufbahnen beendet: ${L.runs} · höchster Rang: ${STAGES[Math.max(L.best, state.stage)].name}` +
    ` · im Kanzleramt: ${L.chancellors}×` + (L.fastest ? ` · schnellster Aufstieg: ${Math.ceil(L.fastest / 52)} Jahre` : "");

  // The legacy put to work: between careers only.
  const open = endowOpen(state);
  const free = freePoints(state);
  $("legacy-note").textContent = `Frei: ${number(free)} Punkte${state.ended ? ` (mit ${number(runPoints(state))} aus dieser Laufbahn)` : ""} · angelegt: ${number(L.spent)} · `
    + `Faktor auf Einfluss und Durchbruch: ×${legacyFactor(state).toFixed(2).replace(".", ",")}. Nur freie Punkte zählen für den Faktor. `
    + `Höchstens ${ENDOWMENT_MAX} Anlagen; Auflösen gibt die Hälfte zurück. `
    + (open ? (state.ended ? "Was du jetzt anlegst, gilt ab der nächsten Karriere." : "Vor der ersten Woche gilt es schon für diese Karriere.") : "Ändern lässt es sich erst nach dieser Karriere.");
  $("endowments").replaceChildren(...Object.entries(ENDOWMENTS).map(([key, e]) => {
    const has = L.endowments.includes(key);
    const button = el("button", { onclick: () => { if ((has ? release : endow)(state, key)) changed(); } },
      has ? `Auflösen (+${number(Math.floor(e.price / 2))})` : `Anlegen (${number(e.price)})`);
    button.disabled = !open || (!has && (free < e.price || L.endowments.length >= ENDOWMENT_MAX));
    return el("li", { class: has ? "done" : "" }, el("b", {}, `${has ? "🏛️ " : ""}${e.name}`), button,
      el("small", {}, e.text), el("span", { class: "effects" }, ...effectChips(e)));
  }));

  // Techniques.
  $("techniques").replaceChildren(...TECHNIQUES.map((t) => {
    const level = state.tech[t.key];
    const price = learnCost(state, t.key);
    const button = el("button", {
      onclick: () => { learn(state, t.key); changed(); },
    }, price === null ? "Ausgelernt" : `Lernen: ${number(price)}`);
    button.disabled = price === null || state.res.einfluss < price || !!state.ended;
    return el("li", {}, el("b", {}, `${t.name} ${level}/${MAX_TECHNIQUE}`), button, el("small", {}, t.text));
  }));

  // The office.
  $("staff").replaceChildren(...STAFF.map((job) => {
    const hired = hasStaff(state, job.key);
    const price = hireCost(state, job.key);
    const pay = number(job.wage * STAGES[state.stage].yield * 10) ;
    const button = hired
      ? el("button", { onclick: () => { dismiss(state, job.key); changed(); } }, "Entlassen")
      : el("button", { onclick: () => { hire(state, job.key); changed(); } },
          price === null ? `ab ${STAGES[job.min].name}` : `Einstellen: ${number(price)} Kasse`);
    button.disabled = !!state.ended || (!hired && (price === null || state.res.kasse < price));
    return el("li", { class: hired ? "hired" : "" },
      el("b", {}, `${hired ? "✓ " : ""}${job.name}`), button,
      el("small", {}, `${job.text} Gehalt ${pay} Kasse je 10 Wochen.`));
  }));
  const bill = wages(state);
  $("staff-note").textContent = bill > 0
    ? `Das Büro kostet ${number(bill * 10)} Kasse je 10 Wochen. Ist die Kasse leer, kündigt, wer zuletzt kam.`
    : "Noch niemand angestellt. Gehälter zahlt die Parteikasse.";

  // The log.
  $("log").replaceChildren(...state.log.slice(0, 40).map((entry) =>
    el("li", {}, el("b", {}, `W ${entry.week}`), entry.text)));

  renderDecision();
  renderBreakthrough();
  renderEnding();
  $("auto").checked = state.settings.auto;
  $("line").value = state.settings.line;
}

// What the mentor does for you now, in one line.
function mentorLine() {
  const m = state.mentor && MENTORS[state.mentor.key];
  if (!state.mentor) return "";
  if (!m) return el("p", { class: "small" }, "Kein Mentor: Du bist allein hochgekommen.");
  const seat = STAGES[m.seat].name;
  const text = {
    aktiv: `Dein Mentor: ${m.name}, sitzt im ${seat}. Bis du dort bist: ${effectChips(mentorOf(state)).map((c) => c.textContent).join(", ")}.`,
    ehrenrat: `${m.name} ist dein Ehrenrat und hilft noch ein wenig: ${effectChips(mentorOf(state)).map((c) => c.textContent).join(", ")}.`,
    abserviert: `${m.name} hast du abserviert.`,
  }[state.mentor.state];
  return el("p", { class: "small" }, text);
}

// What the protégé does for you now, in one line.
function protegeLine() {
  const p = state.protege && PROTEGES[state.protege.key];
  if (!state.protege) return "";
  if (!p) return el("p", { class: "small" }, "Kein Nachwuchs: Dafür war keine Zeit.");
  const help = () => effectChips(protegeOf(state)).map((c) => c.textContent).join(", ");
  const text = {
    aktiv: `Dein Nachwuchs: ${p.name}. Hilfe und Preis: ${help()}. Will in ${Math.max(0, state.protege.since + PROTEGE_ASK - state.week)} Wochen mehr.`,
    gefoerdert: `Dein Nachwuchs: ${p.name}, weiter gefördert. Hilfe und Preis: ${help()}.`,
    gebremst: `${p.name} hast du gebremst.`,
    rivale: `${p.name} tritt gegen dich an.`,
  }[state.protege.state];
  return el("p", { class: "small" }, text);
}

// Chips for effects in the words of origins and mentors.
// What a Krisenstab option does now, from the loss of the open scandal.
function crisisChips(kind) {
  const c = CRISIS[kind];
  const back = crisisReturn(state, kind);
  if (kind === "aussitzen") return [
    el("span", { class: "chip down" }, `−${Math.round((1 - c.medien) * 100)} % Medienpräsenz`),
    el("span", { class: "chip down" }, `${c.quiet} Wochen keine Erholung der Glaubwürdigkeit`)];
  if (kind === "entschuldigen") return [
    el("span", { class: "chip up" }, `+${back} Glaubwürdigkeit`),
    el("span", { class: "chip down" }, `+${c.rival} Rückhalt für die Konkurrenz`)];
  if (kind === "opfer") return crisisOpen(state, kind)
    ? [el("span", { class: "chip up" }, `+${back} Glaubwürdigkeit`), el("span", { class: "chip down" }, `${scapegoat(state)} muss gehen`)]
    : [el("span", { class: "chip" }, "Niemand im Büro, der gehen könnte")];
  if (kind === "gefallen") return crisisOpen(state, kind)
    ? [el("span", { class: "chip up" }, `+${back} Glaubwürdigkeit`), el("span", { class: "chip down" }, `Gefallen −1: ${state.favors[0]}`)]
    : [el("span", { class: "chip" }, "Niemand schuldet dir einen Gefallen")];
  const again = Math.round((state.crisis?.loss || 0) * c.again);
  return [
    el("span", { class: "chip up" }, `−${Math.abs(c.rival)} Rückhalt für die Konkurrenz`),
    el("span", { class: "chip risk" }, `${Math.round(crisisRisk(state) * 100)} % Risiko: −${again} Glaubwürdigkeit`)];
}

function effectChips(o) {
  const sign = (v) => `${v > 0 ? "+" : "−"}${number(Math.abs(v))}`;
  return [
    ...Object.entries(o.start || {}).map(([k, v]) => el("span", { class: `chip ${v > 0 ? "up" : "down"}` }, `${sign(v)} ${RESOURCE_NAMES[k]} zum Start`)),
    ...Object.entries(o.yield || {}).filter(([, v]) => v !== 1).map(([k, v]) => el("span", { class: `chip ${v > 1 ? "up" : "down"}` }, `${RESOURCE_NAMES[k]} wächst ${v > 1 ? "schneller" : "langsamer"}`)),
    ...Object.entries(o.learn || {}).filter(([, v]) => v !== 1).map(([k]) => el("span", { class: "chip up" }, `${TECHNIQUES.find((t) => t.key === k).name} billiger`)),
    o.risk && o.risk !== 1 ? el("span", { class: `chip ${o.risk > 1 ? "risk" : "up"}` }, o.risk > 1 ? "Skandale etwas häufiger" : "Skandale etwas seltener") : null,
    o.chance ? el("span", { class: "chip up" }, `Durchbruch +${Math.round(o.chance * 100)} ${Math.round(o.chance * 100) === 1 ? "Punkt" : "Punkte"}`) : null,
    o.drift && o.drift !== 1 ? el("span", { class: `chip ${o.drift < 1 ? "up" : "down"}` }, `Rivalen wachsen ${o.drift < 1 ? "langsamer" : "schneller"}`) : null,
    o.rival ? el("span", { class: "chip down" }, `Rivalen +${o.rival} Rückhalt`) : null,
    ...Object.entries(o.perRank || {}).map(([k, v]) => el("span", { class: `chip ${v > 0 ? "up" : "down"}` }, `${sign(v)} ${RESOURCE_NAMES[k]} je Rang`)),
  ].filter(Boolean);
}

function renderDecision() {
  const box = $("decision");
  if (protegeOpen(state)) {
    box.hidden = false;
    box.replaceChildren(
      el("p", { class: "muted small" }, "Staatssekretariat"),
      el("h2", {}, "Wen ziehst du hoch?"),
      el("p", {}, `Jetzt bist du es, an dem sich andere hochziehen wollen. Hilfe und Preis gelten bis zum Ende der Karriere; nach ${PROTEGE_ASK} Wochen will der Nachwuchs mehr.`),
      el("div", { class: "options" }, state.protegeOffer.map((key, index) => {
        const p = PROTEGES[key];
        const pick = () => { takeProtege(state, key); changed(); };
        if (!p) {
          return el("button", { class: "option", onclick: pick },
            el("b", {}, `${index + 1}. Keine Zeit für Nachwuchs`),
            el("span", { class: "small" }, "Keine Hilfe, keine Rechnung, keine Konkurrenz aus dem eigenen Büro."),
            el("span", { class: "effects" }, el("span", { class: "chip" }, "keine Folgen")));
        }
        return el("button", { class: "option", onclick: pick },
          el("b", {}, `${index + 1}. ${p.name}`),
          el("span", { class: "small" }, p.text),
          el("span", { class: "effects" }, ...effectChips(p.help), ...effectChips(p.price), el("span", { class: "chip up" }, `+${PROTEGE_POINTS} Vermächtnis, wenn gefördert bis zum Ende`)));
      })),
    );
    return;
  }
  if (mentorOpen(state)) {
    box.hidden = false;
    box.replaceChildren(
      el("p", { class: "muted small" }, "Stadtrat"),
      el("h2", {}, "Wer zieht dich hoch?"),
      el("p", {}, "Zwei bieten an, dich mitzunehmen. Hilfe und Preis gelten, bis du so hoch sitzt wie sie; dann dankst du oder servierst ab."),
      el("div", { class: "options" }, state.mentorOffer.map((key, index) => {
        const m = MENTORS[key];
        const pick = () => { takeMentor(state, key); changed(); };
        if (!m) {
          return el("button", { class: "option", onclick: pick },
            el("b", {}, `${index + 1}. Ich schaffe das allein`),
            el("span", { class: "small" }, "Keine Hilfe, keine Rechnung. Das Profil „unabhängig“ kommt gut an."),
            el("span", { class: "effects" }, el("span", { class: "chip up" }, `+${ALONE_GLAUB} ${RESOURCE_NAMES.glaub}`)));
        }
        return el("button", { class: "option", onclick: pick },
          el("b", {}, `${index + 1}. ${m.name} (sitzt im ${STAGES[m.seat].name})`),
          el("span", { class: "small" }, m.text),
          el("span", { class: "effects" }, ...effectChips(m.help), ...effectChips(m.price)));
      })),
    );
    return;
  }
  if (originOpen(state)) {
    box.hidden = false;
    const open = openOrigins(state.legacy);
    const locked = Object.entries(ORIGINS).filter(([key, o]) => !open.includes(key) && o.hint);
    box.replaceChildren(
      el("p", { class: "muted small" }, "Neue Karriere"),
      el("h2", {}, "Woher kommst du?"),
      el("p", {}, "Einmal am Anfang: Die Herkunft färbt die ganze Laufbahn."),
      el("div", { class: "options" }, state.originOffer.map((key, index) => {
        const o = ORIGINS[key];
        const chips = effectChips(o);
        return el("button", { class: "option", onclick: () => { takeOrigin(state, key); changed(); } },
          el("b", {}, `${index + 1}. ${o.label}`),
          el("span", { class: "small" }, o.text),
          el("span", { class: "effects" }, ...chips));
      })),
      locked.length ? el("p", { class: "muted small" }, `Noch verschlossen: ${locked.map(([, o]) => `${o.name} (${o.hint})`).join(", ")}.`) : "",
    );
    return;
  }
  const event = pendingEvent(state);
  box.hidden = !event;
  if (!event) return;
  box.replaceChildren(
    el("p", { class: "muted small" }, event.routine ? "Routine" : "Entscheidung"),
    el("h2", {}, fillMentor(state, event.title)),
    el("p", {}, fillMentor(state, event.text)),
    el("div", { class: "options" }, event.options.map((option, index) => {
      const effects = scaled(state, option.effects);
      const risk = option.risk
        ? el("span", { class: "chip risk" }, `${Math.round(riskChance(state, option) * 100)} % Risiko: ` +
            Object.entries(scaled(state, option.risk.effects)).map(([k, v]) => `${v > 0 ? "+" : "−"}${number(Math.abs(v))} ${RESOURCE_NAMES[k]}`).join(", "))
        : null;
      const wing = option.wing ? el("span", { class: "chip" }, `Flügel: ${WINGS[option.wing].name} – ${WINGS[option.wing].text}`) : null;
      const later = option.next ? el("span", { class: "chip risk" }, "Das hat ein Nachspiel") : null;
      const mentor = option.mentor === "danken"
        ? el("span", { class: "chip up" }, "bleibt Ehrenrat: ein Drittel der Hilfe, kein Preis")
        : option.mentor === "abservieren"
          ? [el("span", { class: "chip up" }, `+${number(nextCost({ ...state, step: 0 }))} Einfluss`), el("span", { class: "chip down" }, `wird deine Konkurrenz, +${DUMP_RIVAL} Rückhalt`)]
          : null;
      const protege = option.protege === "foerdern"
        ? el("span", { class: "chip up" }, `Hilfe und Preis bleiben, +${PROTEGE_POINTS} Vermächtnis am Ende`)
        : option.protege === "bremsen"
          ? el("span", { class: "chip" }, "Hilfe und Preis enden")
          : option.protege === "rivale"
            ? [el("span", { class: "chip down" }, `wird deine Konkurrenz, ${PROTEGE_RIVAL} Rückhalt`), el("span", { class: "chip up" }, "+1 Vermächtnis je weiterer Rang")]
            : null;
      const crisis = option.crisis ? crisisChips(option.crisis) : null;
      const favor = option.favor ? el("span", { class: "chip up" }, `Gefallen +1: ${option.favor}`) : null;
      const passed = state.stats.laws.includes(option.law);
      const ressort = option.ressort && RESSORTS[option.ressort]
        ? el("span", { class: "chip" }, `Ressort: ${RESSORTS[option.ressort].title} – ${RESSORTS[option.ressort].text}`)
        : option.ressort ? el("span", { class: "chip" }, "Ressort: ein anderes, das gerade frei ist") : null;
      const law = option.law && passesLaws(state) ? el("span", { class: "chip law" }, passed ? `Novelle: ${option.law}` : `Gesetz: ${option.law}`) : null;
      const button = el("button", { class: "option", onclick: () => { if (choose(state, index) !== null) changed(); } },
        el("b", {}, `${index + 1}. ${option.label}`),
        el("span", { class: "effects" }, chips(effects), favor, mentor, protege, crisis, risk, wing, ressort, later, law, Object.keys(effects).length || risk || wing || ressort || crisis || favor || protege ? null : el("span", { class: "chip" }, "keine Folgen")));
      button.disabled = !!option.crisis && !crisisOpen(state, option.crisis);
      return button;
    })),
  );
}

function renderBreakthrough() {
  const box = $("breakthrough");
  box.hidden = !state.ready || !!state.ended || !!state.pending;
  if (box.hidden) return;
  const stage = STAGES[state.stage];
  const cost = breakthroughCost(state);
  if (!planOpen(state, plan)) plan = "ohne";
  const button = el("button", {
    class: "primary",
    onclick: () => {
      const office = state.stage === OFFICE;
      const won = attemptBreakthrough(state, plan);
      wasReady = breakthroughOpen(state);
      plan = "ohne";
      status(won ? (office ? "Wiedergewählt." : "Durchbruch geschafft.") : won === false ? (office ? "Abgewählt." : "Durchbruch misslungen.") : "");
      changed();
    },
  }, `${stage.trial} wagen (${number(cost)} Einfluss)`);
  button.disabled = state.res.einfluss < cost;
  const plans = el("div", { class: "plans", role: "radiogroup", "aria-label": "Wahlkampf" }, PLANS.map((p) => {
    const price = planCost(state, p.key);
    const extra = [
      price !== null ? `${number(price)} Kasse` : null,
      p.key === "talkshow" ? `${Math.round(TALKSHOW_RISK.chance * 100)} % Risiko: −${Math.abs(TALKSHOW_RISK.glaub)} Glaubwürdigkeit` : null,
      p.key === "gefallen" ? (state.favors.length ? `Schuldner: ${state.favors[0]}` : "niemand schuldet dir etwas") : null,
    ].filter(Boolean).join(" · ");
    const choice = el("button", {
      class: `plan${p.key === plan ? " picked" : ""}`, role: "radio", "aria-checked": String(p.key === plan),
      onclick: () => { plan = p.key; render(); },
    }, el("b", {}, `${p.name}: ${Math.round(breakthroughChance(state, p.key) * 100)} %`),
      el("small", {}, p.text + (extra ? ` (${extra})` : "")));
    choice.disabled = !planOpen(state, p.key);
    return choice;
  }));
  box.replaceChildren(
    el("h2", {}, `Durchbruch: ${stage.trial}`),
    el("p", {}, `${state.stage === OFFICE ? `Wiederwahl für eine ${state.terms + 1}. Amtszeit. Verlierst du, ist die Karriere vorbei.` : `Weiter zu ${STAGES[state.stage + 1].name}.`} Die Chance ergibt sich aus Netzwerk, Medienpräsenz, Glaubwürdigkeit, Hinterzimmer und deinem Wahlkampf${state.partner && state.stage >= COALITION_STAGE ? `, dazu ${PARTNERS[state.partner].name} als Partner (+${Math.round(partnerBonus(state) * 100)} Punkte)` : ""}.`),
    el("p", { class: "chance" }, `${Math.round(breakthroughChance(state, plan) * 100)} %`),
    plans,
    el("p", { class: "muted small" }, `Misslingt es: −${failureLoss(state)} Glaubwürdigkeit, −25 % Netzwerk. Du kannst es sofort wieder versuchen oder erst Ressourcen sammeln.`),
    el("div", { class: "row" }, button),
  );
}

function renderEnding() {
  const box = $("ending");
  box.hidden = !state.ended;
  if (!state.ended) return;
  const cv = curriculum(state);
  // First what comes after politics; the next career waits until then.
  if (afterOpen(state)) {
    box.replaceChildren(
      el("h2", {}, ENDINGS[state.ended]),
      el("p", {}, `Erreicht: ${state.stage === OFFICE ? "Kanzleramt" : stepName(state)}. Und jetzt? Drei Angebote liegen auf dem Tisch.`),
      el("div", { class: "options", id: "after" }, state.afterOffer.map((key, index) => {
        const post = AFTER[key];
        return el("button", { class: "option", onclick: () => { takeAfter(state, key); changed(); } },
          el("b", {}, `${index + 1}. ${post.label}`),
          el("span", { class: "small" }, post.text),
          el("span", { class: "effects" },
            el("span", { class: "chip up" }, `+${post.points} Vermächtnis`),
            post.karenz ? el("span", { class: "chip risk" }, `Nächste Karriere: −${post.karenz} Glaubwürdigkeit`) : null));
      })),
    );
    return;
  }
  box.replaceChildren(
    el("h2", {}, ENDINGS[state.ended]),
    el("p", {}, `Erreicht: ${state.stage === OFFICE ? `Kanzleramt, ${state.terms} ${state.terms === 1 ? "Amtszeit" : "Amtszeiten"},` : stepName(state)} in ${state.week} Sitzungswochen. Vermächtnis: +${runPoints(state)} Punkte.`),
    el("h3", {}, "Lebenslauf"),
    el("ul", { class: "cv" }, cv.map((line) => el("li", {}, line))),
    el("div", { class: "row" },
      el("button", {
        class: "primary",
        onclick: () => { state = newRun(state, newSeed()); wasReady = false; setSpeed(0); changed(); },
      }, "Neue Karriere mit Vermächtnis"),
      el("button", { onclick: () => share(["Aufstieg der Macht – mein Lebenslauf", ...cv].join("\n")) }, "Lebenslauf teilen"),
      el("button", { onclick: () => shareImage(cv) }, "Als Bild teilen")),
  );
}

// The CV as a picture: the made-up career only, never the player's name.
function drawCv(cv) {
  const w = 1080, h = 1350;
  const canvas = document.createElement("canvas");
  canvas.width = w; canvas.height = h;
  const g = canvas.getContext("2d");
  g.fillStyle = "#f6efe0"; g.fillRect(0, 0, w, h);
  g.fillStyle = "#1b1b1b"; g.fillRect(0, 0, w, 150);
  g.fillStyle = "#e9b949"; g.font = "900 64px system-ui, sans-serif"; g.textAlign = "center";
  g.fillText("Aufstieg der Macht", w / 2, 98);
  // The ending as large as fits on one line.
  g.fillStyle = "#1b1b1b";
  let size = 52;
  do g.font = `800 ${size}px system-ui, sans-serif`; while (g.measureText(ENDINGS[state.ended] || "").width > w - 100 && --size > 24);
  g.fillText(ENDINGS[state.ended] || "", w / 2, 250);
  g.font = "32px system-ui, sans-serif";
  const years = Math.max(1, Math.round(state.week / 52));
  g.fillText(`${stepName(state)}, nach ${years} ${years === 1 ? "Jahr" : "Jahren"}`, w / 2, 305);
  // The CV lines, wrapped, on a card.
  g.fillStyle = "#fff"; g.strokeStyle = "#1b1b1b"; g.lineWidth = 5;
  g.beginPath(); g.roundRect(70, 360, w - 140, h - 520, 24); g.fill(); g.stroke();
  g.fillStyle = "#1b1b1b"; g.textAlign = "left"; g.font = "30px system-ui, sans-serif";
  let y = 420;
  // The ending stands above already; the achievements come instead.
  const lines = [...cv.filter((line) => !line.startsWith("Ende:")), `Erfolge: ${state.legacy.achievements.length} von ${ACHIEVEMENTS.length}`];
  for (const line of lines) {
    let row = "";
    for (const word of line.split(" ")) {
      if (row && g.measureText(`${row} ${word}`).width > w - 240) { g.fillText(row, 110, y); y += 38; row = `   ${word}`; }
      else row = row ? `${row} ${word}` : `• ${word}`;
    }
    g.fillText(row, 110, y); y += 48;
    if (y > h - 180) break;
  }
  g.textAlign = "center"; g.fillStyle = "#4a4a4a"; g.font = "22px system-ui, sans-serif";
  g.fillText("Satire. Erfundene Karriere, erfundene Parteien, erfundene Skandale.", w / 2, h - 90);
  g.font = "bold 24px system-ui, sans-serif";
  g.fillText(location.origin + location.pathname.replace(/[^/]*$/, ""), w / 2, h - 50);
  return canvas;
}

async function shareImage(cv) {
  const blob = await new Promise((done) => drawCv(cv).toBlob(done, "image/png"));
  const file = new File([blob], "aufstieg-der-macht.png", { type: "image/png" });
  try {
    if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file], text: "Aufstieg der Macht" }); return; }
  } catch (error) { if (error.name === "AbortError") return; }
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = file.name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 5000);
}

// Shares a text with the phone's menu, or copies it.
async function share(text) {
  try {
    if (navigator.share) { await navigator.share({ text }); return; }
  } catch (error) { if (error.name === "AbortError") return; }
  try { await navigator.clipboard.writeText(text); status("Lebenslauf kopiert."); } catch { status("Kopieren ging nicht."); }
}

// ---------- controls ----------

// Keyboard: space pauses and runs, 1–5 choose, N forwards, D dares.
document.addEventListener("keydown", (event) => {
  if (event.target.closest?.("input, select, textarea, summary") || event.metaKey || event.ctrlKey || event.altKey) return;
  const key = event.key.toLowerCase();
  if (key === " ") {
    event.preventDefault();
    setSpeed(speed ? 0 : 1);
  } else if (["1", "2", "3"].includes(key) && (originOpen(state) || mentorOpen(state) || protegeOpen(state))) {
    document.querySelectorAll("#decision .option")[Number(key) - 1]?.click();
  } else if (["1", "2", "3", "4", "5"].includes(key) && pendingEvent(state)) {
    const option = document.querySelectorAll("#decision .option")[Number(key) - 1];
    option?.click();
  } else if (["1", "2", "3"].includes(key) && afterOpen(state)) {
    document.querySelectorAll("#after .option")[Number(key) - 1]?.click();
  } else if (key === "n") {
    setSpeed("next");
    forward();
  } else if (key === "d") {
    document.querySelector("#breakthrough:not([hidden]) button.primary:not(:disabled)")?.click();
  }
});

// A tap on a resource explains it.
$("resources").addEventListener("click", (event) => {
  const dt = event.target.closest?.("dt");
  if (!dt) return;
  if (dt.textContent === "Gefallen") {
    $("resource-help").textContent = `Gefallen: Manche Entscheidungen bringen einen ein, einzulösen im Durchbruch (+${Math.round(FAVOR_BONUS * 100)} Punkte) oder im Krisenstab. ${state.favors.length ? `Dir schulden etwas: ${state.favors.join(", ")}.` : "Noch schuldet dir niemand etwas."}`;
    return;
  }
  const key = RESOURCES.find((k) => RESOURCE_NAMES[k] === dt.textContent);
  $("resource-help").textContent = key ? `${RESOURCE_NAMES[key]}: ${RESOURCE_HELP[key]}` : "";
});
$("resources").addEventListener("keydown", (event) => { if (event.key === "Enter") event.target.click(); });

for (const button of document.querySelectorAll("[data-speed]")) {
  button.onclick = () => {
    const value = button.dataset.speed === "next" ? "next" : Number(button.dataset.speed);
    setSpeed(value);
    if (value === "next") forward();
  };
}
$("line").replaceChildren(...Object.entries(LINES).map(([key, name]) => el("option", { value: key }, name)));
$("auto").onchange = () => { state.settings.auto = $("auto").checked; changed(); };
$("line").onchange = () => { state.settings.line = $("line").value; changed(); };
$("restart").onclick = () => {
  if (!confirm("Die laufende Karriere beenden und neu anfangen? Das Vermächtnis bleibt.")) return;
  state = newRun({ ...state, ended: state.ended }, newSeed());
  wasReady = false;
  setSpeed(0);
  changed();
};

$("save-target").value = setting("target") || "local";
$("save-target").onchange = () => {
  const target = $("save-target").value;
  setting("target", target);
  const box = { folder: "box-folder", github: "box-github", drive: "box-drive" }[target];
  if (box) $(box).open = true;
  if (target !== "local") saveTo(target);
};

async function renderFolder() {
  if (!folderSupported()) {
    $("folder-info").textContent = "Dieser Browser kann keinen Ordner verbinden (geht in Chrome und Edge). Nimm die Datei zum Herunterladen und Laden.";
    for (const id of ["folder-choose", "folder-save", "folder-load"]) $(id).hidden = true;
    $("save-target").querySelector('[value="folder"]').disabled = true;
    return;
  }
  const name = await folderName();
  $("folder-info").textContent = name ? `Verbunden: Ordner „${name}“, Datei aufstieg-spielstand.json.` : "Noch kein Ordner gewählt.";
}
$("folder-choose").onclick = async () => {
  try { await chooseFolder(); await renderFolder(); await saveTo("folder"); } catch (error) { if (error.name !== "AbortError") status(error.message); }
};
$("folder-save").onclick = () => saveTo("folder");
$("folder-load").onclick = () => loadFrom("folder");
$("file-download").onclick = () => downloadSave(toSave(state));
$("file-upload").onclick = async () => {
  try { take(await uploadSave(), "aus der Datei"); } catch (error) { status(error.message); }
};

$("github-token").value = githubToken() ? "••••••••" : "";
$("github-connect").onclick = () => {
  const value = $("github-token").value.trim();
  if (!value || value.startsWith("•")) return status("Bitte ein Token eintragen.");
  githubToken(value);
  $("github-token").value = "••••••••";
  status("Token gemerkt (nur in diesem Browser).");
};
$("github-save").onclick = () => saveTo("github");
$("github-load").onclick = () => loadFrom("github");
$("github-forget").onclick = () => { forgetGithub(); $("github-token").value = ""; status("Token vergessen."); };

function renderDrive() {
  const ready = driveConfigured();
  $("drive-info").textContent = !ready
    ? "Google Drive ist in dieser Fassung nicht eingerichtet: Es fehlt die Client-ID in config.js (siehe README)."
    : driveConnected() ? "Verbunden. Gesichert wird im Ordner „Aufstieg der Macht“; das Spiel sieht nur seine eigenen Dateien."
    : "Gesichert wird im Ordner „Aufstieg der Macht“ in deinem Drive. Das Spiel sieht nur Dateien, die es selbst anlegt.";
  for (const id of ["drive-connect", "drive-save", "drive-load", "drive-forget"]) $(id).disabled = !ready;
  $("save-target").querySelector('[value="drive"]').disabled = !ready;
}
$("drive-connect").onclick = async () => {
  try { await connectDrive(); status("Mit Google Drive verbunden."); } catch (error) { status(error.message); }
  renderDrive();
};
$("drive-save").onclick = () => saveTo("drive");
$("drive-load").onclick = () => loadFrom("drive");
$("drive-forget").onclick = () => { forgetDrive(); renderDrive(); status("Von Google Drive getrennt."); };

$("version").textContent = `Fassung ${VERSION}`;
setSpeed(0);
renderFolder();
renderDrive();
render();

if ("serviceWorker" in navigator && location.protocol === "https:") {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
