# todo-prototype — Agent Guide

A small, self-contained full-stack prototype: a to-do / checklist app. This is a
**personal prototyping playground**. It is not connected to any company product,
codebase, or internal tooling — ignore any conventions from other repos you may
have seen. There is no compliance, GRC, audit, or enterprise context here; treat
this as a clean, standalone project.

## What this is

- **frontend/** — React + TypeScript (Vite), using the [Mantine](https://mantine.dev)
  component library. A single page: a task table plus an add-task form.
- **backend/** — Flask REST API. SQLite via SQLAlchemy (`backend/instance/app.db`,
  created automatically, gitignored — Flask resolves the relative SQLite path to
  its instance folder).

The frontend talks to the backend only through `/api/*`, which the Vite dev
server proxies to the backend. There is no hardcoded backend URL in the frontend.

## Commands

Run the two halves in separate terminals.

```bash
# Backend (port 8000)
cd backend && uv sync && uv run flask --app app run --port 8000

# Frontend (port 5173)
cd frontend && npm install && npm run dev

# Frontend production build (also type-checks via tsc)
cd frontend && npm run build

# Frontend lint
cd frontend && npm run lint

# Tests
cd backend && uv run pytest          # backend: pytest (isolated temp DB per test)
cd frontend && npm test              # frontend: Vitest smoke tests
```

Test layout: backend tests live in `backend/tests/` (a `client` fixture in
`conftest.py` gives each test a fresh temp-DB Flask test client). Frontend tests
are `*.test.tsx` next to the code, run under Vitest + happy-dom; `src/test/`
holds the setup file and a `renderWithMantine` helper (components must render
inside a `MantineProvider`). Test files are excluded from the `tsc` build.

Ports: backend **8000**, frontend **5173**. Port 5000 is intentionally avoided
(commonly taken by macOS AirPlay and other local services).

## Conventions

**TypeScript (frontend)**
- Avoid `any` and non-null assertions (`!`); prefer explicit checks, optional
  chaining, and discriminated unions.
- Let TypeScript infer obvious types; annotate only when it adds information.
- Prefer early returns for guard clauses; keep the happy path at low indentation.

**Python (backend)**
- Flask app factory in `app.py` (`create_app()`), SQLAlchemy model in `models.py`.
- Keep route handlers thin; return proper status codes (201 create, 204 delete,
  400 validation, 404 missing).

**General**
- Never commit `backend/app.db` or `.env` (already gitignored).
- Keep the README project-specific; setup/install steps live in `INSTALL.md`.

## Skills & tooling

This repo relies on the **public** [superpowers](https://github.com/anthropics/claude-plugins-official)
plugin for process skills — brainstorming, test-driven development, code review,
git worktrees, systematic debugging, and planning. Install it once per repo (see
[INSTALL.md](INSTALL.md#claude-code-optional) or the commands below).

Suggested workflow:
- **Before building a feature:** use the brainstorming skill to align on the
  design, then the writing-plans / TDD skills.
- **Before finishing:** use the code-review skill (`requesting-code-review`).
- **When debugging:** use the systematic-debugging skill.

Do **not** install or reference any company-internal / GRC / Vanta plugins here —
only public, official plugins belong in this repo.

## Git

- Personal repo — branch freely; `main` is the default branch.
- Commit messages: present tense, concise summary line.
