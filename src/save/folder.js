// A folder on this computer (File System Access API, Chrome and Edge). The
// folder handle is kept in IndexedDB; the browser asks again for access
// after a restart. Elsewhere: download and upload of the save file.

import { FILE_NAME, parseSave } from "./format.js";

export const folderSupported = () => typeof window !== "undefined" && "showDirectoryPicker" in window;

function db() {
  return new Promise((done, fail) => {
    const open = indexedDB.open("aufstieg", 1);
    open.onupgradeneeded = () => open.result.createObjectStore("handles");
    open.onsuccess = () => done(open.result);
    open.onerror = () => fail(open.error);
  });
}

async function keep(handle) {
  const base = await db();
  await new Promise((done, fail) => {
    const tx = base.transaction("handles", "readwrite");
    if (handle) tx.objectStore("handles").put(handle, "folder");
    else tx.objectStore("handles").delete("folder");
    tx.oncomplete = done;
    tx.onerror = () => fail(tx.error);
  });
}

async function kept() {
  const base = await db();
  return new Promise((done) => {
    const get = base.transaction("handles").objectStore("handles").get("folder");
    get.onsuccess = () => done(get.result || null);
    get.onerror = () => done(null);
  });
}

export async function folderName() {
  const handle = await kept().catch(() => null);
  return handle ? handle.name : null;
}

export async function chooseFolder() {
  const handle = await window.showDirectoryPicker({ id: "aufstieg", mode: "readwrite" });
  await keep(handle);
  return handle.name;
}

export async function forgetFolder() {
  await keep(null);
}

async function access(handle) {
  const mode = { mode: "readwrite" };
  if ((await handle.queryPermission(mode)) === "granted") return true;
  return (await handle.requestPermission(mode)) === "granted";
}

export async function writeFolder(save) {
  const handle = await kept();
  if (!handle) throw new Error("Noch kein Ordner gewählt");
  if (!(await access(handle))) throw new Error("Kein Zugriff auf den Ordner");
  const file = await handle.getFileHandle(FILE_NAME, { create: true });
  const writer = await file.createWritable();
  await writer.write(JSON.stringify(save, null, 2));
  await writer.close();
}

export async function readFolder() {
  const handle = await kept();
  if (!handle) throw new Error("Noch kein Ordner gewählt");
  if (!(await access(handle))) throw new Error("Kein Zugriff auf den Ordner");
  try {
    const file = await (await handle.getFileHandle(FILE_NAME)).getFile();
    return parseSave(await file.text());
  } catch (error) {
    if (error.name === "NotFoundError") return null;
    throw error;
  }
}

export function downloadSave(save) {
  const blob = new Blob([JSON.stringify(save, null, 2)], { type: "application/json" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = FILE_NAME;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 5000);
}

export function uploadSave() {
  return new Promise((done, fail) => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "application/json,.json";
    input.onchange = async () => {
      try { done(parseSave(await input.files[0].text())); } catch (error) { fail(error); }
    };
    input.click();
  });
}
