# FFGWeb

A character manager for the Star Wars tabletop roleplaying game by Fantasy Flight Games (FFG).

This foundation is a local React + TypeScript app powered by Vite. It currently displays a simple welcome screen. Character management and persistence will be added later.

## Run locally

Use Node.js 24 or newer and npm. `.nvmrc` selects Node 24 for nvm users.

On the machine where this scaffold was created, a project-local Node runtime is available in the ignored `.tools/node` folder. To use it, run this from the project root in each new terminal:

```sh
export PATH="$PWD/.tools/node/bin:$PATH"
```

The `.tools` runtime is machine-specific and is not included in source control. On another machine, install Node.js first.

```sh
npm ci
npm run dev
```

Open the URL printed in your terminal, normally http://127.0.0.1:5173. Vite refreshes the page as you edit source files. Press Ctrl+C to stop the server.

## Commands

- `npm run dev`: start the development server on loopback only.
- `npm run typecheck`: check TypeScript without generating files.
- `npm run build`: check TypeScript and generate a production build in `dist/`.
- `npm run preview`: preview the built app locally, normally at http://127.0.0.1:4173.

No backend, database, accounts, or deployment workflow is configured.

## Starting points

- `src/App.tsx`: the welcome screen and future application UI.
- `src/styles.css`: global styles.
- `src/main.tsx`: the React entry point.
- `vite.config.ts`: development/build configuration.
