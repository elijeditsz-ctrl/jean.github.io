# Dossier final complet 3.3 : contenu + mise en page (HTML), puis PDF par Chromium
# python3 dossier/dossier.py  ->  dossier/DOSSIER-FINAL-COMPLET-3.3.pdf
import base64,html,io,sys
from PIL import Image
D='/home/claude/atelier/dossier/';PHOTO='/home/claude/atelier/shots/fam/Photo de famille SYMPHOR et tous les trains.jpg'
def b64(p,w):
    im=Image.open(p).convert('RGB');im=im.crop((60,60,im.width,im.height-70));im.thumbnail((w,w));b=io.BytesIO();im.save(b,'JPEG',quality=86);return 'data:image/jpeg;base64,'+base64.b64encode(b.getvalue()).decode()

# (numéro, titre, nouveau ?, ancienne lettre, aujourd'hui, [à faire], réussi si)
T=[
('Murs, bâtiments et lieux',[
 (1,'Les murs',1,'','Les façades sont surtout des images posées sur des formes simples. De près, les murs sont plats et lisses, et beaucoup de murs intérieurs sont vides.',[
  'De vraies matières selon le quartier : brique, pierre, enduit, béton, bois créole, tôle, verre.',
  'Du relief et de l’usure : joints, fissures, coulures sous les fenêtres, mousse en bas, peinture qui s’écaille.',
  'De l’épaisseur : fenêtres en retrait, appuis, volets, corniches, balcons avec garde-corps, gouttières.',
  'À l’intérieur : peinture, papier peint, carrelage, lambris, plinthes, prises, interrupteurs, cadres et miroirs.',
  'Dehors : murets, clôtures, grilles et portails autour des maisons.'],
  'à un mètre d’un mur, dans six quartiers différents, on voit le relief et aucune image étirée.'),
 (2,'Les bâtiments',1,'','Tous les immeubles s’ouvrent, mais leurs formes se répètent et les toits sont souvent plats et vides.',[
  'Au moins douze familles : immeuble ancien, maison créole, immeuble moderne, tour de verre, entrepôt, maison avec jardin, résidence, hôtel de bord de mer…',
  'Des toits variés : tuiles, tôles, cheminées, antennes, climatiseurs, terrasses, jardins, panneaux solaires.',
  'Des rez-de-chaussée vivants : vitrines, enseignes, stores, terrasses de café.',
  'La nuit : fenêtres allumées pièce par pièce, rideaux, silhouettes derrière les vitres.',
  'Des bâtiments publics qu’on reconnaît tout de suite : école, mairie, hôpital, pompiers, police, stade, marché couvert, bibliothèque.'],
  'dans une rue, on ne voit pas deux fois le même immeuble à la suite.'),
 (3,'Les intérieurs',0,'C','Hall, étages, ascenseur et quatre niveaux de luxe existent, avec un seul plan d’appartement par niveau. Les nouveaux meubles de la SYMPHOR (canapés, lit, bar, piano, bibliothèque, plantes) peuvent servir partout.',[
  'Plusieurs plans : studio, trois-pièces, duplex, loft, villa, bureaux.',
  'Des couloirs avec plusieurs portes par étage.',
  'Mettre les nouveaux meubles dans les appartements, hôtels, restaurants, bureaux et magasins.',
  'De vrais magasins : rayons, produits, caisses, vendeurs et clients.',
  'Des cuisines et salles de bains complètes, des lampes qu’on allume, des placards qu’on ouvre.'],
  'dix immeubles de quartiers différents ont dix intérieurs différents.'),
 (4,'La disposition des lieux',1,'','Les commerces sont répartis dans la ville sans logique de quartier. On les retrouve difficilement.',[
  'Des quartiers avec un rôle : centre commerçant, affaires, port, zone industrielle, maisons, étudiants, bord de mer.',
  'Des rues commerçantes et des centres commerciaux, avec les magasins regroupés par type.',
  'Des places, des parcs, des marchés, des aires de jeux, des parkings, des pistes cyclables.',
  'Les écoles près des maisons, les usines loin du centre, les gares reliées au métro, aux bus et aux taxis.',
  'Des équipements de rue : bancs, lampadaires, abribus, feux, panneaux, poubelles, fontaines, kiosques, bornes de recharge.'],
  'on devine où aller sans ouvrir la carte.')]),
('Personnages et intelligence artificielle',[
 (5,'Les PNJ : corps, visages, gestes',0,'T','Les passants proches sont remodelés (visage, yeux, mains, baskets) et il y a des silhouettes féminines. Le personnel des trains et les personnages de mission ont encore l’ancien visage.',[
  'Le nouveau visage et le nouveau corps pour tout le monde : barmans, serveurs, conducteurs, vendeurs, personnages de mission.',
  'Mes propres modèles 3D, d’un seul tenant, sans aucune jonction visible.',
  'Des enfants, des personnes âgées, des corpulences différentes, des tenues selon le métier et la météo.',
  'Des démarches et des gestes variés : téléphone, salut, course, danse, assis, porter un sac.',
  'Des visages qui bougent : regard, sourire, lèvres qui suivent la voix.'],
  'dans une foule de trente personnes, on ne trouve pas deux fois la même.'),
 (6,'Une vraie IA pour les PNJ importants',0,'','Les personnages ont des répliques écrites. Forge Libre contient déjà un moteur d’IA qui tourne dans le navigateur : il peut servir au jeu.',[
  'Des conversations libres avec les personnages importants : majordome, famille, associé, banquier, maire, patrons rivaux.',
  'Un caractère, une humeur et une mémoire : ils se souviennent de ce que tu leur as dit.',
  'Ils agissent : rendez-vous, conseil, offre d’emploi, prêt, défi.',
  'Une IA locale et gratuite sur les appareils assez puissants, et de bonnes réponses écrites en secours sur les petits Chromebook.',
  'Des réponses toujours adaptées aux enfants.'],
  'après dix minutes de discussion avec trois personnages, chacun se rappelle un détail.'),
 (7,'Une vraie vie pour les PNJ',0,'','Ils ont des trajets et des routines, mais pas de vrai budget.',[
  'Un métier, un salaire, un logement, des horaires, des amis, des loisirs.',
  'Ils dépensent leur argent chez toi ou chez tes concurrents, selon le prix, la qualité et la réputation.',
  'Ils te recommandent des magasins, te donnent leur avis et marquent le lieu sur ta carte.'],
  'on peut suivre un habitant du matin au soir et comprendre sa journée.'),
 (8,'Ton personnage détaillé',0,'J et K','La silhouette féminine est faite (taille, poitrine, hanches, épaules). Les coiffures, barbes et lunettes ne s’affichent que sur l’ancien corps.',[
  'Coiffures, barbes et lunettes modelées pour la tête détaillée, bien fixées quand elle bouge.',
  'Cheveux longs par défaut quand « féminin » est choisi.',
  'Vérifier les vêtements en marchant, de face, de profil et de dos.'],
  'chaque réglage du créateur se voit sur le personnage détaillé.'),
 (9,'Les voix',0,'H, M et P','Les personnages parlent avec la voix du navigateur. Ta première note vocale (2,8 secondes) est trop courte.',[
  'Recevoir une à deux minutes de ta voix, au calme.',
  'Fabriquer ta voix pour ton personnage, puis des voix différentes pour les autres.',
  'Ajouter la voix off à la vidéo tutoriel.'],
  'ton personnage parle avec ta voix, et les autres ont chacun la leur.')]),
('Nature et animaux',[
 (10,'Les animaux',0,'I et T','Les animaux existent dans tout le pays, mais leurs formes restent simples et leurs mouvements raides. Les mangroves n’ont pas encore leurs animaux.',[
  'Du poil en relief, des plumes et des écailles, avec beaucoup plus de polygones.',
  'Des queues, oreilles et crinières qui bougent avec la vraie physique.',
  'Des corps d’un seul tenant, sans articulation visible.',
  'Plus d’espèces et de vrais comportements : troupeau, chasse, fuite, repos, petits avec leur mère.',
  'Dans les mangroves : crabes, hérons et crocodiles.',
  'Des animaux de compagnie qui te suivent.'],
  'de près, un chien qui marche ressemble à un vrai chien.'),
 (11,'Le relief du sol',0,'','Le sol a maintenant de l’herbe, des fleurs et des cailloux, mais la carte reste trop plate.',[
  'Des creux, des bosses, des collines, des monts, des ravins, des crevasses, des fosses, des trous, des falaises.',
  'Des grottes où l’on peut entrer, avec stalactites, lacs souterrains et chauves-souris.',
  'Un relief irrégulier et naturel, différent dans chaque région.',
  'Les villes, les routes et les voies gardent un sol stable.'],
  'en marchant cinq minutes dans la campagne, le terrain change sans arrêt.'),
 (12,'L’eau au maximum',0,'','La mer a des vagues et des courants. Il n’y a pas encore de vraies cascades.',[
  'Des cascades et de grandes chutes d’eau, avec brume, écume, arc-en-ciel et son.',
  'Une mer plus belle : transparence, écume sur la plage, reflets, couleurs selon la profondeur.',
  'Des rivières avec du courant, des rapides et des galets ; des lacs de montagne.',
  'Un monde sous-marin : coraux, poissons, épaves.'],
  'on entend et on voit une cascade avant d’arriver devant.'),
 (13,'Les arbres et les plantes',0,'T','Les troncs sont refaits (écorce, racines). Il reste peu d’espèces.',[
  'Plus d’espèces par région, un feuillage plus dense, des tailles et des couleurs variées.',
  'Un léger mouvement dans le vent, des feuilles qui tombent, des champs cultivés.'],
  'chaque pays a sa propre forêt.'),
 (14,'La carte à 100 000 km²',0,'A et B','La carte fait environ 25 000 km². Toute la géométrie des voies et des routes est encore construite au démarrage.',[
  'D’abord : construire seulement la zone autour de toi (environ 10 km) et la libérer quand tu t’éloignes.',
  'Ensuite : agrandir le pays et ses voisins, avec de nouvelles villes, lignes, routes, massifs et îles.'],
  'la carte est quatre fois plus grande et la mémoire ne dépasse pas 1,2 Go sur Chromebook.')]),
('Entreprises et économie',[
 (15,'Plus d’entreprises',1,'','Il y a déjà 39 types d’entreprises, usines comprises.',[
  'Seize nouveaux types : élevage et fromagerie, pêche, bâtiment et travaux, télécoms, banque, assurance, parc d’attractions, zoo et aquarium, journal, centre commercial, circuit de karting, camping, recyclage, agence d’architecture, livraison par drone, tourisme spatial.',
  'Pour chacune : son bâtiment, son intérieur, ses métiers, ses produits, ses clients et ses améliorations.',
  'Des franchises, des filiales et une bourse simple à comprendre.'],
  'deux entreprises différentes ne se jouent pas de la même façon.'),
 (16,'Des concurrents plus forts',1,'','Dix concurrents ont un patron, une stratégie et des attaques (prix, publicité, rachats), et les éditions payantes ont un géant par secteur.',[
  'Au moins vingt-cinq concurrents, avec un niveau de difficulté à choisir : facile, normal, dur, impitoyable.',
  'Ils réagissent à ce que tu fais : ils baissent leurs prix, copient tes produits, débauchent tes employés, ouvrent en face de chez toi, s’allient contre toi.',
  'Chaque patron a un visage et un caractère. On le rencontre en réunion ou en soirée, et on peut discuter avec lui (chantier 6).',
  'Leurs sièges, leurs magasins et leurs trains existent sur la carte. Ils grandissent, et ils peuvent aussi faire faillite.',
  'Des règles justes et un classement clair, sans triche de l’ordinateur.'],
  'en difficulté « dur », on perd si on ne réagit pas.'),
 (17,'Des entreprises plus réalistes',0,'','Les employés sont surtout des chiffres dans un menu.',[
  'Un vrai recrutement : candidats, entretien, salaire, formation.',
  'Un moral d’équipe : congés, primes, disputes, démissions.',
  'On voit les employés travailler et les clients entrer, choisir et payer.',
  'Des stocks, des livraisons et des comptes simples à lire.'],
  'en entrant dans ton magasin, on comprend s’il marche bien, sans ouvrir de menu.'),
 (18,'Retrouver les magasins facilement',0,'','Il faut les chercher en ville ou fouiller la carte.',[
  'Une recherche par nom ou par type, sur la carte et sur le téléphone.',
  'Un trajet dessiné au sol, des favoris, les horaires d’ouverture.',
  'Des PNJ et des panneaux qui indiquent le chemin.'],
  'on trouve n’importe quel magasin en moins de trois touches.'),
 (19,'Les tours : gestion après achat',0,'D','Les tours s’achètent et rapportent de l’argent chaque heure.',[
  'Renommer sa tour, avec une enseigne lumineuse à son nom.',
  'Un écran de gestion : occupation, loyers, travaux, étages de luxe.'],
  'nom, loyers et travaux sont gardés après avoir fermé le jeu.'),
 (20,'Les îles privées',0,'E','Phare, plage, héliport, yacht et piscine existent. La villa a un seul style.',[
  'Choisir le style et les couleurs de la villa, et visiter l’intérieur.',
  'Arriver en hélicoptère, inviter des amis, louer l’île quand tu n’y es pas.'],
  'deux îles achetées peuvent être complètement différentes.')]),
('Trains, avions, bateaux et fusée',[
 (21,'Les trains et le métro',0,'V','La SYMPHOR et le TGV M sont refaits dedans et dehors. L’extérieur de tous les autres trains est refait. Le métro est refait.',[
  'Les intérieurs des autres trains au même niveau : TGV Duplex, ICE, Ouigo, Eurostar, Shinkansen, TER, tram…',
  'Le dessous des trains (bogies, freins, câbles), les rails et les caténaires plus détaillés.',
  'Des gares plus vivantes : annonces, contrôleurs, boutiques, voyageurs avec bagages.'],
  'chaque train a son propre intérieur.'),
 (22,'Les avions',0,'U','L’avion penche maintenant du bon côté, et les sièges et hublots sont refaits.',[
  'Une première classe, des tablettes, les repas, la lumière de nuit, les hôtesses et stewards.',
  'Un poste de pilotage détaillé, au niveau de celui de la SYMPHOR.'],
  'on reconnaît la classe où l’on voyage au premier coup d’œil.'),
 (23,'La fusée et l’espace',0,'G','Les lancements et le vol jusqu’à 40 km d’altitude fonctionnent.',[
  'Un intérieur visible et détaillé : poste de pilotage, sièges, hublots, astronautes, objets qui flottent.',
  'La vue de la Terre ronde depuis l’orbite, avec la carte du jeu dessus.',
  'Une station spatiale à visiter, une sortie dans l’espace, le retour de la capsule filmé.'],
  'on fait un vol complet, du décollage à la station, puis le retour.'),
 (24,'Les bateaux dans la houle',0,'F','La houle et les courants agissent sur le nageur, pas encore sur les bateaux.',[
  'Les bateaux montent, descendent et penchent avec les vagues ; le courant les déporte.',
  'Des gerbes d’eau à l’avant, et des vagues qui se cassent sur les plages.'],
  'par tempête, le yacht tangue sans jamais passer sous l’eau.')]),
('Graphismes et réglages',[
 (25,'Un écart plus fort entre les éditions',0,'T et X','Les éditions fortes ont déjà plus de détails, mais la différence ne saute pas assez aux yeux.',[
  '<b>ULTIME</b> : tout au maximum, reflets et ombres les plus fins, foule et nature les plus denses.',
  '<b>ULTRA, Gamer-Pro et Mac</b> : presque tout, avec un réglage qui protège la fluidité.',
  '<b>Chromebook</b> : belle et fluide, avec les mêmes trains et les mêmes lieux.',
  '<b>Mobile et Gratuite</b> : légères, mais propres.',
  'Un écran qui montre clairement ce que chaque édition ajoute.'],
  'sur deux captures côte à côte, on reconnaît l’édition tout de suite.'),
 (26,'Textures, lumière et reflets',0,'W','Les trains ont de vrais reflets d’horizon et des matières nettes. Le reste du monde ne les a pas encore.',[
  'Des textures plus fines là où on les voit de près : bitume, tissus, vitres, carrosseries.',
  'Les reflets d’horizon des trains aussi sur les voitures, les avions et les façades en verre.',
  'De plus belles ombres proches, un ciel moins blanc, de vrais couchers de soleil.'],
  'aucune texture floue ou étirée à moins de deux mètres.'),
 (27,'Réglages, chargement et stabilité',0,'A et X','Sur Chromebook, la mémoire est descendue à environ 1,1 Go. Le chargement reste long.',[
  'Un chargement plus court, au démarrage et en changeant de ville.',
  'Pas de saccades quand il y a beaucoup de monde ou de véhicules.',
  'Des réglages propres à chaque édition, et des commandes claires partout.'],
  'temps de chargement et images par seconde mesurés sur les huit éditions.')]),
('En ligne, vidéos et applications',[
 (28,'Le jeu en ligne en vrai',0,'L','Le module en ligne est refait : huit relais à la fois, reconnexion automatique, bouton « Tester ma connexion ». Il marche sur mon banc d’essai, avec dix joueurs simulés. Il n’a pas encore été essayé entre deux vraies maisons.',[
  'Une vraie partie par Internet, entre deux appareils et deux éditions différentes.',
  'Corriger ce que ce test montrera, puis essayer à plus de joueurs.'],
  'deux joueurs se voient bouger, discutent et font une course.'),
 (29,'Les vidéos',0,'N, O et P','La vidéo 3.2 (6 min 36) existe. Les autres ne sont pas commencées.',[
  'Métropole, Valneige, Tropica et Port-Azur : une minute chacune. Les autres grandes villes : trente secondes.',
  'La faune et la flore : trente secondes.',
  'La grande vidéo complète de 25 minutes, en 1080p, avec musique, chapitres, titre et description pour YouTube.',
  'La même vidéo en 25 épisodes de 59 secondes, une étape importante par épisode (plan ci-dessous).',
  'La vidéo tutoriel, avec voix off quand ta voix sera prête, et un lien vers elle dans le jeu.'],
  'chaque vidéo se lit avec le son, à la bonne durée, prête pour YouTube.'),
 (30,'Forge Libre',0,'R','Six jeux instantanés, plusieurs projets, sauvegarde automatique.',[
  'De nouveaux jeux instantanés : course de voitures, puzzle, défense de tour, plateforme, foot.',
  'Une IA plus rapide et plus forte, qui corrige ses erreurs toute seule.',
  'Un essai réel de l’IA sur ton Chromebook, avec la vitesse mesurée.'],
  'un jeu demandé en une phrase se lance et se joue sans erreur.'),
 (31,'APK Android et dossier ULTIMATE',0,'Q et S','TGVM Studio s’installe déjà comme une application. Le projet Android est prêt, mais pas compilé.',[
  'Fabriquer l’APK du jeu et celui de TGVM Studio. En option : le Play Store (25 $, une seule fois).',
  'Refaire le dossier ULTIMATE avec la version 3.3, les vidéos et les extensions, sous 400 Mo.'],
  'l’APK s’installe sur un téléphone et le jeu démarre.')]),
]
EP=['Bienvenue dans le monde','Créer ton personnage','Premiers pas en ville','Le téléphone et la carte','Ton premier travail','Manger, dormir, rester en forme','Prendre le métro','Prendre le train','Conduire une voiture','Acheter ton premier logement','Rencontrer les habitants','Créer ton entreprise','Recruter et gérer ton équipe','Battre les concurrents','Acheter ton premier train','Piloter le TGV M','Découvrir la SYMPHOR n° 1','La lévitation et le boost EM','L’avion et le jet privé','La mer et le yacht','Les tours et les îles privées','La nature et les animaux','La fusée et l’espace','Jouer en ligne avec tes amis','Devenir une légende']
FAIT=['<b>SYMPHOR n° 1 et TGV M, dedans</b> : voûte étoilée qui passe en vitesse lumière pendant le boost, salons, lit, bars, piano, cinéma, bibliothèque, escalier de verre, colonne de plasma, poste de pilotage avec écrans en direct, salle du réacteur.',
 '<b>SYMPHOR n° 1, dehors</b> : blanc, or, turquoise et traces rouge-rose ; nez plus réaliste, vraies vitres, portes en relief, phares. Ton wagon privé est identique aux autres vu de l’extérieur.',
 '<b>Lévitation et boost EM</b> : bobines lumineuses, éclairs, anneaux, traînée, voie qui s’allume devant le train, son.',
 '<b>Tous les autres trains</b> : vitres, portes, phares et reflets refaits, voyageurs visibles, fenêtres éclairées la nuit.',
 '<b>Métro</b> : rames, portes, stations, tunnels et cabine refaits.',
 '<b>Jeu en ligne</b> : trois vraies pannes trouvées et corrigées, et l’édition gratuite peut jouer en ligne.',
 '<b>Avions</b> : ils penchent du bon côté ; sièges, hublots et classe Affaires refaits.',
 '<b>Sol, arbres, passants</b> : herbe en relief, fleurs, cailloux, troncs, visages, silhouettes féminines, membres arrondis.',
 '<b>Mémoire et stabilité</b> : environ 1,1 Go au lieu de 1,6 Go sur Chromebook, et une erreur ne fige plus le jeu.']
