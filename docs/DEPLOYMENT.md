# Deployment plan

How to host this app on a custom domain (e.g. `zanajipsen.com`). This is a
forward-looking plan, not yet executed — a reference for when the time comes.

## What the app is (and the one gotcha)

Three pieces, and the database drives every hosting decision:

- **Frontend** — a static bundle (`npm run build` → `frontend/dist/` of
  HTML/JS/CSS). Cheap and easy to host anywhere.
- **Backend** — a Flask process that must be *running* to serve `/api`.
- **Database** — SQLite is a **local file** (`backend/instance/app.db`). It only
  works when the backend is a **single, always-on instance with a persistent
  disk**. It breaks on serverless platforms that scale to zero / to multiple
  instances with ephemeral disks.

So the real question is "where does the Flask process live," which forces a fork:

| Approach | SQLite works as-is? | Cost | Complexity |
| --- | --- | --- | --- |
| **A. One small VM** (Flask + static served together) | Yes | lowest | lowest |
| **B. Serverless** (static on CDN, Flask on Cloud Run/App Runner) | No — needs managed Postgres | higher | higher |

## Recommended: Approach A — one small VM

Simplest and most cost-effective for a personal prototype, and it sidesteps the
SQLite problem entirely. One tiny Linux VM runs:

- **[Caddy](https://caddyserver.com)** as the web server — serves the built
  `dist/` files *and* reverse-proxies `/api/*` to Flask on the same origin. It
  also does **automatic HTTPS** (free, auto-renewing Let's Encrypt certs).
- **Flask** behind `gunicorn` (a production WSGI server — not the dev
  `flask run`).
- **SQLite** file on the VM's disk.

Because Caddy serves everything on one origin, the frontend's relative `/api`
calls work in production **with no code changes** — exactly as the Vite dev
proxy does locally.

## Most cost-effective platform (AWS / GCP / Azure)

- **GCP — cheapest.** An `e2-micro` VM in an eligible US region is in the
  **always-free** tier (not just 12 months). ~$0–2/month realistically.
- **AWS — most predictable.** **Lightsail** is the easy button: a flat
  **$5/month** bundle (VM + static IP + bandwidth), much simpler than raw EC2.
  (`t4g.nano` on EC2 is ~$3/mo but fiddlier.)
- **Azure — least cost-effective here.** B1s VM ~$7–8/mo; no comparable
  always-free VM. Only pick it if already invested in Azure.

**Pick:** GCP always-free `e2-micro` for cheapest, or AWS Lightsail $5/mo for
dead-simple and predictable.

> Aside: among the big three the above holds, but the cheapest hobby options are
> elsewhere — Oracle Cloud's always-free ARM VMs, or Cloudflare Pages (free
> static) + Fly.io/Render (backend).

## Deploy steps

1. **Provision** the VM; note its static IP.
2. **DNS at your registrar** for the domain: an **A record** → the VM's IP (plus
   `www`, or a CNAME).
3. **On the VM:** install Python + `uv`, Node (to build the frontend), and Caddy.
   Clone the repo, then `cd frontend && npm ci && npm run build` and
   `cd backend && uv sync`.
4. **Run Flask** via `gunicorn` under a `systemd` service so it restarts on
   reboot/crash. (Add `gunicorn` as a dependency; entry point `app:create_app()`.)
5. **Caddyfile** (auto-HTTPS):
   ```
   zanajipsen.com {
       root * /path/to/repo/frontend/dist
       file_server
       reverse_proxy /api/* localhost:8000
   }
   ```
6. **Verify** over HTTPS, then it's live.

## When to graduate off this

When you need real traffic, zero-downtime deploys, or the DB to outlive the VM:

- **SQLite → managed Postgres.** The backend already reads `DATABASE_URL`, so
  this is a config change plus provisioning a Postgres instance (Cloud SQL / RDS,
  or a serverless Postgres like Neon/Supabase).
- **Move the backend to Cloud Run / App Runner** (Approach B) — more robust,
  scales to zero, a bit more money.
