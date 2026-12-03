<div align="center">

# 🌿 FloraDesk — Gestion d'Inventaire de Pépinière

**Application web moderne en Vanilla JavaScript pour gérer facilement le stock, les KPIs et le catalogue d'une pépinière.**

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript_ES6-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![JSON](https://img.shields.io/badge/Data-JSON-000000?style=for-the-badge&logo=json&logoColor=white)

</div>

---

## 📑 Sommaire

- [À propos](#-à-propos)
- [Fonctionnalités](#-fonctionnalités)
- [Technologies utilisées](#-technologies-utilisées)
- [Architecture du projet](#-architecture-du-projet)
- [Règles de validation](#-règles-de-validation)
- [Structure des données](#-structure-des-données)
- [Installation et lancement](#-installation-et-lancement)
- [Feuille de route (Roadmap)](#-feuille-de-route-roadmap)
- [Auteur](#-auteur)

---

## 🌱 À propos

**FloraDesk** est une application web **100 % Vanilla JavaScript (ES Modules)** pensée pour digitaliser la gestion quotidienne d'une pépinière. Elle permet de consulter un inventaire de **120 plantes** (aromatiques, plantes d'intérieur, arbres fruitiers, succulentes et plantes ornementales), de suivre en temps réel des indicateurs clés de performance (**KPIs**) et d'effectuer toutes les opérations **CRUD** avec validation des formulaires.

---

## ✨ Fonctionnalités

### 📊 Tableau de bord (KPIs dynamiques)
- **🌱 Total des plantes** : nombre total de références en catalogue.
- **📦 Quantité en stock** : somme globale des unités disponibles (`reduce`).
- **💰 Valeur totale** : valorisation financière de l'inventaire en **MAD** (`reduce`).
- **🚨 Stock critique** : compteur automatique des plantes ayant `quantité <= 5` (`filter`).

### 🛠️ Gestion complète de l'inventaire (CRUD)
- **Chargement asynchrone** des données depuis `data/plants.json` via `fetch()` et `async / await` avec gestion des erreurs (`try / catch`).
- **Ajout** d'une nouvelle plante via une modale dédiée.
- **Modification** d'une plante existante via une modale automatiquement pré-remplie.
- **Suppression** sécurisée avec demande de confirmation.
- **Badge d'alerte automatique** *« Stock critique ! »* sur chaque plante dont la quantité est inférieure ou égale à `5`.
- **État vide (*Empty State*)** affiché lorsqu'aucune plante ne correspond à la recherche.

### 🔍 Recherche, Filtrage & Tri
- **Recherche dynamique** par nom commun ou nom scientifique.
- **Filtre par catégorie** (*Intérieur*, *Aromatique*, *Fruitier*, *Succulente*, ou toutes les catégories).
- **Tri multi-critères** : nom (A-Z), prix croissant/décroissant, quantité croissante/décroissante.

### ✅ Validation des formulaires
- Validation côté client par **expressions régulières (Regex)** sur les formulaires d'ajout et de modification avec affichage clair des messages d'erreur.

---

## 🧰 Technologies utilisées

| Technologie | Rôle |
| :--- | :--- |
| **HTML5** | Structure sémantique, formulaires et modales |
| **Tailwind CSS (CDN)** | Mise en page responsive (Mobile, Tablette, Desktop) et composants UI |
| **JavaScript ES6+ (Modules)** | Logique métier, manipulation du DOM, CRUD, filtres, KPIs et validation Regex |
| **JSON** | Base de données locale initiale (`120` plantes dans `data/plants.json`) |

---

## 📁 Architecture du projet

```text
FloraDesk/
├── index.html                      # Page principale, KPIs, filtres et modales Ajout/Modification
├── README.md                       # Documentation du projet
├── .gitignore                      # Fichiers ignorés par Git
├── data/
│   └── plants.json                 # Jeu de données initial (120 plantes)
└── js/
    ├── main.js                     # Point d'entrée, initialisation, événements et validation des formulaires
    ├── state.js                    # (Prévu) Gestion d'état & persistance localStorage
    ├── services/
    │   ├── plantService.js         # Chargement fetch() et opérations CRUD (ajout, modification, suppression)
    │   └── weatherService.js       # (Prévu) Appels API Open-Meteo
    ├── ui/
    │   ├── modal.js                # Ouverture et fermeture des modales Ajout & Modification
    │   ├── renderKpis.js           # Affichage dynamique des 4 cartes KPI
    │   ├── renderPlants.js         # Génération des cartes plantes, badge stock critique & empty state
    │   └── renderWeather.js        # (Prévu) Rendu dynamique du widget météo
    └── utils/
        ├── filters.js              # Recherche, filtrage par catégorie et tri
        ├── kpi.js                  # Calculs KPIs métier (reduce / filter)
        └── validators.js           # Fonctions de validation Regex (nom, texte, quantité, prix)
```

---

## 🔐 Règles de validation

Toutes les règles sont centralisées dans `js/utils/validators.js` :

| Fonction | Champs concernés | Règle Regex |
| :--- | :--- | :--- |
| `validateName()` | Nom de la plante | Au moins 2 lettres (accents, espaces, `-` et `'` autorisés) |
| `validateText()` | Nom scientifique, catégorie, exposition, arrosage | Au moins 2 lettres (accents, espaces, `-` et `'` autorisés) |
| `validateQuantity()` | Quantité | Nombre entier positif ou nul (`0`, `1`, `30`, ...) |
| `validatePrice()` | Prix (MAD) | Nombre strictement supérieur à `0`, jusqu'à 2 décimales (`15`, `162.80`) |

---

## 📦 Structure des données

Exemple d'objet dans `data/plants.json` :

```json
{
  "id": "plt-025",
  "name": "Monstera Deliciosa",
  "scientificName": "Monstera deliciosa",
  "category": "Plante d'intérieur",
  "exposition": "Lumière indirecte",
  "watering": "Modéré",
  "quantity": 30,
  "price": 69.5,
  "image": "https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=600&q=80"
}
```

---

## 🚀 Installation et lancement

> **Important :** Comme l'application utilise `fetch()` et les modules ES (`type="module"`), elle doit être lancée via un **serveur HTTP local** (ne pas ouvrir `index.html` directement via `file://`).

### 1. Cloner le dépôt

```bash
git clone https://github.com/HolyAtomic/FloraDesk.git
cd FloraDesk
```

### 2. Lancer un serveur local (au choix)

- **Avec VS Code (recommandé)** :
  1. Installer l'extension **Live Server**.
  2. Faire un clic droit sur `index.html` → **Open with Live Server**.

- **Avec Node.js** :
  ```bash
  npx serve .
  ```

- **Avec Python** :
  ```bash
  python -m http.server 5500
  ```

Puis ouvrir `http://localhost:5500` dans votre navigateur.

---

## 🗺️ Feuille de route (Roadmap)

- [x] Interface responsive avec Tailwind CSS
- [x] Chargement asynchrone de 120 plantes depuis `data/plants.json` + gestion des erreurs
- [x] CRUD complet (Ajout, Modification, Suppression avec confirmation)
- [x] Validation des formulaires par Regex
- [x] Calcul dynamique des 4 KPIs + alertes *Stock critique*
- [x] Recherche dynamique, filtrage par catégorie, tri et *empty state*
- [ ] Intégration en temps réel de l'API **Open-Meteo** dans le widget météo
- [ ] Persistance automatique dans `localStorage`
- [ ] Export CSV de l'inventaire

---

## 👤 Auteur

Développé par **[HolyAtomic](https://github.com/HolyAtomic)**.

Si ce projet vous a plu, n'hésitez pas à lui laisser une ⭐ sur GitHub !
