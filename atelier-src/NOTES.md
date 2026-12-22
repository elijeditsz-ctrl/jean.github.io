# Notes d'atelier 3.3 (pour reprendre après une coupure)
- jeu0.js = code 3.2 publié (extrait des pages). patches.py = remplacements exacts. new/*.js = modules ajoutés avant 98_debug.js.
- build.py construit jeu.js et l'écrit dans les 8 éditions de /home/claude/jean.github.io. sync.sh copie les sources (sans secret) et pousse.
- src0/ = vue module par module de jeu0.js (lecture seulement).
- Tests : harness.py <edition> tests/x.py --shots shots/x (serveur http 8771 dans le dépôt).
- Ne JAMAIS publier : secret/, code créateur, générateur, clé privée.
- live.py (port 8790) + lv.py : page du jeu gardée ouverte ; `bash lvstart.sh ultime metro` ; `python3 lv.py ev "code"` évalue dans la portée du jeu ; lvmod.py recharge un module à chaud. UNE seule page à la fois (8 Go de RAM).
- FAIT 3.3 : 90_cabines (sièges), 91_sol (herbe), 92_metro (rames 3D, portes, soufflets, cabine), 92b_stations_metro (stations, tunnels), 93_passants (habitants), patches (jet, troncs, capsules, corps féminin, boucle XFRAME).
- jeu0.js se récupère par : git show 7330d29:ultime/index.html (script contenant 00b_edition.js)
