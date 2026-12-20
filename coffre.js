// Mes fichiers : coffre local de TGVM Studio. Tout reste sur CET appareil (IndexedDB), rien n'est envoyé sur Internet.
// Mot de passe facultatif : les fichiers sont alors chiffrés (AES-GCM 256, clé tirée du mot de passe par PBKDF2).
const DB = (() => { let p; return () => p || (p = new Promise((ok, ko) => { const r = indexedDB.open('tgvm-coffre', 1);
  r.onupgradeneeded = () => { const d = r.result; d.createObjectStore('files', { keyPath: 'id' }); d.createObjectStore('meta'); d.createObjectStore('auto', { keyPath: 'id' }); };
  r.onsuccess = () => ok(r.result); r.onerror = () => ko(r.error); })); })();
const tx = async (st, mode, fn) => { const d = await DB(); return new Promise((ok, ko) => { const t = d.transaction(st, mode); const s = t.objectStore(st); const r = fn(s); t.oncomplete = () => ok(r && r.result); t.onerror = () => ko(t.error); }); };
const all = st => tx(st, 'readonly', s => s.getAll());
const put = (st, v, k) => tx(st, 'readwrite', s => k === undefined ? s.put(v) : s.put(v, k));
const del = (st, k) => tx(st, 'readwrite', s => s.delete(k));
const getm = k => tx('meta', 'readonly', s => s.get(k));
const enc = new TextEncoder(), dec = new TextDecoder();
async function deriveKey(pw, salt) { const b = await crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveKey']); return crypto.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: 250000, hash: 'SHA-256' }, b, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']); }
async function seal(key, buf) { const iv = crypto.getRandomValues(new Uint8Array(12)); return { iv, ct: new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, buf)) }; }
async function open_(key, o) { return new Uint8Array(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: o.iv }, key, o.ct)); }
// --- sauvegarde de la partie (jeu + Forge) : copie de tout le stockage de l'appli
function snapshot() { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (!/^forge\.draft\./.test(k)) o[k] = localStorage.getItem(k); } return o; }
function restoreSnap(o) { for (const k of Object.keys(o)) localStorage.setItem(k, o[k]); }
function saveInfo() { try { const s = JSON.parse(localStorage.getItem('tgvm_save_v1') || 'null'); return s && s.t ? s.t : 0; } catch (e) { return 0; } }
async function autoSnap() {   // une copie automatique par jour de la partie et des projets Forge (les 7 dernières)
  const s = snapshot(); if (!Object.keys(s).length) return;
  const day = new Date().toISOString().slice(0, 10); await put('auto', { id: day, t: Date.now(), data: JSON.stringify(s) });
  const a = (await all('auto')).sort((x, y) => y.t - x.t); for (const x of a.slice(7)) await del('auto', x.id);
}
async function protect() { try { if (navigator.storage && navigator.storage.persist) return (await navigator.storage.persisted()) || (await navigator.storage.persist()); } catch (e) { } return false; }
window.TGVMCoffre = { DB, all, put, del, getm, deriveKey, seal, open_, snapshot, restoreSnap, saveInfo, autoSnap, protect, enc, dec };
