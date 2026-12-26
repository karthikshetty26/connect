# Connect

Monorepo containing the active Connect site and archived editions on a single `main` branch.

## Structure

- [`active/`](./active) — Current live Connect site (Next.js 16).
- [`archive/2026/`](./archive/2026) — Snapshot of the 2026 Connect site (Next.js 16).

## Running Locally

Each folder is a standalone Next.js project with its own dependencies:

```bash
cd active
npm install
npm run dev
```

## Deployment Note

If deploying `main` automatically (e.g., on Vercel), set the project's **Root Directory** to `active`.
