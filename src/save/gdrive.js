// The save in your own Google Drive, in a folder "Aufstieg der Macht".
// Google Identity Services gives a short-lived token with the permission
// `drive.file`: the game sees only the files it made itself. Needs an OAuth
// client ID for this site in `config.js` (see README).

import { GOOGLE_CLIENT_ID } from "../../config.js";
import { FILE_NAME, parseSave } from "./format.js";
import { setting } from "./local.js";

const SCOPE = "https://www.googleapis.com/auth/drive.file";
const FOLDER = "Aufstieg der Macht";
const API = "https://www.googleapis.com/drive/v3";
const UPLOAD = "https://www.googleapis.com/upload/drive/v3";

export const driveConfigured = () => !!GOOGLE_CLIENT_ID;
export const driveConnected = (value) => setting("drive-on", value);
const fileId = (value) => setting("drive-file", value);

let token = null;
let tokenUntil = 0;

function loadLibrary() {
  if (window.google?.accounts?.oauth2) return Promise.resolve();
  return new Promise((done, fail) => {
    const script = document.createElement("script");
    script.src = "https://accounts.google.com/gsi/client";
    script.onload = done;
    script.onerror = () => fail(new Error("Google-Anmeldung nicht erreichbar"));
    document.head.append(script);
  });
}

// A token, asked for with a Google window when none is fresh.
async function access() {
  if (token && Date.now() < tokenUntil) return token;
  if (!driveConfigured()) throw new Error("Für Google Drive fehlt die Client-ID in config.js");
  await loadLibrary();
  return new Promise((done, fail) => {
    const client = window.google.accounts.oauth2.initTokenClient({
      client_id: GOOGLE_CLIENT_ID,
      scope: SCOPE,
      callback: (answer) => {
        if (answer.error) return fail(new Error(`Google: ${answer.error}`));
        token = answer.access_token;
        tokenUntil = Date.now() + (Number(answer.expires_in) - 60) * 1000;
        done(token);
      },
      error_callback: (error) => fail(new Error(`Google: ${error.type || "abgebrochen"}`)),
    });
    client.requestAccessToken({ prompt: "" });
  });
}

async function call(url, options = {}) {
  const response = await fetch(url, { ...options, headers: { Authorization: `Bearer ${await access()}`, ...(options.headers || {}) } });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`Google Drive antwortet ${response.status}`);
  return response;
}

async function find(query) {
  const url = `${API}/files?q=${encodeURIComponent(`${query} and trashed=false`)}&fields=files(id,name)&spaces=drive`;
  const answer = await (await call(url)).json();
  return answer.files[0] || null;
}

async function folderId() {
  const found = await find(`name='${FOLDER}' and mimeType='application/vnd.google-apps.folder'`);
  if (found) return found.id;
  const made = await call(`${API}/files?fields=id`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: FOLDER, mimeType: "application/vnd.google-apps.folder" }),
  });
  return (await made.json()).id;
}

async function saveFile() {
  const id = fileId();
  if (id && (await call(`${API}/files/${id}?fields=id,trashed`).then((r) => r && r.json()))?.trashed === false) return id;
  const parent = await folderId();
  const found = await find(`name='${FILE_NAME}' and '${parent}' in parents`);
  if (found) { fileId(found.id); return found.id; }
  return null;
}

export async function connectDrive() {
  await access();
  driveConnected("1");
}

export function forgetDrive() {
  if (window.google?.accounts?.oauth2 && token) window.google.accounts.oauth2.revoke(token);
  token = null;
  driveConnected(null);
  fileId(null);
}

export async function writeDrive(save) {
  const body = JSON.stringify(save, null, 2);
  const id = await saveFile();
  if (id) {
    await call(`${UPLOAD}/files/${id}?uploadType=media`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body });
    return;
  }
  const parent = await folderId();
  const boundary = "aufstieg" + Math.random().toString(16).slice(2);
  const meta = JSON.stringify({ name: FILE_NAME, parents: [parent], mimeType: "application/json" });
  const multipart = `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${meta}\r\n--${boundary}\r\nContent-Type: application/json\r\n\r\n${body}\r\n--${boundary}--`;
  const made = await call(`${UPLOAD}/files?uploadType=multipart&fields=id`, {
    method: "POST",
    headers: { "Content-Type": `multipart/related; boundary=${boundary}` },
    body: multipart,
  });
  fileId((await made.json()).id);
}

export async function readDrive() {
  const id = await saveFile();
  if (!id) return null;
  const response = await call(`${API}/files/${id}?alt=media`);
  return response ? parseSave(await response.text()) : null;
}
