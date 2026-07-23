# todo-prototype

A small full-stack playground: a to-do / checklist app with a React frontend,
a Flask REST API, and a SQLite database. Built as a starting point for quick
prototypes, not a production app.

## Stack

- **Frontend** — React + TypeScript, built with [Vite](https://vite.dev), using
  the [Mantine](https://mantine.dev) component library
- **Backend** — [Flask](https://flask.palletsprojects.com) REST API
- **Database** — SQLite via [SQLAlchemy](https://www.sqlalchemy.org) (a single
  `backend/app.db` file, created automatically on first run)
- **Python tooling** — [uv](https://docs.astral.sh/uv/) manages the backend
  virtualenv and dependencies

```
todo-prototype/
  backend/     Flask app, SQLAlchemy model, dependencies
  frontend/    Vite React app (task table + add-task form)
```

## Prerequisites

- [Node.js](https://nodejs.org) 20+
- [uv](https://docs.astral.sh/uv/getting-started/installation/)

Starting from a fresh machine with only Python and VS Code? See
[INSTALL.md](INSTALL.md) for step-by-step setup on macOS, Windows (WSL2), and
Linux.

## Running it

Run the two halves in separate terminals.

### Backend (port 8000)

```bash
cd backend
uv sync                 # create .venv and install dependencies
uv run flask --app app run --port 8000
```

The SQLite file `backend/app.db` is created on first run.

### Frontend (port 5173)

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173. The Vite dev server proxies `/api` requests to the
backend on port 8000, so there is no backend URL hardcoded in the frontend.

> Port 8000 is the default because 5000 is commonly already in use (e.g. macOS
> AirPlay, or other local services). If 8000 is taken too, change it in both
> `backend/app.py` and the proxy target in `frontend/vite.config.ts`.

## API

| Method | Path              | Body              | Description        |
| ------ | ----------------- | ----------------- | ------------------ |
| GET    | `/api/tasks`      | —                 | List all tasks     |
| POST   | `/api/tasks`      | `{ "title" }`     | Create a task      |
| PATCH  | `/api/tasks/<id>` | `{ "done" }`      | Toggle / edit task |
| DELETE | `/api/tasks/<id>` | —                 | Delete a task      |

## Configuration

Backend config is read from the environment (see `backend/.env.example`). By
default it uses SQLite; set `DATABASE_URL` to point at Postgres or another
database later without changing the model code.
