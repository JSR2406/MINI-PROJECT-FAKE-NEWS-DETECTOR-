# Fake News Detector · Offline Claim Review

An interactive React prototype for reviewing a forwarded message or article before deciding what to trust. It does **not** determine truth, verify sources, classify news as real/fake or calculate credibility.

The earlier UI used random predictions and hardcoded model descriptions. This version replaces them with a deterministic, bounded evidence-triage baseline: optional URL syntax checking, transparent literal wording cues and a short verification checklist. All claims remain **unverified** until actual evidence is obtained. An urgent or emotional tone does not prove misinformation, and an ordinary style or reputable-looking hostname does not prove truth.

## Engineering map

| Path | Purpose |
| --- | --- |
| `src/claimReview.js` | Input limits, deterministic cue extraction, URL syntax validation, explicit abstention |
| `src/MLEnhancedFakeNewsDetector.jsx` | Browser-only reviewer UI; fictional practice samples |
| `src/fixtures/reviewEval.json` | 14 labeled synthetic review contracts; not a truth dataset |
| `src/claimReview.test.js`, `src/App.test.jsx` | Evaluation and UI regression tests |
| `.github/workflows/ci.yml` | Locked install, actual CI build/test and independent high-severity dependency audit |

## Run locally
Node 24, React 18, Tailwind 3, Vite 8 and Vitest 5. The legacy Create React App tooling is removed. The repository declares Node 24.x and pins Vite/Vitest and direct dependencies.

```bash
npm ci --include=dev --ignore-scripts --no-audit
npm start # http://127.0.0.1:5173

# Reproducible CI checks
npm run lint
npm run test:ci
CI=true npm run build
npm audit
```

The install flag defers the registry audit to the explicit independent check above; it does not waive the audit. The application itself has no external provider or WhatsApp connection. Claim text remains in component memory; it is not sent or stored by the reviewer. Do not paste personal or confidential information.

## Release evidence and blockers

The original main commit failed a CI-mode build because of six unused imports/state ESLint errors. Its default CRA test expected a nonexistent “learn react” link. The candidate build and actual tests pass: 19/19 offline contracts including 14/14 labeled synthetic text/source cases. These results assess deterministic review behavior only, not model accuracy or factual correctness.

The previous CRA tree had 73 findings (41 high, 4 critical). After the bounded Vite/Vitest/oxlint migration, the complete npm audit reported 0 vulnerabilities and exited 0 (at the time checked). The independent audit gate remains mandatory, not suppressed. See [release evidence](docs/CLAIM-REVIEW-EVIDENCE.md). Repository [Vercel config](vercel.json) declares Vite, dist output, strict lint/tests/audit/build, no runtime connections and disabled device permissions. Hosted project configuration and actual deployment still require verification.

[Historical hosted demo](https://mini-project-fake-news-detector.vercel.app) is not verified current or authoritative. The previous Vercel release failed; this branch has not been deployed.

