# 🕵️ Undercover (français)

Jeu de société **Undercover** en français, jouable sur un seul téléphone que l'on
fait tourner entre les joueurs. Aucune connexion requise une fois la page chargée.

👉 **Jouer : ouvre `index.html`** (ou l'URL GitHub Pages du dépôt) dans Safari/Chrome.

## Le jeu
- **Civils** : la majorité, partagent un mot.
- **Undercover** : reçoivent un mot proche mais différent, sans savoir qu'ils sont les imposteurs.
- **Monsieur Blanc** (optionnel, dès 4 joueurs) : aucun mot, doit bluffer. S'il est éliminé,
  il peut deviner le mot des civils pour voler la victoire.

L'app gère la distribution des mots (téléphone qui tourne), les tours de description,
les votes, les éliminations, les conditions de victoire et le score.

## Contenu
- `index.html` — l'application complète et autonome (interface + logique + base de mots intégrée).
- `words.js` — la base des **620 paires de mots** (1240 mots) en version source, facile à éditer.

Pour ajouter des mots : édite la liste dans `words.js` **et** la même liste dans `index.html`.
