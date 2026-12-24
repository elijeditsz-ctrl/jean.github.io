// TGV M Le Monde — ouvre le jeu dans sa propre fenêtre (sans barre d'adresse ni onglets)
const URL_JEU = chrome.runtime.getURL('game/index.html');

async function ouvrirJeu() {
  // si la fenêtre du jeu est déjà ouverte, on la remet au premier plan
  try {
    const { fenetre } = await chrome.storage.session.get('fenetre');
    if (fenetre) {
      const w = await chrome.windows.get(fenetre);
      await chrome.windows.update(w.id, { focused: true, state: w.state === 'minimized' ? 'maximized' : w.state });
      return;
    }
  } catch (e) { /* fenêtre fermée entre-temps : on en ouvre une nouvelle */ }
  const w = await chrome.windows.create({ url: URL_JEU, type: 'popup', state: 'maximized' });
  await chrome.storage.session.set({ fenetre: w.id });
}

chrome.action.onClicked.addListener(ouvrirJeu);
chrome.windows.onRemoved.addListener(async (id) => {
  const { fenetre } = await chrome.storage.session.get('fenetre');
  if (fenetre === id) await chrome.storage.session.remove('fenetre');
});
chrome.runtime.onInstalled.addListener((d) => { if (d.reason === 'install') ouvrirJeu(); });
