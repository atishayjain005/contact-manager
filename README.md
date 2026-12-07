# Contact manager

A React 17 / Material UI prototype for adding and listing names in browser storage. Names update immediately, persist across reloads, and can be cleared with confirmation. Keyboard entry and responsive navigation are supported.

**Prototype limitation:** Add Relation currently adds a name to the same list; it does not save a relationship. The interface discloses this. The data model needs a separately scoped follow-up before this is a complete relationship manager.

## Run locally

Use Node 22 and npm. No account, backend or API key is required.

```sh
npm ci
NODE_OPTIONS=--openssl-legacy-provider npm start
```

Webpack 4 needs the OpenSSL compatibility flag on Node 22. This legacy toolchain has unresolved audit findings and must be upgraded before production readiness.

## Verify

```sh
npm run test:unit
npm run build:legacy
npx playwright install chromium
npm run test:browser
```

Browser tests use Python 3 to serve the production build at localhost:4187. Build runs CRA's ESLint integration. No separate TypeScript checker is configured. GitHub Actions runs the same unit/build/browser checks on Ubuntu 24.04.

## Storage and recovery

Names stay on the current browser origin under `inputValue` as a JSON array of strings. Existing data uses the same format. Other open tabs refresh after changes; near-simultaneous writes are not transactional. Do not use the prototype to store sensitive contact data.

Malformed/unreadable data produces an error rather than being silently replaced. Failed writes keep the typed name. Back up the original `inputValue` through browser storage tools before attempting repairs. Restore a valid array of strings or deliberately use Clear Data to discard it. Clear Data removes only this application's key; Cancel/Escape preserves it. Storage permissions and capacity must be restored if writes are blocked.

## Release status

No public deployment is verified. No homepage or GitHub Pages setup was found at inspection. A host needs SPA fallback to `index.html` for `/relation`. Deployment, supported tooling migration, and actual relationship persistence remain backlog items in [Project 27](https://github.com/users/atishayjain005/projects/27). Use existing free infrastructure only.

`npm audit` on 7 December 2026 reports 221 findings: 20 critical, 62 high, 130 moderate and 9 low. These are dependency-tree findings, not a claim that every item is exploitable in the static bundle. Do not use forced dependency fixes without migration validation.

See [the improvement register](docs/improvement-log.md) for scope, risks and next work.
