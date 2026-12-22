# Site vitrine TESHNET — React

Site vitrine statique et responsive réalisé avec React et Vite.

## Prérequis
- Node.js (version LTS recommandée)
- npm

## Installation et lancement
Ouvrir un terminal dans le dossier du projet, puis exécuter :

```bash
npm install
npm run dev
```

Vite affiche ensuite l’adresse locale à ouvrir dans le navigateur (généralement http://localhost:5173).

## Générer la version de production

```bash
npm run build
npm run preview
```

Le site compilé est créé dans le dossier `dist/`. Ce dossier peut être déployé sur un hébergement statique (Apache, Nginx, Netlify, Vercel, etc.).

## Organisation du code

```text
teshnet-site/
├── public/
│   └── teshnet-logo.png       # Logo extrait du papier à en-tête
├── src/
│   ├── components/
│   │   ├── Header.jsx         # En-tête et menu responsive
│   │   └── SectionTitle.jsx   # Titres de sections réutilisables
│   ├── App.jsx                # Assemblage des rubriques du site
│   ├── data.js                # Textes, services et listes de contenus
│   ├── main.jsx               # Démarrage de React
│   └── styles.css             # Couleurs, mise en page et responsive
├── index.html
├── package.json
└── README.md
```

## Modifier le contenu
Les contenus répétitifs (services, expertises, formations, valeurs) sont dans `src/data.js`.
Les textes de présentation et l'ordre des rubriques sont dans `src/App.jsx`.
Les couleurs principales sont définies au début de `src/styles.css` dans `:root`.

## Informations de contact
Le numéro de téléphone et les références légales affichés proviennent du papier à en-tête fourni.
Aucune adresse physique ni adresse e-mail n'étant indiquée dans les documents sources, elles n'ont pas été inventées.
