# Memory
## Phase
Phase 4 (Next.js UI Build) complete. Next: Phase 5 (Harden & Deploy to Cloud Run).

## Done
- Phase 1 Strategy (`context.md` sections 0-1).
- Phase 2 Architecture & Scaffold (`context.md` sections 2-3, `src/lib/*`, `src/app/api/*`, `tests/*`, `Dockerfile`).
- Phase 3 Design Prototype (`design/prototype.html` + browser-tested all 5 interactions).
- Phase 4 Next.js UI (`src/app/page.tsx`, `src/app/layout.tsx`, `src/app/globals.css`), `npm test` (9/9 passed), `npm run build` (passed).

## Next
Deploy to Google Cloud Run (`asia-south1`) and run final verification.

## Bugs
None.

## Gotchas (cause and fix)
- `npm install` requires `BypassSandbox: true` for network access.

## Commands that worked
- `npm install` (`BypassSandbox: true`)
- `npm test && npm run build`

## Later
- OAuth connectors (Google Calendar, Drive)
