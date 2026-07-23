# Setup from a brand-new laptop

This guide assumes you're starting with **nothing but Python 3 and VS Code**
installed. It walks through installing the three tools this project needs —
**git**, **Node.js**, and **uv** — then cloning and running the app.

Pick the section for your operating system, then jump to
[Clone and run](#clone-and-run).

The tools you'll end up with:

| Tool | Why | Check it's installed |
| --- | --- | --- |
| git | Clone the repo, track changes | `git --version` |
| Node.js (20+) | Runs the React frontend + `npm` | `node --version` |
| uv | Manages the Python backend env | `uv --version` |

---

## macOS

1. **Install Homebrew** (the macOS package manager). Open the **Terminal** app and run:
   ```bash
   /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
   ```
   Follow the final on-screen instructions to add `brew` to your PATH, then
   close and reopen Terminal.

2. **Install git and Node.js:**
   ```bash
   brew install git node
   ```

3. **Install uv:**
   ```bash
   curl -LsSf https://astral.sh/uv/install.sh | sh
   ```
   Close and reopen Terminal so `uv` is on your PATH.

Now go to [Clone and run](#clone-and-run).

---

## Windows (WSL2)

For web development on Windows, the smoothest path is **WSL2** — a real Ubuntu
Linux environment inside Windows.

1. **Install WSL2.** Open **PowerShell as Administrator** and run:
   ```powershell
   wsl --install
   ```
   Restart when prompted. On reboot, Ubuntu finishes installing and asks you to
   create a Linux username and password.

2. **Open the "Ubuntu" app** from the Start menu. Everything below runs *inside*
   that Ubuntu terminal (not PowerShell).

3. **Install git and Node.js:**
   ```bash
   sudo apt update
   sudo apt install -y git curl
   # Node.js 20 LTS via NodeSource:
   curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
   sudo apt install -y nodejs
   ```

4. **Install uv:**
   ```bash
   curl -LsSf https://astral.sh/uv/install.sh | sh
   ```
   Close and reopen the Ubuntu terminal.

5. **Connect VS Code to WSL:** install the **WSL** extension in VS Code, then
   from the Ubuntu terminal run `code .` inside the project folder — VS Code
   reopens attached to Linux.

Now go to [Clone and run](#clone-and-run).

---

## Linux (Debian / Ubuntu)

1. **Install git and Node.js:**
   ```bash
   sudo apt update
   sudo apt install -y git curl
   curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
   sudo apt install -y nodejs
   ```

2. **Install uv:**
   ```bash
   curl -LsSf https://astral.sh/uv/install.sh | sh
   ```
   Close and reopen your terminal.

Now go to [Clone and run](#clone-and-run).

---

## Clone and run

1. **Clone the repository** (replace the URL with your repo's):
   ```bash
   git clone https://github.com/<your-username>/todo-prototype.git
   cd todo-prototype
   ```

2. **Recommended VS Code extensions** (open the repo in VS Code, then install
   from the Extensions panel):
   - **Python** (`ms-python.python`) — backend
   - **ESLint** (`dbaeumer.vscode-eslint`) — frontend linting
   - **WSL** (`ms-vscode-remote.remote-wsl`) — Windows/WSL2 users only

3. **Start the backend** (first terminal):
   ```bash
   cd backend
   uv sync
   uv run flask --app app run --port 8000
   ```

4. **Start the frontend** (second terminal):
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

5. **Open the app:** http://localhost:5173

That's it. See [README.md](README.md) for how the project is structured and how
the two halves talk to each other.

## Claude Code (optional)

If you use [Claude Code](https://claude.com/claude-code) in this repo, install
the public **superpowers** plugin for brainstorming, TDD, code review, git, and
debugging skills. From inside a Claude Code session in this project:

```
/plugin marketplace add anthropics/claude-plugins-official
/plugin install superpowers@claude-plugins-official
```

Optional extras from the same marketplace / ecosystem:

```
/plugin install code-simplifier@claude-plugins-official   # simplify changed code
/plugin marketplace add openai/codex-plugin-cc            # hand tasks to Codex
/plugin install codex@openai-codex
```

Only public, official plugins belong in this repo — do not add company-internal
plugins here. The repo's [CLAUDE.md](CLAUDE.md) documents conventions and
suggested workflow for the agent.

### Troubleshooting

- **`command not found` right after installing a tool** — close and reopen your
  terminal so the updated PATH takes effect.
- **"Address already in use" on port 8000** — another program has the port.
  Change it in both `backend/app.py` and the proxy target in
  `frontend/vite.config.ts` (see the README's port note).
