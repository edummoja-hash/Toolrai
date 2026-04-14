# Toolrai

Toolrai is a **beginner-friendly AI agent app UI** (chat + “tools” panel) built with **React + TypeScript + Vite**.

Right now the “agent” is a mock (no API keys needed). Later, you can connect a real AI provider.

## Run it locally (Windows)

Open PowerShell in this folder:

```powershell
cd c:\Users\Eddie\Desktop\TELESYS\toolrai
```

If `npm` is blocked by PowerShell policy on your machine, use the full path:

```powershell
$env:Path="C:\Program Files\nodejs;" + $env:Path
& "C:\Program Files\nodejs\npm.cmd" install
& "C:\Program Files\nodejs\npm.cmd" run dev
```

Then open the URL shown in the terminal (usually `http://localhost:5173`).

## Put it on GitHub (beginner steps)

### Option A: GitHub Desktop (easiest)

1. Install **GitHub Desktop**.
2. In GitHub Desktop: **File → Add local repository…**
3. Pick this folder: `c:\Users\Eddie\Desktop\TELESYS\toolrai`
4. Click **Publish repository** and name it `toolrai`.

### Option B: Command line (PowerShell)

In PowerShell:

```powershell
cd c:\Users\Eddie\Desktop\TELESYS\toolrai
git init
git add .
git commit -m "Initial Toolrai app"
```

Then on GitHub.com create a new repo named `toolrai`, and copy the “remote add” lines GitHub shows. They will look like:

```powershell
git remote add origin https://github.com/<your-username>/toolrai.git
git branch -M main
git push -u origin main
```

## What to build next

- Save chats (localStorage)
- Add user accounts + database
- Connect to a real AI API through a server endpoint (to keep API keys private)
