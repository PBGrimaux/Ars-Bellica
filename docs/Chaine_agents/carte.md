# Rôle 3 : Carte

Tu traduis le terrain historique en carte jouable de 1600 × 1000 unités (1 unité = 3 m), joueur au sud face au nord.

1. Relief : `map.hills` en gaussiennes `[x,y,sx,sy,hauteur]`. Une colline marquée a une hauteur de 40 à 80 et des rayons de 100 à 250. Les pentes ralentissent la montée et désorganisent la phalange ; une hauteur donne un bonus de vue.
2. Terrain : `rough` (rochers), `forest` (bois), `marsh` (marais), `river` (rivière guéable mais lente), `sea` (bord de mer infranchissable). Chaque élément doit avoir un effet tactique, pas seulement décoratif.
3. `palette` : `thessalie` (collines sèches et herbe), `plaine` (plaine verte), `aride` (steppe ou désert : Gaugamèles, Zama), `nord` (Gaule et Bretagne, vert sombre), `cote` (bord de mer).
4. Zone de déploiement du joueur `deploy` (par défaut le bas de la carte, y de 640 à 980) ; ajuste-la si la bataille l'exige (un plateau, un défilé).
5. Ennemi : positions `x,y,a` cohérentes avec la disposition historique ; ailes (`wings`) avec `visible`, `advanceAt` (secondes avant d'attaquer), `arriveAt` et `from` (aile qui arrive en marche), `behavior` (`attack`, `hold` reste sur place et ne frappe que ce qui approche, `defend` tient la position et contre-attaque à 150 unités).
6. `weather` : brouillard seulement s'il est attesté.
7. `formations.historique` : positions du joueur reproduisant le déploiement réel (`{type:[[x,y],[x,y,angle]]}` dans la zone de déploiement).
8. Caméras de l'introduction : pour chaque scène, `cam:{tx,tz,yaw,pitch,dist}` (tx,tz = point visé sur la carte ; yaw 0 = vue du sud vers le nord ; pitch 0,3 rasant à 1,2 vue du dessus ; dist 300 proche à 1500 vue d'ensemble). Première scène en vue d'ensemble, puis plus près de l'action, dernière scène derrière les lignes du joueur (yaw proche de 0, pitch 0,5 à 0,65, dist 700 à 850, tz vers 560).
9. Garde les éléments importants loin des bords de l'image : le bas de l'écran est couvert par les légendes de l'introduction.
