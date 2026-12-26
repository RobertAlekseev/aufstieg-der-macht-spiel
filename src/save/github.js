// The save as a secret Gist in your own GitHub account. You make a
// fine-grained token with the single permission "Gists: read and write"
// and enter it in the game; it stays in this browser and goes only to
// api.github.com.

import { FILE_NAME, parseSave } from "./format.js";
import { setting } from "./local.js";

const API = "https://api.github.com";
const DESCRIPTION = "Aufstieg der Macht – Spielstand";

export const githubToken = (value) => setting("github-token", value);
const gistId = (value) => setting("github-gist", value);

async function call(path, options = {}) {
  const token = githubToken();
  if (!token) throw new Error("Kein GitHub-Token eingetragen");
  const response = await fetch(`${API}${path}`, {
    ...options,
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "X-GitHub-Api-Version": "2022-11-28",
      ...(options.body ? { "Content-Type": "application/json" } : {}),
    },
  });
  if (response.status === 401) throw new Error("GitHub lehnt das Token ab");
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`GitHub antwortet ${response.status}`);
  return response.json();
}

// The Gist with the save: the remembered one, else found by its title.
async function findGist() {
  const id = gistId();
  if (id) {
    const gist = await call(`/gists/${id}`);
    if (gist) return gist;
    gistId(null);
  }
  for (let page = 1; page <= 5; page++) {
    const list = await call(`/gists?per_page=100&page=${page}`);
    if (!list || !list.length) break;
    const found = list.find((g) => g.description === DESCRIPTION && g.files[FILE_NAME]);
    if (found) {
      gistId(found.id);
      return call(`/gists/${found.id}`);
    }
  }
  return null;
}

export async function writeGithub(save) {
  const files = { [FILE_NAME]: { content: JSON.stringify(save, null, 2) } };
  const gist = await findGist();
  if (gist) {
    await call(`/gists/${gist.id}`, { method: "PATCH", body: JSON.stringify({ files }) });
  } else {
    const made = await call("/gists", { method: "POST", body: JSON.stringify({ description: DESCRIPTION, public: false, files }) });
    gistId(made.id);
  }
}

export async function readGithub() {
  const gist = await findGist();
  const file = gist && gist.files[FILE_NAME];
  if (!file) return null;
  const text = file.truncated ? await (await fetch(file.raw_url)).text() : file.content;
  return parseSave(text);
}

export function forgetGithub() {
  githubToken(null);
  gistId(null);
}
