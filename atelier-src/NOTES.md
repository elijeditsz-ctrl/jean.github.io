# Notes d'atelier (version 3.4) : pour reprendre après une coupure

## Ce qu'il y a ici
- `jeu0.js` : le code 3.2 d'origine (extrait des pages publiées, `git show 7330d29:ultime/index.html`). On n'y touche pas.
- `src0/NNN_module.js` : le même code, découpé module par module. Lecture seulement.
- `patches.py` : liste `PATCHES` de remplacements exacts (texte ancien, texte nouveau) appliqués à `jeu0.js`.
- `override/NOM.js` : remplace un module entier. Appliqué AVANT les patches.
- `new/*.js` : modules ajoutés juste avant `98_debug`, dans l'ordre des noms.
- `new/early/NOM@module.js` : module inséré juste avant le module indiqué.
- `attente/` : modules écrits mais pas encore branchés (à recopier dans `new/early` ou `new`).
- `testhooks/` : code ajouté seulement aux pages de test.
- `build.py` : fabrique les 8 pages publiées dans le dépôt (`<édition>/index.html`) et les pages de test dans `tsite/`.
- `sync.sh "message"` : copie les sources dans `atelier-src`, vérifie qu'aucun secret ne traîne, puis publie.
- Ne JAMAIS publier : le dossier secret, le code créateur, le générateur, les clés privées.

## Construire, essayer, publier
1. `python3 build.py`
2. `bash servers.sh` (8772 = pages de test, 8771 = dépôt, 8790 = page pilotée). Après une coupure : `pkill -f chrome-linux64; pkill -f "python3 live.py"; bash servers.sh`.
3. `bash go.sh ultra` construit et charge une édition ; `bash lvreload.sh chromebook` charge sans reconstruire. UNE seule page à la fois (8 Go de mémoire). ULTIME prend 5 Go : préférer ULTRA pour les captures.
4. `python3 lv.py ev "code"` évalue du code dans le jeu ; `lv.py shot fichier.png` ; `lv.py file tests/live/X.js` charge un outil ; `lv.py gc` donne la mémoire.
5. Outils de vue : `flo.js` (plantes), `aut.js` (suivre un véhicule), `gens.js`, `bet.js`, `vill.js`, `quart.js`, `struct.js`, `por.js`.
6. Essai complet d'une édition : `T=one7 bash tests/live/some.sh chromebook mobile` (journal `/tmp/some.log`, captures `shots/all`).
7. Sans le jeu (10 s) : `tests/hum/pla.py` (plantes), `tests/hum/car.py` (véhicules), `tests/hum/page.py` (gens et animaux).
8. Avant de publier : changer le nom du cache dans `sw.js` du dépôt et ajouter une ligne dans `infos/index.html`.

## Repères
- 1 unité vaut environ 0,45 m. Un personnage mesure environ 4,8 unités. Les véhicules sont à l'échelle 0,7 : leurs occupants aussi.
- Rue : demi-largeur 6,5 ; trottoir jusqu'à 11,5 ; façades à 12,5.
- Crochets : `XT.frame`, `XT.postDay`, `XT.ready`, `XT.modes`, `XT.walkActs`, `XT.saveF`, `XT.actsPost`, `XT.camLate`. Données partagées : `ME._d`, `NIGHTU.value` (nuit de 0 à 1), `XED` (édition), `XMEM` (mémoire).
- Reconstruire à 1 image par seconde sur la page de test : les choses préparées petit à petit (corps, plantes, voitures) mettent plusieurs secondes à arriver.

## Pièges de three.js r128
- 16 attributs de sommet au maximum. `customProgramCacheKey` obligatoire quand on enveloppe `onBeforeCompile`.
- Le décodage des couleurs se fait après le filtrage des textures. Pour des feuilles sans contour noir : texture avec `premultiplyAlpha=true` et division par l'alpha dans le shader (constante `LISERE`).
- `raycast=()=>{}` sur les séries (InstancedMesh) dont on libère les tableaux.
- `XAUTO.rbox` donne une boîte plus grande de deux fois le rayon ; `VEHG.rb` donne la taille exacte.

