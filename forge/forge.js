{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const IS_EXT = !!(window.chrome && chrome.runtime && chrome.runtime.id);
const LOCAL = !!window.FORGE_LOCAL;   // Forge Libre : modèle libre sur l'ordinateur, sans Claude
const INSTANT = [['tgv', /\b(tgv|trains?|métro|rails?)\b/i, 'TGV Express'], ['snake', /\b(snake|serpent)\b/i, 'Snake'], ['pong', /\bpong\b/i, 'Pong'],
  ['casse', /(casse.?briques?|breakout|arkanoid)/i, 'Casse-briques'], ['course', /(jeu de course|course de|voitures?|racing|grand prix|formule 1|\bf1\b)/i, 'Grand Prix'], ['foot', /\b(foot|football|soccer)\b/i, 'Foot Express'],
  ['defense', /(d[ée]fense|tower|d[ée]fendre)/i, 'Défense du Fort'], ['puzzle', /(puzzle|gemmes?|bijoux|bonbons?|match.?3|casse.?t[êe]te)/i, 'Gemmes'],
  ['monde', /(grande? (jeu de )?plate.?formes?|plate.?formes? (avec|à) (plusieurs|des) (niveaux|mondes)|niveaux|mondes|aventure)/i, 'Les Trois Mondes'], ['plateforme', /(plate.?formes?|platformer|mario)/i, 'Plateforme'], ['tir', /(tir spatial|shoot.?em|space invaders?|vaisseau|shmup)/i, 'Tir spatial']];
const LOCAL_M = {
  petit: { id: 'Qwen2.5-Coder-1.5B-Instruct-q4f16_1-MLC', n: 'Qwen2.5-Coder 1,5 B', go: '1 Go', txt: 'Petit : rapide, 4 Go de RAM suffisent, pour les petits jeux' },
  moyen: { id: 'Qwen2.5-Coder-3B-Instruct-q4f16_1-MLC', n: 'Qwen2.5-Coder 3 B', go: '2 Go', txt: 'Moyen : meilleur code, demande environ 8 Go de RAM' },
  fort: { id: 'Qwen2.5-Coder-7B-Instruct-q4f16_1-MLC', n: 'Qwen2.5-Coder 7 B', go: '4,5 Go', txt: 'Fort : le plus capable, demande 16 Go de RAM et une bonne puce graphique' } };
// Moteur processeur (sans puce graphique) : mêmes modèles Qwen2.5-Coder au format GGUF, lancés par llama.cpp en WebAssembly
const CPU_M = { petit: { repo: 'Qwen/Qwen2.5-Coder-0.5B-Instruct-GGUF', n: 'Qwen2.5-Coder 0,5 B (processeur)', txt: 'Petit sur processeur : 0,4 Go, le plus rapide sans puce graphique' },
  moyen: { repo: 'Qwen/Qwen2.5-Coder-1.5B-Instruct-GGUF', n: 'Qwen2.5-Coder 1,5 B (processeur)', txt: 'Moyen sur processeur : 1 Go, meilleur code, plus lent' },
  fort: { repo: 'Qwen/Qwen2.5-Coder-3B-Instruct-GGUF', n: 'Qwen2.5-Coder 3 B (processeur)', txt: 'Fort sur processeur : 2 Go, 8 Go de RAM, lent' } };
let gpuOk = null;
const WL_BASE = window.FORGE_WLLAMA || 'lib/wllama/';
const PDF_LIB = (IS_EXT || window.studio) ? ['lib/pdf.min.js', 'lib/pdf.worker.min.js'] : ['https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js', 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js'];
const store = { get(k, d) { try { const v = localStorage.getItem('forge.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('forge.' + k, JSON.stringify(v)); } catch (e) { } } };

// --- consignes envoyées à chaque appel (le modèle ne garde rien entre les appels)
const RULES = `Tu es Forge, un assistant de programmation de très haut niveau. Tu réponds dans la langue de l'utilisateur (français par défaut), de façon directe et claire.
Ce que tu fais : répondre aux questions et écrire du code (jeux, outils, scripts, dans n'importe quel langage), et travailler sur les fichiers que l'utilisateur te joint (code à corriger ou modifier, documents à résumer ou exploiter, données à analyser, images à reproduire ou utiliser comme modèle).
L'utilisateur décrit souvent son idée en vrac, parfois dictée à la voix (fautes, mots mal reconnus) : comprends ce qu'il veut vraiment, complète les détails manquants avec les choix qu'un bon développeur ferait, et va jusqu'au bout. Ne pose une question que si la demande est vraiment impossible à interpréter ; sinon, fais-le directement.
Commence ta réponse TOUT DE SUITE par une phrase courte, puis, pour un gros projet, 3 à 6 puces « Ce que je vais faire », puis le code complet.
Pour un jeu ou une page à lancer, écris UN SEUL fichier HTML complet et autonome dans un bloc \`\`\`html :
- tout le CSS et le JavaScript dans le fichier, aucune ressource externe, aucun appel réseau, aucune image à télécharger (dessine avec canvas, SVG ou CSS ; sons avec WebAudio) ;
- le jeu démarre tout seul et remplit la fenêtre, avec un écran titre, un score, une fin de partie et un bouton pour rejouer ;
- commandes clavier ET tactiles ; affiche les commandes à l'écran ;
- code soigné, sans erreur : déclare tout avant usage, boucle avec requestAnimationFrame et un pas de temps borné, pas d'alert/confirm/prompt ;
- vise un rendu beau et une vraie profondeur de jeu (niveaux, difficulté progressive, effets, particules) quand c'est un jeu.
Quand on te demande une modification d'un fichier déjà écrit ou joint, renvoie le fichier COMPLET mis à jour dans un seul bloc, pas un extrait.
Après le code : les commandes et les points importants en quelques lignes. Pas de longs discours.`;

// --- projets sauvegardés (plusieurs conversations)
let convs = store.get('convs', null), curId = store.get('cur', '');
if (!convs) { const old = store.get('turns', []); convs = []; if (old.length) convs.push({ id: 'p' + Date.now(), title: titleOf(old), t: Date.now(), turns: old, lastHtml: store.get('lastHtml', '') }); }
function titleOf(ts) { const u = ts.find(t => t.role === 'user'); const s = u ? (u.shown || u.content).replace(/\s+/g, ' ').trim() : 'Nouveau projet'; return s.length > 60 ? s.slice(0, 57) + '…' : s; }
let conv = convs.find(c => c.id === curId);
if (!conv) { conv = { id: 'p' + Date.now(), title: 'Nouveau projet', t: Date.now(), turns: [], lastHtml: '' }; convs.unshift(conv); }
let turns = conv.turns;
let busy = false, ctl = null, sample = null, mode = 'wait', lastHtml = conv.lastHtml || '', imgOk = false, downloads = null;
function saveAll() {
  conv.turns = turns; conv.lastHtml = lastHtml; conv.t = Date.now(); if (turns.length) conv.title = titleOf(turns);
  if (!convs.includes(conv)) convs.unshift(conv);   // un nouveau projet n'était jamais ajouté à la liste : il n'était pas sauvegardé
  for (const jb of jobs.values()) if (!convs.includes(jb.c)) convs.unshift(jb.c);
  convs = convs.filter(c => c.turns.length || c === conv); convs.sort((a, b) => b.t - a.t);
  store.set('cur', conv.id);
  for (;;) { try { localStorage.setItem('forge.convs', JSON.stringify(convs)); break; } catch (e) { if (typeof toast === 'function') toast('⚠️ Mémoire de Forge pleine : le plus ancien projet a été retiré. Pense à « Exporter » dans Projets.'); if (convs.length > 1) convs.pop(); else break; } }   // si le stockage est plein, on retire le plus ancien
}
let speed = store.get(LOCAL ? 'lspeed' : 'speed', LOCAL ? 'petit' : 'default'); if (!API_MODEL_OK(speed)) speed = LOCAL ? 'petit' : 'default';
function API_MODEL_OK(s) { return LOCAL ? !!LOCAL_M[s] : ['quick', 'default', 'complex', 'fable'].includes(s); }
const SPEED_TXT = { quick: 'Haiku : le plus rapide, pour les petites choses', default: 'Sonnet : rapide et fort, bon pour la plupart des jeux', complex: 'Opus : très puissant, réfléchit plus longtemps, pour les gros projets', fable: 'Fable : le modèle le plus fort de Claude, pour les projets les plus durs (plus lent, utilise plus ta limite)' };
const MODEL_N = { 'claude-haiku-5-5': 'Haiku 5.5', 'claude-sonnet-5-5': 'Sonnet 5.5', 'claude-opus-5-5': 'Opus 5.5', 'claude-fable-5-2': 'Fable 5.2' };
const API_MODEL = { quick: 'claude-haiku-5-5', default: 'claude-sonnet-5-5', complex: 'claude-opus-5-5', fable: 'claude-fable-5-2' };
const TIER = s => s === 'fable' ? 'complex' : s;

if (LOCAL) $('speed').innerHTML = Object.keys(LOCAL_M).map(k => `<button data-s="${k}">${k[0].toUpperCase() + k.slice(1)}</button>`).join('');
function setSpeed(s) { speed = s; store.set(LOCAL ? 'lspeed' : 'speed', s); document.querySelectorAll('#speed button').forEach(b => b.classList.toggle('on', b.dataset.s === s)); $('speedTxt').textContent = LOCAL ? ((store.get('eng', 'auto') === 'cpu' || gpuOk === false) && store.get('eng', 'auto') !== 'gpu' ? CPU_M[s].txt : LOCAL_M[s].txt) : SPEED_TXT[s]; }
$('speed').onclick = e => { const b = e.target.closest('button'); if (b) setSpeed(b.dataset.s); };
setSpeed(speed);

const IDEAS = ["Un Pong à deux joueurs au clavier", "Un Tetris complet avec niveaux, score et pièce suivante", "Un Snake avec un score et une vitesse qui augmente", "Un casse-briques avec bonus, particules et 10 niveaux", "Explique-moi la différence entre let, const et var en JavaScript"];
$('ideas').innerHTML = '<p class="instT">⚡ Jeux prêts en 1 seconde</p><div class="instR">' + INSTANT.map(x => `<button class="idea inst" data-q="Fais-moi un jeu ${esc(x[2])}">${esc(x[2])}</button>`).join('') + '</div><p class="instT">Ou demande à l’IA</p>' + IDEAS.map((t, i) => `<button class="idea" data-i="${i}">${esc(t)}</button>`).join('');
$('ideas').onclick = e => { const b = e.target.closest('.idea'); if (b) { $('inp').value = b.dataset.q || IDEAS[b.dataset.i]; send(); } };

// ================================================================ fichiers joints
let pending = [];   // {name, kind:'text'|'image', text?, blob?, note?}
const TEXT_EXT = /\.(txt|md|markdown|csv|tsv|json|js|mjs|ts|tsx|jsx|html?|css|scss|py|c|h|cpp|hpp|cc|java|kt|cs|go|rs|rb|php|lua|sh|bat|ps1|sql|xml|yml|yaml|ini|toml|cfg|log|svg|vue|svelte|dart|swift|r|m|tex|srt|gd|glsl|frag|vert)$/i;
const MAXC = 80000;
function cut(t) { return t.length > MAXC ? t.slice(0, MAXC) + '\n[… fichier tronqué : ' + Math.round(t.length / 1000) + ' k caractères au total]' : t; }
let pdfLoading = null;
function loadScript(src) { return new Promise((ok, ko) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = ko; document.head.appendChild(s); }); }
async function pdfText(file) {
  if (!pdfLoading) pdfLoading = (async () => { await loadScript(PDF_LIB[0]); await loadScript(PDF_LIB[1]); })();
  await pdfLoading;
  const lib = window.pdfjsLib; if (!lib) throw new Error('lecteur PDF indisponible');
  const doc = await lib.getDocument({ data: new Uint8Array(await file.arrayBuffer()), isEvalSupported: false }).promise;
  let out = ''; const n = Math.min(doc.numPages, 80);
  for (let i = 1; i <= n && out.length < MAXC; i++) { const pg = await doc.getPage(i); const tc = await pg.getTextContent(); out += '\n--- page ' + i + ' ---\n' + tc.items.map(it => it.str + (it.hasEOL ? '\n' : ' ')).join(''); }
  if (doc.numPages > n) out += '\n[… ' + (doc.numPages - n) + ' pages non lues]';
  return out;
}
// lecteur ZIP minimal (Word, PowerPoint, Excel sont des ZIP de fichiers XML)
async function unzip(buf, want) {
  const dv = new DataView(buf), u8 = new Uint8Array(buf); let e = buf.byteLength - 22;
  while (e >= 0 && dv.getUint32(e, true) !== 0x06054b50) e--; if (e < 0) throw new Error('fichier ZIP invalide');
  let p = dv.getUint32(e + 16, true); const n = dv.getUint16(e + 10, true), out = {}; const dec = new TextDecoder();
  for (let i = 0; i < n; i++) {
    const meth = dv.getUint16(p + 10, true), csz = dv.getUint32(p + 20, true), nl = dv.getUint16(p + 28, true), xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true), off = dv.getUint32(p + 42, true);
    const name = dec.decode(u8.subarray(p + 46, p + 46 + nl)); p += 46 + nl + xl + cl;
    if (!want(name)) continue;
    const lnl = dv.getUint16(off + 26, true), lxl = dv.getUint16(off + 28, true), data = u8.subarray(off + 30 + lnl + lxl, off + 30 + lnl + lxl + csz);
    if (meth === 0) out[name] = dec.decode(data);
    else if (meth === 8) out[name] = await new Response(new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text();
  }
  return out;
}
const xmlText = x => x.replace(/<\/w:p>|<\/a:p>|<\/row>/g, '\n').replace(/<w:tab\/>|<\/c>/g, '\t').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&').replace(/\n{3,}/g, '\n\n');
async function officeText(file) {
  const buf = await file.arrayBuffer(), nm = file.name.toLowerCase();
  if (nm.endsWith('.docx')) { const f = await unzip(buf, n => n === 'word/document.xml'); return xmlText(f['word/document.xml'] || ''); }
  if (nm.endsWith('.pptx')) { const f = await unzip(buf, n => /^ppt\/slides\/slide\d+\.xml$/.test(n)); return Object.keys(f).sort((a, b) => parseInt(a.match(/\d+/)) - parseInt(b.match(/\d+/))).map((k, i) => '--- diapo ' + (i + 1) + ' ---\n' + xmlText(f[k])).join('\n'); }
  const f = await unzip(buf, n => n === 'xl/sharedStrings.xml' || /^xl\/worksheets\/sheet\d+\.xml$/.test(n));
  const ss = [...(f['xl/sharedStrings.xml'] || '').matchAll(/<si>([\s\S]*?)<\/si>/g)].map(m => xmlText(m[1]).trim());
  return Object.keys(f).filter(k => k.includes('worksheets')).sort().map(k => '--- feuille ' + k.match(/sheet(\d+)/)[1] + ' ---\n' + [...f[k].matchAll(/<row[^>]*>([\s\S]*?)<\/row>/g)].map(r => [...r[1].matchAll(/<c([^>]*)>([\s\S]*?)<\/c>/g)].map(c => { const v = (c[2].match(/<v>([\s\S]*?)<\/v>/) || c[2].match(/<t[^>]*>([\s\S]*?)<\/t>/) || [, ''])[1]; return /t="s"/.test(c[1]) ? (ss[+v] || '') : xmlText(v); }).join('\t')).join('\n')).join('\n');
}
async function readFile(file) {
  const nm = file.name, low = nm.toLowerCase();
  if (file.type.startsWith('image/') && !low.endsWith('.svg')) return { name: nm, kind: 'image', blob: file };
  if (file.size > 30e6) throw new Error('fichier trop gros (30 Mo maximum)');
  if (low.endsWith('.pdf')) return { name: nm, kind: 'text', text: cut(await pdfText(file)) };
  if (/\.(docx|pptx|xlsx)$/.test(low)) return { name: nm, kind: 'text', text: cut(await officeText(file)) };
  const t = await file.text();
  if (!TEXT_EXT.test(low) && (t.slice(0, 4000).match(/\u0000|\uFFFD/g) || []).length > 20) throw new Error('format non lisible (essaie un PDF, un fichier texte, Word ou une image)');
  return { name: nm, kind: 'text', text: cut(t) };
}
async function addFiles(list) {
  for (const f of list) {
    const ph = { name: f.name, kind: 'wait' }; pending.push(ph); drawAtts();
    try { Object.assign(ph, await readFile(f)); if (ph.kind === 'image' && !imgOk) { ph.kind = 'err'; ph.note = 'images non disponibles ici'; } }
    catch (e) { ph.kind = 'err'; ph.note = (e && e.message) || 'illisible'; }
    drawAtts();
  }
}
function drawAtts() {
  $('atts').innerHTML = pending.map((a, i) => `<div class="att-c"><span>${esc(a.name)}</span><i>${a.kind === 'wait' ? 'lecture…' : a.kind === 'image' ? 'image' : a.kind === 'err' ? esc(a.note) : Math.max(1, Math.round(a.text.length / 1000)) + ' k car.'}</i><button data-i="${i}" title="Retirer">×</button></div>`).join('');
}
$('atts').onclick = e => { const b = e.target.closest('button'); if (b) { pending.splice(+b.dataset.i, 1); drawAtts(); } };
$('fileIn').onchange = e => { addFiles([...e.target.files]); e.target.value = ''; };
const box = $('box');
['dragenter', 'dragover'].forEach(t => document.addEventListener(t, e => { if (e.dataTransfer && [...e.dataTransfer.types].includes('Files')) { e.preventDefault(); box.classList.add('drop'); } }));
['dragleave', 'drop'].forEach(t => document.addEventListener(t, e => { if (t === 'dragleave' && e.relatedTarget) return; box.classList.remove('drop'); }));
document.addEventListener('drop', e => { if (e.dataTransfer && e.dataTransfer.files.length) { e.preventDefault(); addFiles([...e.dataTransfer.files]); } });
$('inp').addEventListener('paste', e => { const fs = [...(e.clipboardData ? e.clipboardData.files : [])]; if (fs.length) { e.preventDefault(); addFiles(fs); } });

// ================================================================ rendu des messages
function inline(s) { return esc(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>'); }
function mdText(t) {
  const out = []; let list = null;
  for (const line of t.split('\n')) {
    const li = line.match(/^\s*(?:[-*]|\d+[.)])\s+(.*)/);
    if (li) { if (!list) list = []; list.push('<li>' + inline(li[1]) + '</li>'); continue; }
    if (list) { out.push('<ul>' + list.join('') + '</ul>'); list = null; }
    const h = line.match(/^#{1,4}\s+(.*)/);
    if (h) out.push('<h3>' + inline(h[1]) + '</h3>'); else if (line.trim()) out.push('<p>' + inline(line) + '</p>');
  }
  if (list) out.push('<ul>' + list.join('') + '</ul>');
  return out.join('');
}
function parts(t) {
  const res = []; const re = /```([\w+-]*)[^\n]*\n([\s\S]*?)(```|$)/g; let last = 0, m;
  while ((m = re.exec(t))) { if (m.index > last) res.push({ t: 'text', v: t.slice(last, m.index) }); res.push({ t: 'code', lang: (m[1] || '').toLowerCase(), v: m[2], done: m[3] === '```' }); last = re.lastIndex; if (!m[3]) break; }
  if (last < t.length) res.push({ t: 'text', v: t.slice(last) });
  return res;
}
const isHtml = p => p.lang === 'html' || /^\s*<!doctype html|^\s*<html/i.test(p.v);
function render(el, t) {
  const ps = parts(t); const codes = [];
  el.innerHTML = ps.map(p => {
    if (p.t === 'text') return mdText(p.v);
    const i = codes.push(p) - 1, n = p.v.split('\n').length, h = isHtml(p);
    const label = (p.lang || 'code') + ' · ' + n + ' lignes';
    return `<div class="blk ${h ? 'fold' : ''}" data-i="${i}"><div class="bar"><b>${esc(label)}</b>${h ? '<button class="run">▶ Lancer</button><button class="show">Voir le code</button>' : ''}<button class="cp">Copier</button></div><pre>${esc(p.v)}</pre></div>`;
  }).join('');
  el._codes = codes;
}
// pendant l'écriture : texte rendu + progression, le code en cours n'affiche que ses dernières lignes (rapide)
function renderLive(el, t, P) {
  const ps = parts(t); let txt = '', code = null;
  for (const p of ps) { if (p.t === 'text') txt += mdText(p.v); else if (!p.done) code = p; else txt += `<div class="blk"><div class="bar"><b>${esc((p.lang || 'code') + ' · ' + p.v.split('\n').length + ' lignes · terminé')}</b></div></div>`; }
  P.update(t, code);
  el.querySelector('.livetxt').innerHTML = txt;
}
$('msgs').onclick = e => {
  const blk = e.target.closest('.blk'); if (!blk || !blk.closest('.body')._codes) return; const p = blk.closest('.body')._codes[blk.dataset.i];
  if (e.target.classList.contains('cp')) copy(p.v, e.target);
  if (e.target.classList.contains('run')) { loadPreview(p.v); showPrev(true); }
  if (e.target.classList.contains('show')) { blk.classList.toggle('fold'); e.target.textContent = blk.classList.contains('fold') ? 'Voir le code' : 'Masquer'; }
};
async function copy(text, btn) { try { await navigator.clipboard.writeText(text); const o = btn.textContent; btn.textContent = 'Copié !'; setTimeout(() => btn.textContent = o, 1400); } catch (e) { btn.textContent = 'Copie refusée'; } }

// barre de progression de la tâche
function Progress(el, hasFiles) {
  const steps = [hasFiles ? 'Lecture de ta demande et des fichiers' : 'Lecture de ta demande', 'Réflexion', 'Réponse et plan', 'Écriture du code', 'Lancement dans l\'aperçu'];
  el.innerHTML = `<div class="prog"><ol>${steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol><div class="bar2"><i style="width:4%"></i></div><div class="st"></div><div class="tail" hidden></div></div><div class="livetxt"></div>`;
  const lis = el.querySelectorAll('.prog li'), bar = el.querySelector('.bar2 i'), st = el.querySelector('.st'), tail = el.querySelector('.tail');
  const t0 = performance.now(); let stage = 1, first = 0, chars = 0, sawCode = false;
  const set = k => { stage = k; lis.forEach((li, i) => { li.className = i < k ? 'done' : i === k ? 'cur' : ''; }); };
  set(1);
  const sec = () => ((performance.now() - t0) / 1000).toFixed(0) + ' s';
  const timer = setInterval(() => { if (stage === 1) { st.textContent = 'Réfléchit… ' + sec() + (speed === 'complex' || speed === 'fable' ? ' (réflexion plus longue avec ce modèle)' : ''); bar.style.width = Math.min(18, 4 + (performance.now() - t0) / 1500) + '%'; } }, 500);
  return {
    update(t, code) {
      chars = t.length; if (!first) first = performance.now();
      const speedC = chars / Math.max(.5, (performance.now() - first) / 1000);
      if (code) {
        sawCode = true; if (stage < 3) set(3);
        const n = code.v.split('\n').length, ko = (code.v.length / 1024).toFixed(1);
        bar.style.width = (22 + 70 * (1 - Math.exp(-n / 380))).toFixed(0) + '%';
        st.textContent = `Écrit le code : ${n} lignes · ${ko} Ko · ${Math.round(speedC)} car./s · ${sec()}`;
        tail.hidden = false; tail.textContent = code.v.split('\n').slice(-7).join('\n');
      } else {
        if (stage < 2 || (stage === 3 && sawCode)) set(sawCode ? 3 : 2);
        if (!sawCode) { bar.style.width = '20%'; st.textContent = `Écrit la réponse · ${sec()}`; }
        tail.hidden = true;
      }
    },
    finish(ok, launched, by, hadCode) { clearInterval(timer); if (!ok) return; if (hadCode) sawCode = true; lis.forEach((li, i) => { li.className = (i === 3 && !sawCode) || (i === 4 && !launched) ? '' : 'done'; }); bar.style.width = '100%'; st.textContent = `Terminé en ${sec()}` + (by ? ' · par ' + by : ''); },
    stop() { clearInterval(timer); },
    loading(r) { stage = 0; lis[1].className = 'cur'; lis[1].textContent = 'Chargement du modèle sur ton ordinateur'; const pc = Math.round((r.progress || 0) * 100); bar.style.width = Math.max(3, pc) + '%'; st.textContent = (/fetch|download/i.test(r.text || '') ? 'Téléchargement (une seule fois) : ' : 'Préparation : ') + pc + ' % · ' + sec(); if (r.progress >= 1) { lis[1].textContent = 'Réflexion'; stage = 1; } }
  };
}

const CHIPS = [['Plus beau', 'Rends le jeu beaucoup plus beau : meilleurs graphismes, lumières, effets, particules, animations et une vraie ambiance.'], ['Plus de contenu', 'Ajoute beaucoup plus de contenu : plus de niveaux, de nouveaux ennemis ou obstacles, des bonus et une difficulté progressive.'], ['Corrige les bugs', 'Relis tout le code, trouve et corrige les bugs et ce qui peut planter, et rends le jeu plus fluide.'], ['Version tactile', 'Ajoute des commandes tactiles faciles pour téléphone (boutons à l\'écran ou glisser) en gardant le clavier.'], ['Explique le code', 'Explique simplement comment ce code fonctionne, partie par partie, sans le réécrire.']];
function addChips(b) {
  const d = document.createElement('div'); d.className = 'chips';
  d.innerHTML = CHIPS.map((c, i) => `<button class="chip" data-i="${i}">${esc(c[0])}</button>`).join('');
  d.onclick = e => { const c = e.target.closest('.chip'); if (!c || busy) return; $('inp').value = CHIPS[c.dataset.i][1]; send(); };
  b.appendChild(d);
}
function addMsg(role, text, files) {
  $('empty').hidden = true;
  const d = document.createElement('div'); d.className = 'm ' + (role === 'user' ? 'u' : 'a');
  d.innerHTML = `<div class="who">${role === 'user' ? 'Toi' : 'Forge'}</div><div class="body"></div>`;
  const b = d.querySelector('.body'); if (role === 'user') { b.textContent = text; if (files && files.length) { const f = document.createElement('div'); f.className = 'files'; f.textContent = 'Fichiers joints : ' + files.join(', '); b.appendChild(f); } } else if (text) render(b, text);
  $('msgs').appendChild(d); return b;
}
function scrollEnd() { const m = $('msgs'); if (m.scrollHeight - m.scrollTop - m.clientHeight < 300) m.scrollTop = m.scrollHeight; }

// ================================================================ aperçu du jeu
let curTitle = '', hiddenLoad = false;
function loadPreview(html) {
  lastHtml = html; saveAll();
  $('ph').hidden = true;
  const old = $('stage').querySelector('iframe'); if (old) old.remove();
  const fb = document.getElementById('fixBar'); if (fb) fb.remove();
  const f = document.createElement('iframe'); f.title = 'Aperçu du jeu'; f.setAttribute('allow', 'autoplay; fullscreen');
  if (IS_EXT) { f.src = 'sandbox.html'; f.onload = () => f.contentWindow.postMessage({ forgeHtml: withHook(html) }, '*'); }   // l'extension lance le jeu dans une page « sandbox »
  else { f.setAttribute('sandbox', 'allow-scripts allow-pointer-lock'); f.srcdoc = withHook(html); }
  $('stage').appendChild(f); hiddenLoad = $('stage').clientWidth === 0;
  const t = html.match(/<title>([^<]*)<\/title>/i); curTitle = t ? t[1].trim() : 'jeu';
  $('ptitle').textContent = t ? curTitle : 'Aperçu';
  setTimeout(() => { try { f.focus(); } catch (e) { } }, 300);
}

// l'aperçu signale ses erreurs JavaScript à Forge, qui propose de les corriger
const ERR_HOOK = `<script>(function(){try{var P=HTMLCanvasElement.prototype,G=P.getContext;P.getContext=function(k){if(!this.__k)this.__k=k;return G.apply(this,arguments)}}catch(e){}function s(m){try{parent.postMessage({forgeErr:String(m).slice(0,500)},'*')}catch(e){}}addEventListener('error',function(e){s((e.message||'erreur')+(e.lineno?' (ligne '+e.lineno+')':''))});addEventListener('unhandledrejection',function(e){s('promesse rejetée : '+((e.reason&&e.reason.message)||e.reason))});setTimeout(function(){requestAnimationFrame(function(){try{var b=document.body,c=document.querySelectorAll('canvas'),t=((b&&b.innerText)||'').trim();if(!c.length&&!t&&!document.querySelector('svg,img,button,input,video'))return s('la page reste vide : rien ne s’affiche');if(c.length===1&&!t){if(c[0].__k!=='2d'||!c[0].width)return;var q=document.createElement('canvas');q.width=q.height=24;var g=q.getContext('2d');g.drawImage(c[0],0,0,24,24);var d=g.getImageData(0,0,24,24).data;for(var i=4;i<d.length;i+=4)if(Math.abs(d[i]-d[0])+Math.abs(d[i+1]-d[1])+Math.abs(d[i+2]-d[2])+Math.abs(d[i+3]-d[3])>9)return;s('l’écran reste vide : le canvas n’a qu’une seule couleur, le jeu ne dessine rien')}}catch(e){}})},3800);})();<\/script>`;
function withHook(h) { return /<head[^>]*>/i.test(h) ? h.replace(/<head[^>]*>/i, m => m + ERR_HOOK) : ERR_HOOK + h; }
function showFix(msg) {
  const old = document.getElementById('fixBar'); if (old) old.remove();
  const bar = document.createElement('div'); bar.id = 'fixBar'; bar.className = 'fixbar';
  bar.innerHTML = '<span>⚠ Le jeu affiche une erreur :</span><code>' + esc(msg) + '</code><span class="sp"></span><button class="btn" id="fixGo">Corriger</button><button class="btn" id="fixNo">Ignorer</button>';
  $('prev').querySelector('.ptop').after(bar);
  $('fixNo').onclick = () => bar.remove();
  $('fixGo').onclick = () => {
    if (busy) { $('fixGo').textContent = 'Attends la fin de la réponse'; return; }
    $('inp').value = "Le jeu affiche cette erreur JavaScript : " + msg + "\nCorrige-la et renvoie le fichier HTML COMPLET.";
    bar.remove(); send();
  };
}
let autoFixN = 0, autoFixFor = '';
window.addEventListener('message', e => {
  const d = e.data; if (!d || typeof d.forgeErr !== 'string') return;
  const f = $('stage').querySelector('iframe'); if (!f || e.source !== f.contentWindow) return;
  if (store.get('autofix', true) && !busy && autoFixN < 3 && autoFixFor !== lastHtml) {
    autoFixN++; autoFixFor = lastHtml;
    $('inp').value = "Le jeu affiche cette erreur JavaScript : " + d.forgeErr + "\nCorrige-la et renvoie le fichier HTML COMPLET."; send(true); return;
  }
  showFix(d.forgeErr);
});
$('reload').onclick = () => { if (lastHtml) loadPreview(lastHtml); };
$('copyCode').onclick = e => { if (lastHtml) copy(lastHtml, e.target); };
$('full').onclick = () => { const s = $('stage'); try { (s.requestFullscreen || s.webkitRequestFullscreen).call(s); } catch (e) { } };
async function saveFile(name, data, type) {
  if (downloads) { try { await downloads.save({ filename: name, data }); return true; } catch (e) { return false; } }
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([data], { type })); a.download = name; a.click(); return true;
}
$('dl').onclick = () => { if (lastHtml) saveFile((curTitle || 'jeu').replace(/[^\w\- ]+/g, '').trim().replace(/\s+/g, '_') + '.html', lastHtml, 'text/html'); };
function showPrev(on) { $('app').classList.toggle('showPrev', on); if (on && hiddenLoad && lastHtml) loadPreview(lastHtml); }
$('toPrev').onclick = () => showPrev(true); $('toChat').onclick = () => showPrev(false);

// ================================================================ appel du modèle
function buildInput(ts) {
  ts = ts || turns;
  let lastCode = -1; ts.forEach((t, i) => { if (t.role === 'assistant' && /```html/.test(t.content)) lastCode = i; });
  let msgs = ts.map((t, i) => (t.role === 'assistant' && i !== lastCode) ? { role: t.role, content: t.content.replace(/```[\s\S]*?(```|$)/g, '```\n[ancien code omis]\n```') } : { role: t.role, content: t.content });
  const size = () => msgs.reduce((n, t) => n + t.content.length, 0);
  while (msgs.length > 2 && size() > 200000) msgs.splice(0, 2);
  if (size() > 230000) { const l = msgs[msgs.length - 1]; l.content = l.content.slice(0, 230000) + '\n[… tronqué]'; }
  while (msgs.length && msgs[0].role !== 'user') msgs.shift();
  return [{ role: 'user', content: RULES + '\n\n(La conversation commence ci-dessous.)' }, { role: 'assistant', content: "D'accord. Je suis prêt." }, ...msgs];
}
const b64 = blob => new Promise(ok => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1]); r.readAsDataURL(blob); });
let wl = null, engine = null, engineId = '', onLoad = null, engKind = '';
// beaucoup de Chromebooks n'ont pas les calculs « courts » (shader-f16) : on prend alors la version du modèle faite pour eux
let f16Ok = true, engSz = '';
async function hasGpu() { if (gpuOk !== null) return gpuOk; try { const ad = navigator.gpu ? await navigator.gpu.requestAdapter({ powerPreference: 'high-performance' }) : null; gpuOk = !!ad; f16Ok = !!ad && ad.features.has('shader-f16'); } catch (e) { gpuOk = false; } return gpuOk; }
const gpuId = sz => f16Ok ? LOCAL_M[sz].id : LOCAL_M[sz].id.replace('q4f16_1', 'q4f32_1');
async function pickKind() { const p = store.get('eng', 'auto'); if (p === 'cpu') return 'cpu'; if (p === 'gpu') { await hasGpu(); return 'gpu'; } return (await hasGpu()) ? 'gpu' : 'cpu'; }
let engLock = Promise.resolve();
function localEngine(sz) { const p = engLock.then(() => _localEngine(sz)); engLock = p.catch(() => { }); return p; }
async function _localEngine(sz) {
  let kind = await pickKind(); const key = kind + ':' + sz; engSz = sz;
  if (engine && engineId === key) return engine;
  if (engine) { try { await engine.unload(); } catch (e) { } engine = null; engineId = ''; }
  if (kind === 'gpu') {
    if (!navigator.gpu) throw { code: 'no_gpu' };
    if (!wl) wl = await import('./lib/web-llm.js');
    // si la puce graphique manque de mémoire : taille en dessous, puis le processeur
    let raison = null;
    for (const q of sz === 'fort' ? ['fort', 'moyen', 'petit'] : sz === 'moyen' ? ['moyen', 'petit'] : ['petit']) {
      try { engine = await wl.CreateMLCEngine(gpuId(q), { initProgressCallback: r => onLoad && onLoad(r) }, { context_window_size: 8192 }); engSz = q; break; }
      catch (e) { raison = e; engine = null; if (/fetch|network|load failed/i.test(String(e && e.message || e))) break; if (onLoad) onLoad({ progress: 0, text: 'Ce modèle ne tient pas dans ta puce graphique, j’essaie plus petit…' }); }
    }
    if (engine && engSz !== sz) toast('Ta puce graphique est un peu juste : Forge utilise ' + LOCAL_M[engSz].n + '.');
    if (!engine) { if (store.get('eng', 'auto') === 'gpu' || /fetch|network|load failed/i.test(String(raison && raison.message || raison))) throw raison; kind = 'cpu'; engSz = sz; }
  }
  if (kind === 'cpu') {
    const { Wllama } = await import('./' + WL_BASE + 'index.js');
    const w = new Wllama({ default: new URL(WL_BASE + 'wllama.wasm', location.href).href }, { suppressNativeLog: true });
    const th = Math.max(1, Math.min(8, (navigator.hardwareConcurrency || 2) - 1));
    const lo = { n_ctx: 8192, n_threads: th, progressCallback: ({ loaded, total }) => onLoad && onLoad({ progress: total ? loaded / total : 0, text: 'Téléchargement du modèle (une seule fois) : ' + Math.round(loaded / 1048576) + ' / ' + Math.round(total / 1048576) + ' Mo' }) };
    if (window.FORGE_MODEL_URL) await w.loadModelFromUrl(window.FORGE_MODEL_URL, lo); else await w.loadModelFromHF({ repo: CPU_M[sz].repo, quant: 'Q4_K_M' }, lo);
    let ab = null;
    engine = { chat: { completions: { create: o => { ab = new AbortController(); return w.createChatCompletion({ ...o, abortSignal: ab.signal }); } } },
      interruptGenerate() { if (ab) ab.abort(); }, unload() { return w.exit(); } };
  }
  engKind = kind; engineId = key; store.set('warm', key); return engine;
}
function modelName(sz) { return engKind === 'cpu' ? CPU_M[engSz || sz].n : LOCAL_M[engSz || sz].n; }
const LOCAL_RULES = `Tu es Forge, un assistant de programmation. Réponds en français, clair et court.
Pour un jeu ou une page : écris UN SEUL fichier HTML complet dans un bloc \`\`\`html, avec le CSS et le JavaScript dedans, un <canvas>, et aucune ressource externe. Part de ce squelette et remplis-le pour le jeu demandé :
<!DOCTYPE html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Nom du jeu</title>
<style>html,body{margin:0;height:100%;background:#111;color:#fff;font-family:sans-serif;overflow:hidden}canvas{display:block;width:100vw;height:100vh}</style></head>
<body><canvas id="c"></canvas><script>
const cv=document.getElementById('c'),ctx=cv.getContext('2d');
let W=0,H=0;function resize(){W=cv.width=innerWidth;H=cv.height=innerHeight}addEventListener('resize',resize);resize();
const keys={};addEventListener('keydown',e=>{keys[e.key]=true;if(e.key===' '||e.key.startsWith('Arrow'))e.preventDefault()});addEventListener('keyup',e=>{keys[e.key]=false});
let state='titre',score=0,last=performance.now();
function reset(){score=0;/* remets les objets, le joueur et le score à zéro ici */}
function update(dt){/* logique du jeu ; dt = secondes écoulées */}
function draw(){ctx.fillStyle='#111';ctx.fillRect(0,0,W,H);/* dessin du jeu, score, écran titre ou fin */}
function loop(t){const dt=Math.min(.05,(t-last)/1000);last=t;update(dt);draw();requestAnimationFrame(loop)}
requestAnimationFrame(loop);
</script></body></html>
\`\`\`
Règles : toutes les variables déclarées avant usage ; jamais d'alert, confirm ni prompt ; un écran titre, un score, un écran de fin et la touche R pour rejouer ; commandes clavier ET tactiles (touchstart) affichées à l'écran.
Pour une modification ou une correction, renvoie le fichier COMPLET mis à jour, pas un extrait.`;
// Mode général (questions, code dans tous les langages, textes, calculs, fichiers joints) : court et direct
const LOCAL_GEN = `Tu es Forge, une IA polyvalente d'aide et de programmation. Réponds directement, sans préambule, dans la langue de l'utilisateur (français par défaut).
Tu sais faire : répondre aux questions, expliquer, rédiger et corriger des textes, traduire, résoudre des calculs et problèmes, résumer et analyser les fichiers joints, écrire et corriger du code dans n'importe quel langage (Python, JavaScript, C, C++, Java, SQL, Bash, etc.), déboguer, créer des scripts et des outils.
Met tout code dans un bloc avec le nom du langage. Réponses courtes pour les questions simples, complètes quand le travail demande de la profondeur. Si on te demande un jeu ou une page web, écris un fichier HTML complet dans un bloc \`\`\`html.`;
// Résumé incrémental des anciens messages (mode local). Ne résume que les messages nouvellement sortis de la fenêtre.
let sumCache = { cid: '', n: 0, text: '' };
async function localSummary(eng, dropped, cid) {
  let base = sumCache.cid === cid ? sumCache : { cid, n: 0, text: '' };
  if (base.n > dropped.length) base = { cid, n: 0, text: '' };
  if (base.n < dropped.length) {
    const fresh = dropped.slice(base.n).map(m => (m.role === 'user' ? 'Utilisateur : ' : 'Forge : ') + m.content.slice(0, 1200)).join('\n').slice(-6000);
    const r = await eng.chat.completions.create({
      messages: [
        { role: 'system', content: 'Tu résumes une conversation de programmation en français, en 8 lignes au maximum : le jeu ou le projet demandé, les règles et fonctions déjà prévues, ce qui est fait, les bugs signalés et les demandes en attente. Pas de code.' },
        { role: 'user', content: (base.text ? 'Résumé précédent :\n' + base.text + '\n\n' : '') + 'Nouveaux messages à intégrer :\n' + fresh }
      ], temperature: .2, max_tokens: 300 });
    const text = ((r.choices[0] && r.choices[0].message && r.choices[0].message.content) || '').trim().slice(0, 1500);
    base = { cid, n: dropped.length, text: text || base.text };
    sumCache = base;
  }
  return base.text;
}
async function callModel(input, images, onText, signal, cid) {
  if (mode === 'local') {
    const eng = await localEngine(speed);
    // le petit modèle a une mémoire courte : instructions + derniers messages, ~11 000 caractères au plus.
    // Les messages plus anciens ne sont pas perdus : ils sont résumés (voir localSummary) et le résumé est gardé en tête.
    const all = input.slice(2).map(m => ({ role: m.role, content: m.content.length > 9000 ? m.content.slice(0, 9000) + '\n[… tronqué]' : m.content }));
    // Jeu / page (ou modification d'un jeu déjà écrit) : squelette et mémoire longue. Sinon : mode général, plus court et plus rapide.
    const lastU = [...all].reverse().find(m => m.role === 'user');
    const recent = all.slice(-4).map(m => m.content).join('\n');
    const game = !!lastU && (/\b(jeu|jeux|game|page|html|canvas|anim\w*|arcade|appli\w*|site|pong|snake|tetris|quiz|plateforme|course|shoot\w*|niveau\w*|tir|balle|voiture|avion)\b/i.test(lastU.content) || /```html/i.test(recent));
    const budget = game ? 11000 : 6000;
    let msgs = all.slice();
    while (msgs.length > 1 && msgs.reduce((n, m) => n + m.content.length, 0) > budget) msgs.splice(0, 2);
    while (msgs.length && msgs[0].role !== 'user') msgs.shift();
    const dropped = all.slice(0, all.length - msgs.length);
    let summary = '';
    // le résumé coûte une génération de plus : on ne le fait que pour les projets de jeu
    if (game && dropped.length) { try { summary = await localSummary(eng, dropped, cid || (conv ? conv.id : 'x')); } catch (e) { summary = ''; } }
    const sys = (game ? LOCAL_RULES : LOCAL_GEN) + (summary ? '\n\nRésumé de ce qui a déjà été fait dans ce projet :\n' + summary : '');
    const used = Math.ceil((sys.length + msgs.reduce((n, m) => n + m.content.length, 0)) / 3.2);
    const maxTok = game ? Math.max(800, 8000 - used) : Math.max(400, Math.min(2000, 6000 - used));
    const stream = await eng.chat.completions.create({ messages: [{ role: 'system', content: sys }, ...msgs], stream: true, temperature: .3, max_tokens: maxTok });
    let text = '', truncated = false, t0 = 0;
    for await (const ch of stream) {
      if (signal.aborted) { try { eng.interruptGenerate(); } catch (e) { } throw { code: 'cancelled', text }; }
      if (!ch || !ch.choices) continue;
      const d = ch.choices[0] && ch.choices[0].delta && ch.choices[0].delta.content; if (d) { if (!t0) t0 = performance.now(); text += d; onText(text); }
      if (ch.choices[0] && ch.choices[0].finish_reason === 'length') truncated = true;
    }
    const sec = t0 ? (performance.now() - t0) / 1000 : 0, vit = sec > 1 ? text.length / 6 / sec : 0;
    return { text, truncated, by: modelName(speed) + ' (sur ton ordinateur' + (vit ? ', ' + (vit < 10 ? vit.toFixed(1).replace('.', ',') : Math.round(vit)) + ' mots par seconde' : '') + ')' };
  }
  if (mode === 'claude') {
    const opt = { modelTier: TIER(speed), model: API_MODEL[speed], cache: false, signal, onText: ({ text }) => onText(text) };
    if (images.length) opt.images = images;
    const r = await sample(input, opt);
    return { text: r.text, truncated: r.truncated, by: r.modelApplied ? MODEL_N[r.modelApplied] || r.modelApplied : ({ quick: 'modèle rapide', default: 'modèle équilibré', complex: 'modèle le plus fort' })[r.modelTierApplied] };
  }
  const key = store.get('key', '');
  if (!key) throw { code: 'no_key' };
  const msgs = input.slice(2).map(m => ({ role: m.role, content: m.content }));
  if (images.length) { const last = msgs[msgs.length - 1]; const imgs = []; for (const im of images) imgs.push({ type: 'image', source: { type: 'base64', media_type: im.type || 'image/png', data: await b64(im) } }); last.content = [...imgs, { type: 'text', text: last.content }]; }
  const res = await fetch('https://api.anthropic.com/v1/messages', { method: 'POST', signal,
    headers: { 'content-type': 'application/json', 'x-api-key': key, 'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true' },
    body: JSON.stringify({ model: API_MODEL[speed], max_tokens: 32000, stream: true, system: RULES, messages: msgs }) });
  if (!res.ok) { let m = res.status + ''; try { m = (await res.json()).error.message; } catch (e) { } throw { code: 'api', message: m }; }
  const rd = res.body.getReader(), dec = new TextDecoder(); let buf = '', text = '', truncated = false;
  for (;;) {
    const { value, done } = await rd.read(); if (done) break; buf += dec.decode(value, { stream: true });
    let i; while ((i = buf.indexOf('\n')) >= 0) {
      const line = buf.slice(0, i).trim(); buf = buf.slice(i + 1);
      if (!line.startsWith('data:')) continue; let ev; try { ev = JSON.parse(line.slice(5)); } catch (e) { continue; }
      if (ev.type === 'content_block_delta' && ev.delta && ev.delta.type === 'text_delta') { text += ev.delta.text; onText(text); }
      if (ev.type === 'message_delta' && ev.delta && ev.delta.stop_reason === 'max_tokens') truncated = true;
      if (ev.type === 'error') throw { code: 'api', message: ev.error && ev.error.message, text };
    }
  }
  return { text, truncated, by: MODEL_N[API_MODEL[speed]] };
}
const ERR = { not_granted: "Tu n'as pas autorisé Forge à utiliser Claude. Recharge la page pour réessayer.", rate_limited: "Limite d'utilisation atteinte pour l'instant. Réessaie un peu plus tard.", session_expired: 'Reconnecte-toi à Claude, puis réessaie.', refused: "Je ne peux pas aider avec cette demande. Reformule-la autrement.", sampling_disabled: "Claude n'est pas disponible pour ce compte.", prompt_too_large: 'La conversation ou les fichiers sont trop longs : clique sur « Nouveau » ou joins moins de fichiers.', no_key: 'Ajoute ta clé API Anthropic ci-dessous pour commencer.', no_net: "Impossible de télécharger le modèle : vérifie ta connexion Internet (seul le premier lancement en a besoin), puis renvoie ton message.", no_gpu: "Pas de puce graphique utilisable (WebGPU) ici : choisis « Moteur : Processeur » sous la zone de texte, Forge marchera sur le processeur (plus lent).", image_rejected: 'Une image a été refusée (format ou taille). Essaie une autre image.', images_unavailable: "Les images ne sont pas disponibles ici : envoie plutôt du texte ou un PDF." };

// Jeux instantanés : pour une demande simple d'un jeu connu, Forge donne tout de suite un jeu complet et testé (0 seconde),
// puis l'IA s'occupe des modifications demandées ensuite.
async function instantFor(text, ts) {
  ts = ts || turns;
  if (store.get('instant', true) === false || text.length > 220) return null;
  if (ts.some(t => t.role === 'assistant' && /```html/i.test(t.content))) return null;   // un jeu existe déjà : c'est une modification
  if (!/\b(jeu|jeux|game|fais|fait|faire|crée|cree|créer|creer|génère|genere|code|veux|voudrais)\b/i.test(text) && text.length > 40) return null;
  const m = INSTANT.find(x => x[1].test(text)); if (!m) return null;
  try { const r = await fetch('instant/' + m[0] + '.html'); if (!r.ok) return null; const code = (await r.text()).trim();
    return '⚡ **' + m[2] + ' : prêt tout de suite** (jeu intégré à Forge, sans attendre l’IA). Joue dans l’aperçu, puis demande-moi des changements : « ajoute des niveaux », « change les couleurs », « rends-le plus difficile »…\n\n```html\n' + code + '\n```'; }
  catch (e) { return null; }
}
// ================================================================ plusieurs projets en même temps
// Chaque projet a sa propre tâche. Sur l'ordinateur (modèle libre), une seule tâche calcule à la fois et les autres
// attendent leur tour automatiquement ; avec l'API, jusqu'à 3 tournent ensemble. Une tâche continue quand tu changes
// de projet, de fenêtre ou d'appli ; son texte est sauvegardé au fur et à mesure.
const jobs = new Map(), queue = []; let running = 0, wake = null; const TITLE0 = document.title;
const LIMIT = () => mode === 'local' ? 1 : 3;
function toast(msg, cid) {
  let t = $('toast'); if (!t) { t = document.createElement('div'); t.id = 'toast'; document.body.appendChild(t); }
  t.innerHTML = esc(msg) + (cid ? ' <button class="btn">Ouvrir</button>' : ''); t.className = 'on';
  if (cid) t.querySelector('button').onclick = () => { const c = convs.find(x => x.id === cid); if (c) openConv(c); t.className = ''; };
  clearTimeout(toast.h); toast.h = setTimeout(() => { t.className = ''; }, 9000);
}
function persist() {
  if (!convs.includes(conv)) convs.unshift(conv); for (const jb of jobs.values()) if (!convs.includes(jb.c)) convs.unshift(jb.c);
  for (;;) { try { localStorage.setItem('forge.convs', JSON.stringify(convs)); break; } catch (e) { const i = convs.map(c => !jobs.has(c.id) && c !== conv).lastIndexOf(true); if (i >= 0) convs.splice(i, 1); else break; } }
}
async function keepAwake() {
  try { if (jobs.size && !wake && navigator.wakeLock && document.visibilityState === 'visible') { wake = await navigator.wakeLock.request('screen'); wake.addEventListener('release', () => { wake = null; }); }
    if (!jobs.size && wake) { await wake.release(); wake = null; } } catch (e) { }
}
document.addEventListener('visibilitychange', keepAwake);
function syncUI() {
  const j = jobs.get(conv.id); busy = !!j; ctl = j ? j.ctl : null;
  $('send').hidden = busy; $('stop').hidden = !busy;
  let q = $('qInfo'); if (!q) { q = document.createElement('div'); q.id = 'qInfo'; const c = document.querySelector('.comp'); c.parentNode.insertBefore(q, c); }
  const others = [...jobs.values()].filter(x => x.c !== conv);
  q.hidden = !others.length;
  if (others.length) q.innerHTML = '⏳ Forge travaille aussi sur ' + others.map(x => '<a href="#" data-id="' + esc(x.c.id) + '">« ' + esc(x.c.title.slice(0, 30)) + ' »</a>' + (x.state === 'queue' ? ' (en attente)' : '')).join(', ') + '. Tu peux continuer ici.';
  q.onclick = ev => { const a = ev.target.closest('a[data-id]'); if (a) { ev.preventDefault(); const c = convs.find(x => x.id === a.dataset.id); if (c) openConv(c); } };
  document.title = jobs.size ? '⏳ Forge (' + jobs.size + ')' : TITLE0;
  keepAwake();
}
// branche la bulle de réponse d'une tâche sur l'écran (quand son projet est affiché)
function attachView(job) {
  const b = addMsg('assistant', ''); job.b = b;
  if (job.state === 'queue') { job.P = null; b.innerHTML = '<p class="wait">⌛ En attente : Forge finit d’abord un autre projet. Ta demande partira toute seule.</p>'; }
  else { job.P = Progress(b, job.names.length > 0); if (job.shown) renderLive(b, job.shown, job.P); }
  scrollEnd();
}
function detachView(job) { if (job.P) job.P.stop(); job.P = null; job.b = null; }
async function send(auto) {
  if (auto !== true) autoFixN = 0;
  if (listening && dict) { try { await dict.stop(); } catch (e) { } }
  let text = $('inp').value.trim(); baseText = '';
  const ready = pending.filter(a => a.kind === 'text' || a.kind === 'image');
  if ((!text && !ready.length) || jobs.has(conv.id) || mode === 'wait') return;
  if (pending.some(a => a.kind === 'wait')) { $('inp').placeholder = 'Lecture des fichiers… attends une seconde'; return; }
  if (mode === 'api' && !store.get('key', '')) { $('keyBox').classList.add('on'); $('keyIn').focus(); return; }
  if (!text) text = 'Regarde ces fichiers et dis-moi ce que tu peux en faire.';
  let content = text; const names = [], images = [];
  for (const a of ready) { names.push(a.name); if (a.kind === 'image') { images.push(a.blob); content += `\n\n[Image jointe : ${a.name}]`; } else content += `\n\n--- Fichier joint : ${a.name} ---\n\`\`\`\n${a.text}\n\`\`\``; }
  pending = []; drawAtts();
  $('inp').value = ''; autosize();
  if (conv.partial) { conv.turns.push({ role: 'assistant', content: conv.partial }); delete conv.partial; }
  turns.push({ role: 'user', content, shown: text, files: names }); saveAll(); try { localStorage.removeItem('forge.draft.' + conv.id); } catch (e) { }
  addMsg('user', text, names);
  const job = { c: conv, text, names, images, auto, shown: '', ctl: new AbortController(), state: 'queue' };
  jobs.set(conv.id, job);
  // jeu instantané : pas besoin du modèle, il part tout de suite sans attendre les autres projets
  job.inst = (auto !== true && !names.length) ? await instantFor(text, conv.turns) : null;
  if (job.inst) { runJob(job); return; }
  queue.push(job);
  if (running >= LIMIT()) attachView(job);
  syncUI(); pump();
}
function pump() {
  while (running < LIMIT() && queue.length) { const job = queue.shift(); if (job.ctl.signal.aborted) continue; running++; runJob(job).finally(() => { running--; pump(); }); }
}
async function runJob(job) {
  const c = job.c; job.state = 'run';
  if (c === conv) { if (job.b) { job.b.closest('.m').remove(); } attachView(job); }
  syncUI();
  let raf = 0, lastSave = 0;
  const paint = () => { raf = 0; if (job.b && job.P) { renderLive(job.b, job.shown, job.P); if (c === conv) scrollEnd(); } };
  onLoad = r => job.P && job.P.loading(r);
  const finishTurn = content => { c.turns.push({ role: 'assistant', content }); delete c.partial; c.t = Date.now(); c.title = titleOf(c.turns); if (c === conv) saveAll(); else persist(); };
  try {
    const r = job.inst ? { text: job.inst, by: 'Forge ⚡ instantané' } : await callModel(buildInput(c.turns), job.images, t => {
      job.shown = t; if (!raf) raf = requestAnimationFrame(paint);
      if (Date.now() - lastSave > 3000) { lastSave = Date.now(); c.partial = t; persist(); }   // sauvegarde en cours de route
    }, job.ctl.signal, c.id);
    if (raf) cancelAnimationFrame(raf);
    const shown = job.shown = r.text;
    const html = parts(shown).filter(p => p.t === 'code' && p.done && isHtml(p)).pop();
    if (html) c.lastHtml = html.v;
    finishTurn(shown);
    if (job.b) {
      const b = job.b, progEl = b.querySelector('.prog'); if (job.P) job.P.finish(true, !!html, r.by, parts(shown).some(p => p.t === 'code'));
      render(b, shown); if (progEl) { const keep = progEl.cloneNode(true); keep.querySelector('.tail').hidden = true; b.prepend(keep); }
      if (r.truncated) b.insertAdjacentHTML('beforeend', '<p class="err">Réponse coupée (trop longue). Écris « continue » ou demande une version plus courte.</p>');
      if (html) { addChips(b); if (matchMedia('(max-width:820px)').matches) { const nb = document.createElement('p'); nb.innerHTML = '<button class="btn red">▶ Jouer au jeu</button>'; nb.firstChild.onclick = () => showPrev(true); b.appendChild(nb); } }
    }
    if (html && c === conv) loadPreview(html.v);
    if (c !== conv) { c.unread = 1; persist(); toast('✅ Forge a fini « ' + c.title.slice(0, 40) + ' »', c.id); }
    else if (document.hidden) toast('✅ Forge a fini « ' + c.title.slice(0, 40) + ' »');
  } catch (e) {
    if (raf) cancelAnimationFrame(raf); if (job.P) job.P.stop();
    let code = e && e.code; const partial = (e && e.text) || job.shown;
    if (LOCAL && !code && /fetch|network/i.test(String((e && e.message) || e))) code = 'no_net';
    const b = job.b;
    if (job.ctl.signal.aborted && (code === 'cancelled' || (e && (e.name === 'AbortError' || /abort/i.test(e.message || ''))))) { if (b) { render(b, partial); b.insertAdjacentHTML('beforeend', '<p class="err">Arrêté.</p>'); } if (partial) finishTurn(partial); else { delete c.partial; c === conv ? saveAll() : persist(); } }
    else {
      if (LOCAL && !code) console.error(e);
      if (b) { render(b, partial); b.insertAdjacentHTML('beforeend', '<p class="err">' + esc(ERR[code] || ('Erreur : ' + ((e && e.message) || String(e || 'connexion interrompue')).slice(0, 300) + (LOCAL ? ' — si la mémoire manque, choisis un modèle plus petit.' : '. Tu peux renvoyer ton message.'))) + '</p>'); }
      if (!partial) { c.turns.pop(); delete c.partial; c === conv ? saveAll() : persist(); } else finishTurn(partial);
      if (c !== conv) toast('⚠️ Problème dans « ' + c.title.slice(0, 40) + ' »', c.id);
    }
  } finally { jobs.delete(c.id); detachView(job); syncUI(); if (c === conv) $('inp').focus(); }
}
$('send').onclick = () => send();
$('stop').onclick = () => { const j = jobs.get(conv.id); if (!j) return; j.ctl.abort(); if (j.state === 'queue') { const i = queue.indexOf(j); if (i >= 0) queue.splice(i, 1); jobs.delete(conv.id); conv.turns.pop(); saveAll(); if (j.b) j.b.closest('.m').remove(); const m = [...$('msgs').querySelectorAll('.m.u')].pop(); if (m) m.remove(); syncUI(); } };
addEventListener('beforeunload', e => { if (jobs.size) { e.preventDefault(); e.returnValue = ''; } });
const autosize = () => { const t = $('inp'); t.style.height = 'auto'; t.style.height = Math.min(200, t.scrollHeight) + 'px'; };
$('inp').addEventListener('input', () => { autosize(); try { localStorage.setItem('forge.draft.' + conv.id, $('inp').value); } catch (e) { } });
function loadDraft() { let d = ''; try { d = localStorage.getItem('forge.draft.' + conv.id) || ''; } catch (e) { } $('inp').value = d; autosize(); }
addEventListener('pagehide', () => { try { saveAll(); } catch (e) { } });
document.addEventListener('visibilitychange', () => { if (document.hidden) try { saveAll(); } catch (e) { } });
$('inp').addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); send(); } });
function openConv(c) {
  const oj = jobs.get(conv.id); if (oj) detachView(oj);
  saveAll(); conv = c; turns = c.turns; lastHtml = c.lastHtml || ''; pending = []; drawAtts(); delete c.unread;
  $('msgs').querySelectorAll('.m').forEach(m => m.remove()); $('empty').hidden = turns.length > 0;
  restore(); store.set('cur', conv.id); $('projs').hidden = true;
  const nj = jobs.get(c.id); if (nj) attachView(nj); loadDraft();
  syncUI();
  if (!lastHtml) { const f = $('stage').querySelector('iframe'); if (f) f.remove(); $('ph').hidden = false; $('ptitle').textContent = 'Aperçu'; }
}
$('newBtn').onclick = () => { const c = { id: 'p' + Date.now(), title: 'Nouveau projet', t: Date.now(), turns: [], lastHtml: '' }; convs.unshift(c); openConv(c); };
function drawProjs() {
  const list = convs.filter(c => c.turns.length || c === conv);
  $('pjList').innerHTML = list.map(c => { const d = new Date(c.t); const n = c.turns.filter(t => t.role === 'user').length;
    return `<div class="pj ${c === conv ? 'cur' : ''}" data-id="${esc(c.id)}"><div>${esc(c.title)}<small>${d.toLocaleDateString('fr-FR')} ${d.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })} · ${n} message${n > 1 ? 's' : ''}${c.lastHtml ? ' · jeu' : ''}${jobs.has(c.id) ? (jobs.get(c.id).state === 'queue' ? ' · ⌛ en attente' : ' · ⏳ en cours') : c.unread ? ' · ✅ nouveau' : c.partial ? ' · ⏸ interrompu' : ''}</small></div><button class="del" data-id="${esc(c.id)}">Supprimer</button></div>`; }).join('') || '<p>Aucun projet pour l\'instant.</p>';
}
$('projBtn').onclick = () => { saveAll(); drawProjs(); $('pjNote').textContent = ''; $('projs').hidden = !$('projs').hidden; };
$('pjClose').onclick = () => { $('projs').hidden = true; };
$('pjList').onclick = e => {
  const del = e.target.closest('.del');
  if (del) { if (del.dataset.ok) { const dj = jobs.get(del.dataset.id); if (dj) { dj.ctl.abort(); const qi = queue.indexOf(dj); if (qi >= 0) queue.splice(qi, 1); } convs = convs.filter(c => c.id !== del.dataset.id); if (conv.id === del.dataset.id) { const c = convs[0] || { id: 'p' + Date.now(), title: 'Nouveau projet', t: Date.now(), turns: [], lastHtml: '' }; if (!convs.length) convs.push(c); openConv(c); $('projs').hidden = false; } saveAll(); drawProjs(); } else { del.dataset.ok = 1; del.textContent = 'Confirmer ?'; } return; }
  const p = e.target.closest('.pj'); if (p) { const c = convs.find(x => x.id === p.dataset.id); if (c) openConv(c); }
};
$('expBtn').onclick = async () => { saveAll(); const d = new Date(); const ok = await saveFile('Forge_sauvegarde_' + d.toISOString().slice(0, 10) + '.json', JSON.stringify({ forge: 1, convs }, null, 0), 'application/json'); $('pjNote').textContent = ok ? 'Sauvegarde exportée. Garde ce fichier : « Importer » le recharge sur n\'importe quel appareil.' : "L'export a été refusé."; };
$('impIn').onchange = async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return;
  try { const d = JSON.parse(await f.text()); const list = (d && d.convs) || []; let n = 0;
    for (const c of list) { if (!c || !Array.isArray(c.turns)) continue; const ok = c.turns.every(t => t && (t.role === 'user' || t.role === 'assistant') && typeof t.content === 'string'); if (!ok) continue;
      const id = String(c.id || 'p' + Date.now() + n); if (convs.some(x => x.id === id)) continue;
      convs.push({ id, title: String(c.title || 'Projet importé').slice(0, 80), t: +c.t || Date.now(), turns: c.turns.map(t => ({ role: t.role, content: t.content, shown: typeof t.shown === 'string' ? t.shown : undefined, files: Array.isArray(t.files) ? t.files.map(String) : undefined })), lastHtml: typeof c.lastHtml === 'string' ? c.lastHtml : '' }); n++; }
    saveAll(); drawProjs(); $('pjNote').textContent = n + ' projet(s) importé(s).';
  } catch (er) { $('pjNote').textContent = "Ce fichier n'est pas une sauvegarde Forge."; }
};
$('keySave').onclick = () => { const k = $('keyIn').value.trim(); if (k) store.set('key', k); $('keyBox').classList.remove('on'); setMode('api'); };

function setMode(m) {
  mode = m;
  if (m === 'local') { $('mode').textContent = 'modèle libre · sur ton ordinateur'; $('hintMode').textContent = 'Aucun Claude, aucun abonnement'; imgOk = false; $('dl').hidden = false; return; }
  if (m === 'claude') { $('mode').textContent = 'Claude · ton abonnement'; $('hintMode').textContent = ''; sample.limits().then(l => { imgOk = !!(l && l.images); }).catch(() => { }); }
  else {
    imgOk = true; const k = store.get('key', '');
    $('mode').textContent = k ? 'API Anthropic' : 'clé API requise';
    $('hintMode').innerHTML = '<a href="#" id="chgKey" style="color:inherit">changer la clé API</a>';
    $('chgKey').onclick = ev => { ev.preventDefault(); $('keyBox').classList.toggle('on'); };
    if (!k) $('keyBox').classList.add('on'); $('dl').hidden = false;
  }
}
// restaure la conversation
function restore() { let lastB = null; for (const t of turns) { const bb = addMsg(t.role, t.role === 'user' ? (t.shown || t.content) : t.content, t.files); if (t.role === 'assistant' && /```html/.test(t.content)) lastB = bb; } if (lastB) addChips(lastB); if (lastHtml) loadPreview(lastHtml);
  if (conv.partial && !jobs.has(conv.id)) { const b = addMsg('assistant', conv.partial); const p = document.createElement('p'); p.className = 'err'; p.innerHTML = '⏸ Forge a été fermé pendant qu’il écrivait. Ce qui était écrit est gardé. <button class="btn red">Continuer</button>'; b.appendChild(p);
    p.querySelector('button').onclick = () => { $('inp').value = 'Continue exactement là où tu t’es arrêté, sans répéter ce qui est déjà écrit. Si c’était du code HTML, renvoie le fichier COMPLET.'; send(); }; }
  $('msgs').scrollTop = 1e9; }
restore(); saveAll(); loadDraft();

// --- dictée à la voix et installation (dans Claude)
let dict = null, listening = false, baseText = '';
if (!IS_EXT && window.claude && window.claude.use) {
  claude.use('dictation').then(d => {
    if (!d) return; dict = d; $('mic').hidden = false;
    d.onPartial(({ text }) => { $('inp').value = (baseText ? baseText + ' ' : '') + text; autosize(); });
    d.onFinal(({ text }) => { baseText = (baseText ? baseText + ' ' : '') + text; $('inp').value = baseText; autosize(); });
    d.onState(({ state }) => { listening = state === 'listening'; $('mic').classList.toggle('on', listening); $('mic').textContent = listening ? '■ Stop' : 'Parler'; });
  }).catch(() => { });
  claude.use('desktop').then(async dk => {
    if (!dk || dk.fs || !dk.install) return;
    try { const st = await dk.install.state(); if (st === 'available') { $('instBtn').hidden = false; $('instBtn').onclick = () => dk.install.request().catch(() => { }); } } catch (e) { }
  }).catch(() => { });
}
$('mic').onclick = () => {
  if (!dict) return;
  if (listening) { dict.stop().catch(() => { }); return; }
  baseText = $('inp').value.trim();
  dict.start().catch(e => { if (e && e.code === 'not_granted') $('mic').hidden = true; });
};
if (!IS_EXT && window.claude && window.claude.use) claude.use('downloads').then(d => { if (d) { downloads = d; $('dl').hidden = false; } }).catch(() => { });
// dans Claude : la capacité « sample » (ton abonnement) ; ailleurs : l'API avec une clé
if (!IS_EXT && window.claude && window.claude.use) {
  claude.use('sample').then(s => { if (s) { sample = s; setMode('claude'); } else setMode('api'); }).catch(() => setMode('api'));
} else setMode(LOCAL ? 'local' : 'api');
if (!IS_EXT && !window.studio && /^https?:$/.test(location.protocol) && /\/forge\//.test(location.pathname)) {
  const a = document.createElement('a'); a.className = 'btn home'; a.href = '../'; a.onclick = ev => { if (jobs.size) { ev.preventDefault(); window.open('../', '_blank'); toast('Forge continue de travailler ici. L’accueil s’est ouvert dans une autre fenêtre.'); } }; a.textContent = '← Accueil'; a.title = 'Revenir à TGVM Studio';
  const top = document.querySelector('.top'); top.insertBefore(a, top.firstChild);
}
if (LOCAL) {
  $('engSel').value = store.get('eng', 'auto');
  $('engSel').onchange = () => { store.set('eng', $('engSel').value); setSpeed(speed); };
  $('autoFix').checked = store.get('autofix', true);
  $('autoFix').onchange = () => store.set('autofix', $('autoFix').checked);
  hasGpu().then(() => setSpeed(speed));
  // le modèle déjà téléchargé est rechargé tout de suite en arrière-plan : la première réponse arrive plus vite
  const warm = store.get('warm', '');
  if (warm) setTimeout(async () => { if (jobs.size || engine) return; const k = await pickKind(); if (warm === k + ':' + speed) { const t = $('speedTxt').textContent; $('speedTxt').textContent = 'Préparation du modèle…'; try { await localEngine(speed); } catch (e) { } $('speedTxt').textContent = t; } }, 1500);
} else { const s = document.querySelector('.eng'); if (s) s.hidden = true; }
}
