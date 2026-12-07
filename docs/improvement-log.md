# Improvement register — 7 December 2026 IST

Repository: atishayjain005/contact-manager. Last baseline commit: 48e45da (December 2021).
No prior issues, PRs or rejected proposals found. All changes preserve the legacy `inputValue` string-array schema. No approval requests or auto-approvals in this run.

| Problem | Proposed improvement | Reason / expected impact | Complexity | Risk | Recommendation / state | Deployment requirement |
| --- | --- | --- | --- | --- | --- | --- |
| Invalid storage crashes render; save reloads page; clean install fails | Guard read/write and synchronize UI; repair inconsistent lockfile | Preserve existing data and keep users visible without refresh | Medium | Legacy data compatibility | Implemented; Review / Testing | Static build after release blockers resolved |
| Add ignores Enter and accepts whitespace | Controlled form, trimmed validation, focus and live save feedback | Reliable keyboard flow and actionable errors | Small | Input validation behavior | Implemented; Review / Testing | Same build |
| Clear wipes unrelated data and fails during reload | Scoped removal with cancel-first confirmation | Prevent accidental and unrelated data loss | Small | Deliberate destructive action | Implemented; Review / Testing | Same build |
| Header overlaps content, long names overflow, nested controls and duplicate IDs | Responsive spacing/wrapping and semantic user navigation | Usable mobile and keyboard navigation | Medium | Breakpoint regressions | Implemented; Review / Testing | Same build |
| No regression gate or accurate documentation | Unit/browser CI, reproducible checks, honest prototype/release docs | Detect storage, keyboard and layout regressions | Small | Legacy runner compatibility | Implemented; Review / Testing | CI only; no new hosting |
| CRA 4 dependency tree has 221 audit findings (20 critical, 62 high, 130 moderate, 9 low) | Scope maintained build tooling and dependency migration | Clear security and maintenance blockers | Medium | Breaking build/browser changes | Backlog; assess migration before implementation | Rebuild and reverify on existing free host |
| Relation form only appends names; no source/target model exists | Define relationship semantics and migration separately | Make relation feature truthful and functional | Medium | Data schema/core behavior | Backlog; seek approval for schema/core change once scoped | Migration and full regression verification |
| No repository homepage or Pages configuration | Identify existing free deployment integration; verify served production flows | Shareable portfolio demo | Small | Hosting/access and release readiness | Backlog; blocked by tooling and unfinished relation behavior | Existing free infrastructure only; no purchases |

## Verification and limits

Unit coverage checks legacy strings, malformed JSON/shapes, fresh reads, scoped deletion and write failure. Production Chromium coverage checks persistence without reload, corrupt-data recovery, Enter validation, confirmation cancellation/focus, long names and 320/768/1280px navigation. Build includes CRA ESLint checks; there is no TypeScript setup.

The lockfile repair restores modern npm clean installation; it is not a security remediation. Build currently needs Node's legacy OpenSSL provider for Webpack 4. No production-ready claim, migration approval, merge or production deployment is implied by these fixes. Browser storage is not encrypted or backed up; near-simultaneous writes across tabs are not transactional.
