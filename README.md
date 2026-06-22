# Meshy AI Strategy Manager

Local-only React prototype for configuring, searching, and approving marketing strategies. Data is stored in the browser via `localStorage` — no backend required.

## Prerequisites

- **Node.js 18+** (20 LTS recommended)
- **npm** (included with Node.js)
- A modern browser

## Setup

```bash
git clone https://github.com/sitong72756/Meshy-AI-Strategy-Manager-Prototype.git
cd Meshy-AI-Strategy-Manager-Prototype

npm install
npm run dev
```

Open the URL shown in the terminal (usually **http://localhost:5173**).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start the Vite dev server |
| `npm run build` | Build for production (`dist/`) |
| `npm run preview` | Preview the production build locally |

## Features

- **Landing page** — entry points for Create, Search, and Approve
- **Strategy list** — search and filter strategies (default: Running)
- **Create form** — save as Draft or Submit for review, with datetime validation
- **Approval queue** — review Pending Review strategies (Approve → Running, Deny → Canceled)
- **Detail view** — read-only strategy overview

## Status workflow

```
Draft  ──Submit──▶  Pending Review  ──Approve──▶  Running
                         │
                         └──Deny──▶  Canceled strategy
```

## Mock data

On first load, five sample strategies are written to `localStorage` under the key `meshy_strategies`. To reset them, clear that key in DevTools → Application → Local Storage and refresh the page.

## Stack

- React 18
- Vite 6
- Tailwind CSS 3
- Lucide React

## Project docs

See [PRD.md](./PRD.md) for full product requirements.
