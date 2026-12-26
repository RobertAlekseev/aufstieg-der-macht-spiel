// The cache in this browser: always written, so nothing is lost when the
// chosen place is out of reach.

const KEY = "aufstieg-spielstand";

export function readLocal() {
  try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch { return null; }
}

export function writeLocal(save) {
  try { localStorage.setItem(KEY, JSON.stringify(save)); return true; } catch { return false; }
}

export function clearLocal() {
  localStorage.removeItem(KEY);
}

// Small settings of the save places (never the game itself).
export function setting(key, value) {
  const name = `aufstieg-${key}`;
  if (value === undefined) return localStorage.getItem(name);
  if (value === null) localStorage.removeItem(name);
  else localStorage.setItem(name, value);
  return value;
}