## Modules ajoutés depuis la 3.2
90_cabines (sièges), 91_sol (herbe), 92_metro et 92b_stations_metro, 93_passants, 93b_arbres, 93c_immeubles, 93d_rues, 93e_humains (tous les corps), 93f_animaux, 93h_plantes, 93i_vehicules (circulation de près), 94_trains3d, 95_em, 96_symphor, 97_mobilier, 97b_interieurs ; early : 04a_relief0, 06b_relief, 07d_quartiers, 14b_autos2 (formes des véhicules), 15a_facade, 15b_public ; override : 11_r_terrain, 15_r_traffic, 61_enligne.
3.4, étapes 6 à 8 : 10f_celeste (early), 21b_avions (early, `AVIG`), 93j_boissons (`XBOI` : verres et boissons), 93k_avion_cabine (`AVIC` : matières et lumière de la cabine), 93l_avion_plan (`AVIP.cabine`), 93m_repas (`XREP`), 93n_vol (`XVOL` : vols commerciaux), 93o_poste (`XPIL` : poste de pilotage), 93p_jet (`XJET` : salon du jet privé).
Repère de la cabine : plancher y=1, avant +x, porte du poste à x=34, salon du jet de x=-78,2 à -60 (la lumière `LG` de 93k dépend de ces positions).
Essais sans le jeu : `tests/hum/cab.py sortie.jpg @code.js 960 540 ['hi=0']` avec `PLUS=new/93m_repas.js,new/93o_poste.js,new/93p_jet.js`. Dans le jeu : `VL('eco'|'aff'|'pre',{s:.45,t})`, `AVV(n)`, `tests/live/jet.js`, `TRI()` (charge d'une image), `NOIR(x,y)` (quel objet peint ce point ; attention, un fond vide donne un objet au hasard). Essai complet : `T=one9`.
`python3 charge.py chromebook` charge une édition et tous les outils d'un coup (40 à 55 s).
Le ciel et les étoiles sont dessinés tout au fond (z = w) : la distance de vue peut être courte sans trou noir. `volLoin(altitude)` allonge la vue en avion.
3.4, étape 9 (mer et bateaux) : 11a_mern (early, `MERN` : texture des vagues, fond marin `fondMer`), override/11_r_terrain, 99c_mer (`XMER` : maillage rond, 6 vagues `WV`, rouleaux, hauteur `h(x,y)`, `BAT` = bateaux qui poussent l'eau), 21c_bateaux (early, `BOAG` : tous les modèles ; `mat(1)` pour les objets répétés, toujours avec leurs couleurs), 82y_paquebots (early : balcons en relief), 99d_bateaux (`XBAT` : pose sur les vagues, sillage, nappes d'étrave `MOU`, gouttes, équipages). Essais : `tests/hum/mer.py`, `MER('yacht'|'navette'|'cargo'|'reine'|'symphor'|'voilier'|'yole'|[x,y],{a,d,h,lh,t})`, `VOG(vitesse,{a,d,h,lh,t,x,y,hd})` (yacht lancé).
3.4, étape 10 (fonds marins) : 99e_fonds (`XFOND` : formes `F`, atelier de formes `A()`, matières `eau()`, plantation par cases de 26 `semer`, bancs `BA`, grands animaux `GR`, `bete(k)` pour les autres modules, plongée `plonge/brume/ambiance`). Le bruit du sol (`MERN.D`) sert à planter là où le sable est dessiné en herbier ou en récif. Essais sans le jeu : `PLUS=tests/hum/stub_fond.js,new/99e_fonds.js python3 tests/hum/mer.py …` ; dans le jeu : `FOND({n,d,h,a})`, `FOND('tortue'|'raie'|'meduse'|'epave',{…})`. `XMEM` libère la mémoire petit à petit : au banc, compter plusieurs minutes avant de mesurer.
3.4, étape 11 (se baigner) : 99f_bain (`XBAI`, à ne pas confondre avec `XBAIN` de 87b) : corps nu-torse sculpté sur le squelette du modèle (`corps`, filet sur champ de distance), short, serviette, matériel de plongée, poses des nages (`crawl/brasse/place/planche/plonge/assis`), ronds dans l'eau partagés (`URO/UCO`, `onde(matière)` pour une piscine), `baignoire(L,W,H)`, `tubTrain`. Accroches : `AVATAR.pose` appelle `XBAI.pose` puis `XBAI.apres`, la marche appelle `XBAI.eau`. Essais : `PERSO({a,d,h,lh,f,eau})`, `NAGE(v,{x,y,hd})`, `PAS(n)` (fait avancer le jeu de n images).
3.4, étape 12 (lits et draps) : 99g_lit (`XLIT`) : `meuble({L,W,top,st,tete,jete,coussins})`, `tissu` (tissu calculé : longueurs gardées, corps en boudins `corps`, matelas, sol, frottement), `couvrir/decouvrir`, `dormeur` (drap calculé une fois pour quelqu'un qui dort). `ou()` dit où tu es couché (villa `PL.sit.lit`, logements `PL.sitI.lit`, trains `S.sit.bed`). `TV` = hauteur du lit à la villa. Entrer vraiment dans la villa au banc : action « Entrer dans la villa » (sinon les étages ne sont pas construits).
Fonds marins, 2e passe (cache 3.4m) : dans 99e_fonds, carte de relief `TC` (R sillons, G polypes, B fibres, A croûtes) lue par `tri(k)`, relief `xH`, lueur la nuit `xFl` ; formes laitue, pilier, tapis, murene, pieuvre, langouste, hippocampe, lion, crabe ; `nuage` (boule de poissons calculée par la carte graphique) ; `voile` (dégradé de l'eau en plongée). Filets de lumière partagés : `MERN.FILETS`. Les noms r1, r4… sont des macros de three.js : ne pas les utiliser dans un shader. Les grandes coordonnées (60 000) se réduisent avec mod() avant de lire une texture.
Étapes 13 à 21 (cache 3.4n puis 3.4o) :
- 99h_coiffes (`XCOI`) : dix coiffures, barbes, lunettes, boucles d'oreilles, silhouette, portrait dans le créateur.
- 99i_lieux (`XLIEU` recherche, guidage au sol, favoris, horaires, panneaux ; `XTOUR` gestion d'une tour ; `XPLACES` lieux ajoutés à la main) et 99j_iles (`XILE` quatre villas, hélicoptère, invités, location). `XT.sol(x,y,h)` rend une hauteur de plancher ou null (à chaîner).
- 99k_affaires (`XAFF`) : seize métiers dans `D.SECT`, façon de jouer de chacun dans `MET`, champ `b.mx` (sauvé grâce à BIZK), recrutement, moral, stock, comptes, franchises, bourse, 28 grands patrons, difficultés, attaques et ripostes, ardoise devant la porte. Recettes : `XT.evMul`.
- 99r_boutique_vivante (`XVIV`) : décor par métier (`DEC`), clients qui entrent, choisissent, paient ; `XT.bizIn(BIZI)` est appelé à l'entrée.
- 99l_habitants (`XHAB` journée, salaire, achats, conseils ; `XAME` mémoire et actions des personnages, IA libre par `../forge/lib/web-llm.js` sur les ordinateurs puissants).
- 99m_orbite (`XORB`) : vol spatial dans une scène à part (1 unité = 1 m), phases cabine, approche, station, eva, depart, retour ; l'image passe par `XT.render`.
- 99n_rames (`XRM` un intérieur par modèle de train, branché dans TWALK.build ; `XGARV` gares vivantes ; attention, `XGAR` est le garage).
- 99o_quartier (`XQRT` façades et intérieurs de la caserne, du commissariat, de la bibliothèque, stade, missions, duplex, bureaux ; `XPLUIE` parapluies, manteaux, coureurs, danseurs). Dans un bâtiment, `B.sol(u,v,h)` donne la hauteur du plancher et `B.hr` la hauteur du joueur.
- 99p_mangrove (`XMANG`) : hérons, crabes, plumes, écailles. 99q_editions (`XEDI`) : écran des éditions, réglages `tgvm_regl_<édition>` lus dans 00b_edition ; `FINR` donne le grain fin du bitume.
- Dépôt : `foot/` (La Saison Parfaite 3D, `lib/three.min.js`), Forge : jeux instantanés écrits par `forge-jeux/faire.py`, vérifiés par `verif.py` et `tests/foot.py`.
Banc : une page ouverte trop longtemps (villes, trains, intérieurs à la suite) dépasse la mémoire ; relancer Chrome entre deux groupes d'essais.
Piège r128 : une même matière partagée entre une série avec `instanceColor` et une série sans plante l'affichage (« isInterleavedBufferAttribute »).
En ligne : banc réseau dans `net/` (servers.js, t_net.js, page.html).

## Demandes à garder
- L'extérieur du wagon privé reste identique aux autres. Livrée SYMPHOR : blanc, or, turquoise, traces rouge-rose.
- La beauté d'abord, la fluidité ensuite. Publier chaque partie dès qu'elle est prête.
- Dessins originaux : pas de copie d'une marque réelle.

## Reste à faire
Voir `dossier/DOSSIER-RESTE-A-FAIRE-3.4.pdf`. Il reste surtout la grande carte (14), les voix (9), les vidéos (29), l'APK (31) et l'essai en ligne (28).

## Étape 22 (24 décembre) — boutiques vivantes, voix, IA libre, secours
- `99r_boutique_vivante.js` : XT.bizIn(BIZI) (à l'entrée), XT.bizZ(b) (recule les meubles pour laisser la place au décor), XVIV.suit conduit les clients de 66_bizvie (allées, choix, caisse, sac) ; les murs de dehors (b.g) sont cachés quand on est dedans ; le joueur ne traverse plus les meubles.
- `99s_secours.js` : si la carte graphique décroche (webglcontextlost), la partie est gardée et la page se relance ; au 2e coup en 15 min, l'image est allégée (tgvm_regl_<édition>).
- `99l_habitants.js` : XVOIX (une voix par personnage) ; IA libre WebGPU (bouton dans Mes contacts), à essayer sur un vrai ordinateur.

## Étape 23 (24 décembre, cache 3.4q) — vue de départ, tenue, enseignes, danseurs
- `99s_secours.js` : la caméra reste devant la villa (elle passait au-dessus du balcon). Point de départ : EWP(33,-12).
- `99h_coiffes.js` : `ourlet()` (bas du t-shirt et cou). `99i_lieux.js` : l'enseigne d'une tour suit sa façade. `99o_quartier.js` : danseurs à côté de la fontaine.

## Étape 24 (24 décembre, cache 3.4r) — chargement plus court, forêts, soleil couchant
- Grilles rapides : `SHash`/`PHash` en tableaux à trois étages, grilles pour `seaD0`, `isleD`, `massifH` (mêmes hauteurs au centimètre). Chargement au banc : 52 s → 32 à 40 s.
- `FOREST` : pas de 200 sur la grille de 200 (avant, les arbres ne tombaient pas sur les forêts peintes). Arbres lointains : bosquets en volume qui suivent la pente (type rangé dans la 3e colonne de instanceMatrix).
- Ombres à pied : E = 172, centre 104 u devant la caméra, calées sur la grille ; décalages réglés sur la finesse réelle de la carte (`normalBias` = 2,4 texels, `bias` = -0,00002) pour que l'ombre parte des pieds.
- `98c_ciel.js` + `99c_mer.js` : la même lueur du soir dans le ciel et dans l'eau (garder les deux pareils) ; lumière chaude par `gradePass.uTint`, `sun.color`, `hemi.color`.
- `override/11_r_terrain.js` : rides du sable plus fines (elles faisaient des rayures de zèbre quand le soleil est bas).
- `99t_mesure.js` (`XVIT`) : temps de démarrage et images par seconde, endroit par endroit ; Réglages › 📏 Vitesse du jeu, bouton « Copier le résultat ».

## Étape 25 (24 décembre, caches 3.4s à 3.4y) — corrections demandées dans la soirée
- Maisons à construire (`99p_chantier.js`), neige qui fond quand on quitte le froid, pelouse plus profonde, piscine turquoise ; les fenêtres gardent leur défilement. Nez : versions 3.4v, 3.4x et 3.4y (remplacées par l'étape 26).

## Étape 26 (24 décembre, cache 3.5) — SYMPHOR « au max »
- **Seule la SYMPHOR change** ; tous les autres trains gardent leur nez d'avant (`94_trains3d.js`, branche `SY`).
- `new/early/19a_nez_symphor@20_r_trains.js` (`XNEZ`) : peinture complète de la motrice (blanche jusqu'au menton, sans point), vitre d'une pièce (`bord(q)`, de Q0 à Q1), filet doré sur le vrai bord, rampe de LED en volume (`ledGeo`) dans une gorge noire ; `trait(q)` suit une courbe en hauteur réelle, horizontale à la pointe.
- `patches.py`, bloc « 3.5 » : `o.lis` (section sans arête), `XTIP` (calotte raccordée sans cassure), poussière coupée sur la SYMPHOR.
- `new/96z_spectacle.js` (`XSPEC`) : LED animées, jour qui baisse (`jour()`, posé après `98c_ciel.js` grâce à XT.ready), aurores (`XCIEL.U.uEM`), torsade, rideaux, projecteurs, portails (tous les 600 u), cône de vapeur, compteur, chaîne de portails (record dans `tgvm_portails`), son. Réglages › « ⚡ Boost : effets à fond / doux » (`tgvm_emdoux`).
- Le train suivi est `FOLLOW[sel]`, jamais `trains[sel]`. À 950 km/h le train parcourt 1 520 unités par seconde (KMH = 1,6).
- `93b_arbres.js` : `viaduc(x,y)` garde les arbres plus bas que le tablier du maglev.
- Grand monde (`01g_grand…`) : éteint (`XGM.ON` faux) tant que son relief n'est pas dessiné ; il s'allume avec `?grand` dans l'adresse ou `globalThis.__GRAND=true` (Node).

## Étape 27 (nuit du 24 au 25 décembre, cache 3.7) — grandes villes, grand monde
- **Interrupteurs** : `XVG` (grandes villes, `globalThis.__VG=false` pour l'éteindre), `XGM.ON` (monde entier ; éteint par `?petit`, `localStorage tgvm_petit==='1'`, `__GRAND===false` ou 2 Go de mémoire et moins). Réglages › « 🗺 Carte : monde entier / pays seul » (`99w_carte_monde.js`).
- Surface des villes : Métropole × 2,5, les autres × 2 (`XGROW` dans patches.py ; quais et rues du bord : `01g_grand…`). Neuf pays, 100 161 km², capitale voisine : Fort-Ponant, Cap-Boréal, Port-Austral, Port-Levant.
- **Mémoire** (bloc « 3.7 : régime mémoire ») : `LHash`, `PHash` en entiers × 1024, `class Bat` / `class Porte`, tables vidées après usage, `Raster.serre()`, `XMEM.inst()` (matrices des objets fixes rendues après l'envoi à la carte graphique), `98d_decoupe.js`. Mesuré après chargement : 3.6 = 702 + 817 Mo ; 3.7 = 662 + 506 Mo (monde entier compris).
- **Sauvegardes** : `24y_agrandi` (`XVI`) déplace les magasins, terrains, maisons et le joueur vers les nouveaux bords (`vg:1` dans la sauvegarde) ; `XT.reloge()` retrouve appartements et tours ; `99z_agrandi.js` prévient le joueur.
- **Tout le réseau** (`99y_vue_reseau.js`) : monde peint (couche 5 de la caméra), trains en direct, « Toi », pays. `99s_secours.js` ne retient plus la caméra devant la villa pendant cette vue.
- **Chargement** (bloc « 3.7 : chargement plus rapide ») : cases vides retenues (`PHash.V`), maisons de village comparées village par village (`HL`), `auSec()`, `nearB` par la grille `BLD`. Monde vérifié identique : empreinte 3533494618 (`monde/somme.js`).
- Banc : ne jamais lancer deux navigateurs et Node en même temps (8 Go).

## Étape 28 (25 décembre, cache 3.7a) — défauts vus en préparant les vidéos
- `98e_trottoirs.js` (`XTROT`) : hauteur du sol des villes (chaussée 0,30 ; trottoir 0,50 ; places 0,12) donnée à `XT.sol` ; `XTROT.lisse` adoucit la marche. `B.sd` (bits) = trottoirs réellement posés autour d'un îlot.
- `98f_feuillage.js` : `LEAFU.uNe` = distance sous laquelle les feuilles s'effacent (matière `leafMat`, module `04a_relief0`).
- `99c_mer.js` : les fleuves (`riverMat`) prennent la matière de l'eau, variante 2 ; `riv()` coupe la nappe de la mer sur les fleuves (canal vert des fenêtres de profondeur) ; loin de la caméra, les lacs et fleuves gardent une profondeur minimale.
- Gares : `axeGare`, `facadeGare`, `sortieGare`, `personP` (ascenseur, passerelle, marches). `newcomer` fait entrer les voyageurs par le bâtiment.
- `okLand` (bêtes sauvages) exclut les villes et villages ; `window.__clair` = cercles sans arbres (pas de tir).
- `bld.sh` construit et s'arrête net si une correction ne trouve pas son texte ; `tf.sh` construit et relance le banc du tournage. `/tmp/addp.py` (`ajoute`) met une correction au bon endroit (module « new » ou patches.py).

## Étape 29 (25 décembre, caches 3.7b à 3.8) — applications Android, série vidéo
- `apk/fais.sh <version> <code>` construit `TGVM-Le-Monde.apk` (le jeu entier, hors ligne) et `TGVM-Studio.apk` (ouvre le site) à partir de ce qui est *validé* dans le dépôt, sans le SDK de Google (paquets Ubuntu aapt, apksigner, zipalign, dalvik-exchange, libandroid-23-java). Clé de signature et mot de passe : dossier `secret/`, jamais publiés ; la même clé doit servir à chaque mise à jour, sinon le téléphone refuse. Pas encore essayé sur un vrai téléphone.
- `new/99v_serie.js` (`XAPPREND`) : bouton « 📺 Apprendre en vidéo » (menu Plus et Guide), liste des 25 épisodes, ouvre `../galerie/#epN`.
- **Série** (`film/ep/`) : `textes.py` (phrases dites), `voixep.py` (voix Kokoro « Siwis », CC BY 4.0, à citer), `plans.py` (plans de chaque phrase), `aide.js` (mises en scène), `tout.py` (tourne ce qui manque, un navigateur neuf tous les 170 images ; pause : `/tmp/pause_film`), `episode.py n` (assemble l'épisode en large 1920×1080 et en vertical 1080×1920 ; `episode.py n:t1,t2` = images d'essai), `assemble.py` (assemble au fil de l'eau ; arrêt : `/tmp/stop_assemble`), `srt.py`, `longue.py intro|fin|tout` (grande vidéo, chapitres), `serie.py` (version légère et galerie), `miniature.py` (miniatures YouTube), `kit.py` + `yt/fiches.py` (page « Kit YouTube » : titres, descriptions, mots-clés).
- **Villes** : `film/villes_auto.py tout n…` (n = numéro dans `CITIES`) écrit les six plans, les tourne et monte le film ; textes dans `plans/villes.json`.

## Étape 30 (25 décembre, caches 3.8 à 3.8g) — ville habitée, image plus légère, nuit
- `new/99u_vie_autour.js` (`XALENT`) : fait venir passants et véhicules lointains dans les rues autour du joueur. Quantités par édition dans `XALENT.q` ([passants, véhicules]).
- `new/98g_image_rapide.js` (`XVUE`) : (1) les matrices ne sont recalculées que pour ce qui a bougé ; (2) les objets répétés passent par des copies triées selon la vue (originaux dans la couche `1<<30`) ; surface cachée dans le métro. Contrôle : `XVUE.coupe(true|false)` compare l'image avec et sans.
  **Leçon** : le moteur d'origine recalcule *toutes* les matrices à chaque image. Un objet ajouté plus tard, changé de parent, ou dont la matrice est écrite à la main doit donc être signalé : `add` est corrigé, une signature de la matrice est comparée, le parent est retenu. Sans cela, des morceaux disparaissaient au bout de 5 s (villa, versions 3.8 à 3.8c). Après toute modification : comparer au moins villa, piscine, wagon, avion, métro, fusée.
- `new/98h_nuit_en_ville.js` (`XNUIT`) : lumière chaude des réverbères sur les gens, voitures et fleurs. `new/98i_phare_celeste.js` (`XPHARE`) : Tour Céleste la nuit.
- `new/early/15a_facade@16_r_city.js` (tours de verre), `new/early/15b_public@16_r_city.js` (`EAUF`, eau des fontaines).
- `AVATAR.pose` : une valeur invalide (NaN) dans la marche rendait le personnage invisible jusqu'au prochain chargement ; les compteurs repartent maintenant de zéro tout seuls (3.8e).
- `new/99w_plan.js` (`XPLAN`, `window.__MC`) : la petite carte (niveaux 0 quartier, 1 ville, 2 région, 3 pays, 4 monde ; boutons + et − ; toucher = agrandir ; route conseillée en bleu). Le fond est peint petit à petit (`peint`, `vide(c)` pour le finir tout de suite) ; après 6 erreurs, l'ancienne carte revient. Le GPS des voitures lit `window.__MC.px` et `.cw`. Ne plus dessiner de noms sur les fonds : ils sont posés à part, sans se chevaucher (`window.__NO` = noms en plus).
- `new/97d_hall.js` (`XHALLI`) : halls d'immeuble ; `new/97e_eglise.js` (`XEGLISE`) : intérieur de l'église.
- **Sols des pièces presque noirs** : l'ombre peinte sous chaque immeuble (`window.__ombB`) recouvrait les pièces ; elle est cachée quand on est à l'intérieur (`PL.mode` pubIn ou bizIn). À surveiller pour tout nouvel intérieur.
- `txtTex` règle seule la taille du texte et la forme du panneau. Les panneaux d'une pièce portent `__eph` : leur texture est rendue quand on sort (3.8g).
- `fmtE` et `euro` : espace insécable avant € (3.8g).
- Vidéos : `film/ep/ote.py plan i,j-k` retire d'un plan filmé les images gênées par un mur ou un arbre (le plan reste marqué « ok »). `grande.py` fait `galerie/grande.html` (tous les épisodes à la suite). Ne jamais écrire `import assemble` : cela lance l'assemblage.
- Tournage : `REG.start` fixe la qualité (`GFX.C.sel='haute'`), sinon la qualité automatique descend et les ombres disparaissent. `assemble.py` garde les réglages lus au départ : le relancer après toute modification de `plans.py`.

## Étape 31 (25 décembre, cache 3.8g) — centre spatial, mémoire graphique, série terminée
- `new/97f_pas_de_tir.js` (`XPAS`) : refait tout le centre spatial dans le groupe créé par `XSPACE.build` (dalle, table, tour, bras `S.br` qui s'écartent quand `fly.t > -4`, mâts, réservoirs, hall, contrôle, musée, tribune, horloge `heure()`, projecteurs, parabole) et la fusée (`fusee()`, même structure que l'ancienne : `g, boost, flames, lt, core` ; propulseurs à ±9,4, flammes 2 à 5 = propulseurs). `window.__sol0(x,y)` = endroits bétonnés où rien ne pousse (lu par `libre` dans 93h et par `grassOk`).
- `new/early/00q_compact@01_core.js` (`XQZ`) : au moment de l'envoi à la carte graphique, normales sur 4 octets (2_10_10_10) et coordonnées de texture entre 0 et 1 sur 4 octets. Les tableaux du jeu ne changent pas. La bibliothèque three r128 de chaque page est corrigée une fois par `lib()` dans `build.py` (liste `LIB`). Un attribut marqué `__nq` n'est pas touché. Mesure (chromebook, après chargement) : tampons 706 → 572 Mo.
- `98h` : `ME.PL.view` restait « in » après être descendu de voiture, et la lumière des rues ne s'allumait plus à pied.
- `kitBuild` : l'enseigne d'un lieu est un panneau épais, placé devant les corniches.
- Banc : mémoire graphique mesurée avec `/tmp/gpu.js` (compteur posé avant la page : `python3 lv.py xload`) ; le rendu logiciel s'arrête vers 4 Go (sortie 11), le jeu se recharge alors tout seul.
- Vidéo : `esp:a-b` = images a à b du film de l'espace. Grande vidéo : jonction sans réencodage (`longue.py tout`), puis `grand_encode.sh` pour rester sous la limite d'envoi de la conversation (400 Mio par fichier, constatée).

## Étape 32 (25 décembre, caches 3.8h et 3.8i) — villes de nuit, abords des gares, films des villes
- `new/early/15a_facade@16_r_city.js` : vues de loin la nuit, les fenêtres éclairées sont regroupées par cases au lieu de disparaître (façades non vitrées). `98h` : `loin(m,k)` = lueur orange des rues vue de loin.
- 3.8i, `patches.py` (« places des gares ») : arbres sur les îlots `plaza` (allées) et `vide` (bosquets), et `BANDES[ville]` = terrains entre les voies et la première rue (rangée d'arbres côté rue + bosquets). Semis par `hash2`, donc sans changer le tirage du reste du monde. `93d_rues.js` : massifs, bancs, vélos et tables sur ces terrains.
- Vidéo : `film/ep/villes_site.py` surveille le tournage, monte chaque ville (`out/villes/`), prépare la version légère (`galerie/video/villes/`), le bloc `<!--VILLES-->` de la galerie et le kit ; s'arrête avec `/tmp/stop_villes`. `shorts_site.py` : versions verticales 1080×1920 (`galerie/video/shorts/`). Pause du tournage : `/tmp/pause_film` (lu entre deux lots). Refaire un plan : effacer `plans/F_<plan>` et `out/villes/<Ville>…`.

- `new/98j_aurore.js` (`XAUR`) : aurores refaites (rubans ondulants, programme de carte graphique) ; l'ancien groupe est exposé par `window.__AUR` (correction dans `patches.py`), l'ancienne animation est coupée par `window.__aur2`. Elles suivent la caméra, au nord de y = -78000, la nuit ; la neige se teinte de vert (`XT.postDay`).
- Palétuviers : espèce `paletuvier` dans `93b_arbres.js` (racines-échasses, racines aériennes) ; `99p_mangrove.js` : `window.__pal(L,P)` dessine en détail les plus proches et rend le reste à l'ancien module 89e. Eau des mangroves : `XMER.U.uMg` (0 à 1).
- Flocons : `SNOWF`, taille limitée à l'écran.

## Étape 33 (25 décembre, cache 3.8j) — gares
- `new/97g_gares.js` (`XGARE`) : `fait(1)` gare centrale (dôme, tour-horloge), `fait(0)` autres gares, `faitMag()` gares du TGV M ; trois modèles partagés par toutes les gares, posés dans `st.detail` par `pose(st)` ; l'ancien volume (`st.old`, repéré dans `patches.py`) reste pour la vue de loin. Région → pierre et toit (`PAL`, `region`). Petites pièces (`sd`, `v`, `ver`) cachées au-delà de `userData.lim`. Horloges : une seule image (`ckT`) redessinée à chaque minute du jeu.
- Le plan de la porte du hall est à 18 du centre du bâtiment, côté voies : la façade avant (`F`=17,7 ; verrière à 17,9) laisse un passage libre au milieu (`av`). La salle `LAY.gare` n'a plus de mur avant (`front:false`) : on voit dehors par la verrière (les vitres `gl` n'ont qu'une face).
- Contrôle hors du jeu : `/tmp/tg.js` compte sommets et triangles (bibliothèque : `lib/three.min.js` du site).

- `new/97h_aeroport.js` (`XAERO`) : aérogare en vagues (toile, bois, verre), tour de contrôle au radar tournant, hangars, passerelles d'avion, voitures garées ; `sol(x,y)` = zones bétonnées (`window.__sol0` combine celle du centre spatial, renommée `__solE`, et celle des aéroports). Terrain aplati sous les aéroports (`FLAT`), arbres tenus à l'écart (`inAirport` avec m = -200 devient 130), ronds-points remis à côté des aérogares.

## Étape 34 (25 décembre, cache 3.8k) — quais
- `new/97i_quais.js` (`XQUAI`) : travées répétées (types I central, O central avec escalier, S latéral, M TGV M), bancs, distributeurs, horloges, affiches, bacs, rampes, passerelle avec escaliers. Les anciens quais (`st.qv`) et l'ancienne passerelle (`st.fb`) restent pour la vue de loin.
- On marche vraiment dessus : `XT.sol(x,y,h)` donne la hauteur du sol artificiel (h = hauteur actuelle, null à l'apparition). Avant, `floorH` rendait 0 sur les quais. Tout nouveau sol artificiel se chaîne ainsi : `XT.sol=(prev=>(x,y,h)=>…)(XT.sol)`.
- `window.__quai(x,y)` : vrai sous un quai (les passants de la rue y sont cachés). `personP` et `spot` corrigés : les voyageurs prennent l'escalier, personne dans les marches.
- `villes_film.py` : `EXTRA` = un plan de nature par ville. `SANS=galerie bash pub.sh …` publie tout sauf ce dossier.

## Étape 35 (25 décembre, cache 3.8l) — barrage de Valmont, falaises, roche
- `new/early/06c_barrage@07_world_city.js` (`XBAR`) : terrain du barrage (lac plein, gorge, terre-pleins, bassins), repère local u (crête) et v (aval) ; `XRELZ` et `XWETF` sont enveloppés. `new/99b1_barrage.js` (`XDAM`) : voûte, crête où l'on marche, vannes, jets, coursives, tour de prise d'eau, belvédères, eau. L'ancien barrage est coupé dans `patches.py`.
- Falaises des cascades et des grottes : `XREL.sites/net/pres` ; `terrGeo` ramène les sommets proches sur l'arête (plus de pointes), `gHm` rend la hauteur exacte à cet endroit. `libre` (93h) et `grassOk` refusent la paroi.
- Roche (`override/11_r_terrain.js`) : troisième échelle de roche `kC` (grandes fractures), relief visible jusqu'à 6 500 u (`xBuB`, `xBkB`), roche moins claire, alpages verts sur les pentes douces.
- Essai du terrain hors du jeu : `/tmp/monde/fab.py` puis `node carte.js` (les modules 00 à 08 tournent seuls dans node ; `MONDE.ev('…')` lit n'importe quelle variable).

## Étape 36 (25 décembre, caches 3.8m à 3.8o) — ciel, électricité, rues, affiches
- `new/98c_ciel.js`, `XCIEL.NU` : nuages en volume. Une carte du ciel (projection stéréographique, 1536²) est peinte morceau par morceau, trois images se relaient en fondu ; `uNA`, `uNB`, `uNF` sont partagés avec les façades (`FACU`, reflet `cielV` dans 15a), la mer (99c) et les cascades (99a). Rien à recalculer ailleurs : lire ces trois valeurs.
- `new/99b2_electricite.js` (`XELEC`) : centrale de Valmont, 8 postes, 6 lignes, 490 pylônes, câbles tendus. `new/99b1_barrage.js` : voir étape 35.
- Bois lointains : images des arbres (`bbTex`, `bbMat`) refaites dans `patches.py`, acacias et baobabs lointains (`fk` dans 93b).
- `new/93d2_lampadaires.js` (`XLAMP`) : lampadaires détaillés près du joueur (deux styles selon la ville), modèle simple au loin (`override/15_r_traffic.js`). Le modèle détaillé se pose à y = 0.
- `override/15_r_traffic.js` : feux tricolores (mât, boîtier, casquettes, répétiteur pour piétons). **Leçon** : dans three r128, un objet répété doit avoir ses couleurs (`instanceColor`) *avant* sa première image, sinon il reste blanc pour toujours. Contrôle : `/tmp/coul5.py` (liste ceux dont la couleur est ignorée).
- `new/early/15c_affiches@16_r_city.js` (`AFFI`) : huit affiches de voyage dessinées une fois ; `AFFI.uv(i)`, `AFFI.arc()`, `AFFI.M`. Servent aux panneaux de rue, colonnes, abribus (`STREETF`) et quais (97i).
- Vérification du code entier : `/tmp/lint` (eslint 8, noms non définis). Trouvés et corrigés : `XSCR.nearest` (la télé ne s'allumait pas), amis sur la petite carte, grands animaux marins jamais créés, danse au bal, majordome qui amène la voiture, température du tableau de bord.
- Films des villes : `villes_film.py`, le halo de nuit ne prend que les lumières chaudes (sinon la neige brille comme un néon).

## Étape 37 (nuit du 25 au 26 décembre, caches 3.8p et suivants) — un monument par grande ville
- `new/early/07e_monuments@08_world_nature.js` : choisit dans chaque ville (sauf la Métropole, qui a la Tour Céleste) le parc le plus proche du centre, de préférence du côté du soleil (`XMOP[ville] = {x, y, a}`, `a` = direction vers l'extérieur) ; `PARKS[i].kind = 'monument'`. Ajoute douze nœuds au réseau des piétons (`SWN`, marque `mo`) : les passants font le tour de la place, s'arrêtent et regardent.
- `new/97j_monuments.js` : `XMOG` = les formes seules (fabrique `MK` : surface, tour, tube, barre, boîte, cristal ; un sommet porte `ma` = lueur, métal, rugosité, pierre ; une seule matière pour tout). `XMONU` = placement, obstacles, `sol` (marches, terrasses, rampe en spirale de Valmont), ascenseurs (`top`), panneau, carnet du voyageur (sauvegarde `monu`), carillon à chaque heure, `conseil()` (réponse à « Que visiter ? »), entrées « Trouver › Monuments » avec taxi. Construit à l'approche (moins de 18 000 u), un à la fois.
- Voir les formes sans le jeu : page de contrôle avec three.min.js et la première partie du fichier (coupée à `const XMONU=`), rendu logiciel de Chrome ; planche des vingt en huit secondes, de jour (`n=0`) et de nuit (`n=1`). Beaucoup plus rapide que le banc.
- Films : plan `vN_monu` (`VILC(n,'monu')` dans `aide.js`, heure et angle par ville), titre en bas, nom du monument ensuite. `villes_site.py` remonte un film quand un de ses plans est plus récent.
- `tests/monde/` : le monde seul dans node (`fab.py`, `mem.js` = mémoire gardée par module). Mesure du 25 décembre : 618 Mo dans node, dont 262 pour `07c_world_blocks` (immeubles, portes, trottoirs) ; dans Chrome, après nettoyage, 704 Mo d'objets et 550 Mo de tableaux (édition Chromebook). C'est la première piste si le jeu est trop lourd sur un petit appareil.
- **Construction sans à-coup** (`MKQ`, `debut`, `avance`, `pose`, `fait` dans 97j) : la forme d'un monument est calculée quelques millisecondes par image, puis envoyée d'un coup ; pire étape 16 ms au lieu de 300 ms. Contrôle : `tests/monuments/lent.js` (le résultat doit être identique à la version d'un seul bloc).
- **Carnet du voyageur** : application « 🗼 Monuments » du téléphone (`XMONU.carnet`, `XT.phoneApps.carnet`). À pied ou en taxi (`taxi(e)`), récompense au vingtième.
- `new/99y_serre.js` (`XSERRE`) : après le démarrage, resserre les tableaux trop grands et libère les index qui ne servent plus.
- **Mémoire, 3.8r** : listes des trottoirs raccourcies (`sideLink`, `crossNodes` libérés), index des rails des usines en `PHash` libéré après 45 s, index des rails des entreprises calculé une seule fois (avant, une copie par train : le jeu se figeait en créant une entreprise).
- `live.py` : `JSGC=1` (mémoire exacte après nettoyage), `HSAMP=1` puis commande `hs` (quelles fonctions gardent la mémoire), commande `gc`.
- `film/ep/monuments_film.py` puis `monuments_site.py` : film « 20 monuments géants » (52 s, large et vertical), monté sur les mesures de la musique, à partir des plans `vN_monu`.

## Étape 38 (26 décembre, caches 3.8r et 3.8s) — rues, trottoirs, façades, boutiques
- **Trottoirs sans encombre** : `STREETF.cote0/cote(c,B,si)` (93d) donne la liste des objets d'un côté de pâté de maisons ; chaque objet glisse jusqu'à une place libre (`OC`, `RZ`, `RS`, `GLI`, occupation dans `P.oc[si]`). Contrôle : `tests/vues/cote.js` (0 chevauchement sur 102 584 trottoirs). Côtés : 0 et 2 = lampadaires, 1 et 3 = arbres.
- `new/93e_trottoir.js` : `window.__evite(x,y,…)`, les passants contournent le mobilier (11,7 % de passages à travers un objet avant, 0,3 % après). Contrôle : `tests/live/surroute.js`, `tests/vues/routesuivi.py villes secondes`.
- `new/93b_arbres.js` : arbres d'avenue au tronc haut (`chene_v`, `hetre_v`, `erable_v`, `manguier_v`, `flamboyant_v`, `sapinN_v`), aussi de loin ; on voit enfin les vitrines dessous.
- `new/early/15a_facade@16_r_city.js` : halls (`HALL_GLSL`, `hallC`) au pied des tours, étagères sur les murs des boutiques, briques et pierres de taille vraies (`APP` : largeur, hauteur, joint, teintes min et max, relief, couleur du joint, force), grain fin du béton, métal lisse. **Changer la clé de cache** (`fac3`) à chaque retouche du programme.
- Chaussées `RUEX` (traces, rustines, fissures, plaques, avaloirs), trottoirs `PAVX`, places `PLAX`, grain `FINR`. Ne pas baisser la rugosité dans les traces de roues : la route brille en bandes.
- `new/98h_nuit_en_ville.js` : la lumière chaude reste au niveau de la rue, rues lumineuses vues du ciel (`UH`), dôme orange au-dessus des villes (`DOME`).
- `new/97ba_vetements.js` (`XVET`) : vêtements sur cintres (`g`, `cintre`, `rail`) et mannequins habillés (`mannequin(B,x,y,z,cap,tenue,couleurs)`, tenues `robe`, `tee`, `veste`, `jupe`, avant vers +z).
- Enseignes : `signTexK` réduit la lettre jusqu'à ce que le nom entre en entier.
- **Voir sans le jeu** (Chrome sans fenêtre, quelques secondes, possible pendant un tournage) : `tests/vues/`. Façades : `facades_fab.py` puis `facades_vue.sh sortie.png "st=N&x=…&z=…&n=1"` ; rues : `rue_maj.py` puis `rue_vue.sh` ; vêtements : `vetements_fab.py` puis `vetements_vue.sh`. Les pages attendent `three.min.js` à côté d'elles (dossiers `/tmp/fac`, `/tmp/rue`, `/tmp/vet`).
- L'édition ULTIME lisait `dayK`, qui n'existait pas : ses finitions (heure dorée) ne tournaient jamais. C'est `DAY.dayK`.
- Zone d'échange : après un redémarrage de la machine, `swapon /swapf`.

### Fluidité (3.8s) — mêmes images, beaucoup moins de travail (mesures sur le banc, rue de Port-Azur)
- **Lampes** (`new/early/00r_lampes`, `XLUM`) : 25 lampes ponctuelles étaient calculées pour chaque point de l'image, dont une par hôtel du monde, éteintes ou à 100 km. Seules les `XLUM.K` plus utiles restent (3 ; 5 en ULTIME), complétées par des lampes éteintes : leur nombre ne change jamais, donc aucun programme n'est refait. Toute nouvelle `THREE.PointLight` est prise en compte toute seule.
- **Tri du monde** (`new/98g4_tri.js`, `XTRI`) : `scene.children` est remplacé, le temps du dessin, par les objets utiles (≈ 800 sur 17 200). Une bulle par objet immobile, revue chaque seconde ; ce qui bouge ou change est toujours gardé. Contrôle : `tests/vues/tri.py` et `tests/vues/special.py plan1,plan2…` (image avec et sans tri, écart attendu : 0 pixel). `XTRI.on=false` pour comparer, `XT.sansTri` pour couper.
- **Envois** (`new/early/00s_envois`, crochet `__IR`) : pour les objets répétés, seuls les exemplaires montrés sont envoyés : 4 080 Ko → 263 Ko par image. Contrôle : `tests/vues/envois_egalite.py`, `tests/live/envois.js`.
- **Programmes** (`new/99y1_sans_a_coup.js`, `XPRE`, crochets `LIB2` de `build.py`) : préparés en parallèle derrière l'écran de chargement, puis au calme pendant le jeu ; un petit objet nouveau attend son programme, un grand jamais. Il faut l'extension `KHR_parallel_shader_compile` : elle n'existe pas sur le banc, on l'imite avec `EXTRA='window.__PRFAUX=400;' bash film/relance.sh`. Page d'essai seule : `tests/programmes/`. Interrupteur : `?sync`.
- **Ombres de contact** (`new/98g2_ombres_contact.js`, `XAO`, qualités Ultra et plus) : la seconde passe ne refait plus les ombres du soleil et s'arrête à 1 100 u.
- `build.py` : `LIB` à `LIB4` = retouches de la bibliothèque 3D, posées une seule fois dans chaque page.
- Calcul du dessin : 37 → 21 ms par image ; logique du jeu : 13,5 → 12,7 ms. Leçon : chercher d'abord ce qui est fait pour rien (`tests/vues/profil.py dessin|jeu`).

### À-coups (3.8t) — ce qui bloquait une image de temps en temps
- Mesurer : `python3 tests/vues/a_coups.py marche,voiture,campagne,avion` (médiane, p95, p99, pires images et fonctions en cause). **Leçon : en mode régie (`REG`), `performance.now()` est figé** ; les travaux « 3 ms par image » n'y finissent jamais ou d'un coup. La mesure remet la vraie horloge.
- **Corps légers** (`new/93e_humains.js`, `leger`) : l'ancien corps, caché sous le nouveau, coûtait 25 à 30 ms par personne ; il n'est plus fabriqué (sauf si les corps modernes sont coupés, ou avec `plein:1`).
- **Intérieurs** : montés en plusieurs images (`B.jobs`, `B.une`, `B.avance(ms)`, `B.fin`) ; `enter` termine ce qui manque. Une nouvelle décoration doit passer par `B.jobs.push(()=>…)`. Une seule façade de magasin par image. Temps de chaque lieu : `tests/vues/interieurs_temps.py`.
- **Habitants** (`new/99l_habitants.js`) : quatre créés par image, un seul trajet cherché par image.
- **Itinéraires** (`XIA.startEdge/goalNode/route`) : voies et carrefours rangés par carrés de 600 u, recherche A* ; mêmes réponses que l'ancienne (70 trajets comparés, `tests/live/itineraires.js`), 5 ms → 0,5 ms pour trouver la voie de départ.
- **Carte du monde** : mise en page seulement quand on l'ouvre. **Panneaux** : 300 objets vérifiés par image au lieu de tout le pays toutes les 20 s.
- **Écran noir en qualité basse (réparé en 3.8v)** : une matière partagée par des objets répétés avec et sans couleurs propres faisait lever une erreur en plein dessin ; l'image cachée du compositeur restait branchée, et dès que la qualité descendait à 0 toute seule (appareil lent), tout partait dans cette image : écran noir. Réparé trois fois : `LIB5` dans `build.py` (deux programmes si besoin), `render3D` revient toujours à l'écran, `XFRAME` débranche l'image cachée après une erreur. **Leçon : le banc (`REG`) garde la qualité haute et passe les menus. Avant de publier, jouer aussi comme un vrai joueur, sans crochet : `tests/vues/joueur_reel.py chromebook,mobile,gratuite`, et regarder la qualité 0 : `tests/vues/qualites.py`.**
- **Filet de sécurité** (`new/99y0_filet.js`) : une position ou un angle invalide reprend la dernière bonne valeur (sinon le personnage et la caméra disparaissaient pour toujours).
- Page qui ne répond plus sur le banc : `lv.call(c='pile0')` avant, puis `lv.call(c='pile')` donne l'endroit du calcul en cours.

## Vidéos et dossier ULTIMATE
- `film/espace.py` (24 images/s, une vraie image par pas de temps) puis `film/montage.py 24 sortie.mp4`. `film/ville.py nom` (trois images clés par plan avec leur profondeur, `vue` calcule le mouvement de caméra) puis `film/monter.py nom style "Titre" "Sous-titre" sortie.mp4`. Plans dans `film/plans/nom.js`, bandeaux dans `film/plans/nom.txt`. Musique calculée : `son.py`, `son2.py`.
- Une extension Chrome charge le jeu trois fois plus lentement que le site (170 s contre 60 s sur le banc) : mêmes fichiers, mais le ramasse-miettes tourne beaucoup plus souvent dans une page d'extension. Mesurer : `tests/vues/chargement_reel.py <url> <s>`.
- `ultimate/ext.py` (extensions Chrome à partir des pages publiées), `ultimate/ultimate.py` (zip complet, arrêt si un secret est trouvé).
- Banc : 6 Go de mémoire d'échange (`/swapf`) évitent les coupures en ville.

## Les quatre sites (26 décembre 2026)

- **TGVM Studio** (dépôt `jean.github.io`, branche main) reste le site complet. Trois sites séparés sont fabriqués à partir de lui : `tgvm-videos` (galerie, 79 vidéos, images), `tgvm-fichiers` (documents, applications Android, Mes fichiers), `tgvm-jeu` (les 8 éditions). Copies locales : `/home/claude/sites/<nom>`, branche `gh-pages` (GitHub allume le site tout seul sur cette branche).
- `sites.py` refait les trois dossiers et s'arrête si un texte attendu manque ; `sites.sh "message"` les publie. `sync.sh` et `pub.sh` font tout d'un coup : rien à lancer en plus.
- Les vidéos ne sont plus dans le Studio (il est passé de 990 à 157 Mo). `galerie/video` y est un raccourci local ignoré par git, vers `sites/tgvm-videos/video` ; les pages publiées lisent `../../tgvm-videos/video/…`. Pour ajouter une vidéo : la mettre dans `galerie/video/…` comme avant, puis `pub.sh`. Limites : 100 Mo par fichier, 1 000 Mo par site (celui des vidéos en est à 853).
- Les quatre sites ont la même origine : même sauvegarde, même coffre « Mes fichiers ». Donc un `id` différent dans chaque manifeste (avec `"./"` Chrome les prenait pour la même application) et un nom de cache différent dans chaque `sw.js`, qui n'efface que les siens.
- Un visiteur (ni `tgvm_studio`, ni `tgvm_crea` dans la mémoire de l'appareil) ne voit que la version gratuite sur `tgvm-jeu`, et aucun lien vers TGVM Studio sur `tgvm-videos` et `tgvm-jeu`.
- Essai à la même adresse que sur GitHub : `python3 /home/claude/sites/serveur.py 8899` (copie dans `tests/vues/serveur_sites.py`), puis `tests/vues/sites.py` (vidéos, liens, identités, caches) et `tests/vues/jeu_seul.py visiteur,toi`.

### 3.9a — entrée de la villa et livraison par camion (26 décembre)
- Entrée de la villa : la cour pavée était désactivée par un commentaire resté sur la même ligne ; la rampe du terrain autour de la villa passe de 30 à 75 (plus de crevasse), la route suit le terrain (`gH`) et finit sur une dalle évasée ; herbe du domaine dans la matière du relief (`override/11_r_terrain.js`, « domaine de la villa »).
- `new/99x3_livraison.js` (`XLIV`) : `neuve(o)`, `amener(o)`, `objet(id)` ; chemin au plus court sur une grille de 7, file d'attente `Q`, étapes va / pose / part. Sans passage, dépôt direct. Essai : `tests/vues/livraison_reel.py edition [mobile]`.
