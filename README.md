# Exercices CI/CD

Ce dépôt contient une petite application Node.js utilisée pour les trois exercices du cours. Elle additionne et multiplie deux nombres. Le build copie le module utilisable dans `dist/`.

## Tester le projet en local

Node.js 20 ou plus récent est nécessaire. À la racine du dépôt :

```sh
npm install
npm run build
npm test
```

Les tests importent le module depuis `dist/`. Il faut donc lancer le build avant les tests. Les workflows de test de l’exercice 3 téléchargent le build créé par le job `build` : ils ne reconstruisent pas l’application.

## Les workflows

- **Exercice 1 — `ci.yml`** : `push` déclenche la validation. Le job prépare Node.js, met en cache les fichiers npm, installe les dépendances avec `npm ci`, construit le module utilisé par les tests et écrit le statut du job et le SHA du commit dans le résumé GitHub.
- **Exercice 2 — `build.yml`** : `workflow_dispatch` lance manuellement le build, vérifie que `dist/` contient un fichier, puis sauvegarde `dist/` dans l’artefact `build`. Le résumé indique le résultat, le commit et les fichiers produits.
- **Exercice 3 — `deploy.yml`** : le déclenchement manuel demande `staging` ou `production`. Le job `build` produit une seule fois l’artefact `application`. Le job `test` attend le build et exécute les tests sur Node.js 20 et 22, sous Ubuntu et Windows, avec deux variantes simultanées au maximum. Le job `deploy` attend tous les tests, récupère le même artefact et affiche les informations de la simulation. Il ne contacte aucun service et ne réalise aucun déploiement.

Chaque job a uniquement la permission `contents: read`. Un **workflow** décrit l’automatisation, un **job** regroupe des étapes et s’exécute dans un **runner** isolé. Une **step** lance une commande ou une action réutilisable. `checkout` récupère le dépôt dans le runner ; `setup-node` prépare Node.js ; le cache npm accélère les installations sans remplacer `npm ci`, qui installe depuis le lockfile.

Un **artifact** conserve des fichiers produits par un job pour les transmettre à un autre. `workflow_dispatch` permet un déclenchement manuel ; `needs` impose l’ordre entre jobs. Une **matrix** répète un job avec plusieurs configurations ; `fail-fast: false` laisse finir les autres variantes en cas d’échec et `max-parallel` limite leur exécution simultanée. Un **Environment** fournit la configuration de la cible et peut appliquer des règles de protection. `GITHUB_STEP_SUMMARY` est le fichier dans lequel les étapes écrivent un résumé affiché dans l’interface GitHub Actions.

## Configuration manuelle dans GitHub

Dans les paramètres du dépôt, ouvrir **Environments** et créer :

- `staging`, avec la variable `API_URL` égale à `https://api-staging.example.com` ;
- `production`, avec la variable `API_URL` égale à `https://api.example.com`.

Dans les règles de protection de l’Environment `production`, activer l’approbation requise et choisir les personnes autorisées à approuver. Cette configuration doit être faite dans GitHub ; le dépôt ne la configure pas automatiquement.
