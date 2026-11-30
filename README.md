# Assembly Trainers

One Vite + React app with a tile homepage that opens the Z80 trainer, the Game Boy trainer or the 6502 trainer.

## Run
```
git clone --recurse-submodules <this repo>     # or: git submodule update --init
npm install
npm run dev
```

## Commands
- `npm run dev` / `npm run build` / `npm run preview` / `npm run lint`
- `npm test`: hub unit tests with v8 coverage (text table plus `coverage/index.html`)
- `npm run test:trainers`: the trainers' own unit tests (each needs its own `npm install`)
- `npm run e2e`: Playwright end-to-end tests against the production build (first run: `npx playwright install chromium`)
- `npm run e2e:coverage`: the same tests, with per-file line coverage printed and written to `coverage-e2e/summary.json`

## Layout
- `src/trainers.js` lists the trainers; add a tile by adding an entry. Routes are hash-based: `#/z80`, `#/gameboy`.
- `z80_trainer/`, `gameboy_trainer/`: **git submodules** (their own repos), imported straight from their `src/`. `6502_trainer/` is a plain folder for now: it has no repo of its own yet, so it is not in `.gitmodules`. To make it a submodule, create its repo, push it, then `git submodule add <url> 6502_trainer`. Each takes an optional `onHome` prop that shows a "← Home" button in its nav bar.
- `vite.config.js` dedupes React and CodeMirror to this project's single copy; `src/index.css` has `@source` lines so Tailwind scans the trainers' classes.
- `e2e/z80/`, `e2e/gameboy/`, `e2e/6502/`: the trainers' end-to-end tests, run against the hub; `e2e/hub.spec.js`: homepage and navigation.
- `book_reference/`: Z80 book reference material.

## Working with the submodules
A change inside a trainer is committed and pushed in that trainer's repo first; then commit the updated pointer here.
`push.recurseSubmodules` is `on-demand` (set in this clone's git config), so `git push` here also pushes submodule commits not yet pushed.

## Deploying to Vercel
Import this repo; the Vite preset is detected (build `npm run build`, output `dist`). The build needs the submodules, which Vercel fetches. `.gitmodules` uses HTTPS URLs, so the two trainer repos must be public, or Vercel needs access to them. Locally, a trainer's own `origin` can stay SSH.
