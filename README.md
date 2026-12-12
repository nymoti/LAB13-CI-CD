# LAB 13 — Intégration et déploiement continus

Le dépôt contient les API Spring Boot, Express et Laravel, ainsi que les workflows GitHub Actions. Le code de ce dossier doit se trouver à la racine du dépôt sur la branche `main`.

## Pipeline

Chaque workflow CI exécute les tests de son API et publie un rapport XML. Après une CI réussie sur un push vers `main`, le workflow Docker construit les images, les analyse avec Trivy et les publie dans GHCR avec le SHA du commit. Le workflow CD récupère ce SHA et vérifie les routes `/api/health`.

```mermaid
flowchart LR
  CI["CI Spring, Express et Laravel"] --> Docker["Construction et analyse Trivy"]
  Docker --> GHCR
  Docker --> CD["Déploiement de démonstration"]
  GHCR --> CD
  CD --> Smoke["Vérification HTTP et canari Express"]
```

## Configuration et validation

Configurer le secret Actions `API_KEY` pour le test d’une route protégée. Le secret `SLACK_WEBHOOK_URL` active les notifications d’échec. Le proxy Express distribue les requêtes selon un ratio 90/10. La démonstration utilise le même SHA pour les deux instances. Une image différente peut être fournie via `EXPRESS_CANARY_IMAGE`.

La démonstration Docker locale a validé les trois API et le proxy canari. Les fichiers GitHub Actions passent actionlint. Les rapports locaux JUnit, Jest et PHPUnit se trouvent dans `reports/`. Le rapport PHPUnit local utilise SQLite. Le workflow GitHub utilise MySQL 8.
