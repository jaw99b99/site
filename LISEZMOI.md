# Modifier le site

Tout le contenu de la page d'accueil se trouve dans **un seul fichier : `contenu.js`**.
Tu n'as jamais besoin de toucher à `index.html`.

## Modifier depuis GitHub (sans rien installer)

1. Ouvre `contenu.js` dans le dépôt.
2. Clique sur l'icône crayon (« Edit this file »).
3. Change le texte, puis clique sur « Commit changes ».
4. Le site se met à jour tout seul en quelques minutes.

## Ce que tu peux faire

| Je veux… | Où dans `contenu.js` |
|---|---|
| Ajouter un projet | `projets` : copie un bloc `{ ... }` et colle-le en premier |
| Montrer une vidéo YouTube / Vimeo / Twitch | `lien_video` du projet (colle simplement le lien) |
| Afficher ma chaîne Twitch en direct | `twitchChaine` dans `config` |
| Afficher toutes mes vidéos YouTube | `youtubeIdChaine` dans `config` (identifiant qui commence par `UC`) |
| Ajouter mes langues et niveaux | `langues` dans chaque langue (`fr`, `en`, `nl`) |
| Ajouter mon parcours | `parcours` dans chaque langue |
| Changer un texte | la ligne correspondante dans `fr`, `en` et `nl` |
| Changer mon CV | `cv` dans `config` (fichiers du dossier `assets/cv`) |

Une liste vide `[]` cache automatiquement la section correspondante.

## Exemples

Une langue :

```js
langues: [
  { nom: "Français", niveau: "Langue maternelle" },
  { nom: "Anglais", niveau: "B2" }
],
```

Un élément de parcours :

```js
parcours: [
  { date: "2025", titre: "Intitulé du poste ou de la formation", lieu: "Entreprise ou établissement" }
],
```

Un projet avec une vidéo YouTube :

```js
{
  titre: { fr: "Nom du projet", en: "Project name", nl: "Projectnaam" },
  type: { fr: "Vidéo", en: "Video", nl: "Video" },
  description: { fr: "Une phrase.", en: "One sentence.", nl: "Een zin." },
  lien_video: "https://www.youtube.com/watch?v=XXXXXXXXXXX"
},
```

## Attention

- Garde les guillemets `"` et les virgules `,` : une virgule oubliée casse la page.
- Si le site s'affiche vide après une modification, annule ton dernier commit sur GitHub : il y avait une erreur de syntaxe.
- Les traductions anglaise et néerlandaise ont été écrites rapidement : relis-les.
