// The save file: the game state with a marker, a version and the time it
// was written. The same JSON goes to every place a save can live.

import { SAVE_VERSION, validate } from "../core/game.js";

export const APP = "aufstieg-der-macht";
export const FILE_NAME = "aufstieg-spielstand.json";

export function toSave(state, savedAt = new Date().toISOString()) {
  return { app: APP, version: SAVE_VERSION, savedAt, state: structuredClone(state) };
}

export function fromSave(save) {
  if (!save || save.app !== APP) throw new Error("Spielstand ungültig: kein Spielstand von Aufstieg der Macht");
  return validate(structuredClone(save.state));
}

export function parseSave(text) {
  let save;
  try { save = JSON.parse(text); } catch { throw new Error("Spielstand ungültig: kein JSON"); }
  fromSave(save);
  return save;
}

// Of two saves the one written later; either may be missing.
export function newer(a, b) {
  if (!a) return b || null;
  if (!b) return a;
  return Date.parse(b.savedAt) > Date.parse(a.savedAt) ? b : a;
}
