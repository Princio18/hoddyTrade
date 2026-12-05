# HoddyTrade (React + Vite)

## Lancer le projet

```bash
npm install
npm run dev
```

## Tes images

Place tes fichiers dans `public/assets/` avec ces noms :

| Fichier | Contenu |
| --- | --- |
| `corde.png` | la corde (image large, la corde doit être visible tout en haut) |
| `pull-side.png` | pull jaune, vue de côté (sur son cintre) |
| `pull-front.png` | pull jaune, vue de face |
| `pull-back.png` | pull jaune, vue de dos |

Tant qu'un fichier est absent, un dessin de remplacement (`placeholder-*.svg`) s'affiche automatiquement.

Pour utiliser d'autres photos par pull-over (ou d'autres noms), modifie `src/data/products.js` (6 produits : nom, prix en CFA, description, images).
Si tu as de vraies photos par couleur, ajoute `colorImages` (voir le commentaire en haut du fichier).

## Réglages utiles

- Position du cintre par rapport à la corde : variable `--hook` dans `src/components/Collection.css` (`.hero`).
- Taille des pulls et espacement : `--slot` et `--gap` au même endroit.
- Durée du balancement / de la rotation 3D : constantes `SWING_MS` et `TURN_HALF_MS` en haut de `src/components/Collection.jsx` (la rotation = 2 × `TURN_HALF_MS`).
- Zoom par taille (S, M, L, XL) : `SIZES` dans `src/data/products.js`.
- Réseaux sociaux : `src/components/Footer.jsx` (les liens sont `#` pour l'instant).