ORDRE=[('1','Le relief du sol et l’eau','11, 12'),('2','Les murs, les bâtiments, les intérieurs et la disposition des lieux','1 à 4'),('3','Les PNJ, ton personnage, les animaux et les plantes','5, 8, 10, 13'),('4','La vraie IA et la vie des PNJ','6, 7'),('5','Plus d’entreprises, des concurrents plus forts, les magasins, les tours et les îles','15 à 20'),('6','La fusée, les bateaux, les avions et les autres trains','21 à 24'),('7','L’écart entre les éditions, les textures et les réglages','25 à 27'),('8','La mémoire par zone, puis la carte à 100 000 km²','14'),('9','Les vidéos et les voix','9, 29'),('10','Forge Libre, l’APK et le dossier ULTIMATE','30, 31')]
TOI=[('Ta voix','une à deux minutes d’enregistrement, au calme. Lis un texte normalement.','9, 29'),('Un vrai test en ligne','crée un salon, envoie le lien à un ami. Si ça bloque, appuie sur « Tester ma connexion » et envoie-moi le texte affiché.','28'),('Une autorisation','pour l’APK Android : ajoute dl.google.com dans Paramètres, puis Capacités.','31')]
FICH=[('1 à 4','16_r_city, 16c_gratteciel, 26_interiors, zzzzz_batiments, 97_mobilier, 07c_world_blocks'),('5 à 9','93_passants, 10c_body, 25_player (buildHuman), 41_avatar, 42_routines, 81_ia, forge/lib'),('10 à 14','10e_betes, 17b_r_fauna, 87_nature2, 91_sol, 11_r_terrain, 12_r_water, 89f_ciel_mer, 17_r_nature, 01e_mem, 13_r_tracks, 14_r_roads, 01d_pays'),('15 à 20','25_player (SECT), 50_entreprises, 67_rivaux, 72_rivaux_usines, 44_usines, 24_r_estate, 39_map2, 89e_littoral'),('21 à 24','94_trains3d, 95_em, 96_symphor, 92_metro, 90_cabines, 62_aerien, 89g_espace, 83_cote'),('25 à 27','00b_edition, 31_gfx, 69_ultime_gfx, 98_debug'),('28 à 31','61_enligne et le dossier net, forge, android-tgvm')]
def chantier(c):
    n,t,new,old,now,todo,ok=c
    tag=' <span class="new">nouveau</span>' if new else ''
    o=f' <span class="old">ancien {old}</span>' if old else ''
    return f'<section class="c"><h3><span class="n">{n}</span>{t}{tag}{o}</h3><p><b>Aujourd’hui :</b> {now}</p><ul>'+''.join(f'<li>{x}</li>' for x in todo)+f'</ul><p class="ok"><b>C’est réussi si</b> {ok}</p></section>'
