# Offline claim-review acceptance evidence

## Baseline defect
Baseline a5650f36f3fb823d18df0691d700dc2002348ebf had a failed Vercel status. Local reproduction from the exact checkout with public locked npm dependencies and Node 24.24.0:
- `CI=true npm run build`: exit 1; six ESLint unused-variable findings in MLEnhancedFakeNewsDetector.jsx (Shield, Zap, Database, Star, detectionMode and setDetectionMode).
- `CI=true npm test -- --watchAll=false --runInBand`: exit 1; scaffold expected a “learn react” link.
- The original UI used Math.random for truth/credibility/confidence/category, displayed invented model architecture/training metrics and gave inconsistent fixed sample verdicts. It did not run an ML model or fetch corroborating sources.

The Vercel platform's private build log was not accessed, so the reproduced CI failure is evidence of a concrete deployment defect, not a claim about Vercel's precise failure reason.

## Implementation and offline evaluation
The deterministic review function validates input length and optional HTTP(S) source syntax, extracts only exact wording cues from a limited English/Hindi/Hinglish list, identifies missing or unverified source links, and presents manual evidence-check steps. It never fetches links, validates publisher identity, determines source credibility or grades a factual claim. URL paths/query/credentials are not echoed. Input edits invalidate old results. Practice content is fictional, and clear removes component state. No external provider, storage, message dispatch or user data in tests.

`src/fixtures/reviewEval.json`: 14 synthetic cases covering neutral wording, urgency, absolutes, vague attribution, Hindi/Hinglish, quoted urgency, source supplied/missing/invalid, credential-spoofed and unsafe schemes, unfamiliar language, and prompt-like instructions. Every case checks the expected exact cue IDs, source syntax state, repeated deterministic result and abstention (`truthAssessment=null`, `confidence=null`, `verificationPerformed=false`). All 14/14 passed. Additional boundary/privacy and UI tests bring total to 19/19 passed. The local strict CI build passed; both checks run independently of dependency audit. Test data are designed behavioral fixtures, not held-out real-news labels, and do not measure fact-checking precision, model calibration, real-world generalization or user impact.

## Remaining security/production gate
Registry audit on the unchanged locked legacy CRA dependency tree returned 73 findings (11 low, 17 moderate, 41 high, 4 critical); `npm audit --audit-level=high` exits 1. No advisory is ignored, no forced broad upgrades applied. The independent CI audit job remains blocking. A maintained toolchain migration and verified audit clean-up are needed before release; build/build-time findings do not independently establish production exploitability. Live Vercel deployment, real provider/model quality, authoritative source policy and operational verification remain untested. Do not claim a real misinformation detector or production-ready product from this demonstrator.

