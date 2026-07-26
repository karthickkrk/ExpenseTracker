# Expense Tracker

Full-stack expense tracker — React 19 + Vite + TypeScript frontend with a Node.js + Express backend.

## Project Structure

```
expense-tracker/
├── client/       # React 19 + Vite + TypeScript frontend
└── server/       # Node.js + Express + TypeScript backend (coming soon)
```

## Tech Stack

### Client
- React 19, Vite, TypeScript
- Tailwind CSS v4
- Redux Toolkit
- TanStack Query
- ESLint 9, Prettier, Husky, lint-staged

### Server
- Node.js, Express, TypeScript
- (Database & API — coming soon)

## Getting Started

```bash
# Install all dependencies
npm run install:all

# Run client dev server
npm run dev:client

# Run server dev server
npm run dev:server
```

## Scripts

| Script | Description |
|---|---|
| `npm run dev:client` | Start frontend dev server |
| `npm run dev:server` | Start backend dev server |
| `npm run build:client` | Build frontend for production |
| `npm run build:server` | Build backend |
| `npm run lint` | Run ESLint on client |
| `npm run format` | Format client code with Prettier |
