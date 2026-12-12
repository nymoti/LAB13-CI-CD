# LAB 13 - Backend CI/CD

Repository name: backend-cicd-lab. Push this directory as its own repository on the main branch so GitHub discovers .github/workflows.

Add a repository Actions secret called API_KEY for the protected endpoint smoke test. Add SLACK_WEBHOOK_URL to enable failure notifications. Each CI workflow produces a JUnit XML artifact. The Docker workflow builds SHA-tagged images from successful main pushes, scans them with Trivy, and publishes to GHCR. CD downloads the source revision from the completed build and checks all three API health endpoints. The Express proxy splits requests 90/10 between two instances. The same SHA is used in the demonstration unless a separate canary image is passed via EXPRESS_CANARY_IMAGE.

The local Docker smoke run passed for Spring, Express, Laravel and the canary proxy. The workflow files passed actionlint. Local JUnit, Jest and PHPUnit reports are available in reports/. The PHPUnit report used SQLite. The GitHub workflow supplies MySQL 8.

```mermaid
flowchart LR
  CI["Spring / Express / Laravel CI"] --> Docker["Docker Build and Trivy"]
  Docker --> GHCR
  Docker --> CD["CD Demo"]
  GHCR --> CD
  CD --> Smoke["Health checks and Express canary"]
```
