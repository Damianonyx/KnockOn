---
description: Environment variables. Never commit real values.
---

# Configuration

`.env.example` lists every variable. Copy it to `.env` and fill in your values.

| Variable | Where | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | server | Postgres connection string. Required on Vercel; the Neon integration sets it. |
| `UNIVER_LICENSE` | server, passed to the editor | Contents of the Univer `license.txt` file |
| `UNIVER_EXPORT_URL`, `UNIVER_EXPORT_TOKEN` | server only | The private Excel conversion endpoint and its shared token |
| `ANTLING_API_KEY` | server | Turns on Explain |
| `ANTLING_BASE_URL`, `ANTLING_MODEL` | server, optional | Defaults: `https://api.ant-ling.com/v1` and `Ling-3.2-flash` |
| `EXPLAIN_LIMIT_PER_VISITOR_PER_HOUR` | server, optional | Default: 10 |
| `EXPLAIN_LIMIT_PER_NETWORK_PER_HOUR` | server, optional | Default: 30 |
| `EXPLAIN_LIMIT_SITE_PER_DAY` | server, optional | Default: 300 |
| `KNOCKON_DATABASE_PATH` | server, optional | Folder for the embedded database. Default: `./data/pglite` |
| `SITE_URL` | server, optional | Base URL for link previews. Default: `https://www.knockon.tech` |

{% hint style="danger" %}
Only `UNIVER_LICENSE` is passed to the browser editor. `UNIVER_LICENSE_KEY`, `UNIVER_EXPORT_TOKEN` and `ANTLING_API_KEY` must never reach the browser, and no real values belong in Git. `.gitignore` excludes environment files and licenses.
{% endhint %}

## Explain limits

Explain calls Ling, which costs money, so it is limited per visitor, per network and for the whole site. The counters live in the database, and a refused request is not counted.
