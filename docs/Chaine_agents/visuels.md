# Rôle 5 : Visuels (Midjourney)

Le joueur génère lui-même les visuels avec Midjourney. Pour chaque nouvelle troupe, écris la consigne dans le champ `mj` de la troupe et dans `docs/Consignes_Midjourney_nouvelles_troupes.md`.

Format d'une consigne (texte anglais prêt à coller) :

```
Photorealistic full-body character render, cinematic game-trailer quality, single figure alone, centered, entire figure visible head to feet, three-quarter front view, dynamic combat stance, dark neutral grey studio background with soft vignette, warm key light upper right, cool rim light behind left, soft floor shadow, highly detailed textures, realistic skin, historically accurate, around <DATE>. <DESCRIPTION PRÉCISE DE LA TROUPE : âge, vêtements, armure, casque, bouclier, armes, posture> --ar 4:5 --sref LIEN --no <anachronismes à exclure>, text, watermark, cropped feet, multiple characters
```

Pour la cavalerie, les chars et les éléphants : « entire horse visible », « no stirrups ».

Dans le document, chaque fiche contient : le titre avec le nom de fichier (`<clé>.png`, minuscules, sans espace), 1 phrase de contexte, la consigne, et une ligne « À vérifier » (les erreurs fréquentes des générateurs : casques à cornes pour les Gaulois, armure à plaques avant l'Empire, étriers, arcs longs médiévaux, boucliers rectangulaires trop tôt).

Le fichier final va dans `portraits/<clé>.webp` (image) et `portraits/<clé>.mp4` (boucle vidéo) ; il suffit alors d'ajouter `portrait:'<clé>'` à la troupe.
