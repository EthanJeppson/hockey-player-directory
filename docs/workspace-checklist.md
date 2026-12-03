# Workspace checklist — Hockey Ops Player Directory

Date completed: 2026-12-03

## Tools

| Item | Value |
|------|--------|
| Operating system | Linux (Ubuntu, kernel 6.12, x86_64) |
| Code editor | Cursor |
| Editor can open a whole folder? | Yes |
| Terminal app used | bash (Cursor agent terminal) |

## Project home

- **Project folder name:** hockey-player-directory
- **Full path on this machine:** /agent/repos/hockey-player-directory
- **`docs/requirements-brief.md` present in this folder?** Yes

## Node.js and npm

Run these in a terminal whose working directory is the project folder:

```text
node -v
npm -v
```

| Command | Output I saw | OK? |
|---------|----------------|-----|
| `node -v` | v22.23.5 | Yes |
| `npm -v` | 10.9.9 | Yes |

- **Node install source (if I installed today):** already installed
- **I closed and reopened the terminal after installing Node:** N/A

## Smoke checks (safe commands)

| Check | Command idea | What I observed |
|-------|----------------|-----------------|
| Where am I? | `pwd` (mac/linux) or `cd` (Windows) | `/agent/repos/hockey-player-directory` |
| List project files | `ls` or `dir` | `docs` and `README.md`. `ls docs` lists `requirements-brief.md` and `workspace-checklist.md`. |
| Brief readable | Open `docs/requirements-brief.md` in the editor | Yes. Hockey ops staff are the users. Routes are `/`, `/players`, `/players/$playerId`, and `/games`. First paint and bookmarkable player URLs are still the goals. |

## Blockers and notes

- No install hiccup. `node -v` and `npm -v` both printed versions on the first try, so Node.js LTS was not installed today and the terminal did not need a restart.
- `node` is `/exec-daemon/node` (prints v22.23.5). `npm` is the nvm binary under Node v22.23.4 and prints 10.9.9. Both commands succeed from this folder.
- The tutorial’s example folder name is hockey-ops-directory. This machine already had the repo at `/agent/repos/hockey-player-directory` with `docs/requirements-brief.md` inside it, so that path stayed the project home. The brief was not moved.

## Ready for scaffolding?

- [x] Editor opens this project folder
- [x] Terminal working directory is the project folder
- [x] `node -v` and `npm -v` both print versions
- [x] `docs/requirements-brief.md` is in the project
- [x] I know I will run future install commands only from this folder unless a step says otherwise

**Sign-off:** I can explain what a project folder, a path, the terminal, Node.js, and npm are in one sentence each before Step 3.
