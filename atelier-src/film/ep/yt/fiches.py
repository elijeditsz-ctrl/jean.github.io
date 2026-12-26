# titres, descriptions et mots-clés YouTube de la série (25 épisodes)
LIEN='https://elijeditsz-ctrl.github.io/jean.github.io/gratuite/'  # le public voit la version gratuite, jamais TGVM Studio
F={
1:("Bienvenue dans le monde","Un monde immense en 3D : des villes, des montagnes, des trains, des métiers et même l'espace. Voici ce qui t'attend dans la série.","monde ouvert, jeu de vie"),
2:("Créer ton personnage","Âge, coiffure, yeux, tenue : en une minute, tu crées un personnage qui te ressemble. Et si tu n'as pas d'idée, le bouton « Au hasard » choisit pour toi.","personnage, création de personnage"),
3:("Tes premiers pas en ville","Marcher, courir, changer la caméra, entrer dans un magasin : tout ce qu'il faut savoir pour bien commencer.","débuter, commandes, ville"),
4:("Le téléphone et la carte","La touche P ouvre ton téléphone. Tu cherches un lieu, tu touches « Y aller », et des flèches lumineuses te guident jusqu'à la porte.","téléphone, carte, guide"),
5:("Ton premier travail","Cent euros en poche, et une vie à construire. Livraison, café, gare : voici comment gagner tes premiers euros dans le jeu.","petit boulot, gagner de l'argent dans le jeu"),
6:("Manger, dormir, rester en forme","Santé, faim, énergie : trois barres à surveiller. On mange au restaurant, on dort à l'hôtel, et on se baigne.","survie, restaurant, hôtel"),
7:("Prendre le métro","Choisir sa station, payer son ticket, attendre derrière les portes vitrées, puis traverser toute la ville sous terre.","métro, ville, transport"),
8:("Prendre le train","Le hall de la gare, le tableau des départs, le quai, puis le voyage à bord du TGV M à deux étages.","TGV, train, gare, simulateur de train"),
9:("Conduire une voiture","Accélérer, freiner, passer en vue conducteur, faire le plein… et découvrir la Céleste, la plus belle voiture du jeu.","voiture, conduite, simulateur de conduite"),
10:("Acheter ton premier logement","Un appartement en ville, une case créole ou une villa futuriste : tu choisis, et le chantier commence devant toi.","maison, villa, construction"),
11:("Rencontrer les habitants","Chaque habitant a un nom, un métier et une vraie journée. Écris-leur : ils te répondent.","PNJ, dialogue, habitants"),
12:("Créer ton entreprise","Plus de cinquante métiers, du food-truck jusqu'à la fusée. Un nom, une ville, une stratégie, et ton bâtiment apparaît dans la rue.","entreprise, jeu de gestion"),
13:("Recruter et gérer ton équipe","Diplômes, salaires, formations, primes : une bonne équipe, c'est une entreprise qui marche.","gestion, employés, équipe"),
14:("Battre les concurrents","Étude de marché, prix, partenariats, rachats : des centaines d'entreprises veulent les mêmes clients que toi.","concurrence, stratégie, jeu de gestion"),
15:("Acheter ton premier train","Ton nom, tes couleurs, ta ligne : ton propre train roule pour de vrai dans tout le pays.","acheter un train, compagnie ferroviaire"),
16:("Piloter le TGV M","On marche jusqu'à la cabine, on prend les commandes, et on file à plus de 300 km/h.","cabine, conduite de train, TGV M"),
17:("Découvrir la SYMPHOR n° 1","Blanche et dorée, avec ses traits turquoise et rouges : visite du plus beau train du jeu, et de ta suite privée.","train de luxe, SYMPHOR"),
18:("La lévitation et le boost EM","650 km/h en lévitation, puis plus de 900 km/h avec le boost. Regarde les bobines devenir violettes !","maglev, lévitation, grande vitesse"),
19:("L'avion et le jet privé","Le vol, le hublot, la cabine de pilotage, et un vrai salon dans le ciel : ton jet privé.","avion, jet privé, pilote"),
20:("La mer et le yacht","Des vagues, un yacht à piloter, et des coraux, des tortues et une épave à explorer sous l'eau.","yacht, plongée, mer"),
21:("Les tours et les îles privées","La Tour Céleste, plus de quatre cents mètres de haut, et quatre îles privées à vendre au milieu de la mer.","gratte-ciel, île privée"),
22:("La nature et les animaux","Girafes, lions, singes, jaguars, ours : pars en safari et remplis ton Bestiaire.","animaux, safari, nature"),
23:("La fusée et l'espace","Le compte à rebours, le décollage, la station spatiale, la sortie dans l'espace, puis le retour dans la mer.","fusée, espace, station spatiale"),
24:("Jouer en ligne avec tes amis","Tu crées un salon, tu donnes ton code de six lettres, et tes amis te rejoignent dans ton monde.","multijoueur, jouer à plusieurs"),
25:("Devenir une légende","Sept chapitres de carrière, le classement des fortunes, et des villes à gouverner : à toi d'écrire ton histoire.","carrière, jeu de gestion, maire"),
}
BASE='TGV M Le Monde, jeu vidéo 3D, création de jeu, jeu de train'
ACC={1:"Bienvenue dans mon monde en 3D",2:"Je crée mon personnage de A à Z",3:"Mes premiers pas dans une ville géante",4:"Ce téléphone te guide partout",5:"Je commence avec 100 € en poche",6:"Manger, dormir, survivre en ville",7:"Je prends le métro dans mon jeu",8:"Voyage dans un TGV à deux étages",9:"Je conduis la plus belle voiture du jeu",10:"J'achète mon premier logement",11:"Ici, chaque habitant a sa vie",12:"Je crée mon entreprise",13:"Je recrute mon équipe",14:"Je bats mes concurrents",15:"J'achète mon propre train",16:"Je pilote un TGV M à 300 km/h",17:"Visite du train le plus luxueux du jeu",18:"900 km/h dans un train qui lévite",19:"Mon jet privé, un salon dans le ciel",20:"Je plonge jusqu'à une épave",21:"Une tour de 400 mètres et une île privée",22:"Safari : lions, ours et jaguars",23:"Je pars dans l'espace",24:"Jouer en ligne avec ses amis",25:"De 100 € à la légende"}
def titre(n): return '%s | TGV M — Le Monde, épisode %d'%(ACC[n],n)
