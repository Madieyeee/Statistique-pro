# Application de Collecte de Statistiques pour les Colonies de Vacances

## Description

Cette application web permet aux directeurs de colonies de vacances au Sénégal de remplir et de soumettre des fiches de statistiques de manière simple et intuitive. Les données sont ensuite centralisées pour une analyse facile.

## Structure du Projet

- `index.html`: Le fichier principal contenant la structure du formulaire.
- `style.css`: La feuille de style pour l'interface utilisateur.
- `script.js`: Le code JavaScript pour la gestion de la logique du formulaire (validation, soumission, etc.).

## Comment utiliser

1.  Ouvrez le fichier `index.html` dans un navigateur web.
2.  Remplissez les champs du formulaire.
3.  Cliquez sur le bouton "Soumettre" pour envoyer les données.

## Backend : Configuration avec Google Sheets

Suivez ces étapes pour connecter votre formulaire à une feuille de calcul Google Sheets. Cela permettra de centraliser automatiquement toutes les soumissions.

### Étape 1 : Créer une nouvelle feuille de calcul Google

1.  Allez sur [sheets.google.com](https://sheets.google.com) et créez une nouvelle feuille de calcul vierge.
2.  Donnez-lui un nom explicite, par exemple "Statistiques Colonies de Vacances".

### Étape 2 : Créer le Google Apps Script

1.  Dans votre nouvelle feuille de calcul, allez dans `Extensions` > `Apps Script`.
2.  Un nouvel onglet s'ouvrira avec un éditeur de code. Supprimez tout le code existant (`function myFunction() { ... }`).
3.  Ouvrez le fichier `google-apps-script.gs` qui se trouve dans ce projet.
4.  Copiez **tout le contenu** de ce fichier et collez-le dans l'éditeur Apps Script.
5.  Cliquez sur l'icône de disquette (💾) pour enregistrer le projet. Donnez-lui un nom (ex: "API Statistiques").

### Étape 3 : Déployer le script en tant qu'application web

C'est l'étape la plus importante. Elle rendra votre script accessible depuis Internet.

1.  En haut à droite de l'éditeur Apps Script, cliquez sur le bouton bleu **"Déployer"** > **"Nouveau déploiement"**.
2.  Cliquez sur l'icône d'engrenage (⚙️) à côté de "Sélectionner le type" et choisissez **"Application web"**.
3.  Configurez le déploiement comme suit :
    *   **Description** : (Optionnel) `API pour le formulaire de statistiques`.
    *   **Exécuter en tant que** : `Moi (votre.email@gmail.com)`.
    *   **Qui a accès** : **`Tout le monde`**. C'est crucial pour que le formulaire puisse envoyer des données sans que l'utilisateur ait besoin de se connecter.
4.  Cliquez sur **"Déployer"**.
5.  Google vous demandera d'autoriser le script. Cliquez sur **"Autoriser l'accès"**.
6.  Choisissez votre compte Google. Vous verrez probablement un avertissement "Google n'a pas validé cette application". C'est normal. Cliquez sur **"Paramètres avancés"** puis sur **"Accéder à [Nom de votre projet] (non sécurisé)"**.
7.  Accordez les autorisations demandées.
8.  Une fois le déploiement terminé, une fenêtre apparaîtra avec une **URL d'application web**. **Copiez cette URL.** C'est votre point de terminaison d'API.

### Étape 4 : Connecter le Front-End

1.  Retournez dans le code de votre projet et ouvrez le fichier `script.js`.
2.  Trouvez la ligne : `const SCRIPT_URL = 'VOTRE_URL_DE_SCRIPT_GOOGLE_APPS_ICI';`
3.  Remplacez `VOTRE_URL_DE_SCRIPT_GOOGLE_APPS_ICI` par l'URL que vous venez de copier.
4.  Enregistrez le fichier `script.js`.

**C'est terminé !** Votre application est maintenant entièrement configurée. Chaque fois qu'un utilisateur soumettra le formulaire, une nouvelle ligne apparaîtra automatiquement dans votre Google Sheet.
