# Mes applis

Page d'accueil avec les liens et les QR codes vers mes applis : APK Android, sites web et outils d'administration.

Page en ligne : https://hug-labo.github.io/mes-applis/

## Mettre à jour la page
0. La première fois sur un PC : lancer `npm install` dans ce dossier, pour installer la bibliothèque des QR codes.
1. Modifier `liens.json`.
2. Lancer `node generer.cjs`, qui régénère `index.html` avec les QR codes intégrés.
3. Envoyer sur GitHub.

Les APK se trouvent dans les *releases* GitHub du dépôt (balise `apps`), pas dans les fichiers.
