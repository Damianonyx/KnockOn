---
description: Run KnockOn on your own machine.
---

# Run it locally

Requires Node.js 22.13 or later.

```bash
git clone https://github.com/Damianonyx/KnockOn.git
cd KnockOn
npm ci                 # install the exact locked dependencies
cp .env.example .env   # first time only, then fill in your values
npm run dev            # http://localhost:3000; the app is at /projects
```

Without a database URL, data is stored in an embedded Postgres (PGlite) in `./data/pglite`, which Git ignores. Delete that folder to start over.

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm test` | Unit and integration tests |
| `npm run typecheck` | Checks the TypeScript |
| `npm run build` then `npm start` | Production build and server |

Next.js loads `.env` automatically. Restart the app after editing it. See [Configuration](configuration.md) for every variable.

## Deploying to Vercel

1. Import the repository into Vercel.
2. In the project, open **Storage** → **Create Database** → **Neon (Postgres)**, and connect it for all environments. Vercel adds `DATABASE_URL` for you.
3. Add `UNIVER_LICENSE` and `ANTLING_API_KEY` in the project's environment variables.
4. Deploy. The schema is created on first use.

Excel export needs the separate conversion service. See [Univer](univer.md#excel-export).
