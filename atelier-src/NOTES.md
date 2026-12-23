# Notes d'atelier 3.3 (pour reprendre après une coupure)
- jeu0.js = code 3.2 publié (extrait des pages). patches.py = remplacements exacts. new/*.js = modules ajoutés avant 98_debug.js.
- build.py construit jeu.js et l'écrit dans les 8 éditions de /home/claude/jean.github.io. sync.sh copie les sources (sans secret) et pousse.
- src0/ = vue module par module de jeu0.js (lecture seulement).
- Tests : harness.py <edition> tests/x.py --shots shots/x (serveur http 8771 dans le dépôt).
- Ne JAMAIS publier : secret/, code créateur, générateur, clé privée.
- live.py (port 8790) + lv.py : page du jeu gardée ouverte ; `bash lvstart.sh ultime metro` ; `python3 lv.py ev "code"` évalue dans la portée du jeu ; lvmod.py recharge un module à chaud. UNE seule page à la fois (8 Go de RAM).
- FAIT 3.3 : 90_cabines (sièges), 91_sol (herbe), 92_metro (rames 3D, portes, soufflets, cabine), 92b_stations_metro (stations, tunnels), 93_passants (habitants), patches (jet, troncs, capsules, corps féminin, boucle XFRAME).
- jeu0.js se récupère par : git show 7330d29:ultime/index.html (script contenant 00b_edition.js)
- EN LIGNE (fait) : override/61_enligne.js (relais multiples). Banc réseau : /home/claude/net (servers.js, t_net.js, page.html, static.js, friend.js) ; copie dans atelier-src/net.
- Ordre demandé par l'utilisateur le 22/12 : en ligne > SYMPHOR n°1 (EM, boosts, intérieur 2 étages) > trains > terrain (creux, collines, crevasses, grottes) + eau/cascades > animaux/persos > IA PNJ > fusée > vie/argent/magasins/entreprises/îles/bateaux > carte 100 000 km² > écart éditions > vidéos (villes, faune, 25 min, 25 épisodes de 59 s) > Forge. Publier dans TGVM Studio au fur et à mesure.

## État au 22/12/2026 au soir (version 3.3)
- FAIT et publié : 94_trains3d (extérieur réaliste de près pour tous les trains, wagon du joueur identique vu de dehors), 95_em (lévitation et boost), 96_symphor (intérieur deux étages, poste de pilotage, réacteur), 97_mobilier (meubles réutilisables : XFURN.make(G) … .end()), mémoire (voies du métro indexées, silhouettes partagées XGEOC, XMEM.reg sur métro, tours, rues), XTARM (pas d'herbe ni de cailloux sur les pistes).
- Demande du 22/12 (à garder) : l'extérieur du wagon privé reste identique aux autres ; livrée SYMPHOR = blanc, or, turquoise, traces rouge-rose (finition « perle », défaut) ; l'intérieur est déjà bien, n'y toucher que pour corriger.
- RESTE À FAIRE : voir dossier/DOSSIER-FINAL-COMPLET-3.3.pdf (31 chantiers numérotés, ordre conseillé). Source du dossier : dossier/dossier.py.
- Bancs : servers.sh (relance les serveurs), tests/live/symload.sh, extload.sh, caps.py (intérieurs), ext.js (extV), one.py + all.sh (essai des 8 éditions), famille.js (photo de famille), mem.js. ULTIME prend 5 Go : utiliser ULTRA pour les captures. Après une coupure : `bash servers.sh`, puis recharger.
- lvmod.py recharge un module à chaud ; 94_trains3d se remplace tout seul (XT.tr3reset).
