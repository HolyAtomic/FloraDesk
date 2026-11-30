# FloraDesk — Gestion d'Inventaire de Pépinière

Application web **100 % Vanilla JavaScript** conçue pour digitaliser la gestion quotidienne du stock de la pépinière **FloraDesk** (plantes ornementales, aromatiques, fruitières et succulentes) avec suivi des KPIs métier et météo en temps réel via l'API **Open-Meteo**.

---

## Fonctionnalités

### Sprint 1 — Intégration, UI & Responsive
- Structure HTML5 sémantique et accessible (ARIA, labels, focus visible, navigation clavier).
- Interface responsive (Mobile, Tablette, Desktop) sans framework.
- Jeu de données initial dans `data/plants.json`.

### Sprint 2 — Logique JS, DOM & CRUD
- Chargement initial de l'inventaire depuis `data/plants.json` via `fetch`.
- **CRUD complet** : ajout, modification (modale pré-remplie) et suppression avec confirmation.
- Validation des formulaires par **Regex**.
- Alerte visuelle automatique **« Stock critique »** dès que `quantité <= 5`.
- Calcul dynamique des **KPIs** via `reduce` et `filter` (total références, quantité globale, valeur financière en DH).

### Sprint 3 — Asynchronisme, API Météo & Filtres
- **Widget Météo par ville** (Open-Meteo, sans clé API) avec `async / await` et `try / catch`.
- Affichage de la température, du vent, des précipitations et d'un conseil d'entretien adapté.
- États d'interface complets : chargement (loader), erreur, et état vide (*empty state*).
- Recherche dynamique (nom commun ou scientifique), filtre par catégorie et tri multi-critères (nom, prix, quantité).

### Bonus
- Persistance automatique dans `localStorage` (inventaire + dernière ville météo).
- Déploiement (GitHub Pages / Netlify / Vercel).
- Suivi d'arrosage, vente rapide ou export CSV.

---

## Architecture du Projet

```text
FloraDesk/
├── index.html                      # Point d'entrée HTML5 sémantique & accessible
├── .gitignore                      # Fichiers ignorés par Git
├── README.md                       # Documentation du projet
├── data/
│   └── plants.json                 # Inventaire initial des plantes
├── assets/
│   └── images/
│       └── placeholder-plant.svg   # Image de secours si aucune URL n'est fournie
├── css/
│   ├── variables.css               # Design tokens (couleurs, typographie, espacements)
│   ├── base.css                    # Reset CSS, accessibilité (.sr-only, focus)
│   └── style.css                   # Mise en page, composants et media queries
└── js/
    ├── main.js                     # Point d'entrée JS, initialisation et événements
    ├── state.js                    # Gestion de l'état en mémoire & persistance localStorage
    ├── services/
    │   ├── plantService.js         # Chargement des données depuis data/plants.json
    │   └── weatherService.js       # Appels Open-Meteo (Géocodage + Météo actuelle)
    ├── utils/
    │   ├── validators.js           # Règles de validation Regex du formulaire
    │   ├── kpi.js                  # Calculs KPIs métier (reduce / filter)
    │   └── filters.js              # Recherche, filtrage par catégorie et tri
    └── ui/
        ├── renderKpis.js           # Rendu des cartes KPI du tableau de bord
        ├── renderWeather.js        # Rendu du widget météo (loader, données, erreur)
        ├── renderPlants.js         # Rendu de la grille des plantes & empty state
        └── modal.js                # Gestion des modales Ajout/Édition et Suppression
```

---

## Lancement en local

Comme l'application utilise `fetch()` et les modules ES (`type="module"`), elle doit être servie via un serveur HTTP local (pas en ouvrant directement le fichier `file://`).

Exemples :
- **VS Code Live Server** : clic droit sur `index.html` → *Open with Live Server*.
- **Node.js** :
  ```bash
  npx vite .
  ```

Puis ouvrir `http://localhost:5500` dans le navigateur.

---

## Découpage des Sprints (5 jours)

| Jour | Objectifs |
| :--- | :--- |
| **Jour 1** | Initialisation Git/GitHub, `data/plants.json`, structure HTML5 accessible & styles CSS (Sprint 1) |
| **Jours 2 & 3** | Chargement JSON, CRUD complet, validation Regex, badge *Stock critique* & KPIs (Sprint 2) |
| **Jour 4** | API Météo Open-Meteo (`async/await`), gestion erreurs/loader, recherche, filtres & tri (Sprint 3) |
| **Jour 5** | Tests, finitions responsive/accessibilité, bonus (`localStorage`, déploiement) & documentation |