tot=sum(len(g[1]) for g in T);neuf=sum(1 for g in T for c in g[1] if c[2])
H=f'''<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>TGV M — Le Monde : dossier final complet 3.3</title><style>
@page{{size:A4;margin:15mm 16mm 17mm}}*{{box-sizing:border-box}}body{{font:10.5pt/1.42 Inter,"DejaVu Sans",sans-serif;color:#1b2130;margin:0}}
h1{{font-size:23pt;line-height:1.12;margin:0 0 5pt;color:#c21a6b;letter-spacing:-.3pt}}h2{{font-size:15.5pt;margin:17pt 0 6pt;color:#12294d;border-bottom:1.4pt solid #d9ae45;padding-bottom:3pt;break-after:avoid}}h3{{font-size:12pt;margin:11pt 0 3pt;color:#12294d;break-after:avoid}}
p{{margin:0 0 4pt}}ul{{margin:2pt 0 4pt;padding-left:14pt}}li{{margin:0 0 2pt}}.ban{{width:100%;height:46mm;object-fit:cover;border-radius:5pt;display:block;margin:0 0 10pt}}.lead{{font-size:11.2pt;margin-bottom:6pt}}
.n{{display:inline-block;min-width:19pt;color:#c21a6b;font-weight:700}}.new{{font-size:8.6pt;font-weight:600;color:#0b6f77;border:1pt solid #18a9b0;border-radius:8pt;padding:.4pt 6pt;margin-left:5pt;vertical-align:1.5pt}}.old{{font-size:8.8pt;font-weight:400;color:#6a7280;margin-left:5pt}}
.c.k{{break-inside:avoid}}.c h3+p{{break-after:avoid}}li,.ok{{break-inside:avoid}}.ok{{break-before:avoid}}.ok{{color:#22513b}}table{{border-collapse:collapse;width:100%;margin:4pt 0 6pt}}td,th{{text-align:left;padding:3.6pt 6pt;border-bottom:.7pt solid #d5dae2;vertical-align:top}}th{{font-size:9.2pt;color:#5a6474;font-weight:600}}td.k{{white-space:nowrap;font-weight:600;color:#12294d}}td.r{{text-align:right;white-space:nowrap;color:#5a6474}}
.ep{{columns:2;column-gap:18pt;padding-left:20pt;margin-top:3pt}}.ep li{{margin-bottom:1.5pt;break-inside:avoid}}.sm{{font-size:9.6pt}}</style></head><body>
<img class="ban" src="{b64(PHOTO,1500)}" alt="La SYMPHOR et tous les trains du jeu">
<h1>TGV M — Le Monde : dossier final complet</h1>
<p class="lead">Version 3.3, 22 décembre 2026. Ce dossier remplace le dossier 3.2. Il contient tout ce qui n’est pas encore fait : {tot} chantiers, dont {neuf} ajoutés aujourd’hui (murs, bâtiments, disposition des lieux, nouvelles entreprises, concurrents plus forts).</p>
<p>Pour lancer la suite, envoie ce dossier avec « fais tout », ou donne les numéros que tu veux en premier.</p>
<h2>L’ordre conseillé</h2><table><tr><th>Étape</th><th>Quoi</th><th class="r" style="text-align:right">Chantiers</th></tr>{''.join(f'<tr><td class="k">{a}</td><td>{b}</td><td class="r">{c}</td></tr>' for a,b,c in ORDRE)}</table>
<p>Le jeu en ligne (28) peut être vérifié n’importe quand, dès que tu as un ami disponible.</p>
<section class="c k"><h2>Ce qu’il me faut de ta part</h2><table>{''.join(f'<tr><td class="k">{a}</td><td>{b[0].upper()+b[1:]}</td><td class="r">{c}</td></tr>' for a,b,c in TOI)}</table></section>
<section class="c k"><h2>Déjà fait dans la 3.3</h2><ul>{''.join(f'<li>{x}</li>' for x in FAIT)}</ul></section>
{''.join(f'<h2>{t}</h2>'+''.join(chantier(c) for c in L) for t,L in T)}
<section class="c k"><h2>Plan des 25 épisodes de 59 secondes</h2><p>Mis bout à bout, ils racontent la même histoire que la grande vidéo de 25 minutes.</p><ol class="ep">{''.join(f'<li>{e}</li>' for e in EP)}</ol></section>
<section class="c k"><h2>Pour reprendre le travail (partie technique)</h2><p class="sm">Les sources sont dans le dépôt GitHub <b>jean.github.io</b>, dossier <b>atelier-src</b>. Le fichier NOTES.md explique comment construire, tester et publier les huit éditions. Repères : 1 unité ≈ 0,45 m ; un personnage mesure 4,8 unités.</p><table class="sm"><tr><th>Chantiers</th><th>Fichiers à regarder d’abord</th></tr>{''.join(f'<tr><td class="k">{a}</td><td>{b}</td></tr>' for a,b in FICH)}</table><p class="sm">Le code créateur, le générateur et les clés privées ne sont jamais mis dans un dossier, un zip, un document ou le site.</p></section>
</body></html>'''
import re
N='\u00a0';a,b=H.split('<body>',1)
b=re.sub(r'« ','«'+N,b);b=re.sub(r' »',N+'»',b);b=re.sub(r' ([:;?!])(?=[\s<])',lambda m:N+m.group(1),b);b=re.sub(r'(\d) (000|km²|km|Go|Mo|m\b|min|secondes|minutes)',lambda m:m.group(1)+N+m.group(2),b);b=b.replace('n° 1','n°'+N+'1')
H=a+'<body>'+b
open(D+'dossier.html','w',encoding='utf-8').write(H)
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);pg=b.new_page();pg.goto('file://'+D+'dossier.html');pg.wait_for_timeout(600)
    pg.pdf(path=D+'DOSSIER-FINAL-COMPLET-3.3.pdf',format='A4',print_background=True,prefer_css_page_size=True,display_header_footer=True,header_template='<span></span>',footer_template='<div style="width:100%;font:7.5pt Inter,sans-serif;color:#7a8392;padding:0 16mm;display:flex;justify-content:space-between"><span>TGV M — Le Monde · dossier final complet 3.3</span><span>page <span class="pageNumber"></span> sur <span class="totalPages"></span></span></div>');b.close()
print(tot,neuf)
