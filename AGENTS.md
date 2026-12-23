# AGENTS.md

This is a StartOS service-package repository — it builds a `.s9pk` for StartOS.

Develop it inside a StartOS packaging workspace created by `start-cli s9pk init-workspace`,
which provides the packaging guide and agent context one level up. If you're reading this in a
bare clone with no workspace, the full guide is at <https://docs.start9.com/packaging>.

## This repo

- **Keep `origin` and `sandboxOrigin` different.** The browser isolates the document iframe only across origins, so `main.ts` refuses matching origins and both URL actions reject one at submit time. Don't collapse the two interfaces to one, and don't relax the guard to a hostname comparison — a different port is a different origin, and that is what StartOS produces on a LAN with no domain.
- **Keep `2026.5.1:0` in `versions/index.ts`'s `other[]` with `up: IMPOSSIBLE`, as the lowest declared version, and never give it an `up`.** The retired 0.3.x package shares this id and sorts below it; the graph anchors a version's inbound range at its predecessor, so this node is what keeps StartOS from offering this package as that one's update. Revisit only with a written and tested 5.2.1 migration.
- **Don't read the decree log with `node:fs`.** It goes through `fileModels/decreeLog.ts` so `.const()` re-runs `init/setup.ts` when the daemon first creates the file; a bare `readFile` leaves the setup-token task never appearing.
- **`startos/setupState.ts` stays import-free** so `test/setupState.test.ts` runs under plain `node --test`. The `Makefile` runs `npm test` as part of `make javascript/index.js`; tests live in `test/`, outside the SDK's `startos/`-only type-check and lint.
