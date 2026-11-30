#!/usr/bin/env bash
# Creates the FloraDesk user stories as GitHub issues and adds them to a GitHub Project.
# Prerequisites:
#   1. Install GitHub CLI: https://cli.github.com
#   2. gh auth login
#   3. gh auth refresh -s project      (needed for Projects access)
# Usage (run inside your repo folder):
#   ./create-issues.sh "Your Project Title"
# Leave the project title out to create the issues only.

set -e
PROJECT="$1"

# Create the sprint labels (ignored if they already exist)
gh label create "sprint-1" --color "0E8A16" 2>/dev/null || true
gh label create "sprint-2" --color "1D76DB" 2>/dev/null || true
gh label create "sprint-3" --color "D93F0B" 2>/dev/null || true
gh label create "user-story" --color "5319E7" 2>/dev/null || true

create() {
  local title="$1" body="$2" sprint="$3"
  if [ -n "$PROJECT" ]; then
    gh issue create --title "$title" --body "$body" --label "user-story,$sprint" --project "$PROJECT"
  else
    gh issue create --title "$title" --body "$body" --label "user-story,$sprint"
  fi
}

# ---------- Sprint 1 — Intégration, UI & Responsive ----------
create "US-01 — Interface responsive" \
  "En tant qu'utilisateur, je veux accéder à une interface responsive afin d'utiliser l'application sur mobile, tablette et desktop." \
  "sprint-1"

# ---------- Sprint 2 — JavaScript & CRUD ----------
create "US-02 — Consulter l'inventaire" \
  "En tant que gestionnaire, je veux consulter les plantes depuis un fichier JSON afin de visualiser mon inventaire." \
  "sprint-2"

create "US-03 — Ajouter une plante" \
  "En tant que gestionnaire, je veux ajouter une plante afin d'enrichir mon inventaire." \
  "sprint-2"

create "US-04 — Modifier une plante" \
  "En tant que gestionnaire, je veux modifier les informations d'une plante afin de maintenir mon inventaire à jour." \
  "sprint-2"

create "US-05 — Supprimer une plante" \
  "En tant que gestionnaire, je veux supprimer une plante afin de retirer une référence de mon inventaire." \
  "sprint-2"

create "US-06 — Alerte stock critique" \
  "En tant que gestionnaire, je veux identifier les plantes dont la quantité est inférieure ou égale à 5 afin d'anticiper les ruptures de stock." \
  "sprint-2"

create "US-07 — Consulter les KPIs" \
  "En tant que gestionnaire, je veux consulter le nombre de références, la quantité totale et la valeur financière de mon inventaire afin de suivre mon stock." \
  "sprint-2"

# ---------- Sprint 3 — API, Search & Filtering ----------
create "US-08 — Consulter la météo" \
  "En tant que gestionnaire, je veux consulter la météo actuelle selon la ville sélectionnée ou recherchée afin d'adapter l'entretien de mes plantes." \
  "sprint-3"

create "US-09 — Rechercher une plante" \
  "En tant qu'utilisateur, je veux rechercher une plante par son nom commun ou scientifique afin de la retrouver rapidement." \
  "sprint-3"

create "US-10 — Filtrer par catégorie" \
  "En tant qu'utilisateur, je veux filtrer les plantes par catégorie afin d'afficher les plantes souhaitées." \
  "sprint-3"

create "US-11 — Trier l'inventaire" \
  "En tant qu'utilisateur, je veux trier les plantes par nom, prix ou quantité afin d'organiser l'affichage de mon inventaire." \
  "sprint-3"

create "US-12 — Gérer les états de l'interface" \
  "En tant qu'utilisateur, je veux voir les états de chargement, les messages d'erreur et les messages d'inventaire vide afin de comprendre l'état de l'application." \
  "sprint-3"

echo "Done: 12 user stories created."