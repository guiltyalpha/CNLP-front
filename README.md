# CNLP-front

Frontend for the original Collectible: NFT Launchpad (CNLP) project. Next.js + TypeScript. Talks to the CNLP backend (`launchpad-api`) and the AlphaGuilty platform API (`api`).

This is a **legacy** frontend, kept for historical reference.

## Run locally

```bash
cp .env.example .env.local
# fill in the env vars

npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm start
```

## CI/CD

GitHub Actions config lives in `.github/workflows/`. SonarCloud checks run on pushes to `main`, `dev`, `stage` and on pull requests.
